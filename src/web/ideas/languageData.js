// Structured data for Artico Ideas & Expression:
// 1. CLEAR_THOUGHT_FUNCTIONS (12 functional General American modules)
// 2. CONCEPTUAL_DISTINCTIONS (16 high-value conceptual pairs)
// 3. INCUBATOR_STAGES (10 optional non-linear Ideas Lab stages) + INCUBATOR_WORKED_EXAMPLE
// 4. IDEA_STARTER_SEEDS (8 cross-domain idea seeds)
// 5. SPOKEN_SCAFFOLDS (5 lightweight live-speech scaffolds)
// 6. GALEF_BIAS_TESTS (5 Scout Mindset bias-checking thought experiments)
// 7. DISAGREEMENT_LAYERS (4-way anatomy of disagreement)
// 8. LANGUAGE_FRICTION_DRILLS (8 interactive live-friction & misuse-trap scenarios)

export const CLEAR_THOUGHT_FUNCTIONS = [
  {
    id: 'fn-01',
    num: 1,
    title: 'Making Sharp Conceptual Distinctions',
    titleJa: '鋭い概念的区別をつける',
    cognitiveJob:
      'Prevents an argument from stalling over a single overloaded word by splitting two frequently conflated concepts along an explicit operational axis before reasoning further.',
    cognitiveJobJa:
      '多義的な一語に議論が詰まるのを防ぐため、混同されやすい二つの概念を明確な判断軸で切り分けてから思考を進めます。',
    registers: {
      conversational: [
        "I think we're mixing up two different things here: X is about..., while Y is about...",
        "Wait, let's separate X from Y for a second - they look similar on the surface, but...",
      ],
      analytical: [
        'There is a crucial difference between X and Y: X describes..., whereas Y requires...',
        'Conflating X with Y obscures the real issue, because X operates at the level of..., while Y...',
      ],
      crisp: [
        "X isn't Y. X measures..., Y drives...",
        'Two distinct problems: X (a pricing issue) and Y (a distribution issue).',
      ],
    },
    grammarAndProsody: [
      'Use parallel grammatical structures after "between X and Y" (noun + noun, or gerund + gerund, such as "between being skeptical and being cynical").',
      'In spoken General American English, place primary contrastive pitch stress on the two contrasted terms ("PRIvacy isn\'t SEcrecy") and pause briefly (0.3-0.5s) at the colon or pivot ("whereas" / "while") so the listener registers the split.',
    ],
    examples: {
      spoken: {
        context: 'Team Review',
        text: "Wait, let's separate an explanation from an excuse for a second. Tracing the outage to our outdated staging environment doesn't let anyone off the hook - it just tells us what to fix Monday morning.",
      },
      written: {
        context: 'Analytical Memo',
        text: 'There is a crucial difference between efficiency and resilience: cutting backup suppliers improves unit cost during calm quarters, whereas maintaining a second regional vendor protects continuity when a port shuts down.',
      },
    },
    misuseTrap: {
      name: 'Pedantic Hair-Splitting',
      example: 'There is a crucial difference between "fast" and "rapid."',
      whyItFails:
        'Deploying a formal distinction frame when two words do not diverge on anything that matters to the decision makes you sound condescending or evasive.',
      naturalFix:
        'Only draw a distinction if the conclusion or action changes depending on which side of the line you stand on.',
    },
  },
  {
    id: 'fn-02',
    num: 2,
    title: 'Reframing a Flawed Question',
    titleJa: '前提のずれた問いを組み直す',
    cognitiveJob:
      'Escapes a false binary, loaded premise, or low-leverage debate by stepping up one level to ask the question whose answer actually unlocks progress.',
    cognitiveJobJa:
      '偽の二択や偏った前提、論点の小さい対立から一歩引き、本当に前進を生む本質的な問いへと視点を引き上げます。',
    registers: {
      conversational: [
        'Honestly, I think asking whether X or Y misses the bigger point - what we really need to figure out is...',
        "Before we pick A or B, can we zoom out? The real question here isn't whether..., it's...",
      ],
      analytical: [
        'Framing this as a choice between X and Y assumes a trade-off that may not exist; a sharper question is...',
        "The real question isn't whether X works in the abstract, it's under what conditions X outperforms Y.",
      ],
      crisp: [
        "Wrong question. Don't ask whether we can build it; ask who will switch to it.",
        "Let's reframe the constraint: not 'how do we cut cost 10%?' but 'which workflow shouldn't exist at all?'",
      ],
    },
    grammarAndProsody: [
      'Use the clean cleft and parallel negation pattern: "isn\'t whether [clause], it\'s how / when / under what conditions [clause]." Avoid stacking double negatives inside the "whether" clause.',
      'Pair the reframe with a brief acknowledgment of why the original question felt tempting so you do not sound dismissive of the questioner.',
    ],
    examples: {
      spoken: {
        context: 'Podcast / Panel',
        text: "The real question isn't whether AI will replace radiologists; it's how liability, workflow handoffs, and diagnostic accuracy shift when a radiologist supervises an algorithmic first pass.",
      },
      written: {
        context: 'Strategy Essay',
        text: 'Framing remote work as an all-or-nothing battle between office mandates and full flexibility misses the operational constraint; the sharper question is which tasks genuinely require synchronous physical proximity and which are actively harmed by it.',
      },
    },
    misuseTrap: {
      name: "The Politician's Dodge",
      example: '"Did the project exceed budget?" -> "The real question isn\'t budget, it\'s vision!"',
      whyItFails:
        'Using "The real question isn\'t X, it\'s Y" to evade a direct, legitimate yes-or-no question makes listeners detect deflection immediately.',
      naturalFix:
        'Answer the original question briefly first ("Yes, we ran 14% over budget"), then reframe to the deeper diagnostic question ("and the more useful question now is why our scope estimates missed integration time").',
    },
  },
  {
    id: 'fn-03',
    num: 3,
    title: 'Naming Hidden Assumptions',
    titleJa: '隠れた前提を言語化する',
    cognitiveJob:
      'Surfaces an unstated premise that an argument quietly depends on so everyone can inspect whether that foundation actually holds in reality.',
    cognitiveJobJa:
      '議論が暗黙に依存している前提を表に出し、その土台が現実で成り立つかどうかを全員で検証できる状態にします。',
    registers: {
      conversational: [
        "Hold on - that only works if we're assuming that..., right?",
        "Notice what's baked into that logic: it quietly assumes that...",
      ],
      analytical: [
        'That argument quietly assumes that X, an assumption that breaks down whenever Y.',
        'For that conclusion to follow, two unstated premises have to hold: first, ...; second, ...',
      ],
      crisp: [
        "Hidden bet in this plan: we're assuming customer churn stays flat after the price hike.",
        'Key unverified premise: suppliers can double volume without dropping quality.',
      ],
    },
    grammarAndProsody: [
      'Verbs like "assumes," "presupposes," "depends on," and "rests on" take either a that-clause ("assumes that users read disclosures") or a noun phrase ("rests on stable interest rates").',
      'Neutral, non-accusatory framing ("that argument quietly assumes...", "what\'s baked into this model...") targets the proposition rather than attacking the speaker ("You\'re naively assuming...").',
    ],
    examples: {
      spoken: {
        context: 'Policy Discussion',
        text: "Notice what's baked into the claim that longer prison sentences automatically cut street crime: it quietly assumes people committing impulsive offenses pause beforehand to calculate marginal sentencing guidelines.",
      },
      written: {
        context: 'Investment / Product Critique',
        text: 'For the self-serve growth projection to hold, one major unstated premise has to be true: that mid-market buyers feel comfortable approving annual contracts without a security review.',
      },
    },
    misuseTrap: {
      name: 'Mind-Reading & Straw-Manning',
      example: "That quietly assumes you don't care about workers.",
      whyItFails:
        'Accusing someone of a hidden motive or premise they do not actually hold converts a logical diagnostic tool into an ad hominem attack.',
      naturalFix:
        'Phrase it as a testable check ("Does that require assuming X, or does it still hold even if X isn\'t true?") and let the speaker clarify.',
    },
  },
  {
    id: 'fn-04',
    num: 4,
    title: 'Qualifying Claims & Setting Scope',
    titleJa: '主張の適用範囲と条件を限定する',
    cognitiveJob:
      'Protects a strong claim from easy counterexamples by stating the exact boundary conditions under which it holds and where it stops holding, turning a brittle universal claim into a durable, precise one.',
    cognitiveJobJa:
      '主張が成り立つ条件と崩れる境界を明示することで、反例に弱い極端な一般論を、堅牢で精密な命題へと磨きます。',
    registers: {
      conversational: [
        "That's totally true when..., but it starts falling apart once...",
        "I'd buy that for X, just not once you scale it up to Y.",
      ],
      analytical: [
        'This holds when [condition A], but breaks down if [condition B].',
        'Within the narrow scope of X, the pattern is robust; extrapolated beyond Y, other dynamics dominate.',
      ],
      crisp: [
        'Valid for self-serve SMBs; breaks down in enterprise procurement.',
        'Rule of thumb: works under low latency, fails under heavy network jitter.',
      ],
    },
    grammarAndProsody: [
      'Pair a precise conditional trigger ("when," "provided that," "as long as," "up to the point where") with an explicit failure trigger ("breaks down if," "reverses once," "stops holding when").',
      'Keep qualifiers front-loaded or symmetrically paired so they clarify boundaries rather than tacking apologetic escape hatches onto the end of every sentence.',
    ],
    examples: {
      spoken: {
        context: 'Engineering Design Review',
        text: 'Caching aggressively works great when read traffic dwarfs writes, but it breaks down fast once ten users edit the same record simultaneously.',
      },
      written: {
        context: 'Economics Essay',
        text: "Competitive pricing disciplines quality reliably when consumers can inspect performance before buying; it weakens sharply in 'credence goods' like complex surgery or financial advice, where buyers struggle to evaluate quality even afterward.",
      },
    },
    misuseTrap: {
      name: 'Death by Hedging (Epistemic Cowardice)',
      example:
        'It could perhaps sometimes possibly tend to happen in certain cases under some circumstances.',
      whyItFails:
        'Stacking vague escape clauses until the sentence says nothing blurs commitment instead of adding analytical precision.',
      naturalFix:
        'A good qualifier increases specificity by naming a concrete boundary variable ("above 10,000 users," "when inflation exceeds 4%," "in non-emergency settings").',
    },
  },
  {
    id: 'fn-05',
    num: 5,
    title: 'Acknowledging Uncertainty & Calibrating Confidence',
    titleJa: '不確実性を認め、確信度を較正する',
    cognitiveJob:
      'Communicates an honest, granular estimate of how solid your belief is and names the exact missing evidence that would raise or lower your confidence (grounded in probabilistic calibration research, Mellers et al., 2015).',
    cognitiveJobJa:
      '現在の確信度を率直かつ的確に示し、どの証拠があれば判断を上方・下方修正するのかを明示します。',
    registers: {
      conversational: [
        "My working intuition is X, though I'm only about 60% sure because we haven't seen Y yet.",
        "Honestly, I'm pretty low-confidence on this - if forced to guess, I'd lean toward X, mostly because...",
      ],
      analytical: [
        'Current evidence points moderately toward X, though meaningful uncertainty remains around Y.',
        'I hold this view provisionally: it accounts cleanly for A and B, yet a negative result on C would make me revise it.',
      ],
      crisp: [
        'High confidence on the diagnosis (85%); low confidence on the Q4 timeline (40%).',
        "Working hypothesis, not a settled fact: X drives churn. We'll know by Friday's cohort cut.",
      ],
    },
    grammarAndProsody: [
      'Strong epistemic calibration pairs three elements: a directional lean ("working intuition"), a coarse or numeric confidence band ("about 60%," "low-confidence"), and a reason or falsifier ("because we lack longitudinal data").',
      'Avoid hollow false-precision numbers like "63.7% sure" unless an actual statistical model produced them; coarse human anchors ("roughly 60-40," "about 70%," "very low confidence") sound natural and honest.',
    ],
    examples: {
      spoken: {
        context: 'Decision Meeting',
        text: "My working intuition is that switching to annual-only billing will lift net revenue, though I'm only about 60% sure because we haven't tested how price-sensitive our student tier is.",
      },
      written: {
        context: 'Research Brief',
        text: 'I hold this causal interpretation provisionally: the cross-state timing lines up cleanly with the 2021 rule change, yet without household-level income controls we cannot rule out concurrent labor-market shifts.',
      },
    },
    misuseTrap: {
      name: 'Performative Percentage-Dropping & False Humility',
      example:
        '"I am 72% confident I want Thai food tonight" or "I could be totally wrong, I\'m no expert, just my two cents."',
      whyItFails:
        'Dropping pseudo-precise odds into casual life sounds robotic, while performative self-minimization undercuts areas where you actually hold strong evidence.',
      naturalFix:
        'Match calibration precision to decision stakes. Use numeric odds mainly for forecasts, risk assessments, and strategic bets; use plain verbal gradations ("fairly confident," "genuinely torn," "just a hunch") in everyday speech.',
    },
  },
  {
    id: 'fn-06',
    num: 6,
    title: 'Introducing Analogies & Marking Their Limits',
    titleJa: '類推を導入し、その限界を明示する',
    cognitiveJob:
      'Borrows familiar relational structure (Gentner, 1983) to make an unfamiliar mechanism intuitive quickly, while immediately flagging the negative analogy (Hesse, 1966) so listeners do not reason past its boundary.',
    cognitiveJobJa:
      '身近な関係構造を借りて未知の仕組みを直感的に伝えつつ、類推が成り立たなくなる限界点も即座に明示します。',
    registers: {
      conversational: [
        "Roughly speaking, it's like X - though the analogy breaks down once you get to Y.",
        "Picture it kind of like X, just don't take it too literally on Y, because...",
      ],
      analytical: [
        'A useful structural analogy is X, insofar as both systems share [relational property]; where the parallel stops is [mismatch].',
        'The X metaphor illuminates [aspect A], yet relying on it obscures [aspect B].',
      ],
      crisp: [
        'Think of it as X for [similarity] - except unlike X, here [critical difference].',
        'Close cousin: X. Key divergence: Y.',
      ],
    },
    grammarAndProsody: [
      'Anchor the analogy with a mapping verb ("acts like," "behaves like," "functions structurally like") rather than literal identity ("is"), and attach the boundary clause immediately with "though," "except," "insofar as," or "where the parallel stops is..."',
      'Keep the positive mapping focused on relationships ("A regulates B the way a thermostat regulates a furnace"), never surface appearance.',
    ],
    examples: {
      spoken: {
        context: 'Explaining Technical Debt to Non-Engineers',
        text: "Roughly speaking, technical debt is like taking out a high-interest loan to ship a feature faster - though the analogy breaks down once you notice that unlike a bank loan, you often don't know the exact interest rate until a routine upgrade suddenly breaks three unrelated systems.",
      },
      written: {
        context: 'Science Explainer',
        text: 'The architectural-blueprint metaphor illuminates how DNA stores heritable sequence information across generations, yet relying on it obscures how cellular context, gene regulation, and environmental feedback actively co-author the resulting organism.',
      },
    },
    misuseTrap: {
      name: 'The Endless Extended Metaphor',
      example:
        'And if the database is a highway, then the index is an E-ZPass lane, and the cache is a glovebox...',
      whyItFails:
        'Falling in love with a clever analogy and stretching it across paragraphs forces the audience to work harder decoding your metaphor than understanding the actual concept.',
      naturalFix:
        'Use an analogy as a 15-second launch ramp (Concreteness Fading Stage 1 to 2), mark its boundary in one clause, and then step directly into the real mechanism.',
    },
  },
  {
    id: 'fn-07',
    num: 7,
    title: 'Constructing Thought Experiments & Counterexamples',
    titleJa: '思考実験と反例を組み立てる',
    cognitiveJob:
      'Stress-tests a general principle by isolating a single variable inside an extreme or clean hypothetical scenario (thought experiment) or by presenting a concrete real-world instance where the proposed rule fails (counterexample).',
    cognitiveJobJa:
      '単一の変数を切り出した仮説シナリオ（思考実験）や現実の反例を提示し、一般原則の強度と適用限界を検証します。',
    registers: {
      conversational: [
        'Suppose for a moment that X happened - would your rule still hold?',
        "Let's test that on an extreme case: imagine if...",
      ],
      analytical: [
        'To isolate that variable, consider a scenario in which X holds constant while Y doubles.',
        'A straightforward counterexample challenges that generalization: take the case of X, where [conditions are met] yet [conclusion fails].',
      ],
      crisp: [
        'Stress test: what happens to this pricing tier if our largest client drops usage by 50%?',
        'Counterexample: Company X did exactly that and still lost share - which tells us [factor Y] mattered more.',
      ],
    },
    grammarAndProsody: [
      'Distinguish indicative open conditionals ("Suppose we cut prices by 10% - what happens to margin?") for plausible tests from subjunctive counterfactuals ("Suppose a city banned all private cars tomorrow - how would ambulances adapt?") for conceptual boundary probes.',
      'Keep only one key variable altered at a time so the diagnostic inference stays clean instead of drifting into sci-fi absurdity.',
    ],
    examples: {
      spoken: {
        context: 'Seminar / Strategy Discussion',
        text: 'Suppose for a moment that two employees produce the exact same output, except one finishes in thirty hours and the other stays at her desk for fifty-five. If our review rubric rewards visible hours, which one gets promoted - and what does that incentivize?',
      },
      written: {
        context: 'Policy Analysis',
        text: 'A concrete counterexample complicates the claim that high urban density automatically produces unlivable congestion: Tokyo maintains far higher residential density than Los Angeles while sustaining shorter average commute times, pointing to rail-oriented transit architecture rather than density alone as the decisive variable.',
      },
    },
    misuseTrap: {
      name: 'Gotcha Edge-Case Pedantry',
      example: 'Well, what if aliens landed tomorrow? Your rule would fall apart!',
      whyItFails:
        'Using far-fetched hypotheticals to derail a practical rule of thumb that works 98% of the time obscures real-world trade-offs.',
      naturalFix:
        'State clearly whether your counterexample falsifies a universal law ("always/never") or merely maps a realistic edge case that needs a secondary safeguard.',
    },
  },
  {
    id: 'fn-08',
    num: 8,
    title: 'Explaining Causal Mechanisms',
    titleJa: '因果メカニズムを説明する',
    cognitiveJob:
      'Moves beyond static correlation or surface labels to trace the exact chain of incentives, physical interactions, or feedback loops that converts a trigger into an observed outcome.',
    cognitiveJobJa:
      '表面的な相関やラベル貼りを超え、きっかけから結果へとつながるインセンティブ・物理作用・循環構造の連鎖を描き出します。',
    registers: {
      conversational: [
        "The reason this happens isn't X; it's the feedback loop between Y and Z.",
        "What's actually driving this under the hood is that when A happens, people respond by doing B, which ends up causing C.",
      ],
      analytical: [
        'Rather than resulting directly from X, the outcome is generated by a two-stage mechanism: first, Y alters [incentive/pathway]; second, Z amplifies that shift.',
        'The causal bottleneck sits at Y: without addressing Y, changing X produces only temporary relief.',
      ],
      crisp: [
        'Root mechanism: X triggers Y, which crowds out Z.',
        'Not a talent problem - an incentive loop: we reward fast closes, so reps sell to poor-fit accounts who churn in quarter two.',
      ],
    },
    grammarAndProsody: [
      'High-clarity causal prose favors active process verbs ("triggers," "amplifies," "crowds out," "starves," "shifts incentives toward," "feeds back into") over static copulas ("is related to," "is a factor in").',
      'Use a clean contrast opener ("The reason isn\'t X; it\'s Y") when you need to displace an obvious folk explanation before laying down the real causal chain.',
    ],
    examples: {
      spoken: {
        context: 'Economics / Media Discussion',
        text: "The reason housing gets more expensive in booming coastal cities isn't simply that landlords suddenly grew greedier; it's the bottleneck between rapid job concentration and zoning caps that hold new housing supply flat, forcing rising incomes to bid against each other for the same finite apartments.",
      },
      written: {
        context: 'Post-Mortem Report',
        text: 'Rather than resulting from a single bad code commit, the outage was generated by a retry storm: brief database latency caused client apps to resend requests simultaneously, which multiplied queue depth tenfold and prevented the primary node from recovering.',
      },
    },
    misuseTrap: {
      name: 'Circular Naming Dressed Up as Mechanism',
      example:
        'The reason people procrastinate is due to an underlying procrastination tendency (or: markets dropped because of negative investor sentiment).',
      whyItFails:
        'Slapping a fancy noun on the symptom merely renames the outcome without naming any independent process that produced it.',
      naturalFix:
        'Check whether your explanation names an independent step before the effect that can be observed or intervened on separately.',
    },
  },
  {
    id: 'fn-09',
    num: 9,
    title: 'Steelmanning an Opposing View',
    titleJa: '反対意見を最良の形で再構成する',
    cognitiveJob:
      'Reconstructs a rival perspective in its strongest, most coherent, most charitable form before critiquing it, applying Rapoport\'s Rules (Rapoport, 1960; Dennett, 2013) to eliminate straw-manning and earn genuine intellectual trust.',
    cognitiveJobJa:
      '反論する前に相手の立場を最も説得力のある形へ再構成し、わら人形論法を排して知的信頼を築きます。',
    registers: {
      conversational: [
        "If I'm trying to give the strongest version of that view, I'd say...",
        "To be fair, the most compelling case for their side isn't [weak point] - it's that...",
      ],
      analytical: [
        'The strongest version of the opposing argument rests not on [caricature], but on a genuine structural concern: ...',
        'Before weighing objections, it helps to state the rival position at full strength: advocates reasonably point out that...',
      ],
      crisp: [
        "Best case for Option B: lower upfront risk and faster regulatory sign-off. Here's why I still lean Option A.",
        'Steelman of the bear case: if churn ticks up 2%, unit economics invert.',
      ],
    },
    grammarAndProsody: [
      'Strip out sarcastic scare quotes and loaded reporting verbs ("claims," "insists," "alleges") while reconstructing the view; use neutral epistemic verbs ("points out," "highlights," "prioritizes," "recognizes").',
      'A genuine steelman passes Rapoport\'s Litmus Test: an intelligent advocate of the opposing view should nod and say, "Yes, that is a fair and accurate statement of my position."',
    ],
    examples: {
      spoken: {
        context: 'Debate / Leadership Meeting',
        text: "To be fair, the most compelling case for keeping our legacy API alive another year isn't laziness - it's that three enterprise hospital clients run life-critical integrations on it and need a twelve-month compliance window to migrate safely. Taking that seriously, the question becomes how we isolate legacy maintenance cost without freezing our new roadmap.",
      },
      written: {
        context: 'Op-Ed / Analytical Essay',
        text: "The strongest version of the case for strict smartphone bans in schools does not rely on nostalgia for the 1990s; it rests on a collective-action problem. Even parents who dislike constant phone access feel pressured to buy one so their child isn't socially excluded - meaning a school-wide norm relieves coordination pressure that individual families cannot solve alone.",
      },
    },
    misuseTrap: {
      name: 'The Trojan-Horse "Fake Steelman" & Buzzword Drop',
      example:
        'Let me steelman your view: you basically just want us to move slower and avoid risk - HOWEVER...',
      whyItFails:
        'Summarizing a weak, patronizing caricature under the label "steelman" signals bad faith, and dropping insider slang in mainstream rooms sounds cliquish.',
      naturalFix:
        'In mainstream professional or public rooms, skip the jargon word "steelman" altogether and simply execute the move in plain English ("The strongest argument on the other side is...").',
    },
  },
  {
    id: 'fn-10',
    num: 10,
    title: 'Disagreeing Constructively',
    titleJa: '建設的に異論を述べる',
    cognitiveJob:
      'Pinpoints the exact coordinate where two thinkers diverge (facts, causal weights, values, risk tolerance, or time horizon) while preserving shared ground and lowering ego defensiveness.',
    cognitiveJobJa:
      '合意点と分岐点（事実・因果の重みづけ・価値基準・時間軸）を精密に切り分け、防衛反応を招かずに本質的な異論を伝えます。',
    registers: {
      conversational: [
        "I'm with you on the diagnosis of X - where I land differently is on what to do about it.",
        "I see why you're worried about X, and I think that part is real; my pushback is mostly on Y.",
      ],
      analytical: [
        'I agree with your diagnosis of X; where we diverge is on whether Y is the primary driver or a secondary symptom.',
        "We seem aligned on the end goal, yet we're weighting the downside risks very differently: you're optimizing against A, whereas I'm more worried about B.",
      ],
      crisp: [
        "Aligned on the problem; disagree on the fix. Here's the fork in the road...",
        'Same data, different weight: I think retention risk outweighs near-term margin.',
      ],
    },
    grammarAndProsody: [
      'Follow a clean two-part surgical anatomy: [Specific Point of Convergence] + [Exact Axis of Divergence].',
      'Prefer "where we diverge is..." or "where I land differently is..." over vague adversarial openers ("Actually, I completely disagree") or patronizing compliment sandwiches ("Great point, but...").',
    ],
    examples: {
      spoken: {
        context: 'Cross-Functional Planning',
        text: "I agree with your diagnosis that onboarding feels clunky right now; where we diverge is on whether rebuilding the tutorial videos will fix it. Looking at support tickets, users aren't confused about buttons - they're getting stuck on permissions setup.",
      },
      written: {
        context: 'Peer Review / Memo Response',
        text: 'Your analysis convincingly shows that municipal permitting delays add substantial soft costs to multifamily housing. Where our conclusions diverge is on the sufficiency of deregulation alone: in high-construction-cost metros, interest rates and labor bottlenecks continue to cap starts even where zoning is streamlined.',
      },
    },
    misuseTrap: {
      name: 'Fake Agreement & Performative Politeness',
      example:
        'I love your premise, totally agree with everything you said, except literally all of it is backwards.',
      whyItFails:
        'Pretending to agree with a claim you believe is fundamentally wrong just to follow a politeness template sounds insincere and undermines credibility.',
      naturalFix:
        'If you genuinely disagree with the foundational premise itself, say so cleanly and respectfully without faking agreement: "I actually see the starting premise differently - can I share why?"',
    },
  },
  {
    id: 'fn-11',
    num: 11,
    title: 'Real-Time Conversational Repair & Buying Thinking Time Cleanly',
    titleJa: '会話中の即時修正と自然な思考時間の確保',
    cognitiveJob:
      'Normalizes real-time cognitive correction in live speech so you can catch muddled phrasing, split a tangled thought, or pause intentionally for three seconds without filler spirals (Schegloff, Jefferson, & Sacks, 1977).',
    cognitiveJobJa:
      '会話の途中で表現のズレを落ち着いて修正し、言い淀みの連鎖に陥らずに数秒の思考時間を堂々と確保します。',
    registers: {
      conversational: [
        "Wait, let me back up and put that more cleanly - what I'm really trying to say is...",
        "Hold on, I'm mushing two separate points together. Let me take them one at a time.",
      ],
      analytical: [
        'Let me refine that claim: stating it as X was too broad; the narrower, more accurate version is Y.',
        'There are two separate pieces wrapped up in your question - first [A], and second [B]. Let me unpack [A] first.',
      ],
      crisp: [
        "Give me five seconds to think about that - it's a sharp question and I don't want to wing it.",
        "Correction on my last point: X doesn't apply to Q3; only Q4.",
      ],
    },
    grammarAndProsody: [
      'The Golden Pause Rule: saying "Give me a second to think through that" followed by 2-4 seconds of calm, eye-contact silence projects far higher authority and clarity than rambling while trying to discover your point aloud.',
      'Pair repair phrases with a clean reset pitch: drop intonation at the cut-off, inhale calmly, and restart clearly on the grammatical subject.',
    ],
    examples: {
      spoken: {
        context: 'Job Interview / Live Q&A',
        text: "That's a really good pushback - give me a couple seconds to think about it. ... There are two separate pieces there. On the cost side, yes, the migration hurts Q2 margin; on the reliability side, staying on the old database carries an outage risk that dwarfs that cost.",
      },
      written: {
        context: 'Team Thread / Follow-Up Correction',
        text: "Quick correction on my earlier note: saying 'nobody reads long articles anymore' was too broad. The narrower, more accurate claim is that discovery now happens through short feeds, so a long piece needs a much sharper hook in the opening paragraph to earn attention.",
      },
    },
    misuseTrap: {
      name: 'Chronic Stalling & Serial Self-Interrupting',
      example:
        "That's such a brilliant question! Wait, let me rephrase... actually, let me step back... what I mean is...",
      whyItFails:
        'Restarting every sentence three times signals lack of preparation rather than rigor, and flattering routine factual questions as "brilliant" feels evasive.',
      naturalFix:
        'Use repair decisively once to land a cleaner claim; reserve "Give me a second to think" for genuinely meaty questions rather than routine prompts.',
    },
  },
  {
    id: 'fn-12',
    num: 12,
    title: 'Compressing a Complex Point into a Clear Takeaway',
    titleJa: '複雑な論点を明確な要点へ圧縮する',
    cognitiveJob:
      'Distills a multi-minute discussion or multi-paragraph analysis into a single memorable, load-bearing mental handle, landing at Earned Simplicity without sliding into Stage 4 over-compression.',
    cognitiveJobJa:
      '長い議論や分析から本質的な仕組みとトレードオフを保ったまま、記憶に残る一文の要点へと凝縮します。',
    registers: {
      conversational: [
        "Put simply, we're trading X for Y - and right now Y matters more.",
        "If you only remember one thing from all that, it's that...",
      ],
      analytical: [
        'The core trade-off comes down to X versus Y: optimizing for one inevitably tightens pressure on the other.',
        'Distilled to its core mechanism, X succeeds when A holds and stalls the moment B shifts.',
      ],
      crisp: [
        'Bottom line: X fixes the bottleneck; everything else is cosmetic.',
        'Net takeaway: high short-term cost, structural long-term moat.',
      ],
    },
    grammarAndProsody: [
      'Strong takeaways rely on rhythmic contrast or balanced syntax ("not X, but Y," "trading A for B," "high X, low Y") and stay under about 25 words so the listener holds the whole sentence in working memory at once.',
      'Avoid tacking three extra "also" clauses onto the end after saying "Bottom line" or "Put simply." Once you announce a compression, stop when it lands.',
    ],
    examples: {
      spoken: {
        context: 'Closing a 10-Minute Presentation',
        text: "So put simply, the core trade-off isn't speed versus quality; it's whether we pay a small coordination cost upfront during design or a ten-times-larger rework cost after launch.",
      },
      written: {
        context: 'Executive Summary / Essay Conclusion',
        text: 'Distilled to a single principle: clear writing is rarely the product of a wider vocabulary; it is the product of testing what you actually claim until only the load-bearing structure remains.',
      },
    },
    misuseTrap: {
      name: 'Premature or Hollow Bottom-Lining',
      example: 'Bottom line: we just need to work smarter and stay aligned.',
      whyItFails:
        'Opening with "Put simply" before earning the simplification, or compressing a nuanced analysis into a vacuous platitude, strips out the very mechanism that made the insight useful.',
      naturalFix:
        'Verify your takeaway passes the Friction Test: does your compressed sentence still name a concrete mechanism or trade-off that someone could actually argue with or act on?',
    },
  },
];

export const CONCEPTUAL_DISTINCTIONS = [
  {
    id: 'dist-01',
    num: 1,
    left: 'Simple',
    right: 'Simplistic',
    leftJa: '簡潔・明快',
    rightJa: '過度な単純化',
    domain: 'Clarity & Explanation',
    criterion:
      'Simple strips away unnecessary clutter while preserving the load-bearing variables; simplistic deletes essential variables or constraints to manufacture fake clarity.',
    scholarlyAnchor:
      'Albert Einstein (1934), Oliver Wendell Holmes Jr. (1902), and Tania Lombrozo (2007) on when simplicity heuristics aid versus mislead causal inference.',
    contrastInAction:
      'Explaining compound interest with the Rule of 72 is simple (accurate within useful bounds, preserves exponential growth). Saying "Anyone who saves $5 a day will retire wealthy" is simplistic (erases inflation, income floor, shocks, and return variance).',
    confusionTrap:
      'Critics sometimes dismiss genuinely clear explanations as "simplistic" merely because they lack jargon, while populists defend genuinely simplistic claims as "common-sense simplicity."',
  },
  {
    id: 'dist-02',
    num: 2,
    left: 'Rational',
    right: 'Reasonable',
    leftJa: '合理的',
    rightJa: '妥当・良識的',
    domain: 'Decision & Ethics',
    criterion:
      'Rational means choosing the most effective means to optimize a given objective or self-interest given explicit premises; reasonable means accounting for real-world uncertainty, human limits, and fair terms of cooperation with others.',
    scholarlyAnchor:
      'John Rawls, Political Liberalism (1993, Lecture II: "The Reasonable and the Rational").',
    contrastInAction:
      'Investing 100% of retirement savings in a single leveraged index fund might look mathematically rational under a narrow expected-value model, whereas holding a cash buffer so you can sleep through a downturn without panic-selling is reasonable. Enforcing a strict contract penalty against a longtime supplier during a regional flood may be legally rational yet interpersonally unreasonable.',
    confusionTrap:
      'Treating narrow spreadsheet optimization as the definition of wisdom blinds decision-makers to trust, tail risk, and human endurance.',
  },
  {
    id: 'dist-03',
    num: 3,
    left: 'Confident',
    right: 'Certain',
    leftJa: '確信している',
    rightJa: '断定的・絶対確実',
    domain: 'Epistemology & Forecasting',
    criterion:
      'Confident describes a calibrated willingness to act based on strong evidence while remaining open to revision; certain claims zero residual probability of error, closing the door to updating.',
    scholarlyAnchor:
      'Probabilistic calibration and superforecasting research (Mellers et al., 2015).',
    contrastInAction:
      'A surgeon who says, "Based on three scans and prior cases, I\'m confident this approach gives us an 85% chance of clean recovery, though we have a fallback plan if we find scar tissue" is confident. A pundit declaring, "Interest rates will definitely drop by June - guaranteed" is performing certainty.',
    confusionTrap:
      'Audiences often misread calibrated confidence ("about 75% likely") as weakness, rewarding speakers who project unfounded certainty until reality proves them catastrophically wrong.',
  },
  {
    id: 'dist-04',
    num: 4,
    left: 'Explanation',
    right: 'Excuse',
    leftJa: '原因の説明',
    rightJa: '言い訳',
    domain: 'Accountability & Causation',
    criterion:
      'An explanation identifies the causal chain that produced an outcome (descriptive and accountability-preserving); an excuse seeks to reduce or dissolve moral or practical responsibility for that outcome (exculpatory).',
    scholarlyAnchor:
      'Epistemic versus normative claim separation (causal attribution versus moral absolution).',
    contrastInAction:
      'Saying "The deployment failed because our staging database didn\'t mirror production traffic, and I signed off without checking that" is an explanation (it diagnoses the failure so it can be fixed). Saying "It\'s not my fault the deployment failed; nobody told me staging was out of sync" is an excuse (it redirects blame).',
    confusionTrap:
      'People routinely shut down crucial root-cause analysis by snapping "Stop making excuses!" - or conversely, smuggle an excuse inside an explanation by implying that naming a cause erases agency.',
  },
  {
    id: 'dist-05',
    num: 5,
    left: 'Skepticism',
    right: 'Cynicism',
    leftJa: '懐疑主義',
    rightJa: '冷笑主義',
    domain: 'Epistemic Stance',
    criterion:
      'Skepticism withholds belief proportionally to evidence and updates willingly when strong evidence arrives; cynicism assumes bad motives or failure by default regardless of evidence.',
    scholarlyAnchor:
      'Scientific method and fallibilism contrasted with blanket motivational distrust.',
    contrastInAction:
      'A skeptic asks, "Can this battery startup publish independent third-party cycle tests before we invest?" A cynic sneers, "Every green-tech founder is just running a PR scam."',
    confusionTrap:
      'Cynicism imitates the aesthetic of skepticism (raising eyebrows, sounding world-weary) without doing the work of checking evidence, making the cynic just as gullible in reverse and blind to real breakthroughs or sincere actors.',
  },
  {
    id: 'dist-06',
    num: 6,
    left: 'Privacy',
    right: 'Secrecy',
    leftJa: 'プライバシー',
    rightJa: '秘密主義・隠蔽',
    domain: 'Ethics & Society',
    criterion:
      'Privacy is the legitimate human boundary controlling access to one\'s personal sphere without implying wrongdoing; secrecy is intentional concealment of specific facts, often from parties with a potential stake in knowing them.',
    scholarlyAnchor:
      'Sissela Bok, Secrets: On the Ethics of Concealment and Revelation (1982); Daniel J. Solove, Understanding Privacy (2008).',
    contrastInAction:
      'Closing the bathroom door, locking your diary, or refusing to broadcast your medical records exercises privacy (nobody assumes you are doing anything illegal). Hiding a paid consulting conflict of interest from voters or hiding defective brake test data from regulators is secrecy.',
    confusionTrap:
      'The slogan "If you have nothing to hide, you have nothing to fear" works solely by collapsing benign privacy into suspicious secrecy.',
  },
  {
    id: 'dist-07',
    num: 7,
    left: 'Consensus',
    right: 'Truth',
    leftJa: '合意・コンセンサス',
    rightJa: '真理・事実',
    domain: 'Epistemology & Science',
    criterion:
      'Consensus is a sociological fact about agreement among a community (especially qualified experts) at a moment in time; truth is correspondence with reality independent of how many minds agree.',
    scholarlyAnchor:
      'Philosophy of science and social epistemology (separating strong evidential proxies from metaphysical guarantees).',
    contrastInAction:
      'Overwhelming expert consensus (such as plate tectonics, germ theory, and radiative physics) is a powerful signal of truth when produced by independent, falsifiable methods, yet 19th-century medical consensus once rejected Ignaz Semmelweis\'s handwashing findings before germ theory proved him right.',
    confusionTrap:
      'Two symmetric errors: treating consensus as infallible truth (suppressing legitimate anomaly testing) or treating the fallibility of consensus as license to ignore massive converging evidence.',
  },
  {
    id: 'dist-08',
    num: 8,
    left: 'Efficiency',
    right: 'Resilience',
    leftJa: '効率性',
    rightJa: '回復力・レジリエンス',
    domain: 'Systems & Strategy',
    criterion:
      'Efficiency minimizes slack, redundancy, and unit cost under expected normal conditions; resilience preserves core function across unexpected shocks, disruptions, and regime shifts (often requiring slack and redundancy).',
    scholarlyAnchor:
      'C. S. Holling, "Resilience and Stability of Ecological Systems" (Annual Review of Ecology and Systematics, 1973).',
    contrastInAction:
      'A just-in-time supply chain relying on a single lowest-cost overseas factory maximizes efficiency in calm quarters; holding dual-sourced regional suppliers and buffer inventory sacrifices peak efficiency to buy resilience when a port closes or a factory burns down.',
    confusionTrap:
      'Organizations celebrate eliminating "waste" until a predictable once-a-decade shock reveals that the eliminated waste was actually their shock absorber.',
  },
  {
    id: 'dist-09',
    num: 9,
    left: 'Knowledge',
    right: 'Information',
    leftJa: '知識・理解',
    rightJa: '情報・データ',
    domain: 'Epistemology & Learning',
    criterion:
      'Information consists of structured signals, data points, or messages that reduce uncertainty about states of the world; knowledge is justified, integrated understanding embedded in mental models that enables sound inference and action.',
    scholarlyAnchor:
      'Claude E. Shannon (1948) on mathematical information contrasted with philosophical epistemology (Edmund Gettier, 1963).',
    contrastInAction:
      'Downloading 400 blood-panel biomarkers and ten medical PDFs gives you abundant information; understanding how two abnormal values interact with a patient\'s symptoms and ruling out false positives requires clinical knowledge.',
    confusionTrap:
      'In the internet and AI era, instant access to infinite information tricks learners and decision-makers into mistaking search retrieval for genuine knowledge.',
  },
  {
    id: 'dist-10',
    num: 10,
    left: 'Correlation',
    right: 'Causation',
    leftJa: '相関関係',
    rightJa: '因果関係',
    domain: 'Inference & Evidence',
    criterion:
      'Correlation is a statistical co-movement between two variables (A and B vary together); causation means intervening to change A systematically alters the probability or magnitude of B through an actual mechanism.',
    scholarlyAnchor:
      'Austin Bradford Hill (1965) criteria for association versus causation; Judea Pearl & Dana Mackenzie, The Book of Why (2018).',
    contrastInAction:
      'Ice cream sales and drowning incidents show strong positive correlation driven by a third confounding variable (summer heat). In policy data, neighborhoods with more police patrols may correlate with higher reported crime because cities deploy officers to high-crime areas (reverse causation).',
    confusionTrap:
      'Saying "correlation isn\'t causation" can become a lazy debate-ender too: while correlation alone never proves causation, persistent correlation is often the exact clue that warrants testing for confounders, reverse causality, or controlled interventions.',
  },
  {
    id: 'dist-11',
    num: 11,
    left: 'Freedom from',
    right: 'Freedom to',
    leftJa: '〜からの自由 (消極的自由)',
    rightJa: '〜への自由 (積極的自由)',
    domain: 'Political Philosophy',
    criterion:
      'Freedom from (negative liberty) is the absence of external coercion, interference, or legal barriers imposed by others; freedom to (positive liberty) is the actual capability, self-mastery, or material agency to realize chosen ends.',
    scholarlyAnchor:
      'Isaiah Berlin, Two Concepts of Liberty (Oxford inaugural lecture, 1958).',
    contrastInAction:
      'A citizen with no legal ban on starting a business or attending university has freedom from state prohibition; whether they possess the literacy, health, and credit access required to act on those rights involves freedom to. Berlin also warned that overextending positive liberty has historically been abused by regimes claiming to know citizens\' "true" selves better than citizens themselves.',
    confusionTrap:
      'Political arguments routinely deadlock because one speaker defines "freedom" strictly as non-interference while the other defines it strictly as enabling capability, and neither notices they are using the same word for two distinct concepts.',
  },
  {
    id: 'dist-12',
    num: 12,
    left: 'Risk',
    right: 'Uncertainty',
    leftJa: 'リスク (測定可能な危険)',
    rightJa: '不確実性 (確率不明)',
    domain: 'Decision & Economics',
    criterion:
      'Risk applies when future outcomes are unknown but the probability distribution is known or reliably measurable; uncertainty applies when probabilities themselves cannot be reliably assigned because the event is novel, structural, or unrepeatable.',
    scholarlyAnchor:
      'Frank H. Knight, Risk, Uncertainty, and Profit (1921).',
    contrastInAction:
      'Pricing auto insurance across five million drivers is risk (actuarial frequencies are stable and quantifiable). Estimating how an unprecedented generative technology will reshape white-collar labor markets in 2035 is uncertainty (no historical frequency table governs it).',
    confusionTrap:
      'Treating Knightian uncertainty as measurable risk creates dangerous false precision: spreadsheets displaying 99.4% confidence intervals built on historical data that fails the moment the underlying regime shifts.',
  },
  {
    id: 'dist-13',
    num: 13,
    left: 'Price',
    right: 'Value',
    leftJa: '価格',
    rightJa: '価値',
    domain: 'Economics & Judgment',
    criterion:
      'Price is the observable monetary exchange rate set at the margin by supply and demand at a specific moment; value is the real utility, durability, or human worth something delivers to a user over time.',
    scholarlyAnchor:
      'Adam Smith, The Wealth of Nations (1776, value in use vs. value in exchange); Oscar Wilde, Lady Windermere\'s Fan (1892, Act III).',
    contrastInAction:
      'Clean tap water carries a near-zero price yet immense life-sustaining value; a speculative collectible trading during a mania carries an inflated price detached from durable value.',
    confusionTrap:
      'Equating price with value leads organizations to underinvest in priceless-but-unpriced assets (trust, institutional memory, clean air) while overpaying for high-price status signals.',
  },
  {
    id: 'dist-14',
    num: 14,
    left: 'Ambition',
    right: 'Status-Seeking',
    leftJa: '志・大志',
    rightJa: '地位・承認欲求',
    domain: 'Motivation & Voice',
    criterion:
      'Ambition is an intrinsic drive to build, master, or solve something objectively difficult (internally anchored to the work); status-seeking is a drive to climb relative prestige hierarchies in the eyes of observers (externally anchored to rank).',
    scholarlyAnchor:
      'Intrinsic mastery motivation contrasted with positional-good and zero-sum prestige competition.',
    contrastInAction:
      'An ambitious researcher chooses an unfashionable, risky problem because solving it would genuinely advance medicine; a status-seeking researcher picks whatever hot sub-topic maximizes prestigious journal citations and conference invitations fastest.',
    confusionTrap:
      'Because both produce long hours and impressive credentials early in a career, people often mistake status-seeking for ambition until prestige pulls them away from meaningful craft into hollow credential chasing.',
  },
  {
    id: 'dist-15',
    num: 15,
    left: 'Tolerance',
    right: 'Indifference',
    leftJa: '寛容',
    rightJa: '無関心',
    domain: 'Civic & Moral Reasoning',
    criterion:
      'Tolerance requires holding genuine convictions or disapproval while actively restraining oneself from suppressing another\'s right to differ; indifference means simply not caring enough about the issue to hold a conviction in the first place.',
    scholarlyAnchor:
      'Liberal political philosophy from Locke and Mill to John Rawls, Political Liberalism (1993: toleration presupposes real disagreement under pluralism).',
    contrastInAction:
      'Defending a speaker\'s right to voice a view you find genuinely mistaken (and arguing against it openly rather than censoring it) is tolerance. Shrugging "Whatever, I don\'t really follow politics or care what people say" is indifference.',
    confusionTrap:
      'Confusing the two either mistakes apathy for civic virtue or wrongly accuses tolerant people of secretly endorsing the views they choose not to silence.',
  },
  {
    id: 'dist-16',
    num: 16,
    left: 'Originality',
    right: 'Contrarianism',
    leftJa: '独創性',
    rightJa: '逆張り主義',
    domain: 'Independent Thinking',
    criterion:
      'Originality arrives at an independent insight by reasoning from first principles and evidence (which sometimes diverges from consensus and sometimes agrees with it); contrarianism defines itself reflexively by inverting whatever the mainstream currently believes.',
    scholarlyAnchor:
      'Independent first-principles inquiry contrasted with reactive conformity-in-reverse.',
    contrastInAction:
      'An original thinker examines primary clinical trial data and concludes that conventional wisdom is right on Mechanism A but overlooks Mechanism B. A contrarian scans what experts agree on and reflexively argues the exact opposite to signal independence.',
    confusionTrap:
      'Contrarianism is still conformism with a minus sign: the crowd still dictates every position you hold, just inverted. True originality cares whether a claim holds up, not whether it sounds edgy.',
  },
];

export const INCUBATOR_STAGES = [
  {
    id: 'initial_thought',
    num: 1,
    name: 'Initial Thought',
    nameJa: '最初の着想',
    cognitiveFunction: 'Raw unedited capture before self-censorship kicks in.',
    prompt:
      'What caught your attention, puzzled you, or felt slightly off? Jot it down raw - messy is good.',
    promptJa:
      '気になったこと、引っかかったこと、腑に落ちないことを整えずにそのまま書き出してください。',
    placeholder:
      'Write 1-4 rough sentences about the observation, irritation, or hunch that sparked this idea...',
    microCheck: 'Zero polish required; capture the raw spark in 1-4 sentences or a 30-second voice note.',
    workedExample:
      'Productivity apps make people feel busy without actually doing anything meaningful. Everyone spends more time organizing tasks than doing them.',
  },
  {
    id: 'underlying_question',
    num: 2,
    name: 'Underlying Question',
    nameJa: '根底にある問い',
    cognitiveFunction: 'Converting a vague reaction or hot take into an honest inquiry.',
    prompt:
      "If you turn that raw reaction into a genuine question you don't already know the full answer to, what is it?",
    promptJa:
      '最初の反応を、まだ答えを決めつけていない率直な「問い」に変えるとどうなりますか。',
    placeholder: 'Why does...? Under what conditions does...?',
    microCheck: 'Test: Is it an open question, or a disguised accusation?',
    workedExample:
      'Why do tools designed to reduce mental friction so often end up consuming the very attention they were meant to protect?',
  },
  {
    id: 'hidden_assumptions',
    num: 3,
    name: 'Hidden Assumptions',
    nameJa: '隠れた前提',
    cognitiveFunction: 'Surfacing unstated warrants and emotional priors.',
    prompt:
      'What has to be true in the background for my first intuition to make sense?',
    promptJa:
      '最初の直感が成り立つためには、背後にどんな前提が置かれている必要がありますか。',
    placeholder:
      'List 1-2 background assumptions and test whether personal bias or selective skepticism is steering your first take...',
    microCheck:
      "Run one of Galef's 5 Bias Tests (Double Standard, Outsider, Conformity, Selective Skeptic, Status Quo).",
    workedExample:
      "I'm assuming people use productivity apps mainly to get work done; maybe part of the appeal is emotional anxiety relief. Also running Galef's Selective Skeptic Test: I personally dislike elaborate task managers, so I'm quick to mock them while ignoring people who genuinely rely on external reminders (such as people with ADHD or complex project schedules).",
  },
  {
    id: 'alternative_perspectives',
    num: 4,
    name: 'Alternative Perspectives',
    nameJa: '反対視点の再構成',
    cognitiveFunction: 'Escaping solo myside bias via charitable synthesis.',
    prompt:
      'How would a thoughtful, well-informed person who disagrees with my first instinct frame this?',
    promptJa:
      '最初の直感とは逆の立場にいる、思慮深く知見のある人なら、この問題をどう語るでしょうか。',
    placeholder:
      'State the strongest, fairest case for the opposing view in plain language...',
    microCheck:
      'Rapoport Step 1 Check: Would an advocate of that view say, "Yes, that captures my view fairly"?',
    workedExample:
      "A thoughtful advocate of structured task systems would say: human working memory is tiny, so capturing commitments externally lowers background stress and prevents dropped obligations to teammates - the problem isn't the tool, it's unexamined habit.",
  },
  {
    id: 'central_idea',
    num: 5,
    name: 'Central Idea',
    nameJa: '中心となる主張',
    cognitiveFunction: 'Committing to a provisional, falsifiable, bounded claim.',
    prompt:
      'Right now, in one clear sentence, what is the core insight you actually want to stand behind?',
    promptJa:
      '現時点で責任を持って立てられる核心の主張を、適用範囲を含めて一文で書いてください。',
    placeholder:
      'State one specific, testable claim that names a mechanism and scope...',
    microCheck: 'Specify scope (when and where it holds) rather than universal absolutes.',
    workedExample:
      'Productivity systems fail not because structure is bad, but because organizing a task feels emotionally rewarding like finishing it, letting low-stakes tinkering substitute for intimidating creative work.',
  },
  {
    id: 'examples_counterexamples',
    num: 6,
    name: 'Examples & Counterexamples',
    nameJa: '具体例と反例',
    cognitiveFunction: 'Grounding in concrete reality and finding the boundary fence.',
    prompt:
      'Give one vivid concrete example where this holds - and one serious counterexample where it bends or breaks.',
    promptJa:
      'この主張がはっきり当てはまる具体例を一つ、逆に崩れたり例外になったりする本格的な反例を一つ挙げてください。',
    placeholder:
      'Example where it holds: ...\nCounterexample where it bends or breaks: ...',
    microCheck:
      "Pulls abstractions down Hayakawa's Ladder of Abstraction and maps real boundary conditions.",
    workedExample:
      'Example: Spending 45 minutes color-coding a study calendar for a difficult exam instead of solving the first two practice problems. Counterexample: A surgical checklist or a simple shared sprint board genuinely saves lives and prevents costly omissions where stakes are high and tasks are well-defined.',
  },
  {
    id: 'reasoning_check',
    num: 7,
    name: 'Reasoning Check',
    nameJa: '推論の健全性チェック',
    cognitiveFunction:
      'Structural integrity audit (Toulmin warrant, Disagreement Anatomy, and calibrated confidence).',
    prompt:
      'What is my strongest evidence, what is my riskiest warrant, what type of dispute is this, and how confident am I (0-100%)?',
    promptJa:
      '最も強い根拠、最も危うい暗黙の前提、対立の種類、そして現在の確信度 (0-100%) を点検してください。',
    placeholder:
      'Key warrant: ...\nDispute type (Factual / Value / Definitional / Model): ...\nConfidence: ~__% because...',
    microCheck:
      'Tag the dispute layer (Factual, Value, Definitional / Chalmers Taboo, or Model / Weighting) and state what evidence would move your confidence.',
    workedExample:
      'Warrant: Emotional avoidance steers people toward predictable clerical wins when real tasks carry ambiguity or failure risk. Dispute Type: Partly Definitional ("productivity tool" covers both surgical checklists and endless personal-dashboard tweaking) and partly Model-based. Confidence: ~75% that avoidance explains most "productivity theater" in ambiguous creative or knowledge work.',
  },
  {
    id: 'clear_formulation',
    num: 8,
    name: 'Clear Formulation',
    nameJa: '平明な説明への整理',
    cognitiveFunction: 'Jargon-free plain-English explanation for a bright outsider.',
    prompt:
      'Explain your central idea in 3-5 plain sentences as if talking to an intelligent friend from a completely different field.',
    promptJa:
      '別分野の知的な友人に語るつもりで、専門用語を使わず3〜5文の平明な言葉にまとめてください。',
    placeholder:
      'Write a clean, concrete 3-5 sentence explanation without buzzwords or zombie nouns...',
    microCheck:
      'Cut zombie nouns and artificial sophistication; check that the causal mechanism stays visible.',
    workedExample:
      "Simple checklists work wonders when the job is clear and forgetting a step is costly. Trouble starts in open-ended creative or intellectual work, where the real obstacle isn't memory - it's the discomfort of starting something uncertain. Because sorting folders and tagging to-do lists offers quick, risk-free neatness, it can quietly disguise procrastination as discipline.",
  },
  {
    id: 'alternative_compressions',
    num: 9,
    name: 'Alternative Compressions / Framings',
    nameJa: '圧縮表現と切り口の実験',
    cognitiveFunction: 'Practicing rhetorical versatility with epistemic stress-testing.',
    prompt:
      'Render this same core idea in 3 distinct frames: (a) a crisp 1-sentence contrast or aphorism, (b) a concrete metaphor, and (c) an inquiry-led opening.',
    promptJa:
      '同じ核心を3つの形に書き換えてみてください: (a) 短い対比の一文、(b) 具体的な比喩、(c) 問いかけから入る切り口。',
    placeholder:
      '(a) Crisp contrast + hidden exception note:\n(b) Concrete metaphor:\n(c) Question-led opening:',
    microCheck:
      'Stress-test every 1-sentence compression: what boundary condition or exception did brevity hide?',
    workedExample:
      'Compressed Contrast (stress-tested): "Checklists defeat forgetfulness; elaborate systems often just dress up avoidance." (Boundary note: excludes genuinely complex multi-actor logistics.) Metaphor Frame: "Polishing your map for an hour feels responsible, until you realize you never left the trailhead." Question-Led Conversational Frame: "Have you ever noticed how tidy our desks get right before we have to start the hardest task on our list?"',
  },
  {
    id: 'final_voice',
    num: 10,
    name: 'Final Voice Expression',
    nameJa: '自分の声での最終表現',
    cognitiveFunction: 'Ownership, warmth, rhythm, and real-world readiness.',
    prompt:
      'Read or speak your finished thought aloud. Strip any phrase that sounds borrowed, and keep only what genuinely sounds like you.',
    promptJa:
      '声に出して読み上げ、借り物の言い回しを削ぎ落として、本当に自分の言葉として自然に響く表現に仕上げてください。',
    placeholder:
      'Write or transcribe your natural 30-60 second spoken version in your own voice...',
    microCheck:
      'Read aloud test: Would you actually say this sentence over coffee with a thoughtful friend?',
    workedExample:
      "I used to roll my eyes at productivity apps, until I noticed I was doing the exact same thing with paper notebooks. Simple checklists are fantastic when you know the job and just can't afford to miss a step. Where things go sideways is messy, open-ended work. Sorting tasks gives you that clean, tiny rush of finishing something without the risk of doing the hard thing badly - so it's surprisingly easy to spend an hour polishing the map instead of stepping onto the trail.",
  },
];

export const INCUBATOR_WORKED_EXAMPLE = {
  id: 'worked-productivity-apps',
  title: 'Why Productivity Systems Turn Into Avoidance',
  titleJa: '生産性ツールが先延ばしに変わる理由',
  topic: 'Productivity Apps & Avoidance',
  summary:
    'An end-to-end 10-stage walkthrough showing how a loose everyday irritation about productivity apps matures into a nuanced, stress-tested, original spoken expression.',
  summaryJa:
    '生産性アプリへの素朴な違和感が出発点となり、10の任意ステージを経て検証された独自の表現へ育つ全工程のモデルです。',
  stages: INCUBATOR_STAGES.reduce((acc, stage) => {
    acc[stage.id] = stage.workedExample;
    return acc;
  }, {}),
};

export const IDEA_STARTER_SEEDS = [
  {
    id: 'seed-01',
    domain: 'everyday_observations',
    domainLabel: 'Everyday Observations',
    domainLabelJa: '日常の観察',
    title: 'The Paradox of Too Many Options',
    hook: 'Why does picking a restaurant from 40 five-star options often feel worse than picking from 3 good local spots?',
    tension: 'Freedom of choice versus decision fatigue and regret inflation.',
    hiddenAssumptionHint: 'Assuming maximizing choice always maximizes satisfaction.',
    counterexampleAngle:
      'Specialized buyers or people with strict dietary or medical needs genuinely benefit from large selection.',
    spokenPrompt:
      "In 60-90 seconds, explain one everyday situation where fewer choices actually improved your experience - and one where it wouldn't.",
    recommendedScaffold: 'pmeb',
    recommendedDurationSec: 90,
  },
  {
    id: 'seed-02',
    domain: 'relationships',
    domainLabel: 'Relationships',
    domainLabelJa: '人間関係',
    title: 'Honesty vs. Kindness in Feedback',
    hook: 'When does "protecting someone\'s feelings" quietly turn into withholding respect?',
    tension: 'Short-term emotional comfort versus long-term relational trust.',
    hiddenAssumptionHint:
      'Assuming bluntness equals honesty, or gentleness equals dishonesty (false binary).',
    counterexampleAngle:
      'Unsolicited "brutal honesty" often serves the speaker\'s ego rather than the listener\'s growth.',
    spokenPrompt:
      'Using Point -> Mechanism -> Example -> Boundary, answer: When is gentle silence kinder than honest feedback, and when does it backfire?',
    recommendedScaffold: 'pmeb',
    recommendedDurationSec: 90,
  },
  {
    id: 'seed-03',
    domain: 'science',
    domainLabel: 'Science',
    domainLabelJa: '科学',
    title: 'Why Counterintuitive Findings Go Viral Faster Than Robust Ones',
    hook: "Does the public's appetite for surprising science distort which studies get remembered?",
    tension: 'Novelty and storytelling pull versus replication and base-rate reliability.',
    hiddenAssumptionHint: 'Assuming a peer-reviewed headline equals settled consensus.',
    counterexampleAngle:
      'Some genuinely counterintuitive discoveries (such as H. pylori causing stomach ulcers) really did overturn entrenched dogma.',
    spokenPrompt:
      'Use the Two-Bucket Split to separate what makes a scientific finding exciting to share from what makes it trustworthy to act on.',
    recommendedScaffold: 'two_bucket_split',
    recommendedDurationSec: 90,
  },
  {
    id: 'seed-04',
    domain: 'technology',
    domainLabel: 'Technology',
    domainLabelJa: 'テクノロジー',
    title: 'Friction as a Hidden Feature',
    hook: 'We celebrate seamless one-click design, yet what disappears when every pause and effort is engineered out of daily tools?',
    tension:
      'Convenience and efficiency versus reflection, memory encoding, and deliberate commitment.',
    hiddenAssumptionHint: 'Assuming all friction is wasted effort.',
    counterexampleAngle:
      'Removing friction in accessibility tools, emergency healthcare, or bureaucratic paperwork produces unambiguous human gains.',
    spokenPrompt:
      "Give a crisp 45-second take naming one piece of friction you'd gladly erase forever and one piece of friction you'd deliberately keep.",
    recommendedScaffold: 'two_bucket_split',
    recommendedDurationSec: 45,
  },
  {
    id: 'seed-05',
    domain: 'philosophy',
    domainLabel: 'Philosophy',
    domainLabelJa: '哲学',
    title: 'Can You Blame Someone for Luck?',
    hook: 'Two drivers text while driving; one arrives safely and one hits a pedestrian. Should moral judgment track intent or outcome?',
    tension:
      'Moral luck (outcome-based accountability) versus decision-quality evaluation (avoiding "resulting").',
    hiddenAssumptionHint:
      'Treating legal punishment and moral blame as identical concepts (Chalmers verbal-dispute risk).',
    counterexampleAngle:
      'Ignoring outcomes completely feels deeply disconnected from real-world human harm and deterrence.',
    spokenPrompt:
      'Use Zoom-Out Reframe before answering: Why do humans intuitively judge the two drivers so differently?',
    recommendedScaffold: 'zoom_out_reframe',
    recommendedDurationSec: 90,
  },
  {
    id: 'seed-06',
    domain: 'society',
    domainLabel: 'Society',
    domainLabelJa: '社会',
    title: 'Metrics That Eat the Mission',
    hook: 'When schools teach to test scores or hospitals optimize wait-time clocks, what happens to the real purpose of the institution?',
    tension:
      "Legible accountability versus Goodhart's Law and C. Thi Nguyen's seductions of clarity.",
    hiddenAssumptionHint: 'Assuming getting rid of metrics automatically restores integrity.',
    counterexampleAngle:
      'Without any measurable benchmarks, hidden inequities, bias, and quiet neglect go undetected for decades.',
    spokenPrompt:
      'In 90 seconds, explain why institutions need metrics yet constantly get distorted by them - and propose one practical guardrail.',
    recommendedScaffold: 'pmeb',
    recommendedDurationSec: 90,
  },
  {
    id: 'seed-07',
    domain: 'culture',
    domainLabel: 'Culture',
    domainLabelJa: '文化',
    title: 'Nostalgia vs. Survivorship Bias',
    hook: 'Was music, cinema, or architecture really better fifty years ago, or did time simply throw away the forgettable 95%?',
    tension:
      'Genuine structural and economic shifts in cultural production versus memory curation bias.',
    hiddenAssumptionHint:
      'Assuming either pure survivorship illusion or pure cultural decline without checking specific genres and incentives.',
    counterexampleAngle:
      'Measurable shifts in urban craftsmanship budgets or studio risk-aversion show not everything is survivorship bias.',
    spokenPrompt:
      "Test your own view live: Pick one art form you love and separate what's real craft change from what's survivorship bias.",
    recommendedScaffold: 'two_bucket_split',
    recommendedDurationSec: 180,
  },
  {
    id: 'seed-08',
    domain: 'unfamiliar_domain',
    domainLabel: 'Unfamiliar Domain',
    domainLabelJa: '未知の領域',
    title: "Designing a Fair Rationing Rule for a Small Island's Freshwater Desalination Plant During a Six-Month Drought",
    hook: 'With zero rehearsed opinions available, how would you reason aloud about dividing scarce desalinated water across residents, clinics, farms, and tourism?',
    tension:
      'Equal per-capita allocation versus pricing mechanisms versus essential-sector priority.',
    hiddenAssumptionHint:
      'Importing ideological habits from unrelated debates instead of modeling local constraints and incentives.',
    counterexampleAngle:
      'Pure equal rationing may starve small clinics or farms; pure surge pricing may price out low-income residents.',
    spokenPrompt:
      "Use the Honest Uncertainty Protocol (90s): You've never run a water utility - walk aloud through the first three questions you'd ask and the core trade-off you see.",
    recommendedScaffold: 'honest_uncertainty',
    recommendedDurationSec: 90,
  },
];

export const SPOKEN_SCAFFOLDS = [
  {
    id: 'pmeb',
    name: 'Point -> Mechanism -> Example -> Boundary (PMEB)',
    nameJa: '要点 -> 仕組み -> 具体例 -> 境界 (PMEB)',
    bestFor: 'Answering open conceptual questions cleanly without rambling.',
    trigger: 'My core take is [Point], mainly because [Mechanism].',
    beats: [
      { label: 'Point', hint: 'State the core take plainly in 1 sentence.' },
      {
        label: 'Mechanism',
        hint: 'Explain why or how it works (the causal hinge) in 1-2 sentences.',
      },
      {
        label: 'Example',
        hint: 'Pull the abstraction down to 1 vivid, specific real-world instance.',
      },
      {
        label: 'Boundary',
        hint: 'Name where the claim stops applying to prevent easy gotchas.',
      },
    ],
    sampleQuestion: 'Does journaling actually help people think better?',
    sampleAnswer:
      "I think journaling helps most when it forces externalization, not just venting. Thoughts inside your head feel complete even when they have huge logical gaps, and putting sentences on paper makes those gaps visible right away. For instance, last month I felt annoyed at a coworker for days, and once I tried to write down the exact timeline in three lines, I realized the real issue was an unclear handoff I had left vague. That said, if journaling turns into repeating the same grievance every morning without questioning it, it can reinforce rumination instead of clarity.",
    failureMode:
      'Jumping straight from a vague Point into a long anecdote while skipping the Mechanism or forgetting the Boundary, leaving the claim sounding like a personal diary entry rather than a transferable insight.',
  },
  {
    id: 'two_bucket_split',
    name: 'The Two-Bucket Split',
    nameJa: '二分類スプリット',
    bestFor: 'Complex, tangled, or loaded questions that bundle two distinct issues together.',
    trigger:
      'There are really two separate questions bundled in there: first [Bucket A], and second [Bucket B].',
    beats: [
      {
        label: 'Name the Bundle',
        hint: 'Pause the single yes/no label and split it into two clear buckets.',
      },
      {
        label: 'Bucket A',
        hint: 'State the first distinct mechanism or context cleanly.',
      },
      {
        label: 'Bucket B',
        hint: 'State the second mechanism where the outcome behaves differently.',
      },
      {
        label: 'Why the Split Matters',
        hint: 'Close by noting how mixing both under one word causes confusion.',
      },
    ],
    sampleQuestion: 'Is social media ruining teenage friendship?',
    sampleAnswer:
      "I'd split that into two different buckets. The first is day-to-day coordination and staying in touch with existing friends - there, messaging tools actually make connection easier, especially for isolated kids. The second bucket is public, algorithmically ranked status feeds where every interaction has a scoreboard - and that's where the evidence of anxiety and social comparison looks much darker. Mixing both buckets under one word, 'social media,' makes us talk past each other.",
    failureMode:
      'Inventing two decorative buckets that do not actually differ in causal mechanism, or rambling so long on Bucket A that you forget to deliver Bucket B.',
  },
  {
    id: 'zoom_out_reframe',
    name: 'The Zoom-Out Reframe',
    nameJa: '俯瞰リフレーム',
    bestFor: 'Premature either/or questions, false premises, or narrow tactical traps.',
    trigger:
      'Before answering yes or no, it helps to step back to the underlying goal or constraint...',
    beats: [
      {
        label: 'Step Back',
        hint: 'Briefly pause the narrow binary without dismissing the questioner.',
      },
      {
        label: 'Underlying Constraint',
        hint: 'Name the deeper goal, bottleneck, or incentive driving the issue.',
      },
      {
        label: 'Show What Shifts',
        hint: 'Trace how the tactical options look once viewed from the wider frame.',
      },
      {
        label: 'Land Back on the Question',
        hint: 'Explicitly circle back and answer the original question directly.',
      },
    ],
    sampleQuestion: 'Should startups ban meetings on Wednesdays?',
    sampleAnswer:
      'Before saying yes or no on a Wednesday ban, it helps to step back to what the team is actually starved for: uninterrupted four-hour blocks for deep work. If your calendar is already fragmented across Monday, Tuesday, and Thursday, declaring one meeting-free Wednesday often just crams twice as many meetings into Tuesday afternoon. So yes to protecting deep-work blocks, maybe no to a rigid Wednesday rule unless you also audit recurring meetings overall.',
    failureMode:
      'Politician Pivoting: zooming out to dodge an uncomfortable direct question and never landing back to answer what the listener actually asked.',
  },
  {
    id: 'honest_uncertainty',
    name: 'The Honest Uncertainty Protocol',
    nameJa: '率直な不確実性プロトコル',
    bestFor:
      'Questions outside your current expertise, active forecasts, or moments where you genuinely do not know yet.',
    trigger:
      "I don't know X for sure, so I won't pretend I do - but here's how I'd approach figuring it out...",
    beats: [
      {
        label: 'Clean Admission',
        hint: 'State plainly what you do not know without apologizing or bluffing.',
      },
      {
        label: 'Adjacent Principle',
        hint: 'Bring one relevant mechanism or constraint you do understand.',
      },
      {
        label: 'Missing Evidence',
        hint: 'Name the specific data or expert question you would check first.',
      },
      {
        label: 'Provisional Guess',
        hint: 'Optionally offer a clearly labeled, low-confidence lean.',
      },
    ],
    sampleQuestion: 'Will solid-state batteries dominate commercial aviation within a decade?',
    sampleAnswer:
      "Honestly, I don't know battery electrochemistry well enough to give you a confident timeline. What I do know from energy-density physics is that aviation faces a much harsher weight-to-energy penalty than cars, because airplanes have to lift their entire fuel mass off the ground - and unlike jet fuel, batteries don't get lighter as they discharge. So my first question before guessing would be where gravimetric energy density and certification timelines sit today for short-haul regional hops versus long-haul flights. My loose guess is small regional routes first, long-haul much later, though I'd happily defer to an aerospace engineer.",
    failureMode:
      'Either bluffing authoritative certainty outside your competence, or collapsing into social self-minimization ("sorry, I\'m totally clueless") instead of showing disciplined reasoning about what you would investigate.',
  },
  {
    id: 'freeform',
    name: 'Freeform Exploratory Flow',
    nameJa: '自由探索 (フレームなし)',
    bestFor:
      'Thinking aloud on a fresh observation or drafting raw spoken thoughts before selecting a tighter structure.',
    trigger: "Hold me lightly on this, because I'm working it out live, but...",
    beats: [
      {
        label: 'Raw Observation',
        hint: 'Start directly with the puzzle or moment that caught your attention.',
      },
      {
        label: 'Live Exploration',
        hint: 'Follow one concrete line of thought without censoring rough phrasing.',
      },
      {
        label: 'Natural Repair',
        hint: 'If a sentence comes out sloppy, pause cleanly and rephrase once.',
      },
      {
        label: 'Open Takeaway',
        hint: 'End with one provisional question or claim you want to tighten on Take 2.',
      },
    ],
    sampleQuestion:
      'What small everyday habit recently made you pause and ask why you actually do it?',
    sampleAnswer:
      "Hold me lightly on this, because I'm working it out live, but I noticed I reorganize my desktop folders whenever an intimidating writing draft is due. Wait, let me put that more cleanly: it isn't that I suddenly care about file hygiene, it's that small clerical tasks give an instant feeling of order when creative work feels uncertain. What I want to test next is how much of my daily 'prep' is real scaffolding versus polite avoidance.",
    failureMode:
      'Drifting through unrelated tangents with filler loops instead of landing on at least one concrete observation or testable question to refine in the revision pass.',
  },
];

export const GALEF_BIAS_TESTS = [
  {
    id: 'double_standard',
    name: 'The Double Standard Test',
    nameJa: '二重基準テスト',
    prompt:
      'Am I judging this behavior, mistake, or claim by a different standard than I would apply if an ally (or I myself) did the exact same thing?',
    exposes:
      'Tribal favoritism and fundamental attribution bias (excusing allies by context, condemning opponents by character).',
    scenario:
      'A rival company ships a buggy release and you call it "systemic negligence." Your favorite startup ships an identical bug and you call it "bold iteration speed." Flipping the company names immediately exposes the bias.',
  },
  {
    id: 'outsider',
    name: 'The Outsider Test',
    nameJa: '部外者テスト',
    prompt:
      'If I woke up fresh tomorrow with no prior investment, reputation, or history in this situation, would I choose to enter it today?',
    exposes: 'Sunk-cost fallacy, endowment effect, and identity lock-in.',
    scenario:
      'Staying in an unproductive research direction or draining project for a third year. Asking "If someone handed me this project fresh today, would I pick it over my alternatives?" cuts through emotional inertia.',
  },
  {
    id: 'conformity',
    name: 'The Conformity Test',
    nameJa: '同調テスト',
    prompt:
      'If I discovered tomorrow that my peer group, industry, or social circle suddenly opposed this view, would I still feel confident defending it on independent evidence?',
    exposes: 'Social desirability bias and tribal signaling masquerading as personal conviction.',
    scenario:
      'Realizing you strongly dismiss an unfamiliar artistic movement or policy mainly because clever people in your feed mock it, without having read a single primary source yourself.',
  },
  {
    id: 'selective_skeptic',
    name: 'The Selective Skeptic Test',
    nameJa: '選択的懐疑テスト',
    prompt:
      'If this exact study, headline, or anecdote supported the opposite side, how harshly would I scrutinize its sample size, funding, and methodology?',
    exposes:
      'Asymmetric evidential thresholds (low bar for flattering news, forensic bar for unwelcome news).',
    scenario:
      'Sharing a survey of 90 respondents because it confirms your intuition about remote work, while demanding randomized multi-year longitudinal data whenever a study contradicts you.',
  },
  {
    id: 'status_quo',
    name: 'The Status Quo Bias Test',
    nameJa: '現状維持バイアステスト',
    prompt:
      'If this practice, rule, or habit were not already the default, would I actively propose adopting it from scratch today?',
    exposes: 'Inertia, default-effect rationalization, and mistaking familiarity for optimality.',
    scenario:
      'Defending a mandatory weekly 90-minute status meeting because "we\'ve always synced on Mondays," when nobody would propose creating it if calendars started blank.',
  },
];

export const DISAGREEMENT_LAYERS = [
  {
    id: 'factual',
    name: 'Factual Disagreement',
    nameJa: '事実認識の対立',
    coreQuestion: 'What is empirically true about the world, past or present?',
    howItResolves:
      'Resolvable in principle via data, measurement, primary sources, or testable predictions.',
    failureWhenMisdiagnosed:
      'Treating a checkable empirical claim as an untouchable "personal opinion" or moral stance.',
  },
  {
    id: 'value',
    name: 'Value Disagreement',
    nameJa: '価値観・優先順位の対立',
    coreQuestion:
      'Given the same facts, which competing goods, risks, or ethical weights matter more?',
    howItResolves:
      'Clarified by naming the explicit trade-off and priority weights rather than pretending one side "doesn\'t understand the facts."',
    failureWhenMisdiagnosed:
      'Trying to "fact-check" someone out of a genuinely different priority (such as prioritizing rapid innovation versus minimizing downside disruption).',
  },
  {
    id: 'definitional',
    name: 'Definitional Disagreement (Verbal Dispute)',
    nameJa: '定義のすれ違い (言葉の対立)',
    coreQuestion: 'Are we attaching different meanings to the exact same contested word?',
    howItResolves:
      "Chalmers' Method of Elimination (2011): temporarily ban ('taboo') the contested word and restate both positions using lower-level concrete descriptions. If no disagreement survives, the dispute was purely verbal.",
    failureWhenMisdiagnosed:
      'Spending an hour debating whether an AI system is "truly creative" or whether remote work is "better" without unpacking what concrete criteria each speaker bundles into the label.',
  },
  {
    id: 'model_weighting',
    name: 'Model / Weighting Disagreement',
    nameJa: '因果モデル・重みづけの対立',
    coreQuestion:
      'Even sharing facts, definitions, and broad values, do we disagree on causal mechanisms, base rates, second-order effects, or time horizons?',
    howItResolves:
      'Clarified by tracing explicit causal chains, naming the hinge assumption (crux), and comparing short-term versus long-term projections.',
    failureWhenMisdiagnosed:
      'Accusing the other person of bad values when they actually share your goal but predict opposite second-order consequences of the same intervention.',
  },
];

export const LANGUAGE_FRICTION_DRILLS = [
  {
    id: 'drill-01',
    context: 'Engineering Post-Mortem Meeting',
    situation:
      'After a payment outage, you start tracing how an outdated staging environment let the bug through. A frustrated director cuts in: "Stop making excuses - just own the mistake."',
    artificialResponse:
      'There is a crucial difference between a "technical anomaly" and a "culpable error," and furthermore, utilizing root-cause terminology is categorically distinct from shirking accountability.',
    artificialFlaw:
      'Pedantic Hair-Splitting + Thesaurus Inflation: splits awkward jargon synonyms instead of cleanly separating accountability from causal diagnosis, sounding defensive in a live room.',
    targetFunctionId: 'fn-01',
    options: [
      {
        label: 'Option A',
        register: 'conversational',
        text: "Wait, let's separate an explanation from an excuse for a second. I own the missed sign-off completely - tracing the staging gap isn't about dodging blame, it's about making sure this exact bug can't happen Monday.",
        isNatural: true,
        feedback:
          'Natural and direct. It takes explicit ownership, draws the exact operational distinction (explanation vs. excuse), and keeps the tone collaborative.',
      },
      {
        label: 'Option B',
        register: 'analytical',
        text: 'There is a crucial difference between a "glitch" and an "incident," and it is worth noting that analyzing causality should not be conflated with moral culpability.',
        isNatural: false,
        feedback:
          'Falls into the Pedantic Hair-Splitting trap ("glitch" vs. "incident" does not change the action) and uses stiff essay prose in a tense live meeting.',
      },
      {
        label: 'Option C',
        register: 'crisp',
        text: 'No excuses. We messed up and we will simply work harder next sprint.',
        isNatural: false,
        feedback:
          'Avoids defensiveness, but abandons the distinction altogether and leaves the team without the staging fix needed to prevent a repeat outage.',
      },
    ],
  },
  {
    id: 'drill-02',
    context: 'Quarterly Budget Review',
    situation:
      'The CFO asks directly: "Did the platform migration exceed the Q2 budget?" You know it went 14% over because vendor API integration took twice as long as scoped.',
    artificialResponse:
      "Honestly, the real question here isn't whether we went over budget - the real question is whether we are bold enough to invest in long-term transformation!",
    artificialFlaw:
      "The Politician's Dodge: uses a reframe phrase to evade a direct, legitimate yes-or-no question, triggering instant skepticism.",
    targetFunctionId: 'fn-02',
    options: [
      {
        label: 'Option A',
        register: 'crisp',
        text: 'Yes, we ran 14% over budget. The sharper question now is why our scoping template missed third-party API integration time so we do not repeat that miss in Q3.',
        isNatural: true,
        feedback:
          'Clean executive control. Answering the direct factual question first earns the right to reframe toward the higher-leverage root cause.',
      },
      {
        label: 'Option B',
        register: 'conversational',
        text: "Before we get hung up on a yes or no about budget numbers, can we zoom out and talk about how excited customers are about our vision?",
        isNatural: false,
        feedback:
          'Classic Politician Pivot. Dodging a direct number in a budget review destroys credibility before the reframe even lands.',
      },
      {
        label: 'Option C',
        register: 'analytical',
        text: 'Framing this as a budget variance binary assumes a narrow accounting lens that may obscure our strategic velocity.',
        isNatural: false,
        feedback:
          'Inflated abstraction masking evasion. Never hide a concrete number behind "strategic velocity."',
      },
    ],
  },
  {
    id: 'drill-03',
    context: 'Growth Strategy Memo Review',
    situation:
      'A colleague submits a forecast claiming self-serve sign-ups will triple mid-market annual contracts next quarter. You notice enterprise buyers almost always demand a lengthy security review first.',
    artificialResponse:
      'Your memo naively assumes you can ignore enterprise security requirements, which proves you have never actually sold to mid-market IT teams.',
    artificialFlaw:
      'Mind-Reading & Ad Hominem Attack: turns assumption-surfacing into a personal jab about competence instead of inspecting the proposition.',
    targetFunctionId: 'fn-03',
    options: [
      {
        label: 'Option A',
        register: 'analytical',
        text: 'For the self-serve projection to hold, one unstated premise has to be true: that mid-market buyers will approve annual contracts without a formal security review. Does the forecast still hold if security reviews add six weeks?',
        isNatural: true,
        feedback:
          'Sharp and non-accusatory. It targets the model premise cleanly and closes with a testable question the author can answer constructively.',
      },
      {
        label: 'Option B',
        register: 'conversational',
        text: "Notice what's baked into your thinking: you're assuming security teams just rubber-stamp everything because you want the numbers to look good.",
        isNatural: false,
        feedback:
          'Falls into the Mind-Reading trap by attributing motivated bad faith ("because you want the numbers to look good") rather than testing the premise.',
      },
      {
        label: 'Option C',
        register: 'crisp',
        text: 'Interesting forecast, though maybe we should possibly look at security at some point if relevant.',
        isNatural: false,
        feedback:
          'Too vague to surface the load-bearing assumption; leaves the forecast error unexamined.',
      },
    ],
  },
  {
    id: 'drill-04',
    context: 'Economics & Market Design Brief',
    situation:
      'Your draft argues: "Market competition always guarantees high service quality." An editor notes that patients rarely know whether a complex surgery or financial plan was actually top quality.',
    artificialResponse:
      'Market competition could perhaps sometimes possibly tend to encourage relatively decent quality in certain industries under some circumstances.',
    artificialFlaw:
      'Death by Hedging (Epistemic Cowardice): stacks vague escape words until the claim conveys zero testable information.',
    targetFunctionId: 'fn-04',
    options: [
      {
        label: 'Option A',
        register: 'analytical',
        text: "Competitive pricing disciplines quality reliably when consumers can inspect performance before buying; it weakens sharply in 'credence goods' like complex surgery or financial advice, where buyers struggle to evaluate quality even afterward.",
        isNatural: true,
        feedback:
          'Textbook strong scoping. Naming the concrete boundary variable (whether buyers can inspect quality) makes the claim sharper and stronger, not weaker.',
      },
      {
        label: 'Option B',
        register: 'conversational',
        text: 'I mean, competition sort of helps quality most of the time, arguably, give or take a few weird exceptions.',
        isNatural: false,
        feedback:
          'Vague hedging ("sort of," "arguably," "weird exceptions") blurs the claim without telling the reader where the boundary actually lies.',
      },
      {
        label: 'Option C',
        register: 'crisp',
        text: 'Competition never works in healthcare or finance.',
        isNatural: false,
        feedback:
          'Over-corrects from one brittle absolute into the opposite brittle absolute instead of specifying the observability boundary.',
      },
    ],
  },
  {
    id: 'drill-05',
    context: 'Pricing Decision Meeting',
    situation:
      'Your team asks whether switching from monthly to annual-only billing will raise net revenue. You lean yes based on retention data, but nobody has tested price sensitivity among student users yet.',
    artificialResponse:
      "I could be completely wrong, sorry, I'm not a pricing expert, just my humble two cents, but I am roughly 63.4% confident it might maybe lift revenue.",
    artificialFlaw:
      'False Humility + False Precision: apologizes for speaking while inventing a fake decimal percentage ("63.4%") that no model actually produced.',
    targetFunctionId: 'fn-05',
    options: [
      {
        label: 'Option A',
        register: 'conversational',
        text: "My working intuition is that annual-only billing will lift net revenue, though I'm only about 60% sure because we haven't tested how price-sensitive our student tier is yet.",
        isNatural: true,
        feedback:
          'Clean three-part calibration: clear directional lean, honest coarse confidence band (~60%), and the exact missing evidence that would update it.',
      },
      {
        label: 'Option B',
        register: 'crisp',
        text: 'Annual-only billing will definitely lift revenue - guaranteed. We should switch tomorrow.',
        isNatural: false,
        feedback:
          'Performs unfounded certainty while hiding an unmeasured downside risk in the student cohort.',
      },
      {
        label: 'Option C',
        register: 'analytical',
        text: 'My probabilistic posterior sits at 61.8%, though I apologize in advance if this tentative estimate is completely off base.',
        isNatural: false,
        feedback:
          'Mixes robotic rationalist jargon ("61.8% posterior") with timid social hedging ("apologize in advance").',
      },
    ],
  },
  {
    id: 'drill-06',
    context: 'Cross-Team Architecture Debate',
    situation:
      'You want to retire a legacy API this quarter, while the clinical partnerships lead wants to keep it alive another year for three hospital clients with strict compliance cycles.',
    artificialResponse:
      'Let me steelman your view: you basically prefer holding onto legacy clutter because migrating clients feels inconvenient - HOWEVER, we need to innovate.',
    artificialFlaw:
      'Trojan-Horse "Fake Steelman": drops the buzzword "steelman" while caricaturing the colleague\'s real compliance constraint as mere inconvenience.',
    targetFunctionId: 'fn-09',
    options: [
      {
        label: 'Option A',
        register: 'analytical',
        text: "The strongest case for keeping the legacy API alive another year isn't reluctance to modernize; it's that three hospital clients run life-critical integrations on it and need a twelve-month compliance window to migrate safely. Taking that seriously, how can we isolate legacy maintenance cost without freezing our new roadmap?",
        isNatural: true,
        feedback:
          'Passes Rapoport Step 1 cleanly in plain English without cliquish jargon, then turns the shared constraint into a constructive design question.',
      },
      {
        label: 'Option B',
        register: 'conversational',
        text: "To steelman your side, I totally get that change is scary for hospital teams, but at the end of the day we can't let fear dictate architecture.",
        isNatural: false,
        feedback:
          'Condescending fake steelman ("change is scary") that erases the real regulatory compliance window and triggers defensiveness.',
      },
      {
        label: 'Option C',
        register: 'crisp',
        text: 'Great point about hospitals! I completely agree we should never break anything, except we really have to shut the API down next month.',
        isNatural: false,
        feedback:
          'Empty politeness sandwich that contradicts itself mid-sentence without engaging the compliance problem.',
      },
    ],
  },
  {
    id: 'drill-07',
    context: 'Product Onboarding Review',
    situation:
      'A teammate argues that onboarding feels clunky and proposes spending a month reshooting tutorial videos. Support tickets actually show users understand the buttons but stall on permissions setup.',
    artificialResponse:
      'I love your video idea and totally agree with everything you said, except honestly the whole proposal misses the point and we should scrap it.',
    artificialFlaw:
      'Fake Agreement / Compliment Sandwich: praises a solution you actually reject, making the pivot sound abrupt and insincere.',
    targetFunctionId: 'fn-10',
    options: [
      {
        label: 'Option A',
        register: 'conversational',
        text: "I agree with your diagnosis that onboarding feels clunky right now; where I land differently is on whether rebuilding the tutorial videos will fix it. Looking at support tickets, users aren't confused about buttons - they're getting stuck on permissions setup.",
        isNatural: true,
        feedback:
          'Pinpoints genuine convergence (onboarding is clunky) and the exact axis of divergence (fix target backed by ticket evidence) without fake flattery.',
      },
      {
        label: 'Option B',
        register: 'crisp',
        text: 'Actually, I completely disagree. Tutorial videos are a waste of time.',
        isNatural: false,
        feedback:
          'Bluntly dismissive opener that throws away shared ground on the diagnosis and omits the ticket evidence explaining why.',
      },
      {
        label: 'Option C',
        register: 'analytical',
        text: 'Your initiative demonstrates tremendous dedication to user enablement, though perhaps we might also consider permissions as an adjacent synergy.',
        isNatural: false,
        feedback:
          'Corporate fog that buries the real disagreement under polite filler, leaving the team likely to waste a month on the wrong fix.',
      },
    ],
  },
  {
    id: 'drill-08',
    context: 'Live Executive Q&A',
    situation:
      'Mid-presentation, a VP challenges your database migration plan: "Won\'t this hurt Q2 margins while delaying two customer features?" You need three seconds to separate short-term cost from outage risk.',
    artificialResponse:
      "Oh, that's such a brilliant question! Um, yeah, so like, wait - let me step back - actually let me rephrase what I was going to say, basically margins are super important, you know...",
    artificialFlaw:
      'Chronic Stalling & Filler Spiral: fills the 200ms turn-taking gap with flattery, filler loops, and serial self-interruptions instead of taking one calm pause.',
    targetFunctionId: 'fn-11',
    options: [
      {
        label: 'Option A',
        register: 'crisp',
        text: "Give me three seconds on that - it's a sharp pushback and I want to answer both pieces cleanly. ... On cost, yes, migration trims Q2 margin; on reliability, staying on the old database carries an outage risk that dwarfs that cost.",
        isNatural: true,
        feedback:
          'Exemplifies the Golden Pause Rule: one composed pause followed by a clean two-part answer that faces both halves of the pushback directly.',
      },
      {
        label: 'Option B',
        register: 'conversational',
        text: "Wait, let me back up... actually hold on, I'm mushing two points together... wait, let me start over one more time.",
        isNatural: false,
        feedback:
          'Serial self-interrupting without landing a claim. Repair works when you reset decisively once and speak clearly.',
      },
      {
        label: 'Option C',
        register: 'analytical',
        text: 'Margins are always secondary to infrastructural excellence, so there is no real trade-off here.',
        isNatural: false,
        feedback:
          'Rushes to fill silence with a defensive absolute that denies an obvious short-term trade-off.',
      },
    ],
  },
];

// Clean lookup helpers for cross-referencing across Lessons, Language Studio, Lab & Spoken Studio
export function getClearThoughtFunction(id) {
  return CLEAR_THOUGHT_FUNCTIONS.find((fn) => fn.id === id) || null;
}

export function getConceptualDistinction(id) {
  return CONCEPTUAL_DISTINCTIONS.find((d) => d.id === id) || null;
}

export function getSpokenScaffold(id) {
  return SPOKEN_SCAFFOLDS.find((s) => s.id === id) || SPOKEN_SCAFFOLDS[0];
}

export function getStarterSeed(id) {
  return IDEA_STARTER_SEEDS.find((s) => s.id === id) || null;
}
