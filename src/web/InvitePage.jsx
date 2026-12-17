import { useEffect, useState } from 'react'
import { useLanguage } from './Language'
import './course-access.css'

const COURSE_LABELS = {
  'social-fluency': 'Social Fluency (all 145 chapters + 78 Vocabulary lessons)',
  application: 'Application Layer courses',
}

export default function InvitePage({ token }) {
  const { activeLanguage } = useLanguage()
  const [checking, setChecking] = useState(true)
  const [preview, setPreview] = useState(null)
  const [step, setStep] = useState('email') // 'email' | 'verify' | 'done'
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setChecking(true)
    fetch(`/api/artico/invites/preview?token=${encodeURIComponent(token || '')}`, { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((data) => {
        if (active) setPreview(data)
      })
      .catch(() => {
        if (active) setPreview({ valid: false, reason: 'error' })
      })
      .finally(() => {
        if (active) setChecking(false)
      })
    return () => { active = false }
  }, [token])

  async function sendCode(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await fetch('/api/artico/invites/start', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, email: email.trim() }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.error === 'invite_unavailable'
          ? 'This invite link is no longer available.'
          : 'Could not send verification code. Please check your email and try again.')
        setBusy(false)
        return
      }
      setStep('verify')
    } catch {
      setError('Network error while sending verification code.')
    } finally {
      setBusy(false)
    }
  }

  async function completeInvite(e) {
    e.preventDefault()
    setError('')
    if (password.length < 8) {
      setError('Please choose a password with at least 8 characters.')
      return
    }
    setBusy(true)
    try {
      const res = await fetch('/api/artico/invites/complete', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token,
          email: email.trim(),
          code: code.trim(),
          password,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (data.error === 'code_verification_failed') setError('Invalid or expired verification code. Please double-check your inbox.')
        else if (data.error === 'invite_already_used') setError('This single-use invite link has already been redeemed.')
        else setError('Could not activate your account. Please try again.')
        setBusy(false)
        return
      }
      setStep('done')
      window.location.replace('/#/courses?social')
      window.location.reload()
    } catch {
      setError('Network error while activating account.')
      setBusy(false)
    }
  }

  const invalidReason = {
    used: 'This one-use invite link has already been claimed. If that was you, sign in with your email and password.',
    expired: 'This invite link has expired. Ask for a fresh link.',
    revoked: 'This invite link is no longer active.',
    invalid: 'This invite link is invalid.',
    error: 'Could not verify this invite link right now.',
  }[preview?.reason || 'invalid']

  return (
    <main className="ac-invite-wrap" lang={activeLanguage}>
      <section className="ac-invite-card">
        <p className="ac-modal-wordmark">
          artico<span className="artico-wordmark-dot" aria-hidden="true">.</span>
        </p>
        <h1 className="ac-modal-title">Invited learner access</h1>

        {checking ? (
          <p className="ac-modal-sub" role="status">Checking your invite link…</p>
        ) : !preview?.valid ? (
          <>
            <p className="ac-error" role="alert">{invalidReason}</p>
            <a className="ac-back-to-course" href="#/landing">← Return to artico</a>
          </>
        ) : step === 'email' ? (
          <>
            <p className="ac-modal-sub">
              This one-use link unlocks{' '}
              <strong>
                {(preview.courses || ['social-fluency']).map((c) => COURSE_LABELS[c] || c).join(' + ')}
              </strong>{' '}
              with no payment required. Enter your email to verify your account and set a password.
            </p>
            <form className="ac-email-form" onSubmit={sendCode}>
              <div className="ac-field">
                <label htmlFor="ac-invite-email">Your email address</label>
                <input
                  id="ac-invite-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoFocus
                />
              </div>
              {error && <p className="ac-error" role="alert">{error}</p>}
              <button type="submit" className="ac-primary-btn" disabled={busy}>
                {busy ? 'Sending code…' : 'Send verification code'}
              </button>
            </form>
          </>
        ) : step === 'verify' ? (
          <>
            <p className="ac-modal-sub">
              We sent a 6-digit verification code to <strong>{email}</strong>. Enter the code and choose a password so you can sign in anytime without Google.
            </p>
            <form className="ac-email-form" onSubmit={completeInvite}>
              <div className="ac-field">
                <label htmlFor="ac-invite-code">Verification code</label>
                <input
                  id="ac-invite-code"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  required
                  placeholder="123456"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="ac-field">
                <label htmlFor="ac-invite-pw">Choose a password (8+ characters)</label>
                <input
                  id="ac-invite-pw"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              {error && <p className="ac-error" role="alert">{error}</p>}
              <button type="submit" className="ac-primary-btn" disabled={busy}>
                {busy ? 'Activating access…' : 'Verify email & unlock access'}
              </button>
              <button
                type="button"
                className="ac-tour-btn"
                disabled={busy}
                onClick={() => {
                  setError('')
                  setStep('email')
                }}
              >
                Use a different email
              </button>
            </form>
          </>
        ) : (
          <p className="ac-notice" role="status">Access unlocked! Redirecting to your courses…</p>
        )}
      </section>
    </main>
  )
}
