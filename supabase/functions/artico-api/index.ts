import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient, type SupabaseClient } from "npm:@supabase/supabase-js@2.49.4";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY")!;

const PRIVATE_BUCKET = "artico-private";
const SOCIAL_COURSE = "social-fluency";
const APPLICATION_COURSE = "application";

const admin: SupabaseClient = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

// Per-isolate caches (safe read-only caches; refreshed on TTL)
let configCache: { map: Record<string, string>; until: number } | null = null;
let inkTimingsCache: { data: Record<string, unknown>; until: number } | null = null;
const offsetCache = new Map<string, { data: Record<string, [number, number]>; until: number }>();
const packUrlCache = new Map<string, { url: string; until: number }>();
const audioIndexCache = new Map<
  string,
  {
    data: {
      schema?: number;
      complete?: boolean;
      clips?: Record<string, [string, string, number]>;
      scenes?: Record<string, { lines?: string[]; [k: string]: unknown }>;
    };
    until: number;
  }
>();

async function getConfig(): Promise<Record<string, string>> {
  const now = Date.now();
  if (configCache && configCache.until > now) return configCache.map;
  const { data, error } = await admin.from("server_config").select("key, value");
  if (error) throw new Error("config_unavailable");
  const map: Record<string, string> = {};
  for (const row of data ?? []) map[row.key] = row.value;
  configCache = { map, until: now + 30_000 };
  return map;
}

function json(status: number, body: unknown, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "no-referrer",
      ...extraHeaders,
    },
  });
}

function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) diff |= ab[i] ^ bb[i];
  return diff === 0;
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function randomToken(bytes = 24): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return btoa(String.fromCharCode(...arr)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function hmacSha256Hex(secret: string, payload: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payload));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function resolveStripeKey(req: Request, cfg: Record<string, string>): string | null {
  let candidate = Deno.env.get("STRIPE_SECRET_KEY") || cfg.STRIPE_SECRET_KEY || "";
  const internalHdr = req.headers.get("x-artico-internal-secret") || "";
  if (!candidate && cfg.ARTICO_INTERNAL_SECRET && timingSafeEqual(internalHdr, cfg.ARTICO_INTERNAL_SECRET)) {
    candidate = req.headers.get("x-artico-stripe-key") || "";
  }
  candidate = candidate.trim();
  if (!candidate) return null;
  // HARD SANDBOX SAFETY GUARD: reject live keys while ARTICO_SANDBOX_ONLY !== '0'
  if (cfg.ARTICO_SANDBOX_ONLY !== "0") {
    if (!/^(?:sk|rk|rkcs)_test_[A-Za-z0-9_]+$/.test(candidate)) {
      throw Object.assign(new Error("stripe_sandbox_key_required"), { status: 503 });
    }
  }
  return candidate;
}

function isInternalAuthorized(req: Request, cfg: Record<string, string>): boolean {
  const hdr = req.headers.get("x-artico-internal-secret") || "";
  return Boolean(cfg.ARTICO_INTERNAL_SECRET && hdr && timingSafeEqual(hdr, cfg.ARTICO_INTERNAL_SECRET));
}

function isOpenAccess(cfg: Record<string, string>): boolean {
  return cfg.ARTICO_OPEN_ACCESS !== "0";
}

function isAdminAuthorized(req: Request, cfg: Record<string, string>): boolean {
  const hdr = req.headers.get("x-artico-admin-secret") || "";
  return Boolean(cfg.ARTICO_ADMIN_SECRET && hdr && timingSafeEqual(hdr, cfg.ARTICO_ADMIN_SECRET));
}

async function requireUser(req: Request) {
  const authHeader = req.headers.get("authorization") || "";
  const match = /^Bearer\s+(.+)$/i.exec(authHeader);
  if (!match) return null;
  const { data, error } = await admin.auth.getUser(match[1].trim());
  if (error || !data?.user) return null;
  return data.user;
}

async function getActiveEntitlements(userId: string): Promise<Array<{ course_id: string; source: string; status: string }>> {
  const { data, error } = await admin
    .from("entitlements")
    .select("course_id, source, status")
    .eq("user_id", userId)
    .eq("status", "active");
  if (error) throw new Error("entitlement_query_failed");
  return data ?? [];
}

function hasCourseAccess(entitlements: Array<{ course_id: string; status: string }>, courseId: string): boolean {
  return entitlements.some((e) => e.status === "active" && e.course_id === courseId);
}

function isValidReturnHash(hash: unknown): hash is string {
  if (typeof hash !== "string" || hash.length > 320) return false;
  return /^#\/(?:home|courses(?:\?[a-z0-9=&_-]+)?|lesson\/\d{1,3}(?:\/[a-z0-9/_-]+)?(?:\?[a-zA-Z0-9_.~=&+-]+)?|foundation\/[a-z0-9/_-]+|application\/[a-z0-9/_-]+(?:\?[a-zA-Z0-9_.~=&+-]+)?|other-half(?:\/[a-z0-9/_-]+)?(?:\?[a-zA-Z0-9_.~=&+-]+)?)$/.test(
    hash,
  );
}

function isValidAppOrigin(origin: unknown): origin is string {
  if (typeof origin !== "string") return false;
  try {
    const u = new URL(origin);
    if (u.href !== u.origin + "/") return false;
    if (u.protocol === "https:") return true;
    return u.protocol === "http:" && (u.hostname === "127.0.0.1" || u.hostname === "localhost");
  } catch {
    return false;
  }
}

async function stripeRequest(
  stripeKey: string,
  method: "GET" | "POST",
  pathWithQuery: string,
  params?: Record<string, string>,
  idempotencyKey?: string,
) {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${stripeKey}`,
  };
  let body: string | undefined;
  if (method === "POST" && params) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    body = new URLSearchParams(params).toString();
  }
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;

  const res = await fetch(`https://api.stripe.com/v1${pathWithQuery}`, { method, headers, body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || `stripe_http_${res.status}`;
    throw Object.assign(new Error(msg), { status: 502, stripeCode: data?.error?.code });
  }
  return data;
}

async function verifyAndFulfillSession(
  stripeKey: string,
  sessionId: string,
  cfg: Record<string, string>,
  expectedUserId?: string,
): Promise<{ status: "paid" | "pending" | "expired" | "refunded"; returnTo: string; orderId?: string }> {
  if (!/^cs_test_[A-Za-z0-9_]+$/.test(sessionId)) {
    throw Object.assign(new Error("invalid_session_id"), { status: 400 });
  }

  const { data: order, error: orderErr } = await admin
    .from("billing_orders")
    .select("*")
    .eq("stripe_session_id", sessionId)
    .maybeSingle();
  if (orderErr || !order) throw Object.assign(new Error("order_not_found"), { status: 404 });
  if (expectedUserId && order.user_id !== expectedUserId) {
    throw Object.assign(new Error("order_owner_mismatch"), { status: 403 });
  }

  const session = await stripeRequest(
    stripeKey,
    "GET",
    `/checkout/sessions/${encodeURIComponent(sessionId)}?expand[]=line_items&expand[]=payment_intent.latest_charge`,
  );

  // Strict canonical verification of session, buyer, order, price, currency, amount, livemode
  const expectedPriceId = cfg.ARTICO_SOCIAL_FLUENCY_PRICE_ID;
  const expectedAmount = Number(cfg.ARTICO_SOCIAL_FLUENCY_AMOUNT_JPY || "11800");
  const lines = session?.line_items?.data ?? [];
  const line = lines[0];
  const linePriceId = typeof line?.price === "string" ? line.price : line?.price?.id;
  const meta = session?.metadata ?? {};

  const canonicalOk =
    session?.id === sessionId &&
    session?.livemode === false &&
    session?.mode === "payment" &&
    session?.client_reference_id === order.id &&
    meta.order_id === order.id &&
    meta.user_id === order.user_id &&
    meta.course_id === SOCIAL_COURSE &&
    session?.currency === "jpy" &&
    lines.length === 1 &&
    session?.line_items?.has_more === false &&
    linePriceId === expectedPriceId &&
    line?.quantity === 1 &&
    line?.amount_subtotal === expectedAmount &&
    typeof session?.amount_subtotal === "number" &&
    session.amount_subtotal === expectedAmount &&
    typeof session?.amount_total === "number" &&
    session.amount_total >= expectedAmount;

  if (!canonicalOk) {
    throw Object.assign(new Error("checkout_verification_mismatch"), { status: 400 });
  }

  if (session.status === "expired") {
    await admin.from("billing_orders").update({ status: "expired", updated_at: new Date().toISOString() }).eq("id", order.id);
    return { status: "expired", returnTo: order.return_to, orderId: order.id };
  }

  const pi = typeof session.payment_intent === "object" ? session.payment_intent : null;
  const charge = typeof pi?.latest_charge === "object" ? pi.latest_charge : null;

  if (charge?.refunded || (typeof charge?.amount_refunded === "number" && charge.amount_refunded > 0)) {
    await admin.from("billing_orders").update({
      status: "refunded",
      refunded_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }).eq("id", order.id);
    await admin.from("entitlements").update({
      status: "revoked",
      revoked_at: new Date().toISOString(),
    }).eq("user_id", order.user_id).eq("course_id", SOCIAL_COURSE).eq("order_id", order.id);
    return { status: "refunded", returnTo: order.return_to, orderId: order.id };
  }

  const paid =
    session.status === "complete" &&
    session.payment_status === "paid" &&
    pi?.status === "succeeded";

  if (!paid) {
    return { status: "pending", returnTo: order.return_to, orderId: order.id };
  }

  const nowIso = new Date().toISOString();
  await admin.from("billing_orders").update({
    status: "paid",
    amount_total: session.amount_total,
    tax_amount: session.total_details?.amount_tax ?? 0,
    stripe_payment_intent_id: pi.id,
    stripe_charge_id: charge?.id ?? null,
    paid_at: order.paid_at ?? nowIso,
    updated_at: nowIso,
  }).eq("id", order.id);

  await admin.from("entitlements").upsert(
    {
      user_id: order.user_id,
      course_id: SOCIAL_COURSE,
      source: "stripe_purchase",
      status: "active",
      order_id: order.id,
      granted_at: nowIso,
      revoked_at: null,
    },
    { onConflict: "user_id,course_id" },
  );

  return { status: "paid", returnTo: order.return_to, orderId: order.id };
}

async function verifyStripeWebhookSignature(rawBody: string, sigHeader: string, secret: string): Promise<boolean> {
  if (!sigHeader || !secret) return false;
  const parts = sigHeader.split(",").map((p) => p.trim());
  const tPart = parts.find((p) => p.startsWith("t="));
  const v1Parts = parts.filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  if (!tPart || v1Parts.length === 0) return false;
  const ts = Number(tPart.slice(2));
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) return false;
  const expected = await hmacSha256Hex(secret, `${ts}.${rawBody}`);
  return v1Parts.some((sig) => timingSafeEqual(sig, expected));
}

async function downloadPrivateJson<T>(storagePath: string): Promise<T | null> {
  const { data, error } = await admin.storage.from(PRIVATE_BUCKET).download(storagePath);
  if (error || !data) return null;
  const text = await data.text();
  return JSON.parse(text) as T;
}

async function getPackSignedUrl(group: string): Promise<string | null> {
  const now = Date.now();
  const cached = packUrlCache.get(group);
  if (cached && cached.until > now) return cached.url;
  const { data, error } = await admin.storage
    .from(PRIVATE_BUCKET)
    .createSignedUrl(`audio/packs/${group}.pack`, 3000);
  if (error || !data?.signedUrl) return null;
  packUrlCache.set(group, { url: data.signedUrl, until: now + 2400_000 });
  return data.signedUrl;
}

async function getPackOffsets(group: string): Promise<Record<string, [number, number]> | null> {
  const now = Date.now();
  const cached = offsetCache.get(group);
  if (cached && cached.until > now) return cached.data;
  const data = await downloadPrivateJson<Record<string, [number, number]>>(`audio/offsets/${group}.json`);
  if (!data) return null;
  offsetCache.set(group, { data, until: now + 600_000 });
  return data;
}

async function getAudioIndex(group: string) {
  const now = Date.now();
  const cached = audioIndexCache.get(group);
  if (cached && cached.until > now) return cached.data;
  const data = await downloadPrivateJson<{
    schema?: number;
    complete?: boolean;
    clips?: Record<string, [string, string, number]>;
    scenes?: Record<string, { lines?: string[]; [k: string]: unknown }>;
  }>(`audio/index/${group}.json`);
  if (!data) return null;
  audioIndexCache.set(group, { data, until: now + 600_000 });
  return data;
}

Deno.serve(async (req: Request) => {
  try {
    const url = new URL(req.url);
    // Strip /functions/v1/artico-api or /artico-api prefix
    const route = url.pathname.replace(/^\/(?:functions\/v1\/)?artico-api(?=\/|$)/, "") || "/";
    const method = req.method.toUpperCase();
    const cfg = await getConfig();

    // 1. Health check
    if (method === "GET" && route === "/health") {
      let stripeConfigured = false;
      let stripeStatus = "missing";
      const rawCandidate = (Deno.env.get("STRIPE_SECRET_KEY") || cfg.STRIPE_SECRET_KEY || req.headers.get("x-artico-stripe-key") || "").trim();
      try {
        stripeConfigured = Boolean(resolveStripeKey(req, cfg));
        stripeStatus = stripeConfigured ? "ok" : "missing";
      } catch {
        stripeConfigured = false;
        if (rawCandidate.startsWith("pk_")) stripeStatus = "publishable_key_not_secret";
        else if (rawCandidate.startsWith("sk_live_") || rawCandidate.startsWith("rk_live_")) stripeStatus = "live_key_rejected_on_sandbox";
        else if (rawCandidate) stripeStatus = "unexpected_key_format";
      }
      return json(200, {
        ok: true,
        sandboxOnly: cfg.ARTICO_SANDBOX_ONLY !== "0",
        stripeConfigured,
        stripeStatus,
        priceId: cfg.ARTICO_SOCIAL_FLUENCY_PRICE_ID,
        amountJpy: Number(cfg.ARTICO_SOCIAL_FLUENCY_AMOUNT_JPY || "11800"),
      });
    }

    // 2. Stripe Webhook (direct from Stripe to Supabase Edge Function — bypasses Vercel SSO!)
    if (method === "POST" && route === "/stripe/webhook") {
      const rawBody = await req.text();
      const sig = req.headers.get("stripe-signature") || "";
      const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET") || cfg.STRIPE_WEBHOOK_SECRET || "";
      const valid = await verifyStripeWebhookSignature(rawBody, sig, webhookSecret);
      if (!valid) return json(400, { error: "invalid_signature" });

      const event = JSON.parse(rawBody);
      if (cfg.ARTICO_SANDBOX_ONLY !== "0" && event.livemode !== false) {
        return json(400, { error: "sandbox_only_rejects_live_event" });
      }

      // Idempotency guard
      const { error: dupErr } = await admin.from("stripe_webhook_events").insert({
        event_id: event.id,
        event_type: event.type,
        livemode: Boolean(event.livemode),
      });
      if (dupErr) {
        if (dupErr.code === "23505") return json(200, { received: true, duplicate: true });
        throw dupErr;
      }

      const stripeKey = resolveStripeKey(req, cfg);
      const obj = event.data?.object;

      if (
        ["checkout.session.completed", "checkout.session.async_payment_succeeded", "checkout.session.expired", "checkout.session.async_payment_failed"].includes(
          event.type,
        ) &&
        obj?.id
      ) {
        if (stripeKey) {
          await verifyAndFulfillSession(stripeKey, obj.id, cfg);
        } else if (event.type === "checkout.session.expired" || event.type === "checkout.session.async_payment_failed") {
          await admin.from("billing_orders").update({
            status: event.type === "checkout.session.expired" ? "expired" : "failed",
            updated_at: new Date().toISOString(),
          }).eq("stripe_session_id", obj.id);
        }
      } else if (["charge.refunded", "refund.created", "refund.updated"].includes(event.type)) {
        const piId = typeof obj?.payment_intent === "string" ? obj.payment_intent : obj?.payment_intent?.id;
        if (piId) {
          const { data: ord } = await admin.from("billing_orders").select("id, user_id").eq("stripe_payment_intent_id", piId).maybeSingle();
          if (ord) {
            const nowIso = new Date().toISOString();
            await admin.from("billing_orders").update({ status: "refunded", refunded_at: nowIso, updated_at: nowIso }).eq("id", ord.id);
            await admin.from("entitlements").update({ status: "revoked", revoked_at: nowIso })
              .eq("user_id", ord.user_id).eq("course_id", SOCIAL_COURSE).eq("order_id", ord.id);
          }
        }
      }

      return json(200, { received: true });
    }

    // 4. Current User + Entitlements (/me)
    if (method === "GET" && route === "/me") {
      const user = await requireUser(req);
      const openAccess = isOpenAccess(cfg);
      let stripeReady = false;
      try {
        stripeReady = Boolean(resolveStripeKey(req, cfg));
      } catch {
        stripeReady = false;
      }
      const offer = {
        courseId: SOCIAL_COURSE,
        amountJpy: Number(cfg.ARTICO_SOCIAL_FLUENCY_AMOUNT_JPY || "11800"),
        currency: "jpy",
        taxBehavior: "exclusive",
        checkoutEnabled: openAccess ? false : stripeReady,
        sandbox: cfg.ARTICO_SANDBOX_ONLY !== "0",
      };
      if (!user) {
        return json(200, {
          user: null,
          openAccess,
          entitlements: openAccess ? [SOCIAL_COURSE, APPLICATION_COURSE] : [],
          socialFluencyStatus: openAccess ? "free" : "signed_out",
          applicationStatus: openAccess ? "free" : "signed_out",
          offer,
        });
      }

      const [ents, orderRes, profileRes] = await Promise.all([
        getActiveEntitlements(user.id),
        admin
          .from("billing_orders")
          .select("status, stripe_session_id, return_to")
          .eq("user_id", user.id)
          .eq("course_id", SOCIAL_COURSE)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle(),
        admin.from("profiles").select("display_name, avatar_url, auth_method").eq("id", user.id).maybeSingle(),
      ]);

      const sfEnt = ents.find((e) => e.course_id === SOCIAL_COURSE);
      const appEnt = ents.find((e) => e.course_id === APPLICATION_COURSE);
      const latestOrder = orderRes.data;

      let socialFluencyStatus = openAccess ? "free" : "unpaid";
      if (sfEnt) {
        socialFluencyStatus = sfEnt.source === "stripe_purchase" ? "paid" : "beta";
      } else if (!openAccess && latestOrder?.status === "checkout_open") {
        socialFluencyStatus = "unpaid";
      }

      const isAdmin =
        user.app_metadata?.role === "admin" ||
        ents.some((e) => e.source === "admin_grant");
      const isBeta =
        !isAdmin &&
        ents.some((e) => e.source === "beta_invite" || e.source === "beta_grant");
      const badge = isAdmin ? "admin" : isBeta ? "beta" : null;
      const effectiveEntitlements = openAccess
        ? Array.from(new Set([...ents.map((e) => e.course_id), SOCIAL_COURSE, APPLICATION_COURSE]))
        : ents.map((e) => e.course_id);

      return json(200, {
        user: {
          id: user.id,
          email: user.email ?? "",
          name: profileRes.data?.display_name || user.user_metadata?.full_name || user.user_metadata?.name || "",
          avatar: profileRes.data?.avatar_url || user.user_metadata?.avatar_url || user.user_metadata?.picture || "",
          provider: profileRes.data?.auth_method || user.app_metadata?.provider || "email",
          badge,
        },
        accountBadge: badge,
        openAccess,
        entitlements: effectiveEntitlements,
        socialFluencyStatus,
        applicationStatus: appEnt ? "beta" : (openAccess ? "free" : "locked"),
        offer,
      });
    }

    // 5. Email + Password Sign-In (for invited or registered learners)
    if (method === "POST" && route === "/auth/email-login") {
      if (!isInternalAuthorized(req, cfg)) return json(403, { error: "forbidden" });
      const body = await req.json().catch(() => ({}));
      const email = String(body?.email || "").trim().toLowerCase();
      const password = String(body?.password || "");
      if (!email || !password) return json(400, { error: "email_and_password_required" });

      const authRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const authData = await authRes.json().catch(() => ({}));
      if (!authRes.ok || !authData?.access_token) {
        const msg = String(authData?.msg || authData?.error_description || authData?.error || "").toLowerCase();
        if (msg.includes("email not confirmed")) {
          return json(403, { error: "email_not_confirmed" });
        }
        return json(401, { error: "invalid_credentials" });
      }
      return json(200, {
        access_token: authData.access_token,
        refresh_token: authData.refresh_token,
        expires_in: authData.expires_in,
      });
    }

    // 5b. Public Email + Password Sign-Up
    if (method === "POST" && route === "/auth/email-signup") {
      if (!isInternalAuthorized(req, cfg)) return json(403, { error: "forbidden" });
      const body = await req.json().catch(() => ({}));
      const email = String(body?.email || "").trim().toLowerCase();
      const password = String(body?.password || "");
      const name = String(body?.name || "").trim().slice(0, 80);
      const origin = isValidAppOrigin(body?.origin) ? String(body.origin).replace(/\/$/, "") : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
        return json(400, { error: "invalid_email" });
      }
      if (password.length < 8 || password.length > 128) {
        return json(400, { error: "weak_password" });
      }

      const signupPayload: Record<string, unknown> = {
        email,
        password,
        data: name ? { full_name: name, name } : {},
      };
      const signupUrl = origin
        ? `${SUPABASE_URL}/auth/v1/signup?redirect_to=${encodeURIComponent(`${origin}/#/home`)}`
        : `${SUPABASE_URL}/auth/v1/signup`;
      const authRes = await fetch(signupUrl, {
        method: "POST",
        headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify(signupPayload),
      });
      const authData = await authRes.json().catch(() => ({}));
      if (!authRes.ok) {
        const code = String(authData?.error_code || authData?.code || "").toLowerCase();
        const msg = String(authData?.msg || authData?.error_description || authData?.error || "").toLowerCase();
        if (code.includes("user_already_exists") || msg.includes("already registered")) {
          return json(409, { error: "email_already_registered" });
        }
        if (code.includes("weak_password") || msg.includes("password")) {
          return json(400, { error: "weak_password" });
        }
        if (authRes.status === 429) return json(429, { error: "rate_limited" });
        return json(400, { error: "signup_failed" });
      }

      // Supabase returns empty `identities` when email confirmation is enabled and the email already exists.
      const userObj = authData?.user ?? (authData?.id ? authData : null);
      if (Array.isArray(userObj?.identities) && userObj.identities.length === 0) {
        return json(409, { error: "email_already_registered" });
      }

      if (userObj?.id) {
        try {
          await admin.from("profiles").upsert(
            {
              id: userObj.id,
              display_name: name || email.split("@")[0].slice(0, 60),
              auth_method: "email",
            },
            { onConflict: "id" },
          );
        } catch {
          // Best-effort profile seed; /me falls back cleanly to auth metadata.
        }
      }

      if (authData?.access_token) {
        return json(200, {
          access_token: authData.access_token,
          refresh_token: authData.refresh_token,
          expires_in: authData.expires_in,
          needsEmailConfirmation: false,
        });
      }
      return json(200, { ok: true, needsEmailConfirmation: true });
    }

    // 5c. Password Reset Request (non-enumerating)
    if (method === "POST" && route === "/auth/password-reset") {
      if (!isInternalAuthorized(req, cfg)) return json(403, { error: "forbidden" });
      const body = await req.json().catch(() => ({}));
      const email = String(body?.email || "").trim().toLowerCase();
      const origin = isValidAppOrigin(body?.origin) ? String(body.origin).replace(/\/$/, "") : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
        return json(400, { error: "invalid_email" });
      }
      const recoverUrl = origin
        ? `${SUPABASE_URL}/auth/v1/recover?redirect_to=${encodeURIComponent(`${origin}/#/account`)}`
        : `${SUPABASE_URL}/auth/v1/recover`;
      await fetch(recoverUrl, {
        method: "POST",
        headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }).catch(() => {});
      return json(200, { ok: true });
    }

    // 5d. Self-Service Account Deletion (App Store 5.1.1(v) & privacy compliance)
    if ((method === "DELETE" && route === "/account") || (method === "POST" && route === "/account/delete")) {
      const user = await requireUser(req);
      if (!user) return json(401, { error: "unauthorized" });
      const body = await req.json().catch(() => ({}));
      if (body?.confirm !== "DELETE") {
        return json(400, { error: "confirmation_required" });
      }
      try { await admin.from("learner_progress").delete().eq("user_id", user.id); } catch { /* ignore */ }
      try { await admin.from("entitlements").delete().eq("user_id", user.id); } catch { /* ignore */ }
      try { await admin.from("profiles").delete().eq("id", user.id); } catch { /* ignore */ }
      const { error: delErr } = await admin.auth.admin.deleteUser(user.id);
      if (delErr) {
        console.error("[artico-api] deleteUser failed:", delErr.message);
        return json(500, { error: "account_delete_failed" });
      }
      return json(200, { ok: true });
    }

    // 6. Cloud Learner Progress Sync
    if (route === "/progress" && (method === "GET" || method === "PUT")) {
      const user = await requireUser(req);
      if (!user) return json(401, { error: "unauthorized" });
      if (method === "GET") {
        const { data } = await admin
          .from("learner_progress")
          .select("learning, preferences, social_store, updated_at")
          .eq("user_id", user.id)
          .maybeSingle();
        return json(200, { progress: data ?? null });
      }
      const raw = await req.text();
      if (raw.length > 524_288) return json(413, { error: "progress_too_large" });
      const body = JSON.parse(raw);
      const learning = body?.learning && typeof body.learning === "object" ? body.learning : {};
      const preferences = body?.preferences && typeof body.preferences === "object" ? body.preferences : {};
      const social_store = body?.socialStore && typeof body.socialStore === "object" ? body.socialStore : {};
      const nowIso = new Date().toISOString();
      const { error } = await admin.from("learner_progress").upsert({
        user_id: user.id,
        learning,
        preferences,
        social_store,
        updated_at: nowIso,
      });
      if (error) return json(500, { error: "progress_save_failed" });
      return json(200, { ok: true, updatedAt: nowIso });
    }

    // 6b. Admin-Authorized Cache Reset
    if (method === "POST" && route === "/admin/clear-cache") {
      if (!isAdminAuthorized(req, cfg)) return json(403, { error: "admin_unauthorized" });
      inkTimingsCache = null;
      offsetCache.clear();
      packUrlCache.clear();
      audioIndexCache.clear();
      configCache = null;
      return json(200, { ok: true });
    }

    // 7. Single-Use Instagram Beta Invites (No upfront email!)
    if (method === "POST" && route === "/invites/create") {
      if (!isAdminAuthorized(req, cfg)) return json(403, { error: "admin_unauthorized" });
      const body = await req.json().catch(() => ({}));
      const label = String(body?.label || body?.note || "").slice(0, 120);
      const allowedCourses = new Set([SOCIAL_COURSE, APPLICATION_COURSE]);
      const rawInput = Array.isArray(body?.courses) ? body.courses : body?.grantCourses;
      const rawCourses = Array.isArray(rawInput) && rawInput.length > 0 ? rawInput : [SOCIAL_COURSE];
      const grantedCourses = rawCourses.filter((c: unknown) => typeof c === "string" && allowedCourses.has(c));
      if (grantedCourses.length === 0) return json(400, { error: "invalid_courses" });
      const days = Math.min(90, Math.max(1, Number(body?.expiresInDays || 14)));
      const expiresAt = new Date(Date.now() + days * 86400_000).toISOString();
      const token = randomToken(24);
      const tokenHash = await sha256Hex(token);

      const { data, error } = await admin
        .from("beta_invites")
        .insert({
          token_hash: tokenHash,
          label,
          granted_courses: grantedCourses,
          max_uses: 1,
          expires_at: expiresAt,
        })
        .select("id, granted_courses, expires_at")
        .single();
      if (error) return json(500, { error: "invite_create_failed" });
      return json(201, {
        id: data.id,
        token,
        path: `#/invite/${token}`,
        grantedCourses: data.granted_courses,
        expiresAt: data.expires_at,
      });
    }

    if (method === "GET" && route === "/invites/preview") {
      const token = (url.searchParams.get("token") || "").trim();
      if (!token || token.length < 16 || token.length > 128) {
        return json(200, { valid: false, reason: "invalid" });
      }
      const hash = await sha256Hex(token);
      const { data } = await admin
        .from("beta_invites")
        .select("granted_courses, max_uses, use_count, expires_at, revoked_at")
        .eq("token_hash", hash)
        .maybeSingle();
      if (!data) return json(200, { valid: false, reason: "invalid" });
      if (data.revoked_at) return json(200, { valid: false, reason: "revoked" });
      if (data.use_count >= data.max_uses) return json(200, { valid: false, reason: "used" });
      if (data.expires_at && new Date(data.expires_at).getTime() <= Date.now()) {
        return json(200, { valid: false, reason: "expired" });
      }
      return json(200, { valid: true, courses: data.granted_courses });
    }

    if (method === "POST" && route === "/invites/start") {
      const body = await req.json().catch(() => ({}));
      const token = String(body?.token || "").trim();
      const email = String(body?.email || "").trim().toLowerCase();
      if (!token || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return json(400, { error: "invalid_email_or_token" });
      }
      const hash = await sha256Hex(token);
      const { data: inv } = await admin
        .from("beta_invites")
        .select("id, max_uses, use_count, expires_at, revoked_at")
        .eq("token_hash", hash)
        .maybeSingle();
      if (!inv || inv.revoked_at || inv.use_count >= inv.max_uses || (inv.expires_at && new Date(inv.expires_at).getTime() <= Date.now())) {
        return json(409, { error: "invite_unavailable" });
      }

      // Send 6-digit email verification code via Supabase Auth OTP
      const otpRes = await fetch(`${SUPABASE_URL}/auth/v1/otp`, {
        method: "POST",
        headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email, create_user: true }),
      });
      if (!otpRes.ok) {
        const err = await otpRes.json().catch(() => ({}));
        return json(400, { error: err?.msg || "otp_send_failed" });
      }
      return json(200, { ok: true, step: "verify_code" });
    }

    if (method === "POST" && route === "/invites/complete") {
      if (!isInternalAuthorized(req, cfg)) return json(403, { error: "forbidden" });
      const body = await req.json().catch(() => ({}));
      const token = String(body?.token || "").trim();
      const email = String(body?.email || "").trim().toLowerCase();
      const code = String(body?.code || "").trim();
      const password = String(body?.password || "");
      if (!token || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(400, { error: "invalid_email_or_token" });
      if (!/^\d{6,8}$/.test(code)) return json(400, { error: "invalid_verification_code" });
      if (password.length < 8 || password.length > 128) return json(400, { error: "password_too_short" });

      // 1. Verify email OTP with Supabase Auth
      const verifyRes = await fetch(`${SUPABASE_URL}/auth/v1/verify`, {
        method: "POST",
        headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email, token: code, type: "email" }),
      });
      const verified = await verifyRes.json().catch(() => ({}));
      const userId = verified?.user?.id;
      if (!verifyRes.ok || !userId) {
        return json(400, { error: "code_verification_failed" });
      }

      // 2. Atomically redeem single-use invite & grant entitlements BEFORE finalizing password
      const hash = await sha256Hex(token);
      const { data: redeemed, error: redeemErr } = await admin.rpc("redeem_beta_invite", {
        p_token_hash: hash,
        p_user_id: userId,
        p_email: email,
      });
      if (redeemErr || !Array.isArray(redeemed) || redeemed.length === 0) {
        return json(409, { error: "invite_already_used" });
      }

      // 3. Set user password so they can sign in later via Continue with email (without Google)
      const { error: pwErr } = await admin.auth.admin.updateUserById(userId, {
        password,
        email_confirm: true,
      });
      if (pwErr) return json(500, { error: "password_setup_failed" });

      await admin.from("profiles").upsert({
        id: userId,
        email,
        auth_method: "email",
        updated_at: new Date().toISOString(),
      });

      // 4. Issue fresh password session so learner enters logged in immediately
      const loginRes = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const loginData = await loginRes.json().catch(() => ({}));
      return json(200, {
        ok: true,
        grantedCourses: redeemed[0].granted_courses,
        access_token: loginData.access_token || verified.access_token,
        refresh_token: loginData.refresh_token || verified.refresh_token,
        expires_in: loginData.expires_in || verified.expires_in || 3600,
      });
    }

    // 8. Stripe Sandbox Checkout Create / Verify / Cancel
    if (method === "POST" && route === "/checkout/create") {
      if (!isInternalAuthorized(req, cfg)) return json(403, { error: "forbidden" });
      const user = await requireUser(req);
      if (!user) return json(401, { error: "unauthorized" });

      const stripeKey = resolveStripeKey(req, cfg);
      if (!stripeKey) return json(503, { error: "sandbox_checkout_not_configured" });

      const body = await req.json().catch(() => ({}));
      if (body?.courseId !== SOCIAL_COURSE) return json(404, { error: "unknown_course" });
      const returnTo = isValidReturnHash(body?.returnTo) ? body.returnTo : "#/lesson/02/study";
      const origin = body?.origin;
      if (!isValidAppOrigin(origin)) return json(400, { error: "invalid_origin" });

      const ents = await getActiveEntitlements(user.id);
      if (hasCourseAccess(ents, SOCIAL_COURSE)) {
        return json(200, { status: "already_entitled", returnTo });
      }

      const priceId = cfg.ARTICO_SOCIAL_FLUENCY_PRICE_ID;
      const amountJpy = Number(cfg.ARTICO_SOCIAL_FLUENCY_AMOUNT_JPY || "11800");
      const price = await stripeRequest(stripeKey, "GET", `/prices/${encodeURIComponent(priceId)}`);
      if (
        price.id !== priceId ||
        !price.active ||
        price.type !== "one_time" ||
        price.livemode !== false ||
        price.currency !== "jpy" ||
        price.unit_amount !== amountJpy
      ) {
        return json(503, { error: "sandbox_price_mismatch" });
      }

      const expiresAtSec = Math.floor(Date.now() / 1000) + 3600;
      const { data: order, error: insErr } = await admin
        .from("billing_orders")
        .insert({
          user_id: user.id,
          course_id: SOCIAL_COURSE,
          status: "pending",
          price_id: priceId,
          currency: "jpy",
          unit_amount: amountJpy,
          return_to: returnTo,
          livemode: false,
          expires_at: new Date(expiresAtSec * 1000).toISOString(),
        })
        .select("*")
        .single();
      if (insErr || !order) return json(500, { error: "order_create_failed" });

      const params: Record<string, string> = {
        mode: "payment",
        "line_items[0][price]": priceId,
        "line_items[0][quantity]": "1",
        client_reference_id: order.id,
        "metadata[order_id]": order.id,
        "metadata[user_id]": user.id,
        "metadata[course_id]": SOCIAL_COURSE,
        "payment_intent_data[metadata][order_id]": order.id,
        "payment_intent_data[metadata][user_id]": user.id,
        "payment_intent_data[metadata][course_id]": SOCIAL_COURSE,
        expires_at: String(expiresAtSec),
        success_url: `${origin}/api/artico/checkout/return?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/api/artico/checkout/cancel?order_id=${encodeURIComponent(order.id)}`,
      };
      if (user.email) params.customer_email = user.email;

      const session = await stripeRequest(stripeKey, "POST", "/checkout/sessions", params, `artico_order_${order.id}`);
      await admin.from("billing_orders").update({
        stripe_session_id: session.id,
        status: "checkout_open",
        updated_at: new Date().toISOString(),
      }).eq("id", order.id);

      return json(200, { status: "checkout", url: session.url, orderId: order.id });
    }

    if (method === "POST" && route === "/checkout/verify") {
      if (!isInternalAuthorized(req, cfg)) return json(403, { error: "forbidden" });
      const user = await requireUser(req);
      if (!user) return json(401, { error: "unauthorized" });
      const stripeKey = resolveStripeKey(req, cfg);
      if (!stripeKey) return json(503, { error: "sandbox_checkout_not_configured" });

      const body = await req.json().catch(() => ({}));
      const sessionId = String(body?.sessionId || "").trim();
      const result = await verifyAndFulfillSession(stripeKey, sessionId, cfg, user.id);
      return json(200, result);
    }

    if (method === "POST" && route === "/checkout/cancel") {
      if (!isInternalAuthorized(req, cfg)) return json(403, { error: "forbidden" });
      const user = await requireUser(req);
      if (!user) return json(401, { error: "unauthorized" });
      const body = await req.json().catch(() => ({}));
      const orderId = String(body?.orderId || "").trim();
      if (!/^[0-9a-f-]{36}$/i.test(orderId)) return json(200, { returnTo: "#/courses?social" });
      const { data: order } = await admin
        .from("billing_orders")
        .select("return_to")
        .eq("id", orderId)
        .eq("user_id", user.id)
        .maybeSingle();
      return json(200, { returnTo: order?.return_to || "#/courses?social" });
    }

    // 9. Server-Hosted Course Content & Media (Open to all via BFF when ARTICO_OPEN_ACCESS !== '0')
    if (method === "GET" && route.startsWith("/content/")) {
      const openAccess = isOpenAccess(cfg);
      let ents: Array<{ course_id: string; source: string; status: string }> = [];
      if (openAccess) {
        if (!isInternalAuthorized(req, cfg)) {
          const user = await requireUser(req);
          if (!user) return json(401, { error: "sign_in_required" });
        }
      } else {
        const user = await requireUser(req);
        if (!user) return json(401, { error: "sign_in_required" });
        ents = await getActiveEntitlements(user.id);
      }

      const sfLessonMatch = /^\/content\/sf\/lesson\/(\d{1,3})$/.exec(route);
      if (sfLessonMatch) {
        const num = Number(sfLessonMatch[1]);
        if (num < 2 || num > 145) return json(404, { error: "invalid_lesson" });
        if (!openAccess && !hasCourseAccess(ents, SOCIAL_COURSE)) return json(403, { error: "course_locked", courseId: SOCIAL_COURSE });
        const [lesson, nuanceRes] = await Promise.all([
          downloadPrivateJson<Record<string, unknown>>(`sf/lessons/lesson-${num}.json`),
          admin
            .from("lesson_turn_nuance")
            .select("turn_id, nuance")
            .eq("lesson_number", num),
        ]);
        if (!lesson) return json(404, { error: "lesson_not_found" });
        if (!nuanceRes.error && Array.isArray(nuanceRes.data) && nuanceRes.data.length > 0) {
          const nuanceByTurn = new Map<string, unknown>();
          for (const row of nuanceRes.data as Array<{ turn_id: string; nuance: unknown }>) {
            nuanceByTurn.set(row.turn_id, row.nuance);
          }
          const sections = Array.isArray(lesson.sections) ? lesson.sections : [];
          for (const sec of sections as Array<{ blocks?: Array<{ kind?: string; turns?: Array<{ id?: string; nuance?: unknown }> }> }>) {
            for (const blk of sec.blocks ?? []) {
              if (blk.kind === "conversation" && Array.isArray(blk.turns)) {
                for (const turn of blk.turns) {
                  if (turn.id && nuanceByTurn.has(turn.id)) {
                    turn.nuance = nuanceByTurn.get(turn.id);
                  }
                }
              }
            }
          }
        }
        return json(200, lesson);
      }

      const audioIdxMatch = /^\/content\/audio-index\/((?:lesson-\d{3}|vocab-\d{2}))$/.exec(route);
      if (audioIdxMatch) {
        const group = audioIdxMatch[1];
        if (!openAccess && !hasCourseAccess(ents, SOCIAL_COURSE)) return json(403, { error: "course_locked", courseId: SOCIAL_COURSE });
        const idx = await getAudioIndex(group);
        if (!idx) return json(404, { error: "index_not_found" });
        return json(200, idx);
      }

      const timingMatch = /^\/content\/ink-timing\/([a-zA-Z0-9_-]{2,64})$/.exec(route);
      if (timingMatch) {
        if (!openAccess && !hasCourseAccess(ents, SOCIAL_COURSE)) return json(403, { error: "course_locked", courseId: SOCIAL_COURSE });
        const now = Date.now();
        if (!inkTimingsCache || inkTimingsCache.until <= now) {
          const all = await downloadPrivateJson<Record<string, unknown>>("ink/timings.json");
          if (all) inkTimingsCache = { data: all, until: now + 600_000 };
        }
        const timing = inkTimingsCache?.data?.[timingMatch[1]];
        if (!timing) return json(404, { error: "timing_not_found" });
        return json(200, timing);
      }

      return json(404, { error: "not_found" });
    }

    if (method === "GET" && route.startsWith("/media/")) {
      const openAccess = isOpenAccess(cfg);
      let ents: Array<{ course_id: string; source: string; status: string }> = [];
      if (openAccess) {
        if (!isInternalAuthorized(req, cfg)) {
          const user = await requireUser(req);
          if (!user) return json(401, { error: "sign_in_required" });
        }
      } else {
        const user = await requireUser(req);
        if (!user) return json(401, { error: "sign_in_required" });
        ents = await getActiveEntitlements(user.id);
      }

      // One-shot packed scene bundle: fetches all turns of a conversation in a single
      // binary response ([u32be headerLen][UTF-8 JSON header][raw MP3 slices])
      // so the Web Audio seamless scene player stitches turns with zero per-turn network hops.
      const sceneMatch = /^\/media\/scene\/(lesson-\d{3})\/(l\d+-conv-\d+)$/.exec(route);
      if (sceneMatch) {
        if (!openAccess && !hasCourseAccess(ents, SOCIAL_COURSE)) return json(403, { error: "course_locked", courseId: SOCIAL_COURSE });
        const [, group, sceneId] = sceneMatch;
        const [idx, offsets, packUrl] = await Promise.all([
          getAudioIndex(group),
          getPackOffsets(group),
          getPackSignedUrl(group),
        ]);
        const lines = idx?.scenes?.[sceneId]?.lines;
        if (!idx?.clips || !Array.isArray(lines) || lines.length === 0 || !offsets || !packUrl) {
          return json(404, { error: "scene_not_found" });
        }
        const entries: Array<{ id: string; asset: string; seconds: number; span: [number, number] }> = [];
        for (const turnId of lines) {
          const clip = idx.clips[turnId];
          if (!Array.isArray(clip)) continue;
          const [, asset, seconds] = clip;
          const span = typeof asset === "string" ? offsets[asset] : undefined;
          if (!span) continue;
          entries.push({ id: turnId, asset, seconds: Number(seconds) || 0, span });
        }
        if (entries.length === 0) return json(404, { error: "scene_clips_not_found" });

        const slices = await Promise.all(
          entries.map(async (item) => {
            const [offset, length] = item.span;
            const rangeRes = await fetch(packUrl, {
              headers: { Range: `bytes=${offset}-${offset + length - 1}` },
            });
            if (!rangeRes.ok && rangeRes.status !== 206) {
              throw Object.assign(new Error("storage_read_failed"), { status: 502 });
            }
            return new Uint8Array(await rangeRes.arrayBuffer());
          }),
        );

        const headerMeta = {
          turns: entries.map((item, i) => ({
            id: item.id,
            asset: item.asset,
            seconds: item.seconds,
            byteLength: slices[i]!.byteLength,
          })),
        };
        const headerBytes = new TextEncoder().encode(JSON.stringify(headerMeta));
        const totalAudioBytes = slices.reduce((sum, s) => sum + s.byteLength, 0);
        const out = new Uint8Array(4 + headerBytes.byteLength + totalAudioBytes);
        new DataView(out.buffer).setUint32(0, headerBytes.byteLength, false);
        out.set(headerBytes, 4);
        let cursor = 4 + headerBytes.byteLength;
        for (const s of slices) {
          out.set(s, cursor);
          cursor += s.byteLength;
        }
        return new Response(out, {
          status: 200,
          headers: {
            "Content-Type": "application/octet-stream",
            "Content-Length": String(out.byteLength),
            "Cache-Control": "private, max-age=3600",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }

      // Byte-range stream for packed Social Fluency & Vocabulary MP3s
      const clipMatch = /^\/media\/clip\/((?:lesson-\d{3}|vocab-\d{2}))\/clips\/([a-f0-9]{2})\/([a-f0-9]{24}-[a-f0-9]{12}\.mp3)$/.exec(route);
      if (clipMatch) {
        if (!openAccess && !hasCourseAccess(ents, SOCIAL_COURSE)) return json(403, { error: "course_locked", courseId: SOCIAL_COURSE });
        const [, group, sub, file] = clipMatch;
        const rel = `clips/${sub}/${file}`;
        const [offsets, packUrl] = await Promise.all([getPackOffsets(group), getPackSignedUrl(group)]);
        const span = offsets?.[rel];
        if (!span || !packUrl) return json(404, { error: "clip_not_found" });
        const [offset, length] = span;
        const rangeRes = await fetch(packUrl, {
          headers: { Range: `bytes=${offset}-${offset + length - 1}` },
        });
        if (!rangeRes.ok && rangeRes.status !== 206) return json(502, { error: "storage_read_failed" });
        const bytes = await rangeRes.arrayBuffer();
        return new Response(bytes, {
          status: 200,
          headers: {
            "Content-Type": "audio/mpeg",
            "Content-Length": String(bytes.byteLength),
            "Cache-Control": "private, max-age=3600",
            "X-Content-Type-Options": "nosniff",
          },
        });
      }

      // Application Layer audio (open in free-access mode; gated by 'application' entitlement otherwise)
      const appMediaMatch = /^\/media\/app\/(audio\/(?:ielts|toeic)\/[a-zA-Z0-9._/-]+)$/.exec(route);
      if (appMediaMatch) {
        if (!openAccess && !hasCourseAccess(ents, APPLICATION_COURSE)) {
          return json(403, { error: "course_locked", courseId: APPLICATION_COURSE });
        }
        const safePath = appMediaMatch[1];
        if (safePath.includes("..")) return json(400, { error: "invalid_path" });
        const { data, error } = await admin.storage
          .from(PRIVATE_BUCKET)
          .createSignedUrl(`app-media/${safePath}`, 90);
        if (error || !data?.signedUrl) return json(404, { error: "media_not_found" });
        return new Response(null, {
          status: 302,
          headers: { Location: data.signedUrl, "Cache-Control": "private, no-store" },
        });
      }

      return json(404, { error: "not_found" });
    }

    return json(404, { error: "not_found" });
  } catch (err) {
    const status = typeof (err as { status?: number })?.status === "number" ? (err as { status: number }).status : 500;
    const message = err instanceof Error ? err.message : "internal_error";
    console.error("[artico-api]", status, message);
    return json(status, { error: message });
  }
});
