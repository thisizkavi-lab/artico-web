/**
 * Artico Ideas & Expression - Redesigned Curriculum Parts IV, V, and VI
 * Lessons 10 through 18:
 *   Part IV (10-12): Translating Thought into Language
 *   Part V  (13-15): Precision, Concision, and Clarity
 *   Part VI (16-18): The Art of Explanation
 *
 * Grounded strictly in verified primary scholarship and live-verified video segments (iv-12..iv-22).
 * Epistemic standard: communicative/rhetorical craft is always separated from logical soundness and truth.
 */

export const PARTS_4_TO_6_LESSONS = [
  // ===========================================================================
  // PART IV: TRANSLATING THOUGHT INTO LANGUAGE (Lessons 10 - 12)
  // ===========================================================================
  {
    id: '10',
    partId: 'part-4',
    partNum: 'IV',
    title: 'Discovery Over Transcription & Claim Surgery',
    titleJa: '書き写しではなく発見としての言語化と主張の精密診断',
    summary:
      'Replace the transcription myth with iterative articulation, run the 4-Question Claim Audit on fuzzy intuitions, and build scoped Anchor-Scope-Mechanism claims.',
    summaryJa:
      '「頭の中の完成文を書き写す」という誤解を手放し、4つの主張診断とASM（具体アンカー・適用範囲・因果メカニズム）で曖昧な直感を精密な命題へ鍛える。',
    goal:
      'Use speaking and drafting as diagnostic tools to expose hidden vagueness and transform raw intuitions into falsifiable, directional claims.',
    goalJa:
      '話すこと・書くことを思考の発見装置として使い、曖昧な直感を反証可能で因果方向の明確な主張へ変換できるようになる。',
    estimatedMinutes: 22,
    videoIds: ['iv-12'],
    languageFunctionIds: ['fn-03', 'fn-04'],
    distinctionIds: ['dist-09'],
    intro:
      'Many capable thinkers freeze when translating a rich intuition into English because they assume articulate people first assemble finished sentences silently in their heads and simply read them off. Cognitive science shows the exact opposite: inner thought is elliptical shorthand, and the friction you feel mid-sentence is the precise moment an untested intuition is forced to become a real, inspectable claim. Pairing that discovery mindset with C. Thi Nguyen\'s warning against "cognitive sugar" (iv-12) keeps you honest about when an idea merely feels clear versus when it actually holds up.',
    principles: [
      {
        title: 'Articulation Is Discovery, Not Transcription',
        body:
          'Lev Vygotsky demonstrated that internal "inner speech" is radically condensed and predicative: because you already know your own subject and mood, an associative flash feels complete until external language demands explicit subjects, causal links, and boundaries. Expert thinkers shift from "knowledge-telling" (dumping topic associations in memory order) to "knowledge-transforming" (running a feedback loop between what they believe is true and what each sentence commits them to). Friction while drafting or speaking is not a sign of weak intellect; it is your diagnostic alarm ringing.',
        scholarlyAnchor:
          'Vygotsky (1934/1962), Thought and Language; Bereiter & Scardamalia (1987); Emig (1977); Chi et al. (1994); Forster (1927); Didion (1976); Elbow (1973).',
        misconception:
          'Articulate speakers assemble polished thoughts silently first and merely transcribe them into words, so stumbling halfway through a sentence means you lack clarity or English fluency.',
      },
      {
        title: 'Puncturing the Illusion of Explanatory Depth (IOED)',
        body:
          'People routinely overestimate how well they understand familiar systems and public policies until asked to explain how they work step by step. Crucially, research reveals a striking asymmetry: asking people to list reasons why they hold an opinion leaves false confidence untouched, whereas asking them to trace the actual causal mechanism reliably exposes where understanding stops. As C. Thi Nguyen warns (iv-12), our brains use felt clarity as a stopping cue, which makes tidy slogans and vanity metrics act like "cognitive sugar" detached from real understanding.',
        scholarlyAnchor:
          'Rozenblit & Keil (2002), Cognitive Science; Fernbach, Rogers, Fox, & Sloman (2013), Psychological Science; C. Thi Nguyen (2021 / iv-12).',
        misconception:
          'If I can quickly rattle off three plausible reasons supporting my opinion and it feels crystal clear in my head, I genuinely understand how the underlying system works.',
      },
      {
        title: 'The 4-Question Claim Audit ("Wait, What Am I Really Claiming?")',
        body:
          'Before polishing word choice, audit any raw intuition with four sharp checks: (1) Claim-Type Check: is this descriptive (what exists), causal (what drives what), normative (what we ought to do), or definitional? (2) Falsification / Friction Test: what concrete counterexample would force me to revise this? If nobody could plausibly disagree, the sentence carries zero information. (3) Load-Bearing Predicate Test: replace foggy placeholder verbs ("impacts", "affects", "shapes", "is tied to") with directional verbs ("crowds out", "masks", "accelerates", "redistributes risk toward"). (4) Implicit Contrast Test: compared to what, over what time horizon, and for which group?',
        scholarlyAnchor:
          'Epistemic claim typology and falsifiability discipline (Artico Part IV Diagnostic Framework).',
        misconception:
          'A broad, unobjectionable statement like "Culture shapes long-term organizational success" is a strong thesis because everyone in the room nods in agreement.',
      },
      {
        title: 'The ASM Framework: Anchor + Scope + Mechanism',
        body:
          'Building on S. I. Hayakawa\'s Ladder of Abstraction, foggy thought stays stuck on high-rung umbrella nouns ("alignment", "innovation", "human nature"), while mere storytelling stays stuck at the bottom rung ("My coworker hated the tool") without extracting a transferable idea. High-clarity expression executes three deliberate moves: pin the claim to an observable Concrete Anchor, mark the Scope Boundary where it holds and where it stops holding, and state the Causal Mechanism explaining how the gears actually turn.',
        scholarlyAnchor:
          'S. I. Hayakawa (1949), Language in Thought and Action (Ladder of Abstraction).',
        misconception:
          'Sounding intellectual means keeping your claims abstract and universal rather than tying them to concrete observables and narrow boundary conditions.',
      },
    ],
    beforeAfter: {
      question: 'Does removing user friction always produce better product design?',
      weak:
        'Good design is mostly about removing friction so users get a smooth, seamless experience across every part of a product.',
      weakDiagnosis:
        'Over-broad scope (treats routine actions and irreversible errors identically), relies on unfalsifiable praise words ("smooth", "seamless"), and omits the cognitive mechanism explaining when friction helps rather than harms.',
      steps: [
        {
          name: '1. Claim-Type & Falsification Test',
          text:
            'This is a normative and causal claim ("removing friction improves outcomes"). Counterexample: one-tap deletion of a production database or accidental wire transfers would be disastrous if completely frictionless.',
          why: 'Finds the exact real-world exception that breaks the universal intuition.',
        },
        {
          name: '2. Scope Boundary (Implicit Contrast)',
          text:
            'Split the domain: routine, low-stakes, reversible tasks (like tapping a transit card) versus high-stakes, irreversible actions (like deleting production data or wiring $50,000).',
          why: 'Replaces a floating universal ("always better") with explicit operating conditions.',
        },
        {
          name: '3. Concrete Anchor & Directional Mechanism',
          text:
            'In high-stakes irreversible tasks, a confirmation prompt that requires typing the target name interrupts automatic habit loops and prevents catastrophic slips.',
          why: 'Replaces vague "helps users" with an observable interface anchor and an active cognitive verb ("interrupts").',
        },
        {
          name: '4. Final ASM Formulation',
          text:
            'In routine utility tasks like paying a transit fare, removing friction raises adoption. In high-stakes irreversible actions like deleting a production database or wiring $50,000, intentional friction - such as a confirmation summary requiring you to type the target name - interrupts automatic habit loops and prevents catastrophic slips.',
          why: 'Unites Anchor, Scope, and Mechanism in plain, falsifiable General American English.',
        },
      ],
      strong:
        'In routine utility tasks like paying a transit fare, removing friction raises adoption. In high-stakes irreversible actions like deleting a production database or wiring $50,000, intentional friction - such as a confirmation summary requiring you to type the target name - interrupts automatic habit loops and prevents catastrophic slips.',
      soundnessCheck:
        'Even this sharper claim has a testable boundary: if an irreversible action happens under extreme time pressure (such as triggering an emergency shutoff brake), typing a target name introduces dangerous latency. Good friction design must weigh irreversibility alongside response-time urgency.',
    },
    lab: {
      kind: 'claim-surgery',
      title: 'Claim Surgery X-Ray: 4-Question Audit + ASM Upgrade',
      titleJa: '主張の精密診断X線: 4つの監査質問とASMアップグレード',
      instructions:
        'Inspect three real fuzzy intuitions layer by layer. Walk through the 4-Question Claim Audit and watch how naming the Anchor, Scope, and Mechanism turns each fog bank into a crisp, testable claim.',
      instructionsJa:
        '曖昧な3つの直感を層ごとに分解します。4つの主張監査質問を順にたどり、アンカー（具体対象）・スコープ（適用範囲）・メカニズム（因果構造）を明示することで、霧のような感覚が明確で検証可能な主張へ変わる過程を確認してください。',
      data: {
        cases: [
          {
            id: 'cs-workplace',
            title: 'Case 1: Workplace Strategy',
            original:
              'I just think our company has a communication problem, and leadership needs to be more transparent about priorities so teams feel more aligned.',
            layers: [
              {
                label: '1. Claim-Type & Fog Diagnosis',
                badge: 'Umbrella Nouns',
                finding:
                  '"Communication problem", "transparent", and "aligned" are high-rung umbrella nouns. The sentence blurs a descriptive complaint with a normative demand without saying whether leadership hides decisions, reverses course mid-quarter, or floods Slack with conflicting updates.',
                fix:
                  'Name the claim type explicitly (causal operational diagnosis) and strip every umbrella noun that hides what actually happened.',
              },
              {
                label: '2. Falsification & Implicit Contrast',
                badge: 'Friction Test',
                finding:
                  'Fails the Friction Test: literally nobody opposes "transparency" or "alignment". Because no observable failure mode is named, leadership can nod warmly and change nothing.',
                fix:
                  'Rewrite until an informed executive could inspect real calendars or project lists and plausibly confirm or refute the claim.',
              },
              {
                label: '3. Load-Bearing Predicate & Mechanism',
                badge: 'Directional Engine',
                finding:
                  'The real failure is not missing information; it is unranked priorities. Adding new "top priorities" mid-quarter without explicitly pausing older ones pushes unresolved executive trade-offs down onto middle managers.',
                fix:
                  'Replace weak vague verbs ("needs to be more transparent", "feel aligned") with directional operational verbs ("adds without pausing", "spends two days a week negotiating").',
              },
              {
                label: '4. ASM Upgrade (Anchor + Scope + Mechanism)',
                badge: 'Anchor + Scope + Mechanism',
                finding:
                  'Raw intuition hovered at the top of Hayakawa\'s abstraction ladder with zero observable anchor, team scope, or decision bottleneck.',
                fix:
                  'Anchor: team leads spending two days a week negotiating trade-offs. Scope: engineering and product teams mid-quarter. Mechanism: unranked executive additions without explicit pauses force downstream teams to arbitrate conflicting goals.',
              },
            ],
            upgraded:
              'Our engineering and product teams aren\'t suffering from a lack of information; they\'re suffering from unranked priorities. Because leadership adds new "top priorities" mid-quarter without explicitly pausing older ones, team leads spend two days a week negotiating trade-offs that executives never resolved.',
            boundaryNote:
              'Falsifiability check: a leader can now actually verify or dispute this ("Did we fail to pause Project B, or are team leads over-meeting?"). That testable boundary turns venting into actionable diagnosis.',
          },
          {
            id: 'cs-attention',
            title: 'Case 2: Technology & Attention',
            original:
              'Short-form video is ruining young people\'s brains and destroying deep thinking.',
            layers: [
              {
                label: '1. Claim-Type & Fog Diagnosis',
                badge: 'Claim Collision',
                finding:
                  'Mixes an extreme neurobiological causal claim ("ruining brains") with a sweeping cultural lament ("destroying deep thinking"). Neither verb specifies an observable cognitive change.',
                fix:
                  'Separate measurable behavioral habits (task-initiation friction) from unsupported claims about permanent brain damage.',
              },
              {
                label: '2. Falsification & Implicit Contrast',
                badge: 'Baseline Check',
                finding:
                  'Fails the Implicit Contrast check: compared to what? Does heavy feed use permanently lower raw intelligence, or does it raise the activation barrier for starting slow-reward tasks?',
                fix:
                  'Set an explicit contrast: a 15-second novelty baseline versus a 40-minute delayed-payoff task requiring tolerance of initial confusion.',
              },
              {
                label: '3. Load-Bearing Predicate & Mechanism',
                badge: 'Psychological Mechanism',
                finding:
                  '"Ruining" and "destroying" act as emotional slogans rather than causal explanations of how short-form feeds alter attention.',
                fix:
                  'Name the specific directional mechanism: algorithmically ranked feeds recalibrate baseline boredom tolerance so slow-payoff study feels disproportionately aversive to begin.',
              },
              {
                label: '4. ASM Upgrade (Anchor + Scope + Mechanism)',
                badge: 'Anchor + Scope + Mechanism',
                finding:
                  'Unscoped universal claims ("short-form video" in general, "young people\'s brains") invite immediate refutation from educational micro-clips and moderate users.',
                fix:
                  'Scope: heavy daily use of algorithmically ranked short-form feeds. Anchor: 15-second novelty hits vs. 40 minutes of slow-reward focus. Mechanism: recalibrated boredom tolerance rather than lower raw intelligence.',
              },
            ],
            upgraded:
              'Heavy daily use of algorithmically ranked short-form feeds doesn\'t necessarily lower raw intelligence, but it appears to recalibrate boredom tolerance: when your baseline expects a novelty hit every fifteen seconds, tasks whose payoff arrives after forty minutes of confusion feel disproportionately aversive.',
            boundaryNote:
              'Notice the calibrated verb ("appears to recalibrate") and scope boundary ("heavy daily use"): this keeps the psychological claim testable against longitudinal attention studies without overclaiming neurobiological ruin.',
          },
          {
            id: 'cs-data',
            title: 'Case 3: Data-Driven Decisions',
            original:
              'Sometimes having too much data actually makes decisions worse.',
            layers: [
              {
                label: '1. Claim-Type & Fog Diagnosis',
                badge: 'Floating Qualifier',
                finding:
                  'Accurate information normally beats blindness. Saying data "sometimes makes decisions worse" states a paradoxical hunch without naming what makes extra data flip from helpful to harmful.',
                fix:
                  'Replace the vague hedge "sometimes" with the exact structural properties of data that degrade judgment.',
              },
              {
                label: '2. Falsification & Implicit Contrast',
                badge: 'Turning Point',
                finding:
                  'Without naming the threshold condition, anyone can refute the claim with obvious cases where extra diagnostic tests or sensors clearly improved decisions.',
                fix:
                  'Specify the turning point: adding metrics degrades judgment once those metrics are noisy, easily gamed, or uncalibrated to the real goal (echoing C. Thi Nguyen\'s Value Capture in iv-12).',
              },
              {
                label: '3. Load-Bearing Predicate & Mechanism',
                badge: 'Attention Shift',
                finding:
                  '"Makes decisions worse" hides how extra numbers actually bend human reasoning.',
                fix:
                  'Name the exact cognitive distortion: decision-makers overweight whatever happens to be easily quantifiable and underweight harder-to-measure structural risks.',
              },
              {
                label: '4. ASM Upgrade (Anchor + Scope + Mechanism)',
                badge: 'Anchor + Scope + Mechanism',
                finding:
                  'An unscoped paradox sounds clever yet leaves teams with no criterion to audit their own dashboards.',
                fix:
                  'Combine scope (noisy, gameable, uncalibrated metrics) with mechanism (asymmetric weighting of easy proxies over structural risk).',
              },
            ],
            upgraded:
              'Adding more metrics degrades judgment once those metrics are noisy, easily gamed, or uncalibrated to the real goal: decision-makers overweight whatever happens to be easily quantifiable and underweight harder-to-measure structural risks.',
            boundaryNote:
              'This boundary cuts both ways: well-calibrated, hard-to-game metrics (such as surgical mortality tracking or latency percentiles) genuinely sharpen decisions; the failure arises strictly when proxy legibility crowds out unmeasured risk.',
          },
        ],
      },
    },
    frames: [
      'Wait, what I\'m actually claiming here isn\'t X; it\'s the narrower mechanism that...',
      'Compared to [baseline], this holds when [condition A], but breaks down once [condition B].',
      'Instead of saying X "impacts" Y, the specific directional link is that X crowds out / accelerates Y.',
      'To test whether my claim holds, look for a counterexample where...',
      'To anchor that abstract point in an observable case, look at what happens when...',
    ],
    tasks: [
      {
        id: '10-a',
        title: 'ASM Surgery: Memorization in the Age of Search & AI',
        kind: 'write',
        prompt:
          'Take the vague intuition "Memorization is outdated in the age of search engines and AI." Run the 4-Question Claim Audit and rewrite it in 2 to 4 sentences using the ASM Framework (Concrete Anchor + Scope Boundary + Causal Mechanism).',
        starting:
          'Memorizing isolated trivia is low-leverage when lookup takes two seconds; however, when you need to evaluate...',
        checks: [
          'Explicitly distinguishes where lookup beats memorization (Scope) from where stored schemas are required.',
          'Includes at least one concrete observable anchor (e.g., reading a medical chart, legal contract, or debugging production code).',
          'Names a genuine cognitive mechanism (e.g., working-memory bandwidth limits) rather than placeholder verbs like "shapes" or "impacts".',
          'Passes the Falsification Test: a knowledgeable educator could meaningfully test or debate your claim.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Cognitive Bandwidth Mechanism)',
            text:
              'Memorizing isolated dates or obscure syntax is low-leverage when lookup takes two seconds. Yet you cannot think critically about a medical chart or a legal contract without foundational schemas stored in long-term memory, because working memory can only hold a few unfamiliar chunks at once; if every term requires a lookup, you run out of cognitive bandwidth before spotting contradictions.',
            note: 'Balances scope cleanly and anchors the causal claim in working-memory limits.',
          },
          {
            label: 'Approach B (Verification & Hallucination Boundary)',
            text:
              'Search engines and AI eliminate much of the need to memorize low-stakes reference facts, such as zip codes or API parameter order. For high-stakes analytical work like auditing financial filings, however, internalized domain baselines remain essential: without mental reference ranges stored in memory, you cannot notice when an AI summary silently fabricates an impossible number.',
            note: 'Uses a different concrete anchor (financial auditing) and an error-detection mechanism while satisfying the exact same ASM discipline.',
          },
        ],
      },
      {
        id: '10-b',
        title: 'ASM Surgery: Why Experienced Teams Resist Change',
        kind: 'write',
        prompt:
          'Take the attribution shortcut "People resist change because they\'re stubborn." Replace the personality label with an Anchor-Scope-Mechanism claim explaining the real incentive or status mechanism behind workplace resistance, plus the condition under which resistance drops.',
        starting:
          'Experienced employees rarely resist a new workflow out of raw stubbornness; resistance usually spikes when...',
        checks: [
          'Replaces a circular trait label ("stubborn") with an observable incentive, risk, or competence mechanism.',
          'Names concrete stakeholders (who bears the transition cost vs. who captures the upside).',
          'Includes a scope boundary specifying the condition under which resistance drops.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Tacit Competence & Asymmetric Risk)',
            text:
              'Experienced employees rarely resist a new workflow out of raw stubbornness; they resist when a redesign wipes out their hard-won tacit competence while shifting transition risk onto them and giving the upside to management. Resistance drops sharply when the people bearing the switching cost help design the rollout and retain status during the learning dip.',
            note: 'Turns a lazy personality accusation into a testable organizational-incentive mechanism.',
          },
          {
            label: 'Approach B (Past Rollout Memory & Coordination Cost)',
            text:
              'When veteran nurses or engineers push back against new software, the driver is often institutional memory rather than inflexibility: if the previous two top-down rollouts added manual work without retiring legacy checklists, workers rationally predict another net loss of time. Pushback falls when leadership retires an old burden before adding a new tool.',
            note: 'Grounds the mechanism in rational updating from prior failed rollouts and offers a concrete counter-condition.',
          },
        ],
      },
      {
        id: '10-c',
        title: 'Spoken "Cognitive Sugar" Audit (C. Thi Nguyen, iv-12)',
        kind: 'speak',
        seconds: 90,
        prompt:
          'Pick one crisp metric or dashboard number from work, school, or social media (such as GPA, daily step count, lines of code written, or LinkedIn impressions). In 90 seconds, explain: (1) what real human value it was meant to track, (2) where the feeling of clarity from the number comes apart from real quality, and (3) how to use the metric without letting it capture your judgment.',
        starting:
          'One metric that feels wonderfully clear in my field is... It was originally meant to track..., yet the score comes apart from reality when...',
        checks: [
          'Names the legitimate original goal of the metric without cynically dismissing all measurement.',
          'Explains the exact mechanism by which optimizing the number diverges from the underlying human value.',
          'Offers a scoped operational rule for keeping the metric subordinate to broader judgment.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Customer Support Average Handle Time)',
            text:
              'In customer support, average handle time feels wonderfully crisp: shorter calls look like faster service. Originally, the metric was meant to track whether customers got answers without waiting on hold. Where felt clarity splits from reality is the moment bonuses tie directly to call length: agents rush customers off the phone before fixing root problems, so repeat callbacks climb even while the dashboard turns green. The fix isn\'t abandoning timers; it\'s pairing handle time with 14-day repeat-contact rates so speed can never masquerade as resolution.',
            note: 'Cleanly applies Nguyen\'s Value Capture mechanism and finishes with a balanced metric guardrail.',
          },
          {
            label: 'Approach B (Academic Exam Scores / GPA)',
            text:
              'A standardized test score gives instant artificial clarity: a 94 looks unambiguously better than an 82. At its best, grading tracks whether a student built reliable foundations across a syllabus. Yet the feeling of clarity separates from real understanding when students optimize strictly for predictable question templates and forget the material three weeks later. Treating scores as a coarse floor check rather than the definition of mastery lets you use exams for feedback without mistaking high marks for transferable thinking.',
            note: 'Preserves balance (grades are not useless) while isolating where felt clarity diverges from durable understanding.',
          },
        ],
      },
    ],
  },

  {
    id: '11',
    partId: 'part-4',
    partNum: 'IV',
    title: 'Organizing Incomplete Thoughts & Load-Bearing Logic',
    titleJa: '未完成の思考の整理と論証を支える耐力構造',
    summary:
      'Sort scattered thoughts before drafting, match logical sequence to the cognitive job, and separate load-bearing reasoning from illustrative support using the Removal Test.',
    summaryJa:
      '断片的な着想を4分類で整理し、目的に応じた論理配列を選び、削除テストで「論証を支える耐力文」と「具体例・補足」を明確に切り分ける。',
    goal:
      'Structure complex or provisional thoughts into transparent architectures where every load-bearing link carries weight and anecdotes never masquerade as proof.',
    goalJa:
      '未完成・複雑な思考でも、論証の骨格となる文と具体例を区別し、聞き手に構造を押し付けず自然に伝わる配列を設計できるようになる。',
    estimatedMinutes: 22,
    videoIds: ['iv-14'],
    languageFunctionIds: ['fn-08', 'fn-12'],
    distinctionIds: ['dist-04'],
    intro:
      'Real thoughts rarely arrive as tidy five-paragraph outlines; they arrive as an associative cloud of two vivid stories, a counterargument, a study you half-remember, and an uneasy hunch. Learners usually fall into one of two traps: "linear dumping" (narrating ideas in the accidental order they popped into memory) or "premature dogmatism" (forcing an overconfident slogan before the evidence warrants it). Here you learn to triage fragments into four buckets, select the exact logical sequence for your audience (including Michael Sandel\'s escalating concrete ladder in iv-14), and run the Sentence Removal Test to separate load-bearing logic from illustrative support.',
    principles: [
      {
        title: 'Triage Incomplete Thoughts into Four Buckets Before Drafting',
        body:
          'Drawing on Barbara Minto\'s Pyramid Principle and Stephen Toulmin\'s argument structure, stop trying to write sentences before sorting your raw fragments into four buckets: (1) The Governing Question (the single puzzle or decision on the table), (2) The Provisional Central Claim (your sharpest current answer, including an honest conditional or open verdict if evidence is incomplete), (3) 2 to 4 MECE Load-Bearing Pillars (Mutually Exclusive, Collectively Exhaustive sub-claims that must hold for your central claim to stand), and (4) The Parking Lot (true, clever observations you deliberately set aside because they pull focus off the main line of force).',
        scholarlyAnchor:
          'Barbara Minto (1985/1996), The Pyramid Principle; Stephen E. Toulmin (1958/2003), The Uses of Argument.',
        misconception:
          'Good writers decide their final, unshakable thesis before exploring the evidence, and every interesting true fact they know about the topic belongs somewhere in the essay.',
      },
      {
        title: 'Match Logical Sequence to the Cognitive Job (Not One Rigid Template)',
        body:
          'Clear thinkers choose deliberately among four structural flows: (1) Top-Down Synthesis (Minto Pyramid: Governing Claim -> Grouped Pillars -> Evidence) for busy decision-makers; (2) Discovery / Problem-Mechanism-Implication (Anomaly -> Failed Obvious View -> Real Mechanism -> Implication) when dismantling a misconception; (3) Deductive Chain (Shared Premise -> Observed Reality -> Necessary Consequence) when extending agreed principles; and (4) Thesis-Concession-Refinement (Dialectic: Strongest Opposing Insight -> Scope Where It Holds -> Deeper Factor Qualifying the Verdict) on contested issues. Watch how Michael Sandel (iv-14) uses an inductive concrete ladder and crisp numbered signposting ("One of them... There\'s a second reason apart from...") so listeners feel the pattern before any ideological reflex fires.',
        scholarlyAnchor:
          'Minto (1996); Michael Sandel TED analysis (iv-14).',
        misconception:
          'Every analytical memo, speech, and essay should follow the same schoolhouse template: hook, three equal body paragraphs, and a restatement conclusion.',
      },
      {
        title: 'Separate Load-Bearing Reasoning from Illustrative Support',
        body:
          'Rooted in Toulmin\'s separation of Grounds and Warrants from decorative elaboration, every sentence in an argument plays one of two distinct roles. A load-bearing premise or warrant answers "Why must this be true?" and collapses or weakens the conclusion if removed. Illustrative support (an anecdote, metaphor, or colorful scene) answers "What does this look like in real life?" Vivid stories make mechanisms visible, yet one personal story can never prove a general law on its own.',
        scholarlyAnchor:
          'Toulmin (1958/2003), The Uses of Argument; Bernstein & Turban (2018), Philosophical Transactions of the Royal Society B.',
        misconception:
          'If a paragraph contains two lively personal stories that everyone relates to, the argument is well-supported and persuasive proof of a general trend.',
      },
      {
        title: 'Run the Sentence Removal Test on Every Draft',
        body:
          'During editing, delete each sentence one by one and inspect what remains. If deleting Sentence X leaves a logical chasm ("Wait, how did you get from A to C?"), Sentence X is load-bearing and demands maximum precision, evidence, and scrutiny. If deleting Sentence Y leaves the reasoning completely intact while merely making the paragraph drier, Sentence Y is illustrative: keep it only if it genuinely clarifies the load-bearing mechanism, and cut redundant second anecdotes ruthlessly.',
        scholarlyAnchor:
          'Structural Editing Audit & Load-Bearing Warrant Verification (Artico Part IV).',
        misconception:
          'Cutting an entertaining anecdote or clever side-observation weakens an argument because shorter paragraphs automatically feel less thorough.',
      },
    ],
    beforeAfter: {
      question: 'Should our team delay the Q3 software launch by two weeks?',
      weak:
        'First I was looking at our server dashboards on Tuesday and noticed checkout latency spiked during a load test, and also I talked to Maya in customer support who mentioned that her team still doesn\'t have the refund tool live, plus I read an article last weekend about how rushed launches hurt trust, so overall there are several things we should probably think about before shipping.',
      weakDiagnosis:
        'Classic linear dumping in chronological discovery order ("First I was looking... and also I talked to... plus I read..."). Buries the actual recommendation, mixes a vague Parking-Lot tangent ("an article last weekend") with concrete operational risks, and forces busy leaders to assemble the logic themselves.',
      steps: [
        {
          name: '1. Pull the Governing Claim to the Top (Minto Pyramid)',
          text: 'We should delay the Q3 release by two weeks.',
          why: 'Busy decision-makers immediately know what question is being answered and what call is proposed.',
        },
        {
          name: '2. Group into MECE Load-Bearing Pillars',
          text:
            'Pillar A (Technical reliability): checkout latency fails under peak load. Pillar B (Operational readiness): support staff lack live refund tooling. Pillar C (Economic trade-off): churn cost from a broken launch exceeds two weeks of delayed revenue.',
          why: 'Three non-overlapping pillars cover technical, operational, and economic risk without repetition.',
        },
        {
          name: '3. Cut the Parking-Lot Tangent',
          text:
            'Delete "I read an article last weekend about how rushed launches hurt trust" and "looking at dashboards on Tuesday".',
          why: 'Passes the Removal Test: neither your Tuesday browsing history nor a generic weekend article carries logical load.',
        },
        {
          name: '4. Deliver Clean Top-Down Synthesis',
          text:
            'We should delay the Q3 release by two weeks. Three operational risks drive that call: checkout latency fails under peak load, support staff lack live refund tooling, and the customer churn cost of a broken launch substantially outweighs a fourteen-day revenue deferral.',
          why: 'Delivers the claim and all three load-bearing pillars in 46 crisp words.',
        },
      ],
      strong:
        'We should delay the Q3 release by two weeks. Three operational risks drive that call: checkout latency fails under peak load, support staff lack live refund tooling, and the customer churn cost of a broken launch substantially outweighs a fourteen-day revenue deferral.',
      soundnessCheck:
        'Top-Down Synthesis excels when stakeholders share the core decision criteria; however, if a key executive believes delaying two weeks triggers a binding partner penalty, Pillar C must be tested quantitatively against that exact contract risk rather than asserted as obvious.',
    },
    lab: {
      kind: 'removal-test',
      title: 'The Sentence Removal Test: Open-Plan Offices Dissection',
      titleJa: '1文削除テスト: オープンオフィス論証の耐力構造診断',
      instructions:
        'Toggle individual sentences off and on to test the logical structure of this 5-sentence passage. Watch which removals collapse the reasoning (load-bearing) and which merely make the passage leaner (illustrative).',
      instructionsJa:
        '5文からなる文章の1文ずつをオン・オフで切り替え、論証の構造をテストします。削除すると論理が崩れる「耐力文（load-bearing）」と、削っても主張が保たれる「補足例示文（illustrative）」の違いを見極めてください。',
      data: {
        passageTitle: 'Why Open-Plan Offices Often Cut Collaboration',
        intro:
          'Every sentence below looks smooth in a single paragraph, yet only three carry structural weight. Toggle each sentence off to diagnose whether removing it opens a logical chasm or simply trims illustration.',
        sentences: [
          {
            id: 'rt-1',
            text: 'Open-plan offices often reduce rather than increase meaningful collaboration.',
            roleLabel: 'Central Claim',
            loadBearing: true,
            removalEffect:
              'Logical collapse: without the governing claim, the reader faces an office anecdote, a boundary mechanism, and a study with no explicit thesis stating what all of them establish.',
          },
          {
            id: 'rt-2',
            text: 'At my old marketing agency in Chicago, we tore down the cubicle walls and everybody immediately bought noise-canceling headphones.',
            roleLabel: 'Illustrative Anecdote',
            loadBearing: false,
            removalEffect:
              'Logic stays 100% intact. This vivid scene helps the listener picture the human behavior immediately, yet one Chicago agency proves nothing about open offices in general.',
          },
          {
            id: 'rt-3',
            text: 'The underlying reason is that removing physical barriers eliminates low-cost boundary control: when anyone can interrupt you at any moment, workers substitute digital messaging (Slack, email) to protect deep focus, which cuts face-to-face interaction.',
            roleLabel: 'Load-Bearing Mechanism (Warrant)',
            loadBearing: true,
            removalEffect:
              'Major logical chasm! Remove this warrant and the reader is left with a surprising correlation (fewer walls -> less talking) but zero explanatory engine connecting physical layout to behavior.',
          },
          {
            id: 'rt-4',
            text: 'Field studies using wearable sociometric badges at two Fortune 500 headquarters transitioning to open offices observed roughly a 70% drop in face-to-face interaction alongside a marked rise in electronic messaging (Bernstein & Turban, 2018).',
            roleLabel: 'Load-Bearing Empirical Grounds',
            loadBearing: true,
            removalEffect:
              'Evidential collapse: without systematic field measurement across two organizations, the general claim shrinks back into plausible speculation backed only by personal story.',
          },
          {
            id: 'rt-5',
            text: 'Even our loudest extrovert ended up taking calls in the stairwell.',
            roleLabel: 'Redundant Illustrative Detail',
            loadBearing: false,
            removalEffect:
              'Zero logical loss and sharper pacing. Once sentence [2] has already painted the office scene, this second entertaining detail adds no new mechanism or proof - prime candidate to cut during compression.',
          },
        ],
      },
    },
    frames: [
      'Before getting into the details, here is my provisional central claim: ...',
      'There are two separate reasons to worry here, and it helps not to mix them up: first..., second...',
      'That story shows what this looks like on the ground, while the actual evidence for the wider pattern is...',
      'I\'m going to put [interesting tangent] in the parking lot for now so we keep the causal spine clear.',
      'If you pull out [premise X], the conclusion no longer stands, which tells us X is where our debate really sits.',
    ],
    tasks: [
      {
        id: '11-a',
        title: 'Dialectic Sequencing & Load-Bearing Audit: Standardized Testing',
        kind: 'write',
        prompt:
          'Organize an argument about standardized school testing using the Thesis-Concession-Refinement (Dialectic) sequence in 4 to 5 sentences: open with the strongest legitimate insight for testing, mark the exact boundary where high stakes distort incentives, and propose a scoped refinement. Tag one sentence as [Illustrative] and confirm your logic still stands if that sentence is removed.',
        starting:
          'Standardized assessments genuinely catch glaring instructional gaps across districts that local grading can hide. However, once...',
        checks: [
          'Opens with a fair, non-sarcastic concession naming where standardized tests actually work.',
          'Identifies the load-bearing incentive mechanism that changes behavior when stakes escalate.',
          'Arrives at a scoped refinement rather than an all-or-nothing binary slogan.',
          'Separates at least one clearly tagged illustrative sentence from load-bearing premises.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Low-Stakes Diagnostic Sampling)',
            text:
              'Standardized tests genuinely catch glaring instructional gaps across schools that inconsistent local grades can hide. Yet once test scores are tied directly to school closures and teacher pay, administrators face strong pressure to narrow instruction toward predictable exam patterns while cutting untestable skills like research writing and lab design. [Illustrative] In several districts, spring months turn almost entirely into timed multiple-choice drilling. Using low-stakes random diagnostic sampling across cohorts preserves system-wide visibility without turning daily classrooms into test-prep factories.',
            note: 'Clean 4-step dialectic: concession -> incentive mechanism -> optional illustration -> scoped refinement.',
          },
          {
            label: 'Approach B (Multiple-Measure Floor Check)',
            text:
              'Advocates of standardized exams rightly note that objective benchmarks protect disadvantaged students from quietly falling behind under inflated classroom grades. The mechanism breaks down when a single annual score becomes the sole metric of school quality, because educators optimize for borderline test-takers rather than broad mastery. [Illustrative] Picture a coach who trains runners exclusively on the first fifty meters because only the start gets timed. Pairing modest standardized floor checks with audited portfolio reviews keeps accountability honest without narrowing the curriculum.',
            note: 'Uses a crisp illustrative analogy that clarifies the mechanism without carrying evidentiary proof.',
          },
        ],
      },
      {
        id: '11-b',
        title: 'Inductive Concrete Ladder & Numbered Signposting (Michael Sandel, iv-14)',
        kind: 'speak',
        seconds: 90,
        prompt:
          'Pick a tool or practice that is genuinely helpful in its proper sphere but turns corrosive when it becomes an all-encompassing way of life (e.g., using data metrics vs. a metric-obsessed culture, or using smartphones vs. an always-on attention life). Speak for 90 seconds using Sandel\'s architecture: (1) give three concrete examples escalating from mild to serious, (2) explicitly validate the tool before drawing the X-vs-Y boundary, and (3) separate two distinct reasons to worry using crisp oral signposting.',
        starting:
          'Here is a boundary we rarely pause to examine. Start with something mild... Now move up to a higher-stakes arena...',
        checks: [
          'Escalates cleanly across three concrete examples before naming the abstract split.',
          'Explicitly affirms the legitimate value of the tool so the talk draws a boundary rather than attacking a straw man.',
          'Signposts two clearly distinct reasons ("One reason... There is a second, separate reason...") without conflating them.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Using Quantified Metrics vs. Living in a Metric Culture)',
            text:
              'Here is a shift we drifted into without much debate. Start with something mild: tracking daily steps on a watch to walk more after dinner. Move to a bigger arena: restaurants redesigning menus purely to chase five-star delivery-app ratings rather than cooking seasonal food. Now look at a high-stakes domain: hospitals pressuring doctors to meet strict fifteen-minute visit targets even for patients with complex chronic illness. We have drifted from using metrics as a helpful diagnostic tool to living inside a metric-driven culture. Measurements are genuinely valuable for catching blind spots. Yet letting scores dominate raises two separate concerns. One has to do with gaming: people optimize the visible number while neglecting invisible quality. There is a second reason apart from gaming: turning every craft into a scoreboard slowly changes why we care about doing good work in the first place.',
            note: 'Mirrors Sandel\'s escalating ladder, balanced affirmation of the tool, and clean two-reason oral signposting.',
          },
          {
            label: 'Approach B (Using AI Assistants vs. Outsourcing Judgment)',
            text:
              'Consider three everyday scenes that escalate quietly. First, using an AI assistant to tidy up typos in a routine scheduling email. Second, students letting a chatbot draft the outline and topic sentences of every seminar paper before reading the primary texts. Third, hiring managers letting opaque screening models rank human candidates without auditing which traits the model rewards. We risk sliding from having AI tools to building an outsourced-judgment culture. AI assistants are remarkably effective tools for clearing mechanical drudgery. Still, two distinct risks emerge when we hand over judgment itself. First, skill atrophy: if you never wrestle with a messy first draft or candidate review, you lose the ability to spot subtle errors. Second, apart from skill loss, accountability blurs: nobody in the room feels responsible for a decision that an algorithm quietly pre-sorted.',
            note: 'Keeps a calm, neutral, non-alarmist tone while cleanly separating two independent structural concerns.',
          },
        ],
      },
    ],
  },

  {
    id: '12',
    partId: 'part-4',
    partNum: 'IV',
    title: 'Subtle Intellectual Stances & Emotional Granularity',
    titleJa: '繊細な知的スタンスと感情・認識の粒度を高める表現',
    summary:
      'Move past blunt agree/disagree binaries by naming exact epistemic postures, holding two non-contradictory attitudes at once, and revising a claim gracefully under pushback.',
    summaryJa:
      '「賛成／反対」「知らない」などの粗い二元論を超え、確信度や懸念の種類を細かく言い分け、矛盾しない二つの態度を同時に保つ構文を習得する。',
    goal:
      'Express fine-grained epistemic stances and mixed affective-cognitive states cleanly without sounding evasive, dogmatic, or cynical.',
    goalJa:
      '曖昧な逃げや攻撃的な断定に陥らず、認識上の距離感や意図と結果の切り分けを精密な英語で表現できるようになる。',
    estimatedMinutes: 22,
    videoIds: ['iv-13', 'iv-15'],
    languageFunctionIds: ['fn-01', 'fn-10'],
    distinctionIds: ['dist-03', 'dist-15'],
    intro:
      'Amateur debate traps thinkers inside crude binaries: agree or disagree, good or bad, biased or neutral, excited or skeptical. In real analytical and human life, the sharpest truth usually sits at higher resolution: you can be unconvinced without being opposed, genuinely conflicted rather than under-informed, or deeply sympathetic to a policy\'s goal while criticizing its operational result. Paired with Kwame Anthony Appiah\'s demolition of malformed binaries (iv-13) and Dan Wang\'s calm recalibration under Tyler Cowen\'s live counterexamples (iv-15), this lesson builds the syntax of granular honesty.',
    principles: [
      {
        title: 'Granularity Turns Blunt Labels into Accurate Thinking',
        body:
          'Empirical research on emotion differentiation by Lisa Feldman Barrett and colleagues shows that people who distinguish fine-grained negative states (disappointed vs. resentful vs. overwhelmed) regulate their reactions and communicate far more effectively than people who lump everything under "bad" or "stressed". Artico extends that exact principle to intellectual stance: replacing coarse labels ("I disagree", "I don\'t know", "That\'s biased", "It\'s interesting") with exact cognitive coordinates immediately elevates both thought and dialogue.',
        scholarlyAnchor:
          'Barrett, Gross, Christensen, & Benvenuto (2001), Cognition & Emotion; Kashdan, Barrett, & McKnight (2015), Current Directions in Psychological Science.',
        misconception:
          'Nuanced phrasing is just polite academic hedging; strong communicators take crisp yes-or-no stances on every question.',
      },
      {
        title: 'Four Coordinates Beyond "I Disagree" and "I Don\'t Know"',
        body:
          'Saying "I disagree" masks four different stances: unconvinced (evidence falls short of the burden of proof), doubtful (estimated probability is low), opposed (actively reject on factual or normative grounds), and disputing the premise (reasoning may be valid, starting assumption fails). Likewise, "I don\'t know" masks three totally different states: under-informed (facts exist, I have not checked them yet), agnostic (available evidence cannot currently settle the question), and genuinely conflicted (I understand both sides well and see a real value trade-off). Naming which one applies tells your listener exactly what kind of conversation to have next.',
        scholarlyAnchor:
          'Biber (2006), Stance in spoken and written university registers; Artico Epistemic Stance Matrix.',
        misconception:
          'Admitting you are agnostic or genuinely conflicted sounds identical to admitting you are under-informed and unprepared.',
      },
      {
        title: 'The Syntax of Calibrated Duality (Holding Two Truths at Once)',
        body:
          'Mature expression frequently holds two non-contradictory attitudes side by side without letting one erase the other: Admiration + Skepticism ("even though..."), Relief + Regret ("alongside..."), Sympathy for Intent + Critique of Outcome ("understand why..., yet in practice..."), and Intellectual Excitement + Methodological Caution ("which is precisely why..."). Mastering these connectors frees you from oscillating between naive cheerleading and reflexive cynicism.',
        scholarlyAnchor:
          'Calibrated Duality Syntax (Artico Part IV.5); Corpus Stance Markers (Biber, 2006; Hyland, 2005).',
        misconception:
          'If you express sympathy for someone\'s intention or admiration for an ambitious study, you weaken or contradict your critique of its outcome.',
      },
      {
        title: 'Refusing Broken Binaries & Re-Scoping Without Defensiveness',
        body:
          'Sometimes a binary question is broken at the root: Kwame Anthony Appiah (iv-13) shows how "Is religion good or bad?" collapses once you test essentialist definitions against canonical counterexamples and see a prototype category instead. Equally vital is how you adjust stance under live pressure: in Dialogue iv-15, when Tyler Cowen challenges Dan Wang\'s "engineering state" typology using counterexamples from Japan, Taiwan, South Korea, and Singapore, Wang adds to Cowen\'s evidence without defensiveness and narrows his thesis into a sharper diagnostic lens.',
        scholarlyAnchor:
          'Kwame Anthony Appiah TED analysis (iv-13); Dan Wang & Tyler Cowen dialogue analysis (iv-15).',
        misconception:
          'Conceding a counterexample or narrowing your claim in live conversation means you lost the argument.',
      },
    ],
    beforeAfter: {
      question:
        'What do you think of the city council\'s new licensing ordinance intended to protect small neighborhood shops?',
      weak:
        'I disagree with the ordinance. It\'s bad policy, and honestly the city council is totally biased against small businesses.',
      weakDiagnosis:
        'Collapses intent and operational outcome into a blunt binary ("I disagree... bad policy") and adds a mind-reading accusation ("totally biased against"), putting supporters on the defensive while hiding the exact compliance mechanism.',
      steps: [
        {
          name: '1. Separate Intent from Operational Outcome',
          text:
            'Acknowledge the legitimate goal (protecting independent neighborhood shops) without endorsing the mechanism.',
          why: 'Eliminates mind-reading and proves you understand what supporters are trying to solve.',
        },
        {
          name: '2. Upgrade "I Disagree" to Exact Epistemic Posture',
          text:
            'Replace "I disagree" with "I\'m not opposed to the goal; I\'m unconvinced the compliance structure achieves it."',
          why: 'Pinpoints where the real dispute lives: execution mechanics, not civic values.',
        },
        {
          name: '3. Apply Calibrated Duality + Structural Skew',
          text:
            'Use "I completely understand why..., yet in practice..." and replace "biased" with "structurally skewed toward chains that employ compliance staff".',
          why: 'Replaces a bad-faith accusation with a verifiable institutional asymmetry.',
        },
        {
          name: '4. Deliver the Granular Formulation',
          text:
            'I completely understand why the city passed that ordinance to protect small shops, and I\'m not opposed to the goal. Yet in practice, the monthly compliance paperwork is structurally skewed against independent owners: corporate chains absorb the filing hours effortlessly while corner stores lose evenings to bureaucracy, squeezing the exact businesses the rule was meant to shield.',
          why: 'Holds sympathy for intent alongside a crisp, testable critique of outcome.',
        },
      ],
      strong:
        'I completely understand why the city passed that ordinance to protect small shops, and I\'m not opposed to the goal. Yet in practice, the monthly compliance paperwork is structurally skewed against independent owners: corporate chains absorb the filing hours effortlessly while corner stores lose evenings to bureaucracy, squeezing the exact businesses the rule was meant to shield.',
      soundnessCheck:
        'Calibrated duality must remain genuine: never pretend to share a goal you actually oppose just to sound polite. And notice this critique stays falsifiable: if the city replaces monthly forms with a two-minute annual exemption for single-location shops, the compliance objection is resolved.',
    },
    lab: {
      kind: 'distinction-matrix',
      title: 'Epistemic Stance & Granularity Matrix',
      titleJa: '知的スタンスと表現粒度の比較マトリクス',
      instructions:
        'Compare six pairs of neighboring stances that everyday speech routinely blurs together. Notice how shifting a single precise label clarifies your exact cognitive posture without sounding evasive.',
      instructionsJa:
        '日常会話で混同されやすい6組の隣接した知的スタンスを比較します。正確な語彙を1つ選び直すだけで、逃げ腰にならずに自分の認識の立ち位置がどれほどクリアに伝わるか確認しましょう。',
      data: {
        pairs: [
          {
            id: 'st-1',
            left: 'Unconvinced',
            right: 'Opposed',
            anchor: 'Epistemic Stance Granularity (Biber, 2006)',
            criterion:
              'Unconvinced means the available evidence falls short of the burden of proof while you stay open to updating; Opposed means you actively reject the conclusion or goal on positive factual, logical, or normative grounds.',
            example:
              '"I\'m not opposed to the policy goal; I\'m just unconvinced the current dataset proves the pilot caused the drop."',
            confusionTrap:
              'Saying "I disagree" when you are merely unconvinced makes allies think you are fighting their goal, whereas saying "I\'m unconvinced" when you actually oppose the goal on principle sounds evasive.',
          },
          {
            id: 'st-2',
            left: 'Under-Informed',
            right: 'Agnostic',
            anchor: 'Personal Gap vs. Collective Evidence Limit',
            criterion:
              'Under-Informed means reliable facts exist in the world and you simply have not checked them yet; Agnostic means even after reviewing the best current evidence, available data cannot reliably settle the question right now.',
            example:
              '"On the tax-credit numbers I\'m under-informed and need to read the report; on whether remote work alters ten-year innovation, I\'m genuinely agnostic because longitudinal data doesn\'t exist yet."',
            confusionTrap:
              'Using blunt "I don\'t know" hides whether the next move is a five-minute lookup (under-informed) or designing a reversible hedge against real uncertainty (agnostic).',
          },
          {
            id: 'st-3',
            left: 'Agnostic',
            right: 'Genuinely Conflicted',
            anchor: 'Missing Facts vs. Real Value Trade-Off',
            criterion:
              'Agnostic withholds judgment because empirical evidence has not settled a factual claim; Genuinely Conflicted understands both sides and the core facts well, yet sees two legitimate values pulling in opposite directions with no painless compromise.',
            example:
              '"I\'m not under-informed or agnostic about the facts here; I\'m genuinely conflicted because maximizing safety review directly trades off against patient turnaround speed."',
            confusionTrap:
              'Trying to resolve a genuine value conflict by dumping more spreadsheets on the table fails because the impasse is normative, not informational.',
          },
          {
            id: 'st-4',
            left: 'Sympathy for Intent',
            right: 'Critique of Outcome',
            anchor: 'Calibrated Duality Syntax (Barrett et al., 2001; Kashdan et al., 2015)',
            criterion:
              'Sympathy for Intent recognizes why reasonable actors pursued a humane objective given the problem they saw; Critique of Outcome demonstrates empirically or logically that the chosen rule produces harmful unintended side effects - and both can be held simultaneously.',
            example:
              '"I completely understand why the city passed that ordinance to protect small shops, yet in practice the compliance paperwork hurts the very corner stores it was meant to shield."',
            confusionTrap:
              'Collapsing outcome critique into intent accusation ("This policy failed, so its authors don\'t care") poisons collaboration and ignores unintended system effects.',
          },
          {
            id: 'st-5',
            left: 'Admiration',
            right: 'Methodological Skepticism',
            anchor: 'Holding Two Non-Contradictory Attitudes',
            criterion:
              'Admiration recognizes genuine craft, ambition, or originality in a project; Methodological Skepticism withholds belief proportional to evidence until independent replication or tighter controls confirm the result.',
            example:
              '"I admire the ambition of that research program, even though I\'m skeptical its current measurement tools can isolate the effect."',
            confusionTrap:
              'Confusing methodological skepticism with cynicism dismisses bold work prematurely; confusing admiration with credulity celebrates unreplicated hype.',
          },
          {
            id: 'st-6',
            left: 'Structurally Skewed',
            right: 'Motivated / Bad-Faith Bias',
            anchor: 'Sampling Asymmetry vs. Deliberate Distortion',
            criterion:
              'Structurally Skewed describes a dataset, survey, or process tilted systematically by sampling channels or institutional incentives even without dishonest actors; Motivated Bias describes deliberate manipulation to serve an agenda.',
            example:
              '"I don\'t think the researcher is acting in bad faith; the survey sample is just structurally skewed toward urban respondents."',
            confusionTrap:
              'Snapping "That\'s biased!" treats honest methodological skew identically to conscious deception, turning technical critique into personal accusation.',
          },
        ],
      },
    },
    frames: [
      'I\'m not opposed to [goal X]; I\'m just unconvinced that [evidence Y] establishes the causal link.',
      'I\'m not under-informed here; I\'m genuinely conflicted because optimizing for A directly trades off against B.',
      'I admire the ambition of [project X], even though I\'m skeptical its current measurement tools can isolate the effect.',
      'I don\'t think the author is acting in bad faith; the sample is just structurally skewed toward...',
      'If that preliminary finding replicates, it changes a lot - which is precisely why I want to see an independent control group before celebrating.',
    ],
    tasks: [
      {
        id: '12-a',
        title: 'Upgrading Three Blunt Statements with Stance Granularity',
        kind: 'write',
        prompt:
          'Rewrite all three coarse statements below into natural General American English using precise epistemic stance vocabulary (without sounding stiff): (1) "I disagree with that new productivity study." (2) "I don\'t know where I stand on strict AI licensing." (3) "That customer satisfaction survey is totally biased."',
        starting:
          '1. I\'m not opposed to... 2. On strict AI licensing, I\'m not under-informed; I\'m... 3. I don\'t think the team rigged the survey; it\'s just...',
        checks: [
          'Distinguishes exact epistemic posture in each item (e.g., unconvinced vs. opposed, conflicted vs. under-informed, structurally skewed vs. bad faith).',
          'Names a concrete reason or evidence gap explaining why you hold that posture.',
          'Reads like natural spoken or written American English rather than robotic academic filler.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Conversational Analytical)',
            text:
              '1. I\'m not dismissing the productivity study\'s conclusion, I\'m just unconvinced yet because it tracked volunteers for only six weeks. 2. On strict AI licensing, I\'m not under-informed; I\'m genuinely conflicted because slowing risky releases directly trades off against keeping open-source research accessible to smaller labs. 3. I don\'t think the survey team acted in bad faith; the response pool is just structurally skewed toward angry users because happy customers rarely click feedback links.',
            note: 'Crisp, natural spoken cadence with zero defensiveness or robotic transitions.',
          },
          {
            label: 'Approach B (Crisp Executive / Written Memo)',
            text:
              '1. Provisional stance: doubtful on the headline productivity gain until the authors separate novelty effects from baseline output. 2. Open trade-off: rather than agnostic on facts, I am conflicted between lowering catastrophic misuse risk and entrenching incumbent monopolies. 3. Methodological note: the satisfaction drop reflects selection skew in who answers pop-up prompts, not deliberate manipulation.',
            note: 'Demonstrates the same cognitive precision adapted for an analytical memo register.',
          },
        ],
      },
      {
        id: '12-b',
        title: 'Calibrated Duality: Holding Two Truths Without Contradiction',
        kind: 'write',
        prompt:
          'Draft two short calibrated-duality statements (2 sentences each): (A) a personal or career decision balancing genuine relief alongside real regret; and (B) a promising scientific or startup breakthrough balancing intellectual excitement alongside methodological caution.',
        starting:
          'A. Turning down that offer brought genuine relief about..., alongside... B. If that early result holds up, it could..., which is precisely why...',
        checks: [
          'Each item holds two genuinely distinct attitudes simultaneously without canceling the first half with a cynical "but actually".',
          'Uses clean duality syntax ("alongside", "even though", "which is precisely why").',
          'Grounds both halves in concrete, believable details rather than vague platitudes.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Career Pivot & Medical Preprint)',
            text:
              'A. Turning down that management promotion brought genuine relief about keeping my evenings and craft intact, alongside a sharp pang of regret for the junior team I won\'t get to mentor. Both feelings are real, and recognizing both stops me from second-guessing the decision every Monday. B. If that new blood-test preprint replicates at scale, it will catch pancreatic tumors years earlier - which is precisely why I want to see an independent hospital cohort test false-positive rates before treating it as settled medicine.',
            note: 'Captures nuanced emotional and epistemic granularity in plain, vivid prose.',
          },
          {
            label: 'Approach B (Relocation & Battery Startup)',
            text:
              'A. Leaving my hometown brought quiet excitement about broader career opportunities, paired with an honest ache of grief for missing casual Sunday dinners with my parents. Naming both helps me invest in my new city without pretending the trade-off was costless. B. I admire the engineering boldness behind that solid-state battery prototype, even though I remain skeptical of its launch timeline until third-party labs publish five-hundred-cycle durability tests.',
            note: 'Shows how naming trade-offs openly strengthens both emotional honesty and analytical credibility.',
          },
        ],
      },
      {
        id: '12-c',
        title: 'Live Recalibration Under Empirical Pushback (Dan Wang & Tyler Cowen, iv-15)',
        kind: 'speak',
        seconds: 90,
        prompt:
          'Take a catchy sweeping generalization (such as "Founder-led startups move fast while MBA-run firms stall" or "Strict regulations always crush innovation"). First spend 30 seconds playing the skeptical interviewer (like Tyler Cowen in iv-15) by hitting it with two real counterexamples. Then spend 60 seconds conceding the counterexamples openly and re-scoping your claim into a narrower, more defensible diagnostic lens.',
        starting:
          'Let me stress-test that broad generalization with two counterexamples first... Accepting both of those, the narrower lens that actually holds up is...',
        checks: [
          'Cites two concrete, realistic counterexamples rather than straw-man exceptions.',
          'Absorbs the counterexamples directly without waving them away or getting defensive.',
          'Recalibrates the original slogan into a narrower, conditional explanatory lens.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Founder-Led vs. Professionally Managed Firms)',
            text:
              'People love saying startups move fast because founders run them while legacy firms stall because professional managers take over. Pushback check: Microsoft accelerated dramatically in cloud computing and AI under Satya Nadella, a longtime internal executive, while several famous founder-led tech companies drifted for years on vanity side projects. Accepting both counterexamples, I have to drop the simplistic founder-versus-MBA binary. The narrower lens that holds up is authority to kill sacred cows: founders often have the moral legitimacy to make painful strategic pivots quickly, yet professional CEOs with clear board backing can move just as fast when incentives reward reinvention over quarterly smoothing.',
            note: 'Models Wang\'s concede-and-re-scope discipline while explicitly identifying the confounding variable.',
          },
          {
            label: 'Approach B (Regulation vs. Innovation)',
            text:
              'A common talking point claims heavy regulation always slows technological innovation. Counterexample check: strict commercial aviation safety rules made air travel trustworthy enough to build a massive global industry, and standardized telecom spectrum rules enabled mobile networks rather than choking them. Conceding those cases cleanly, the sharper distinction isn\'t "more versus less regulation"; it is predictable performance standards versus slow, discretionary pre-approval bottlenecks that favor incumbents with huge legal departments.',
            note: 'Replaces an ideological binary with a concrete institutional mechanism.',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // PART V: PRECISION, CONCISION, AND CLARITY (Lessons 13 - 15)
  // ===========================================================================
  {
    id: '13',
    partId: 'part-5',
    partNum: 'V',
    title: 'Exact Words, Grammatical Framing & Verbal Fog',
    titleJa: '的確な語彙・文法的フレーミングと言葉の霧の除去',
    summary:
      'Dismantle thesaurus inflation, zombie nouns, polysemy drift, and pronoun fog, and audit how agentive versus non-agentive syntax shifts attention and blame.',
    summaryJa:
      '気取った言い換え・名詞化の霧・多義語のすり替わり・代名詞の曖昧さを取り除き、主語と態の選択が注意と責任帰属をどう動かすかを検証する。',
    goal:
      'Choose exact actors, active verbs, and calibrated grammatical frames that maximize processing fluency without sacrificing technical precision.',
    goalJa:
      '専門的な正確さを損なわずに処理流暢性を高め、主語・動詞・態の選択を意図的かつ誠実に制御できるようになる。',
    estimatedMinutes: 24,
    videoIds: ['iv-17', 'iv-18'],
    languageFunctionIds: ['fn-01', 'fn-08'],
    distinctionIds: ['dist-01'],
    intro:
      'Ambitious writers and advanced English speakers often sabotage their own clarity trying to sound impressive: swapping plain verbs for inflated Latinate nouns, burying real actors inside passive nominalizations, or letting a single slippery word shift meaning mid-sentence. Empirical psycholinguistics proves this backfires. Daniel Oppenheimer showed that needless verbal inflation makes readers judge authors as less intelligent, while Steven Pinker (iv-17) and Lera Boroditsky (iv-18) show how invisible chunking and subtle grammatical framing quietly steer comprehension, eyewitness memory, and moral blame.',
    principles: [
      {
        title: 'Processing Fluency: Why Pretentious Words Lower Perceived Intelligence',
        body:
          'In five controlled experiments testing real admissions essays, sociology abstracts, and translations of Descartes, Daniel M. Oppenheimer systematically replaced plain words with longer thesaurus equivalents ("use" -> "utilize", "end" -> "terminate"). Across every experiment, readers rated the inflated prose as lower in intelligence than the clear originals. When unnecessary verbal density drains working memory on syntax decoding, processing friction drags down credibility. Rule: never avoid an exact technical term when it names a distinct mechanism ("moral hazard", "confounding variable"), and always cut pompous words that merely inflate a plain concept. Precision serves meaning; pretension serves status.',
        scholarlyAnchor:
          'Daniel M. Oppenheimer (2006), Applied Cognitive Psychology, 20(2), 139-156; George Orwell (1946), Politics and the English Language.',
        misconception:
          'Replacing plain Anglo-Saxon verbs with longer, formal Latinate synonyms makes analytical English sound more educated and authoritative.',
      },
      {
        title: 'Reviving "Zombie Nouns" and Cutting Throat-Clearing Fog',
        body:
          'Joseph Williams, Joseph Bizup, and Steven Pinker (iv-17) highlight two chronic clarity killers. First, "nominalization fog" (zombie nouns) turns living actions ("implement", "reorganize", "deteriorate", "retain") into lifeless abstract nouns ("the implementation of the reorganization caused a deterioration in retention"), erasing who did what to whom. Second, pleonasm and throat-clearing ("In order to actually be able to fully understand the basic fundamentals of this particular issue, it is important to note that...") burn twenty empty words before delivering a single propositional unit. Restore concrete actors and living verbs, and open directly on the subject.',
        scholarlyAnchor:
          'Williams & Bizup (2020), Style: Lessons in Clarity and Grace (13th ed.); Steven Pinker (2014 / iv-17), The Sense of Style.',
        misconception:
          'Nominalized impersonal sentences ("a deterioration occurred") sound more objective and scientific than sentences naming concrete actors and active verbs.',
      },
      {
        title: 'Catching Polysemy Drift and Syntactic Ambiguity',
        body:
          'Two subtler precision errors break reasoning even when every individual word looks plain. Polysemy drift happens when one word slides silently between two incompatible meanings in the same sentence (e.g., praising hospital "efficiency" to mean both faster check-in speed and eliminating emergency surge beds). Syntactic and referential ambiguity happens when pronouns ("Managers told engineers the metrics hurt morale, and they needed to change") leave unclear which actor owns the action. Split overloaded nouns explicitly and repeat exact grammatical agents whenever ambiguity looms.',
        scholarlyAnchor:
          'Orwell (1946); Pinker (2014); Keysar & Henly (2002) on speakers overestimating listener disambiguation.',
        misconception:
          'If a sentence makes complete sense to me when I reread it, my reader will naturally resolve pronouns and multi-meaning words the exact same way I intended.',
      },
      {
        title: 'Grammatical Framing Shapes Attention and Blame (With Balanced Scope)',
        body:
          'Building on Tversky & Kahneman\'s framing experiments and Lera Boroditsky\'s work with Caitlin Fausey (iv-18), even a two-word grammatical shift - agentive ("He broke the vase") versus non-agentive ("The vase broke") - measurably shifts eyewitness memory and punitive judgment, even when participants watch the exact same video. Balanced scientific scope matters: cognitive scientists largely reject strong linguistic determinism (English speakers easily grasp accidents, and Spanish speakers easily assign blame), yet everyday choices of grammatical subject and voice are never neutral. Calibrated reporting names both human action and systemic conditions proportionally.',
        scholarlyAnchor:
          'Tversky & Kahneman (1981), Science; Fausey & Boroditsky (2010/2011) / Lera Boroditsky TED analysis (iv-18); Pinker (2007) & McWhorter (2014) scope balance.',
        misconception:
          'Grammar is merely a neutral delivery wrapper for facts - or conversely, the language you speak completely imprisons what thoughts you are capable of having.',
      },
    ],
    beforeAfter: {
      question:
        'Explain in a brief status memo why repeat customer renewals dropped after the support department restructured.',
      weak:
        'In order to actually be able to fully understand the basic fundamentals of this particular situation, it is important to note that the utilization of a regionalized departmental reorganization facilitated a noticeable deterioration in repeat customer retention metrics.',
      weakDiagnosis:
        'Stacks four clarity failures in one sentence: 19 words of empty throat-clearing ("In order to actually... it is important to note that"), thesaurus inflation ("utilization", "facilitated"), four zombie nouns ("reorganization", "deterioration", "retention", "utilization"), and zero named causal agents or explanation of why customers left.',
      steps: [
        {
          name: '1. Delete Throat-Clearing & Pleonasm',
          text:
            'Cut "In order to actually be able to fully understand the basic fundamentals of this particular situation, it is important to note that".',
          why: 'Removes 22 words carrying zero propositional information.',
        },
        {
          name: '2. Strip Thesaurus Inflation',
          text:
            'Replace "utilization of" and "facilitated" with plain causal verbs showing what actually happened.',
          why: 'Eliminates processing-fluency drag identified by Oppenheimer (2006).',
        },
        {
          name: '3. Revive Zombie Nouns & Restore Agents',
          text:
            'Turn "reorganization" -> "leadership reorganized support"; turn "deterioration in retention" -> "repeat customers stopped renewing".',
          why: 'Names who acted and who responded instead of hiding causality inside abstract nouns.',
        },
        {
          name: '4. Add the Connecting Mechanism',
          text:
            'When leadership reorganized support into regional tiers, longtime customers lost their dedicated account engineers and stopped renewing.',
          why: 'Shows the exact operational link between the restructuring and the churn in 18 clear words.',
        },
      ],
      strong:
        'When leadership reorganized support into regional tiers, longtime customers lost their dedicated account engineers and stopped renewing.',
      soundnessCheck:
        'Because agentive phrasing ("leadership reorganized...") sharpens causal attribution (Boroditsky, iv-18), check your empirical proportionality before sending: if a simultaneous 20% price hike also drove churn, naming only the reorganization frames responsibility too narrowly.',
    },
    lab: {
      kind: 'precision-surgery',
      title: 'Precision Surgery Lab: Five Verbal Fog & Framing Dissections',
      titleJa: '精密添削ラボ: 言葉の霧とフレーミングの5類型解剖',
      instructions:
        'Inspect five real sentence failures - thesaurus inflation, zombie nouns, polysemy drift, pronoun ambiguity, and agentive vs. non-agentive framing - layer by layer to see exactly what breaks comprehension and how surgical revision fixes it.',
      instructionsJa:
        '類語の過剰な言い換え、ゾンビ名詞、多義語のズレ、代名詞の曖昧さ、動作主の有無によるフレーミングという5つの失敗文を層ごとに分解します。どこで理解が途切れ、的確な修正がどう解消するか確認してください。',
      data: {
        cases: [
          {
            id: 'ps-thesaurus',
            title: '1. Thesaurus Inflation (Oppenheimer, 2006)',
            original:
              'We must utilize collaborative methodologies to ameliorate onboarding friction across incoming personnel.',
            layers: [
              {
                label: 'Surface Fog Symptom',
                badge: 'Register Mismatch',
                finding:
                  '"Utilize" (use), "collaborative methodologies" (mentoring), "ameliorate" (reduce), and "incoming personnel" (new hires) add syllables while stripping away who actually acts.',
                fix:
                  'Swap every inflated Latinate synonym for the exact concrete actor ("Team leads"), action ("pair every new hire with a mentor"), and timeframe ("during week one").',
              },
              {
                label: 'Processing Fluency Drag',
                badge: 'Oppenheimer (2006)',
                finding:
                  'Across five experiments, gratuitous lexical complexity burned working memory on decoding syntax and caused readers to rate authors as LESS intelligent than plain originals.',
                fix:
                  'Reserve technical terms strictly for genuine distinct mechanisms ("moral hazard", "confounding variable"); cut status-signaling jargon ruthlessly.',
              },
            ],
            upgraded:
              'Team leads should pair every new hire with a mentor during week one.',
            boundaryNote:
              'Precision serves meaning; pretension serves status. Plain English is not dumbed-down English - it raises both comprehension speed and perceived competence.',
          },
          {
            id: 'ps-zombie',
            title: '2. Nominalization Fog ("Zombie Nouns")',
            original:
              'The implementation of the reorganization caused a deterioration in customer retention.',
            layers: [
              {
                label: 'Zombie Noun Extraction',
                badge: '4 Frozen Verbs',
                finding:
                  'Four living verbs were frozen into static abstract nouns: implement -> implementation, reorganize -> reorganization, deteriorate -> deterioration, retain -> retention.',
                fix:
                  'Unlock each nominalization back into an active verb ("reorganized", "stopped renewing") so motion returns to the sentence.',
              },
              {
                label: 'Missing Causal Agents',
                badge: 'Erased Actors',
                finding:
                  'Abstract nouns act on other abstract nouns ("implementation caused deterioration"), erasing both the leaders who changed support and the repeat customers who left.',
                fix:
                  'Place real human actors in subject positions ("When leadership reorganized support into regional tiers, repeat customers stopped renewing").',
              },
            ],
            upgraded:
              'When leadership reorganized support into regional tiers, repeat customers stopped renewing.',
            boundaryNote:
              'Whenever a draft stacks -tion, -ment, or -ance nouns around weak glue verbs ("caused", "occurred", "facilitated"), ask immediately: who actually did what to whom?',
          },
          {
            id: 'ps-polysemy',
            title: '3. Polysemy Drift (Silent Meaning Slide)',
            original:
              'Our hospital values efficiency, so we cut patient check-in wait times and eliminated redundant ICU beds.',
            layers: [
              {
                label: 'Hidden Meaning Slide',
                badge: 'Dual Sense',
                finding:
                  'The single word "efficiency" slides silently between Sense A (administrative speed cutting pointless queues) and Sense B (zero surge capacity leaving the hospital fragile during an outbreak).',
                fix:
                  'Split the overloaded noun explicitly into two distinct operational variables: administrative intake speed versus emergency surge capacity.',
              },
              {
                label: 'Covert Trade-Off Masking',
                badge: 'Logic Hazard',
                finding:
                  'Because everyone applauds faster check-in, bundling ICU bed cuts under the same positive noun disguises a major resilience risk as harmless waste removal.',
                fix:
                  'State clearly what was sped up and what shock-absorbing buffer was preserved ("without cutting emergency surge beds").',
              },
            ],
            upgraded:
              'We sped up patient intake without cutting emergency surge beds, keeping administrative efficiency separate from clinical resilience.',
            boundaryNote:
              'Watch closely whenever a warm praise word ("efficiency", "flexibility", "innovation") justifies two very different actions inside the same clause.',
          },
          {
            id: 'ps-syntax',
            title: '4. Syntactic & Referential Ambiguity',
            original:
              'Managers told engineers that the new metrics hurt morale, and they needed to change immediately.',
            layers: [
              {
                label: 'Dangling Pronoun Trap',
                badge: '3 Possible Antecedents',
                finding:
                  'Grammatically, "they" could refer to managers, engineers, or the new metrics! Per Keysar & Henly (2002), writers know their own intent and falsely assume readers disambiguate identically.',
                fix:
                  'Eliminate the ambiguous pronoun completely and repeat the exact actor or object taking action.',
              },
              {
                label: 'Interpersonal Escalation Risk',
                badge: 'High Stakes',
                finding:
                  'Engineers can easily read "they needed to change immediately" as an ultimatum aimed at staff even if managers meant to promise fixing the targets!',
                fix:
                  'Name who acknowledged the problem, who owns the revision, and the concrete deadline ("promised to revise the targets by Friday").',
              },
            ],
            upgraded:
              'Managers acknowledged to engineers that the new metrics hurt morale and promised to revise the targets by Friday.',
            boundaryNote:
              'Never rely on a bare pronoun ("they", "it", "this") when two or more plausible nouns sit immediately upstream.',
          },
          {
            id: 'ps-boroditsky',
            title: '5. Agentive vs. Non-Agentive Framing (Boroditsky / Fausey, iv-18)',
            original:
              'Frame A: "A pedestrian was struck by an SUV at the crosswalk." vs. Frame B: "A driver hit a pedestrian in the crosswalk."',
            layers: [
              {
                label: 'Minimal-Pair Grammatical Shift',
                badge: 'Active vs. Passive',
                finding:
                  'Both describe the identical physical collision. Frame A uses passive non-agentive syntax foregrounding the victim and vehicle (like "The vase broke"); Frame B uses active agentive syntax foregrounding the human driver (like "He broke the vase").',
                fix:
                  'Recognize that grammatical subject and voice are never neutral: inspect whose agency a draft highlights and whose agency it hides.',
              },
              {
                label: 'Empirical Effect on Attention & Blame',
                badge: 'Boroditsky (iv-18)',
                finding:
                  'In controlled experiments (Fausey & Boroditsky), agentive phrasing measurably increases eyewitness memory for the actor and raises assigned blame and punishment, while non-agentive phrasing shifts attention toward situational/accidental conditions.',
                fix:
                  'Report both verified human agency and verified environmental/systemic hazards explicitly instead of skewing attention through passive evasion or one-sided blame.',
              },
            ],
            upgraded:
              'A driver turning left at an unlit crosswalk hit a pedestrian after failing to yield; investigators cited both driver inattention and the broken streetlight.',
            boundaryNote:
              'Balanced cognitive-science scope: English speakers can still grasp accidents and Spanish speakers can assign blame (rejecting strong determinism), yet deliberate control of agentive vs. system syntax is essential for fair, accurate reporting.',
          },
        ],
      },
    },
    frames: [
      'Let\'s replace the abstract noun [X] with who is actually doing what to whom.',
      'We\'re using [efficiency / flexibility] in two different senses here: [sense A] versus [sense B].',
      'Notice how phrasing that passively ("mistakes were made") erases the agent, while phrasing it purely agentively hides the system constraint.',
      'In plain English, without the jargon, the actual operational action is...',
      'That sentence has a dangling pronoun: does "they" refer to [Group A] or [Group B]?',
    ],
    tasks: [
      {
        id: '13-a',
        title: 'Full Precision Surgery: Clearing a Foggy Memo Paragraph',
        kind: 'write',
        prompt:
          'Perform precision surgery on this 52-word foggy memo: "In order to effectively facilitate the optimization of cross-functional alignment, leadership initiated the implementation of a new approval framework, which resulted in a noticeable slowdown in product deliveries, and teams informed directors that they needed to adjust immediately." Cut throat-clearing, revive zombie nouns, eliminate thesaurus inflation, and fix pronoun ambiguity in under 30 clear words.',
        starting:
          'When leadership added a new approval step to coordinate teams, product deliveries slowed...',
        checks: [
          'Removes throat-clearing ("In order to effectively facilitate...") and pretentious inflation ("optimization", "implementation").',
          'Restores concrete actors and living verbs ("leadership added", "deliveries slowed").',
          'Resolves the ambiguous pronoun ("they") so accountability is unmistakable.',
          'Stays under 30 clear words without losing the core factual event.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Clean Active Narrative)',
            text:
              'When leadership added a new cross-team approval step, product deliveries slowed, and engineering leads asked directors to simplify the review process immediately.',
            note: '23 words (down from 52), zero zombie nouns, and completely unambiguous about who asked whom to change what.',
          },
          {
            label: 'Approach B (Crisp Executive Two-Sentence Split)',
            text:
              'Leadership\'s new cross-team approval step slowed product releases. Engineering leads warned directors that the review bottleneck needs to be streamlined immediately.',
            note: '22 words across two punchy clauses with high processing fluency.',
          },
        ],
      },
      {
        id: '13-b',
        title: 'Three Grammatical Frames for One Incident (Boroditsky, iv-18)',
        kind: 'write',
        prompt:
          'Imagine a junior engineer ran a database script on Friday afternoon without realizing the production safety lock had been disabled during earlier maintenance, taking the site offline for 40 minutes. Write three 2-sentence summaries of the exact same facts: (1) Strongly Agentive, (2) Non-Agentive / System-Focused, and (3) Calibrated (balancing human action and systemic safeguard failure honestly).',
        starting:
          '1. Agentive: A junior engineer took the site offline... 2. System-Focused: A 40-minute outage occurred... 3. Calibrated: ...',
        checks: [
          'All three versions stay strictly faithful to the exact same factual scenario without inventing new facts.',
          'Version 1 foregrounds the individual actor via active verbs; Version 2 foregrounds events/systems via non-agentive syntax.',
          'Version 3 explicitly pairs the human action with the disabled safety lock so neither blame nor systemic learning is distorted.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Post-Mortem Engineering Style)',
            text:
              '1. Agentive: A junior engineer ran an unchecked database script on Friday afternoon and knocked the website offline for 40 minutes. He failed to verify whether production safeguards were active before executing the command. 2. Non-Agentive / System-Focused: A 40-minute site outage occurred Friday afternoon after a routine script executed against an unlocked production database. The safety lock had remained disabled following earlier maintenance. 3. Calibrated: On Friday afternoon, a junior engineer ran a database script that took the site offline for 40 minutes. Because earlier maintenance had left the production safety lock disabled, a routine human slip immediately cascaded into a customer-facing outage.',
            note: 'Demonstrates vividly how identical facts trigger blame, passivity, or constructive root-cause repair depending on syntax.',
          },
          {
            label: 'Approach B (Concise Leadership Brief)',
            text:
              '1. Agentive: One engineer triggered a 40-minute outage Friday by running a script directly against production without checking the lock status. 2. System-Focused: The site went offline for 40 minutes Friday when an unguarded production database accepted a routine maintenance command. 3. Calibrated: An engineer triggered a 40-minute outage by running a script on production, yet the outage only became possible because an earlier maintenance window left our automatic safety lock turned off.',
            note: 'Ultra-compact contrast keeping Version 3 fair to both individual accountability and engineering safeguards.',
          },
        ],
      },
      {
        id: '13-c',
        title: 'De-Chunking Insider Jargon Aloud (Steven Pinker, iv-17)',
        kind: 'speak',
        seconds: 75,
        prompt:
          'Choose one dense, jargon-heavy sentence from your profession, industry, or university field. Speak for 75 seconds: first read the original insider sentence aloud, identify two compressed "chunks" or zombie nouns hiding inside it, and then deliver a clear plain-English translation for a smart friend from an unrelated field.',
        starting:
          'In my field, people routinely say... Two insider chunks hiding in that sentence are... In plain English, what is actually happening is...',
        checks: [
          'Pinpoints specific compressed terms or nominalizations rather than complaining vaguely about "big words".',
          'Translates into concrete human actors, tangible actions, and causal relationships.',
          'Preserves technical accuracy rather than dumbing down or distorting the actual concept.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Software & Cloud Reliability)',
            text:
              'In software engineering, people say: "Horizontal autoscaling mitigated request-queue saturation during peak ingress." Two chunks hiding there are "horizontal autoscaling" and "request-queue saturation". To a friend outside tech, here is what actually happened: when thousands of shoppers hit our checkout page at once, requests started piling up in line faster than our existing servers could answer them, so our system automatically spun up extra backup computers to open more checkout lanes until the rush cleared.',
            note: 'Preserves full technical accuracy while replacing abstract chunks with a concrete, visualizable action.',
          },
          {
            label: 'Approach B (Finance & Interest Rates)',
            text:
              'In finance, analysts often say: "Duration risk accelerated fixed-income portfolio drawdown amid rapid policy tightening." The hidden chunks are "duration risk" and "drawdown amid policy tightening". In plain English: when the central bank raised interest rates quickly, older long-term bonds locked into lower payout rates suddenly became much less attractive to buyers, so the resale price of portfolios holding ten- and thirty-year bonds dropped sharply.',
            note: 'Unpacks every domain chunk cleanly into real actors (central bank, buyers) and clear cause-and-effect.',
          },
        ],
      },
    ],
  },

  {
    id: '14',
    partId: 'part-5',
    partNum: 'V',
    title: 'Progressive Compression & the Over-Compression Trap',
    titleJa: '段階的圧縮と「過剰圧縮の罠」',
    summary:
      'Master multi-pass conceptual compression from bloated drafts to earned 1-sentence clarity, and recognize the exact inflection point where cutting further creates false slogans.',
    summaryJa:
      '冗長な下書きから無駄を削ぎ因果メカニズムを抽出し、30語以内の獲得された明快さへ圧縮する手順と、さらに削ると偽のスローガンへ崩れる臨界点を見極める。',
    goal:
      'Compress complex ideas across disciplined passes while guarding the load-bearing mechanism and scope boundary against Stage 4 over-compression.',
    goalJa:
      '段階的圧縮で本質を凝縮しつつ、因果メカニズムと適用範囲を削ぎ落としてしまう「第4段階の過剰圧縮」を防げるようになる。',
    estimatedMinutes: 25,
    videoIds: ['iv-16'],
    languageFunctionIds: ['fn-12', 'fn-04'],
    distinctionIds: ['dist-01', 'dist-08'],
    intro:
      'In December 1656, Blaise Pascal famously excused the length of his sixteenth Provincial Letter by noting he had not had the leisure to make it shorter. True concision is not lazy truncation; it is high-effort conceptual distillation. Yet brevity has a sharp inflection point: cut filler and sharpen the causal mechanism, and clarity rises dramatically; cut one layer past the mechanism or boundary condition, and insight collapses into a brittle bumper sticker. Study all four progressive compression walkthroughs here alongside Naval Ravikant\'s aphoristic craft and its analytical boundaries (iv-16).',
    principles: [
      {
        title: 'Compression Is Conceptual Distillation, Not Lazy Truncation',
        body:
          'Blaise Pascal (Lettres provinciales, Letter XVI, December 4, 1656) observed that shorter writing takes more time, not less. You cannot cut a 115-word paragraph down to 28 words cleanly until you know which exact causal gear drives the outcome and which words are merely verbal scaffolding. Cutting sentences at random produces abrupt, cryptic fragments; conceptual compression raises signal density per word.',
        scholarlyAnchor:
          'Blaise Pascal (1656), Lettres provinciales, Letter XVI; Grice (1975), Cooperative Principle (Maxims of Quantity & Manner).',
        misconception:
          'Being concise simply means hitting a strict word limit by deleting adjectives and complex clauses until a paragraph becomes a quick punchline.',
      },
      {
        title: 'The Three Productive Compression Passes (Draft 0 -> Pass 3)',
        body:
          'Effective compression runs in three distinct passes rather than one frantic rewrite: Pass 1 strips throat-clearing, dummy expletives ("There is a very common assumption..."), and redundant synonyms (typically cutting 50%+ with zero logic lost). Pass 2 replaces meandering narrative chronology with the named causal mechanism (coordination trap, skill erosion, intertemporal trade-off, fluency illusion). Pass 3 distills the entire insight into a crisp, 1-sentence earned-simplicity formulation (~24 to 30 words) preserving scope, mechanism, and boundary condition.',
        scholarlyAnchor:
          'Progressive Compression Architecture grounded in Bainbridge (1983), Roediger & Karpicke (2006), and Williams & Bizup (2020).',
        misconception:
          'Strong writers produce crisp, 25-word formulations on the very first try without working through longer exploratory drafts.',
      },
      {
        title: 'The Inflection Point: Stage 4 Over-Compression (The Distortion Zone)',
        body:
          'Shorter is NOT always clearer. Pushing past Pass 3 into a 4-to-8-word bumper sticker ("Meetings destroy productivity; cancel them all", "Rent control destroys cities", "Automation makes humans lazy") amputates either the scope boundary, the competing group, or the underlying causal mechanism. Stage 4 slogans feel punchy and decisive precisely because they deleted the inconvenient truth that qualified the real insight.',
        scholarlyAnchor:
          'Over-Compression Inflection Audit (Artico Part V.2); Lombrozo (2007) on simplicity heuristics misleading causal inference.',
        misconception:
          'If you can shrink an explanation down to a six-word aphorism that fits on a slide or social-media post, you have reached the highest form of clarity.',
      },
      {
        title: 'Auditing Aphoristic Mastery: Communicative Force vs. Soundness',
        body:
          'In segment iv-16, Naval Ravikant models extraordinary verbal compression, carving "getting rich" into three crisp terms (wealth, money, status) using short Anglo-Saxon syntax, concrete nouns, and rhythmic anaphora. Yet evaluating soundness separately from style reveals how aphoristic purity creates blind spots: urban land scarcity and network monopolies mix positive-sum and zero-sum dynamics, status and capital intertwine in practice, and dismissing critics as "status gamers" slips into motive attribution. Admire the compression craft; always audit what the aphorism left out.',
        scholarlyAnchor:
          'Naval Ravikant tripartite carving & soundness audit (iv-16); C. Thi Nguyen "cognitive sugar" guardrail (iv-12).',
        misconception:
          'When an aphorism is extraordinarily crisp, memorable, and insightful in one area, its clean categories must map cleanly onto complex social reality everywhere.',
      },
    ],
    beforeAfter: {
      question:
        'How should a thoughtful engineering lead summarize the trade-off between coding shortcuts and software speed?',
      weak:
        'A lot of startup founders basically think that moving super fast and cutting corners on code quality is always going to help them beat competitors in the market, yet what ends up actually happening over long periods of time is that all those quick messy workarounds pile up until every tiny feature takes weeks to build and engineers spend all their time fighting bugs.',
      weakDiagnosis:
        'Bloated 65-word Draft 0 stuffed with conversational padding ("A lot of... basically think... super fast... what ends up actually happening over long periods of time") while lacking both the named mechanism (compounding technical debt) and the exact scope boundary (pre-validation survival vs. post-product-market-fit scaling).',
      steps: [
        {
          name: 'Pass 1: Cut Filler & Conversational Padding (38 words)',
          text:
            'Many startup founders assume cutting corners on code quality always helps them outpace competitors. Over time, however, messy workarounds accumulate until minor features take weeks to build and engineers spend most of their week fixing bugs.',
          why: 'Cuts 42% of word count by eliminating "basically", "super fast", and "what ends up actually happening".',
        },
        {
          name: 'Pass 2: Name the Causal Mechanism & Scope (30 words)',
          text:
            'Coding shortcuts accelerate early validation before a startup knows what customers want, yet unpaid shortcuts create compounding technical debt that slows feature delivery and traps engineers in constant bug repair.',
          why: 'Names the exact causal engine (compounding technical debt) and restores the missing scope where shortcuts are actually rational.',
        },
        {
          name: 'Pass 3: Sharpest Earned-Simplicity Sentence (25 words)',
          text:
            'Coding shortcuts buy vital speed while validating an unproven product, yet left unpaid past product-market fit, they compound into maintenance debt that stalls future releases.',
          why: 'Preserves scope (unproven vs. post-fit), mechanism (compounding maintenance debt), and outcome in 25 plain words.',
        },
        {
          name: 'Stage 4 Warning: What Breaks If Over-Compressed (4 words)',
          text: 'Never take coding shortcuts.',
          why: 'Distortion zone! Deletes the early-validation scope: an unproven startup that spends six months polishing code for a product nobody wants dies before technical debt ever hurts it.',
        },
      ],
      strong:
        'Coding shortcuts buy vital speed while validating an unproven product, yet left unpaid past product-market fit, they compound into maintenance debt that stalls future releases.',
      soundnessCheck:
        'Notice the symmetric Stage 4 trap on both sides: "Never take coding shortcuts" ignores survival speed, while "Move fast and break things" ignores compounding fragility in safety-critical or scaled systems. Pass 3 preserves the real inflection point.',
    },
    lab: {
      kind: 'compression-studio',
      title: 'Progressive Compression Studio: 4 Complete Multi-Pass Walkthroughs',
      titleJa: '段階的圧縮スタジオ: 4領域のマルチパス推敲ウォークスルー',
      instructions:
        'Select any of the four domains below and step forward from Draft 0 through Pass 3 (Earned Simplicity), then inspect Stage 4 (Over-Compression Warning) to see the exact mechanism or boundary that breaks when you cut one layer too far.',
      instructionsJa:
        '4つの領域から1つを選び、素案（Draft 0）から第3段階（獲得された明快さ）まで順に圧縮を進めます。さらに第4段階（過剰圧縮の警告）を開き、1層削りすぎた瞬間にどの仕組みや境界条件が壊れるか確認しましょう。',
      data: {
        walkthroughs: [
          {
            id: 'cw-meetings',
            title: 'Coordination Overhead & Meeting Traps',
            domain: 'Organizational Dynamics',
            stages: [
              {
                id: 'draft-0',
                label: 'Draft 0: Bloated / Fuzzy',
                wordCount: 111,
                delta: 'Baseline',
                text:
                  'I think that in a lot of modern organizations, one of the biggest issues we are currently seeing is that teams are basically scheduling way too many recurring meetings on their calendars in an attempt to stay aligned and keep everybody in the loop on various projects. However, what ends up actually happening in practice is that because people are constantly jumping from one thirty-minute check-in call to another throughout the entire workday, they never really get enough uninterrupted time to do their core work, which then makes projects fall behind schedule and ironically leads managers to schedule even more status meetings to figure out why everything is moving so slowly.',
                analysis:
                  'Meandering spoken cadence loaded with throat-clearing ("I think that in a lot of modern...", "one of the biggest issues we are currently seeing is...", "what ends up actually happening in practice").',
                isOverCompressed: false,
              },
              {
                id: 'pass-1',
                label: 'Pass 1: Cut Filler & Hedges',
                wordCount: 52,
                delta: '-53%',
                text:
                  'In many organizations, teams schedule recurring meetings to stay aligned and keep everyone informed. In practice, because employees jump between thirty-minute check-ins all day, they lose uninterrupted time for core work. Projects then fall behind schedule, which leads managers to add even more status meetings to figure out why progress has slowed.',
                analysis:
                  'Stripped empty openers, filler ("basically"), and repetitive phrasing. Every single logical link survived intact.',
                isOverCompressed: false,
              },
              {
                id: 'pass-2',
                label: 'Pass 2: Name the Causal Mechanism',
                wordCount: 33,
                delta: '-70%',
                text:
                  'Excessive status meetings create a self-reinforcing coordination trap: fragmenting the workday eliminates the uninterrupted blocks required for deep execution, which stalls output and triggers managers to schedule additional check-ins to diagnose the delay.',
                analysis:
                  'Replaced chronological storytelling with the named structural pattern (self-reinforcing coordination trap) and active causal verbs (fragmenting, eliminates, stalls, triggers).',
                isOverCompressed: false,
              },
              {
                id: 'pass-3',
                label: 'Pass 3: Earned Simplicity (Optimal Peak)',
                wordCount: 28,
                delta: '-75%',
                text:
                  'When recurring status meetings fracture the workday, they destroy the uninterrupted blocks required for complex work - causing delays that prompt managers to schedule even more status meetings.',
                analysis:
                  'Optimal peak: preserves all four load-bearing elements in plain English - scope (recurring status meetings, not all meetings), direct mechanism (fracture uninterrupted blocks), downstream effect (delays), and feedback loop.',
                isOverCompressed: false,
              },
              {
                id: 'stage-4',
                label: 'Stage 4: Over-Compression Warning',
                wordCount: 6,
                delta: '-95% (Distortion)',
                text: 'Meetings destroy productivity; cancel them all.',
                analysis:
                  'What broke: erased the scope (recurring status meetings vs. high-leverage decision or design sessions) and deleted the feedback loop. The accurate systems insight collapsed into a brittle slogan that fails the moment a 15-minute live conversation is needed to resolve a real conflict.',
                isOverCompressed: true,
              },
            ],
          },
          {
            id: 'cw-automation',
            title: 'Automation & Human Vigilance (Bainbridge, 1983)',
            domain: 'Technology & Human Factors',
            stages: [
              {
                id: 'draft-0',
                label: 'Draft 0: Bloated / Fuzzy',
                wordCount: 117,
                delta: 'Baseline',
                text:
                  'There is a very common assumption in the technology industry today that whenever we introduce a highly reliable automated system or artificial intelligence tool into a complex workplace workflow, it is automatically going to eliminate human mistakes and make the whole operation much safer and easier for everybody involved. Yet if you actually look closely at how human operators interact with automated systems over long periods of time, you start to realize that when the software handles ninety-nine percent of routine situations smoothly, the human operator gradually loses hands-on practice and stops paying close attention, so on the rare occasion when an unusual failure suddenly occurs, the human is actually far less prepared to take over correctly.',
                analysis:
                  'Dummy expletive opening ("There is a very common assumption..."), redundant pairs ("safer and easier"), and slow narrative throat-clearing ("if you actually look closely... you start to realize").',
                isOverCompressed: false,
              },
              {
                id: 'pass-1',
                label: 'Pass 1: Cut Filler & Padding',
                wordCount: 56,
                delta: '-52%',
                text:
                  'Many people assume that adding reliable automation to complex workflows automatically eliminates human error and makes operations safer. Yet when software handles ninety-nine percent of routine cases smoothly, human operators gradually lose hands-on practice and vigilance. Consequently, during the rare unusual failure that requires manual intervention, the human is far less prepared to step in accurately.',
                analysis:
                  'Cut over half the words by stripping dummy expletives and loose conversational padding without losing a single step of Bainbridge\'s argument.',
                isOverCompressed: false,
              },
              {
                id: 'pass-2',
                label: 'Pass 2: Name the Causal Mechanism',
                wordCount: 39,
                delta: '-67%',
                text:
                  'High-reliability automation does not eliminate human error; it reshapes it. By handling routine work silently, automation erodes operator skill and sustained attention - leaving humans to handle only the rarest, highest-stakes edge cases when their situational awareness is lowest.',
                analysis:
                  'Sharp contrast frame ("does not eliminate; reshapes") paired with the explicit dual mechanism (skill erosion + vigilance decay).',
                isOverCompressed: false,
              },
              {
                id: 'pass-3',
                label: 'Pass 3: Earned Simplicity (Optimal Peak)',
                wordCount: 26,
                delta: '-78%',
                text:
                  'Reliable automation removes routine practice while leaving humans responsible for rare, high-stakes exceptions - making operators least practiced at the exact moments their intervention matters most.',
                analysis:
                  'Optimal peak: captures Lisanne Bainbridge\'s (1983) classic "irony of automation" in 26 jargon-free words while preserving the exact paradox of routine skill removal plus peak-moment responsibility.',
                isOverCompressed: false,
              },
              {
                id: 'stage-4',
                label: 'Stage 4: Over-Compression Warning',
                wordCount: 7,
                delta: '-94% (Distortion)',
                text: 'Automation makes humans lazy and less safe.',
                analysis:
                  'What broke: replaced a structural human-factors mechanism (skill decay and out-of-the-loop vigilance limits) with a moral insult ("lazy"), and falsely implied net safety drops overall (ignoring massive reductions in routine error achieved by automation).',
                isOverCompressed: true,
              },
            ],
          },
          {
            id: 'cw-housing',
            title: 'Housing Price Caps & Supply Trade-Offs',
            domain: 'Economics & Urban Policy',
            stages: [
              {
                id: 'draft-0',
                label: 'Draft 0: Bloated / Fuzzy',
                wordCount: 112,
                delta: 'Baseline',
                text:
                  'Whenever cities debate whether to put strict caps on how much landlords can raise apartment rents each year, the public conversation almost always turns into a shouting match where both sides talk past each other because they are focusing on totally different time horizons and groups of people. On the one hand, strict rent caps genuinely give immediate financial breathing room and neighborhood stability to the current tenants who already hold leases in rising markets. On the other hand, if those caps stay rigid over many years without exemptions or offsetting public investment, builders and owners face weaker returns on new construction and maintenance, which can shrink available housing for future newcomers.',
                analysis:
                  'Textbook cliché framing ("On the one hand / On the other hand"), dramatic metaphors ("shouting match"), and wordy relative clauses ("current tenants who already hold leases").',
                isOverCompressed: false,
              },
              {
                id: 'pass-1',
                label: 'Pass 1: Cut Filler & Cliché Transitions',
                wordCount: 53,
                delta: '-53%',
                text:
                  'Debates over strict rent caps often stall because each side focuses on different groups and time horizons. Strict caps give immediate cost stability to current tenants in rising markets. Over longer horizons, however, rigid caps without exemptions or offsetting housing investment weaken incentives for new construction and upkeep, tightening supply for future renters.',
                analysis:
                  'Stripped conversational clichés and relative-clause bloat while keeping both beneficiary groups and the policy design caveats intact.',
                isOverCompressed: false,
              },
              {
                id: 'pass-2',
                label: 'Pass 2: Name the Analytical Mechanism',
                wordCount: 44,
                delta: '-61%',
                text:
                  'Strict rent caps represent an intertemporal trade-off, not a simple good-versus-bad binary: they shield incumbent tenants from abrupt displacement in the short run, yet unless paired with new-supply exemptions or public building, they reduce incentives to maintain or expand housing stock for future entrants.',
                analysis:
                  'Named the exact analytical frame (intertemporal trade-off) and explicitly retained the policy boundary condition ("unless paired with new-supply exemptions or public building").',
                isOverCompressed: false,
              },
              {
                id: 'pass-3',
                label: 'Pass 3: Earned Simplicity (Optimal Peak)',
                wordCount: 29,
                delta: '-74%',
                text:
                  'Rigid rent caps protect current tenants from sudden displacement in the short run, while weakening incentives to build or maintain supply for future renters unless paired with pro-supply policies.',
                analysis:
                  'Optimal peak: achieves complete neutrality and clarity under 30 words while preserving both competing groups (current vs. future renters), both time horizons, and the exact boundary condition.',
                isOverCompressed: false,
              },
              {
                id: 'stage-4',
                label: 'Stage 4: Over-Compression Warning',
                wordCount: 9,
                delta: '4 words each (Ideological Distortion)',
                text:
                  '"Rent control destroys cities." OR "Rent control solves affordability."',
                analysis:
                  'What broke: both 4-word bumper stickers amputate one half of the intertemporal trade-off and delete the design variables (strictness, new-construction exemptions, public supply investment). Each sounds punchy precisely because it erased the inconvenient side.',
                isOverCompressed: true,
              },
            ],
          },
          {
            id: 'cw-retrieval',
            title: 'Fluency Illusion vs. Retrieval Practice (Roediger & Karpicke, 2006)',
            domain: 'Psychology & Learning',
            stages: [
              {
                id: 'draft-0',
                label: 'Draft 0: Bloated / Fuzzy',
                wordCount: 113,
                delta: 'Baseline',
                text:
                  'Most students who are getting ready for a difficult university exam tend to rely heavily on strategies like reading their textbook chapters over and over again and highlighting all the key passages in bright yellow, mainly because those techniques feel smooth, comfortable, and reassuringly productive while you are sitting at your desk. The real problem with this approach, however, is that repeated exposure quickly makes the text look visually familiar, and our brains mistakenly interpret that effortless feeling of recognition as proof that we have truly mastered the material, when in reality durable long-term memory is actually built by struggling to pull information out of your own head without looking at the page.',
                analysis:
                  'Decorative visual padding ("in bright yellow", "sitting at your desk"), triple adjectives ("smooth, comfortable, and reassuringly productive"), and wordy phrasing ("out of your own head").',
                isOverCompressed: false,
              },
              {
                id: 'pass-1',
                label: 'Pass 1: Cut Filler & Redundant Adjectives',
                wordCount: 51,
                delta: '-55%',
                text:
                  'Most students preparing for hard exams repeatedly reread and highlight chapters because the process feels smooth and productive. However, repeated exposure quickly breeds visual familiarity, which the brain mistakes for true mastery. In reality, durable long-term memory forms when you work to pull information from memory without looking at the page.',
                analysis:
                  'Cut decorative scene-setting and stacked adjectives while keeping the recognition-versus-recall mechanism clean.',
                isOverCompressed: false,
              },
              {
                id: 'pass-2',
                label: 'Pass 2: Name the Cognitive Mechanism',
                wordCount: 43,
                delta: '-62%',
                text:
                  'Rereading and highlighting feel effective because rapid recognition creates a fluency illusion - tricking learners into mistaking familiarity for recall. Durable retention instead requires effortful retrieval practice: pulling explanations from memory without cues strengthens the neural pathways needed under exam or real-world pressure.',
                analysis:
                  'Named the exact cognitive mechanism (fluency illusion: mistaking recognition for recall) alongside the counter-mechanism (effortful retrieval practice).',
                isOverCompressed: false,
              },
              {
                id: 'pass-3',
                label: 'Pass 3: Earned Simplicity (Optimal Peak)',
                wordCount: 24,
                delta: '-79%',
                text:
                  'Rereading breeds a fluency illusion by mistaking easy recognition for real mastery; durable memory instead comes from effortful retrieval without looking at the source.',
                analysis:
                  'Optimal peak: compact, memorable, and causally exact (recognition vs. retrieval) in 24 words.',
                isOverCompressed: false,
              },
              {
                id: 'stage-4',
                label: 'Stage 4: Over-Compression Warning',
                wordCount: 8,
                delta: '-93% (Distortion)',
                text: 'If studying feels easy, you are learning nothing.',
                analysis:
                  'What broke: deleted the specific contrast between passive recognition and active retrieval, inventing a false universal rule. Well-scaffolded worked examples or reading fluent prose in a second language can feel smooth and teach deeply, while unproductive confusion feels hard while teaching nothing.',
                isOverCompressed: true,
              },
            ],
          },
        ],
      },
    },
    frames: [
      'Put simply, we\'re trading [X] for [Y], and the balance flips once [boundary Z] is crossed.',
      'Distilled to its core mechanism, [X] succeeds when [A] holds and stalls the moment [B] shifts.',
      'The crisp slogan sounds authoritative on a slide, yet it quietly amputates the boundary condition that...',
      'The core trade-off comes down to [Group/Horizon A] versus [Group/Horizon B] unless paired with [safeguard C].',
      'If you compress that down to six words, you delete the exact feedback loop that makes the claim true.',
    ],
    tasks: [
      {
        id: '14-a',
        title: 'Full 4-Pass Compression Workbench (Including Stage 4 Trap)',
        kind: 'write',
        prompt:
          'Compress this 91-word Draft 0 into Pass 1 (cut filler), Pass 2 (name the mechanism), Pass 3 (one earned-simplicity sentence under 30 words), AND Stage 4 (a broken 5-to-8-word slogan plus 1 sentence explaining what broke): "A lot of companies that moved completely to remote work basically discovered that their senior engineers who already knew everybody were actually super productive and happier working from home without long commutes. However, what ended up happening over the next year was that brand-new junior hires who had just graduated really struggled to pick up unspoken team habits and felt awkward scheduling formal Zoom calls just to ask small five-minute questions, which slowed down their early skill growth compared to sitting next to experienced teammates in an office."',
        starting:
          'Pass 1: ... Pass 2: ... Pass 3 (<=30 words): ... Stage 4 Warning + What Broke: ...',
        checks: [
          'Pass 1 cuts filler cleanly without losing either group (experienced staff vs. junior hires).',
          'Pass 2 names the specific mechanism (loss of low-friction informal shadowing / tacit onboarding).',
          'Pass 3 stays under 30 words while preserving the scope contrast between experienced hires and junior onboarding.',
          'Stage 4 explicitly writes a broken over-compressed slogan and names which half of the reality it erased.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Tacit Learning Friction Mechanism)',
            text:
              'Pass 1: Fully remote companies found that experienced engineers who already knew colleagues stayed productive and happier without commutes. Over the next year, however, junior hires struggled to absorb unspoken team habits and hesitated to schedule formal video calls for quick five-minute questions, slowing their early growth compared to office teams. Pass 2: Full remote work creates an asymmetric onboarding trade-off: experienced staff gain focus and autonomy, whereas junior hires lose low-friction informal shadowing and hesitate to trigger formal calls for small questions. Pass 3: Fully remote teams boost experienced hires\' autonomy while slowing junior onboarding by turning five-minute desk questions into high-friction calendar requests, unless teams build structured shadowing. (26 words) Stage 4 Warning: "Remote work ruins young careers." What broke: deleted the boundary condition ("unless teams build structured shadowing") and erased the genuine autonomy gains experienced staff capture.',
            note: 'Hits all four passes cleanly and preserves an explicit policy safeguard in Pass 3.',
          },
          {
            label: 'Approach B (Tacit Knowledge Transfer Frame)',
            text:
              'Pass 1: Remote work boosted focus and satisfaction for veteran employees who already had strong internal networks. New junior hires, however, missed casual desk-side learning and felt awkward booking meetings for minor questions, slowing their development. Pass 2: Remote environments reward established tacit knowledge while raising the social cost of micro-questions, creating a mentorship bottleneck for newcomers. Pass 3: Remote work raises output for networked veterans while slowing junior growth by raising the social friction of quick questions unless mentorship is intentionally structured. (25 words) Stage 4 Warning: "Everyone needs to return to the office." What broke: overgeneralized a junior-onboarding bottleneck into a blanket mandate ignoring veteran focus gains and structured-remote alternatives.',
            note: 'Equally strong alternative using a social-friction mechanism and testing the reverse Stage 4 slogan.',
          },
        ],
      },
      {
        id: '14-b',
        title: 'Decompressing a Viral Slogan Back to Earned Simplicity',
        kind: 'write',
        prompt:
          'Pick one famous Stage 4 slogan - either "Move fast and break things" OR "What gets measured gets managed" - and decompress it back to Pass 3 Earned Simplicity (2 to 3 sentences): state the real grain of truth where it holds, the causal mechanism by which it fails past its boundary, and a sharp scoped restatement.',
        starting:
          'The slogan "..." captures a real insight when..., yet it breaks down the moment...',
        checks: [
          'Identifies the legitimate scope where the slogan\'s intuition actually works.',
          'Pinpoints the concrete failure mechanism when applied beyond that boundary.',
          'Delivers a concise Pass 3 restatement under 30 words that retains both insight and boundary.',
        ],
        workedApproaches: [
          {
            label: 'Approach A ("What Gets Measured Gets Managed")',
            text:
              'The slogan "What gets measured gets managed" captures a real operational truth: teams routinely ignore bottlenecks they never track visibly. Yet it breaks down once easy-to-quantify metrics crowd out harder-to-measure quality or trigger gaming (Goodhart\'s Law), causing teams to optimize the dashboard while degrading the mission. Earned simplicity: Visible metrics focus team effort on neglected bottlenecks, yet whenever incentives reward a narrow proxy over complex quality, people manage the number at the expense of the goal.',
            note: 'Balances legitimate management utility with the exact proxy-gaming failure mode.',
          },
          {
            label: 'Approach B ("Move Fast and Break Things")',
            text:
              '"Move fast and break things" works well for early consumer software experiments where errors are cheap, instant to roll back, and teach teams what users actually want. It fails catastrophically in aviation, medicine, finance, or large-scale social infrastructure where broken systems inflict irreversible external harm. Earned simplicity: Rapid trial-and-error accelerates discovery when failures are cheap and reversible; when errors carry irreversible human or systemic harm, disciplined upfront safeguards outperform raw speed.',
            note: 'Uses reversibility of error as the razor-sharp boundary variable.',
          },
        ],
      },
      {
        id: '14-c',
        title: 'Tripartite Compression + Boundary Self-Audit (Naval Ravikant, iv-16)',
        kind: 'speak',
        seconds: 75,
        prompt:
          'Choose three neighboring concepts people routinely blur in work or study (such as activity vs. output vs. impact, OR credentials vs. knowledge vs. judgment). Spend 45 seconds delivering a Naval-style compressed split (three crisp definitions under 12 words each plus one concrete image per term), then spend 30 seconds running a boundary critique naming one real-world edge case where your own clean split blurs together.',
        starting:
          'People constantly blur three separate things: [A], [B], and [C]. [A] is... [B] is... [C] is... Now let me stress-test my own split...',
        checks: [
          'Gives three distinct, concrete, under-12-word definitions with tangible anchors.',
          'Separates the three concepts along clear operational criteria rather than vague synonyms.',
          'Honors epistemic honesty by naming a genuine real-world case where the clean split blurs.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Activity vs. Output vs. Impact)',
            text:
              'Teams constantly mix up activity, output, and impact. Activity is motion on your calendar: emails answered and meetings attended. Output is tangible things shipped: code merged or reports published. Impact is real-world change achieved: customers retained or wait times halved. You can stay exhausted with activity and ship mountains of output while generating zero impact. Now let me audit my own slogan: in messy research or early sales, you often cannot observe impact for twelve months, so dismissing all activity and output metrics as "fake work" leaves you flying blind before lagging results arrive.',
            note: 'Combines crisp Naval-style parallel rhythm with a sharp, honest boundary audit.',
          },
          {
            label: 'Approach B (Credentials vs. Knowledge vs. Judgment)',
            text:
              'Hiring panels frequently blur credentials, knowledge, and judgment. Credentials are institutional stamps: degrees, titles, and brand-name logos. Knowledge is integrated models stored in your head: knowing how a system behaves. Judgment is weighing messy trade-offs accurately under uncertainty when no textbook fits. Plenty of people stack credentials without deep knowledge, or memorize knowledge without sound judgment. Still, my neat split has a real edge case: in licensed fields like surgery or structural engineering, rigorous credentials partially exist because testing raw judgment on live patients without verified training would be reckless.',
            note: 'Demonstrates high verbal compression followed immediately by disciplined soundness checking.',
          },
        ],
      },
    ],
  },

  {
    id: '15',
    partId: 'part-5',
    partNum: 'V',
    title: 'Earned Simplicity, Shallowness & Core Conceptual Distinctions',
    titleJa: '獲得された明快さ・浅薄さ・中核的概念の区別',
    summary:
      'Distinguish simplicity on the other side of complexity from shallow slogans, audit famous simplicity quotes against primary texts, and deploy high-leverage conceptual distinctions.',
    summaryJa:
      '複雑さの向こう側にある「獲得された明快さ」と浅薄な単純化を5指標で見分け、名言の一次出典を検証し、思考の混同を解く中核的な概念区別を使いこなす。',
    goal:
      'Diagnose when clean wording reflects deep mastery versus premature reduction, and resolve recurring conceptual deadlocks by splitting conflated terms along operational criteria.',
    goalJa:
      '簡潔な表現が深い理解の結晶か浅い単純化かを見抜き、混同されやすい概念を実務的・論理的な基準で正確に切り分けられるようになる。',
    estimatedMinutes: 24,
    videoIds: ['iv-16', 'iv-12'],
    languageFunctionIds: ['fn-01', 'fn-12'],
    distinctionIds: ['dist-01', 'dist-02', 'dist-06', 'dist-08', 'dist-12', 'dist-13'],
    intro:
      'Two sentences can be equally short and plain yet sit worlds apart intellectually. Earned simplicity arrives on the other side of complexity: it has wrestled with edge cases and can unfold deeper layers on demand. Shallowness arrives before grappling with constraints: it sounds tidy solely by ignoring inconvenient variables. In this lesson you verify the true historical texts behind famous simplicity quotes, apply five diagnostic signals separating simplicity from shallowness, and practice eight flagship conceptual distinctions that unlock persistent intellectual traps.',
    principles: [
      {
        title: 'Simplicity on the Other Side of Complexity (With Verified Quote Provenance)',
        body:
          'Even famous quotes about simplicity suffer from internet distortion - so Artico checks primary texts directly. (1) Albert Einstein never wrote the exact line "Make everything as simple as possible, but not simpler"; in his 1933 Oxford Herbert Spencer Lecture (Philosophy of Science, 1934), he wrote that theory aims "to make the irreducible basic elements as simple and as few as possible without having to surrender the adequate representation of a single datum of experience", which composer Roger Sessions paraphrased "in effect" in The New York Times (Jan 8, 1950). (2) Justice Oliver Wendell Holmes Jr. wrote to Lady Pollock (Oct 24, 1902): "The only simplicity for which I would give a straw is that which is on the other side of the complex - not that which never has divined it." (3) H. L. Mencken wrote (Nov 16, 1917): "there is always a well-known solution to every human problem - neat, plausible, and wrong."',
        scholarlyAnchor:
          'Einstein (1934), Philosophy of Science, 1(2), 163-169; Sessions (1950), NYT; Holmes Jr. (1902), Holmes-Pollock Letters; Mencken (1917/1920).',
        misconception:
          'Every crisp, jargon-free statement is equally valid simplicity, and quoting popular internet aphorisms verbatim does not require checking primary sources.',
      },
      {
        title: 'Five Diagnostic Signals: Earned Simplicity vs. Shallowness',
        body:
          'How can you tell whether a clean statement is earned simplicity or shallow reduction? Run five quick tests: (1) Response to Edge Cases: earned simplicity states immediately where the rule breaks ("This holds unless..."), while shallowness dismisses exceptions or moves goalposts. (2) The Zoom-In Test: asked "Why does that step happen?", earned simplicity smoothly unfolds two deeper layers of mechanism, while shallowness repeats the slogan louder. (3) Trade-Off Visibility: names what is sacrificed alongside what is gained. (4) Predictive Friction: excludes concrete outcomes rather than fitting everything in hindsight ("Companies win when they execute well"). (5) Lexical Discipline: plain words carrying distinct concepts rather than flattened buzzwords.',
        scholarlyAnchor:
          'Lombrozo (2007), Cognitive Psychology; C. Thi Nguyen "cognitive sugar" test (iv-12).',
        misconception:
          'You can judge whether an idea is shallow simply by its sentence length or reading level rather than testing how it behaves under edge-case zoom-in.',
      },
      {
        title: 'Conceptual Conflation: Why Debates Stall Over One Overloaded Word',
        body:
          'Many enduring arguments in business, science, and civic life persist not because people lack facts, but because two neighboring concepts with different causal properties get jammed into one word. Collapsing privacy into secrecy enables "If you have nothing to hide, you have nothing to fear." Collapsing Knightian uncertainty into measurable risk creates spreadsheets boasting 99.4% confidence intervals before regime shifts. Collapsing efficiency into resilience labels vital shock absorbers as "waste". Naming the operational split dissolves false dilemmas immediately.',
        scholarlyAnchor:
          'Gentner & Markman (1997), American Psychologist; Holling (1973); Rawls (1993); Knight (1921); Bok (1982); Solove (2008).',
        misconception:
          'Neighboring words like rational/reasonable, privacy/secrecy, or risk/uncertainty are mostly stylistic synonyms unless you are writing a philosophy paper.',
      },
      {
        title: 'The Operational Criterion Rule (Avoiding Pedantic Hair-Splitting)',
        body:
          'Drawing conceptual distinctions is a precision tool, not a performance of superiority. Never announce "There is a crucial difference between X and Y" when the two terms do not change the causal mechanism or practical decision ("fast" vs. "rapid"). Draw a distinction strictly when standing on Side A versus Side B changes what you predict, diagnose, or do next.',
        scholarlyAnchor:
          'Artico Function 1 Pragmatic Guardrail (Dossier 02, Section 5); Grice (1975) Maxim of Relation.',
        misconception:
          'Correcting every loose word choice in conversation makes you sound rigorous and sharp.',
      },
    ],
    beforeAfter: {
      question:
        'Should a regional hospital eliminate idle emergency ICU beds and consolidate onto a single lowest-cost overseas supplier to run more efficiently?',
      weak:
        'Obviously hospitals should be as efficient as possible and cut waste wherever they find it, because paying for empty beds and extra backup suppliers just inflates healthcare costs.',
      weakDiagnosis:
        'Classic shallowness ("this side of complexity") caused by conflating Efficiency with Resilience (Holling, 1973). Treats surge capacity as "waste" and fails the Trade-Off Visibility and Edge-Case tests.',
      steps: [
        {
          name: '1. Spot the Conflated Umbrella Word',
          text:
            '"Efficiency" and "waste" silently erase the distinction between unnecessary administrative friction and deliberate shock-absorbing capacity.',
          why: 'Exposes the exact conceptual conflation distorting the budget call.',
        },
        {
          name: '2. Apply the Operational Split (Efficiency vs. Resilience)',
          text:
            'Efficiency minimizes unit cost under expected normal demand; resilience preserves core function across unexpected surges or supply disruptions.',
          why: 'Shows why optimizing strictly for one actively degrades the other.',
        },
        {
          name: '3. Pass Trade-Off Visibility & Edge-Case Tests',
          text:
            'In calm quarters, dual suppliers and open ICU beds cost money; during a seasonal epidemic or port shutdown, they prevent system collapse.',
          why: 'Names what is gained and what is sacrificed on both sides.',
        },
        {
          name: '4. Land on Earned Simplicity',
          text:
            'Cutting unused ICU beds and backup suppliers improves efficiency during calm quarters, yet strips away resilience during epidemic surges or port closures. What looks like idle "waste" in normal months functions as the hospital\'s shock absorber under stress; the real management choice is how much redundancy to fund, not whether slack itself is bad.',
          why: 'Short, plain, jargon-free, and ready to unfold deeper cost-surge modeling on demand.',
        },
      ],
      strong:
        'Cutting unused ICU beds and backup suppliers improves efficiency during calm quarters, yet strips away resilience during epidemic surges or port closures. What looks like idle "waste" in normal months functions as the hospital\'s shock absorber under stress; the real management choice is how much redundancy to fund, not whether slack itself is bad.',
      soundnessCheck:
        'Notice this also guards against the mirror-image shallowness ("never seek efficiency"): holding unlimited idle beds indefinitely diverts scarce funds from preventive outpatient care, so optimal hospital design still requires empirical surge-probability modeling.',
    },
    lab: {
      kind: 'distinction-matrix',
      title: 'Eight Flagship Conceptual Distinctions Matrix',
      titleJa: '中核となる8つの概念区別マトリクス',
      instructions:
        'Explore eight high-leverage distinctions from Dossier 02. For each pair, inspect the exact operational dividing line, verified scholarly anchor, real-world contrast, and confusion trap.',
      instructionsJa:
        '思考の解像度を一気に高める8つの重要な概念ペアを探索します。それぞれのペアについて、実務上の正確な境界線、学術的背景、現実での対比、そして混同しやすい罠を確認してください。',
      data: {
        pairs: [
          {
            id: 'dist-01',
            left: 'Simple',
            right: 'Simplistic',
            anchor: 'Einstein (1934) / Sessions (1950); Holmes Jr. (1902); Mencken (1917); Lombrozo (2007)',
            criterion:
              'Simple strips away unnecessary clutter while preserving load-bearing variables, constraints, and deeper zoom-in layers ("without surrendering a single datum of experience", Einstein 1934; "on the other side of the complex", Holmes Jr. 1902). Simplistic manufactures fake clarity by deleting essential variables or trade-offs ("neat, plausible, and wrong", Mencken 1917).',
            example:
              'Explaining compound interest with the Rule of 72 is simple (accurate within clear bounds, preserves exponential growth); saying "Anyone who saves $5 a day will retire wealthy" is simplistic (erases inflation, income floors, shocks, and return variance).',
            confusionTrap:
              'Critics dismiss genuinely clear explanations as "simplistic" merely because they lack jargon, while sloganeers defend genuinely simplistic formulas as "common-sense simplicity". (Verified provenance: Roger Sessions 1950 paraphrased Einstein\'s 1933/1934 Oxford lecture "in effect".)',
          },
          {
            id: 'dist-02',
            left: 'Rational',
            right: 'Reasonable',
            anchor: 'John Rawls, Political Liberalism (1993, Lecture II)',
            criterion:
              'Rational chooses the mathematically optimal means to maximize a stated objective given explicit premises; Reasonable accounts for real-world uncertainty, human psychological limits, tail risk, and fair terms of ongoing cooperation with others.',
            example:
              'Investing 100% of retirement savings in a leveraged index fund may look rational on an expected-value spreadsheet, whereas holding a cash buffer so you can sleep through a crash without panic-selling is reasonable.',
            confusionTrap:
              'Treating narrow spreadsheet optimization as the definition of wisdom blinds decision-makers to trust, supplier survival during floods, and human endurance.',
          },
          {
            id: 'dist-05',
            left: 'Skepticism',
            right: 'Cynicism',
            anchor: 'Scientific Fallibilism vs. Blanket Motivational Distrust',
            criterion:
              'Skepticism withholds belief proportionally to evidence and updates willingly when strong independent evidence arrives; Cynicism assumes bad motives, fraud, or inevitable failure by default regardless of what evidence shows.',
            example:
              'A skeptic asks, "Can this battery startup publish independent third-party cycle tests before we invest?" A cynic sneers, "Every green-tech founder is just running a PR scam."',
            confusionTrap:
              'Cynicism imitates the world-weary aesthetic of skepticism without doing the work of checking evidence, making cynics gullible in reverse (blind to real breakthroughs and sincere actors).',
          },
          {
            id: 'dist-06',
            left: 'Privacy',
            right: 'Secrecy',
            anchor: 'Sissela Bok, Secrets (1982); Daniel J. Solove, Understanding Privacy (2008)',
            criterion:
              'Privacy is the legitimate human boundary controlling access to one\'s personal sphere without implying wrongdoing; Secrecy is intentional concealment of specific facts, often from parties with a potential stake in knowing them.',
            example:
              'Closing the bathroom door, locking your diary, or keeping medical records private exercises privacy; hiding a paid consulting conflict from voters or hiding failed brake test data from regulators is secrecy.',
            confusionTrap:
              'The slogan "If you have nothing to hide, you have nothing to fear" works solely by collapsing benign privacy into suspicious secrecy.',
          },
          {
            id: 'dist-08',
            left: 'Efficiency',
            right: 'Resilience',
            anchor: 'C. S. Holling (1973), Annual Review of Ecology and Systematics',
            criterion:
              'Efficiency minimizes slack, redundancy, and unit cost under expected normal conditions; Resilience preserves core system function across unexpected shocks, disruptions, and regime shifts (often requiring deliberate slack).',
            example:
              'A just-in-time supply chain relying on one lowest-cost overseas factory maximizes efficiency in calm quarters; holding dual regional vendors and buffer stock buys resilience when a port shuts down.',
            confusionTrap:
              'Organizations celebrate eliminating "waste" until a predictable once-a-decade shock reveals the eliminated slack was actually their shock absorber.',
          },
          {
            id: 'dist-12',
            left: 'Risk',
            right: 'Uncertainty',
            anchor: 'Frank H. Knight, Risk, Uncertainty, and Profit (1921)',
            criterion:
              'Risk applies when future outcomes are unknown yet the underlying probability distribution is stable and reliably measurable; Uncertainty applies when probabilities themselves cannot be reliably assigned because the event is novel, structural, or unrepeatable.',
            example:
              'Pricing auto insurance across five million drivers is risk (stable actuarial tables); estimating how generative AI will reshape white-collar labor in 2035 is Knightian uncertainty.',
            confusionTrap:
              'Treating Knightian uncertainty as measurable risk creates dangerous false precision - spreadsheets displaying 99.4% confidence intervals built on historical data that fails the moment regimes shift.',
          },
          {
            id: 'dist-13',
            left: 'Price',
            right: 'Value',
            anchor: 'Adam Smith, Wealth of Nations (1776); Oscar Wilde (1892)',
            criterion:
              'Price is the observable monetary exchange rate set at the margin by supply and demand at a specific moment; Value is the durable utility, reliability, or human worth something delivers over time.',
            example:
              'Clean tap water carries a near-zero price yet immense life-sustaining value; a speculative collectible trading during a mania carries an inflated price detached from durable value.',
            confusionTrap:
              'Equating price with value leads organizations to starve priceless-but-unpriced assets (trust, institutional memory, clean air) while overpaying for high-price status signals.',
          },
          {
            id: 'dist-16',
            left: 'Originality',
            right: 'Contrarianism',
            anchor: 'First-Principles Inquiry vs. Reactive Conformity-in-Reverse',
            criterion:
              'Originality arrives at an independent insight by reasoning from first principles and primary evidence (which sometimes diverges from consensus and sometimes agrees with it); Contrarianism defines itself reflexively by inverting whatever the mainstream currently believes.',
            example:
              'An original thinker inspects primary trial data and finds consensus right on Mechanism A yet blind to Mechanism B; a contrarian automatically rejects the entire consensus to signal independence.',
            confusionTrap:
              'Contrarianism is still conformism with a minus sign: the crowd still dictates every single position you hold, just inverted.',
          },
        ],
      },
    },
    frames: [
      'There is a crucial difference between [X] and [Y]: [X] describes..., whereas [Y] requires...',
      'Conflating [X] with [Y] hides the real trade-off, because optimizing strictly for [X] can actively erode [Y].',
      'That formula looks tidy, so let\'s run the zoom-in test: what happens when we introduce [edge case Z]?',
      'What looks like idle "waste" under an efficiency lens is often functioning as a shock absorber under a resilience lens.',
      'Before treating that neat claim as earned simplicity, let\'s check which datum or constraint it quietly dropped.',
    ],
    tasks: [
      {
        id: '15-a',
        title: 'Conceptual Distinction Duels: Two Real-World Conflation Traps',
        kind: 'write',
        prompt:
          'Resolve both real-world traps below in 2 to 3 crisp sentences each by naming the exact conceptual distinction that unlocks the hidden conflation: (1) A surveillance proposal defended with "If you have nothing to hide, you have nothing to fear." (2) A consulting deck claiming "Our 2035 AI white-collar labor forecast carries a 99.4% confidence interval derived from 1990-2020 hiring cycles."',
        starting:
          '1. That slogan relies on collapsing privacy into secrecy... 2. That 99.4% interval confuses Knightian risk with...',
        checks: [
          'Correctly applies Privacy vs. Secrecy to Case 1 with an operational dividing line and concrete example.',
          'Correctly applies Risk vs. Uncertainty (Knight, 1921) to Case 2, explaining why historical intervals fail across structural regime shifts.',
          'Remains calm, analytical, and free of ideological caricature.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Direct Operational Splits)',
            text:
              '1. That slogan only works by collapsing privacy into secrecy. Privacy is the normal human boundary controlling access to personal life - like locking your diary or closing curtains - without implying wrongdoing, whereas secrecy conceals specific facts from parties with a stake in knowing them. Protecting everyday privacy guards human autonomy even for citizens doing nothing illegal. 2. A 99.4% confidence interval on 2035 AI labor markets mistakes Knightian uncertainty for measurable risk. Actuarial risk applies when stable historical frequencies govern future outcomes (like auto collisions), whereas novel technological regime shifts lack a reliable probability table; attaching decimal-point precision creates false confidence rather than rigorous planning.',
            note: 'Sharp operational criteria, clean concrete anchors, and zero pedantry.',
          },
          {
            label: 'Approach B (Executive Decision Framing)',
            text:
              '1. Saying "nothing to hide, nothing to fear" conflates benign privacy with suspicious secrecy. People routinely guard medical records, salary negotiations, and family conversations to preserve dignity and prevent misuse, not to cover up crimes; policy debates should weigh specific safety gains against legitimate privacy boundaries directly. 2. Using 1990-2020 hiring cycles to compute a 99.4% forecast for 2035 treats structural uncertainty as statistical risk. When a new general-purpose technology alters the underlying rules of the labor market, scenario planning and reversible hedges beat fragile point estimates.',
            note: 'Directly ties both distinctions to better real-world decisions (the Operational Criterion Rule).',
          },
        ],
      },
      {
        id: '15-b',
        title: 'Five-Signal Audit: Turning Shallowness into Earned Simplicity',
        kind: 'write',
        prompt:
          'Take the shallow slogan "Anyone who saves $5 a day will retire wealthy." Diagnose it using at least three of the Five Diagnostic Signals (edge cases, zoom-in depth, trade-off visibility, predictive friction, lexical discipline), then rewrite it into 2 to 3 sentences of genuine Earned Simplicity that preserve compounding without erasing real-world constraints.',
        starting:
          'This slogan fails the earned-simplicity test because... An earned-simplicity version keeps the core insight of compounding while naming...',
        checks: [
          'Explicitly cites at least three of the five earned-simplicity signals in the diagnosis.',
          'Names concrete real-world variables erased by the slogan (such as inflation, income floor, fees/return variance, or life shocks).',
          'Rewrites the idea concisely without throwing away the real mathematical power of early compounding.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Balanced Compounding & Floor Constraints)',
            text:
              'This slogan fails edge-case honesty, trade-off visibility, and zoom-in depth: it treats steady 8%+ real returns as guaranteed while ignoring inflation, emergency shocks, investment fees, and households living below a livable income floor. Earned simplicity: Starting small, regular savings early harnesses exponential compounding far more powerfully than waiting for a high salary later - yet $5 a day alone rarely builds retirement security unless contributions grow with income, stay diversified in low-fee assets, and outpace inflation over decades.',
            note: 'Preserves the legitimate math of compounding while passing Einstein\'s rule of not surrendering core data.',
          },
          {
            label: 'Approach B (Rule of 72 vs. Lifestyle Slogan)',
            text:
              'The slogan confuses a motivational hook with an accurate financial model: under a zoom-in test, $150 a month even over 35 years depends heavily on real post-inflation returns, tax drag, and uninterrupted employment. Earned simplicity: Consistent early saving matters because compound growth rewards time in the market more than timing the market, yet durable retirement security requires pairing early habits with rising savings rates and realistic inflation-adjusted benchmarks.',
            note: 'Clean, memorable, and honest about both the power and boundaries of small habitual saving.',
          },
        ],
      },
      {
        id: '15-c',
        title: 'Spoken Distinction: Originality vs. Contrarianism',
        kind: 'speak',
        seconds: 90,
        prompt:
          'In 90 seconds, explain the operational difference between Originality and Contrarianism using one concrete domain (technology, medicine, investing, or public policy). Show why reflexive contrarianism is still "conformism with a minus sign" and give one practical check to tell whether an unconventional view is genuinely original.',
        starting:
          'It is surprisingly easy to mistake contrarianism for originality because both disagree with the crowd. The actual dividing line is...',
        checks: [
          'Defines originality by independent first-principles/evidence reasoning (which can agree OR disagree with consensus).',
          'Explains why contrarianism remains crowd-controlled ("conformism with a minus sign").',
          'Illustrates the difference with a concrete example and one practical self-audit question.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Medical Research & Investing Example)',
            text:
              'Originality and contrarianism look identical on social media because both push back against popular opinion, yet they run on completely different engines. Originality reasons from first principles and primary evidence; sometimes that leads you to break with consensus, and sometimes it leads you right back to agreeing with it. Contrarianism simply scans what experts or crowds believe and flips the sign to feel independent - which makes it conformism with a minus sign, because the crowd still chooses every stance you hold. For example, in nutrition or investing, a contrarian automatically rejects every mainstream index fund or health guideline, whereas an original thinker reads primary data and says, "Consensus is solid on low-cost diversification, yet it underestimates concentration risk in sector X." My quick test: if the mainstream suddenly agreed with me tomorrow, would I still hold this view? If not, I was being contrarian, not original.',
            note: 'Delivers a memorable self-audit test at the end while keeping the operational boundary crystal clear.',
          },
          {
            label: 'Approach B (Product Strategy Example)',
            text:
              'In startup culture, people praise "contrarian thinking" so often that teams confuse breaking rules with having insight. An original product team watches real users struggle, spots an ignored constraint, and builds a better solution - whether or not that looks fashionable. A contrarian team simply asks what incumbents do and does the exact opposite, even when the incumbent practice exists for a sound physical or human reason. Look at physical buttons in cars: removing every dial for a touchscreen looked boldly contrarian until drivers couldn\'t adjust climate controls without taking their eyes off the road. Originality asks "What holds up against reality?" regardless of whether the answer sounds trendy or boring.',
            note: 'Concrete everyday product anchor (car dials vs. touchscreens) illustrating why reflexive inversion fails.',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // PART VI: THE ART OF EXPLANATION (Lessons 16 - 18)
  // ===========================================================================
  {
    id: '16',
    partId: 'part-6',
    partNum: 'VI',
    title: 'Escaping the Curse of Knowledge & Listener Diagnosis',
    titleJa: '知識の呪いからの脱却と聞き手の理解ギャップ診断',
    summary:
      'Confront the Curse of Knowledge through Newton\'s Tappers & Listeners experiment, diagnose which of four mental-model gaps blocks a listener, and deploy refutational framing.',
    summaryJa:
      'ニュートンの実験を通じて「知識の呪い」を体感し、聞き手を阻む4つの理解ギャップを診断したうえで、誤った直感を先に解体する反証型説明を実践する。',
    goal:
      'Stop blaming confused audiences or repeating definitions louder, and systematically pinpoint and repair the exact missing mental model blocking comprehension.',
    goalJa:
      '定義をゆっくり言い直すだけの説明をやめ、聞き手の頭の中で欠けているモデルや誤った素朴理論を的確に特定・修復できるようになる。',
    estimatedMinutes: 22,
    videoIds: ['iv-22'],
    languageFunctionIds: ['fn-02', 'fn-08'],
    distinctionIds: ['dist-09'],
    intro:
      'Expertise is a cognitive double-edged sword: the exact mental chunking that makes you fast inside a field blinds you to why a smart newcomer finds it bewildering. Even more counterintuitively, Derek Muller\'s doctoral physics research (iv-22) proves that a crystal-clear, concise monologue can actually raise false confidence while failing to shift wrong mental models. Escaping the Curse of Knowledge starts by recognizing you are always a "Tapper" hearing a hidden melody - and then running a crisp four-part diagnostic to pinpoint what your listener actually lacks.',
    principles: [
      {
        title: 'The Curse of Knowledge: You Are Always a Tapper',
        body:
          'Economists Colin Camerer, George Loewenstein, and Martin Weber (1989) coined "the curse of knowledge" after showing that informed traders cannot ignore private knowledge even when paid to predict uninformed estimates. In her 1990 Stanford dissertation, Elizabeth Louise Newton made the bias unforgettable: "tappers" tapped rhythms of 25 well-known songs (like "Happy Birthday") on a table and predicted listeners would recognize 50% of tunes. Actual recognition was 2.5% (3 out of 120). Tappers heard the rich melody silently inside their heads; listeners heard bare Morse code. Keysar & Henly (2002) and Birch & Bloom (2007) confirmed that educated adults consistently overestimate how clearly their phrasing disambiguates meaning.',
        scholarlyAnchor:
          'Camerer, Loewenstein, & Weber (1989), Journal of Political Economy; Newton (1990), Stanford PhD diss.; Keysar & Henly (2002); Birch & Bloom (2007).',
        misconception:
          'If I know a topic deeply and simply concentrate on explaining it slowly in plain English, I can accurately intuit what a newcomer will find obvious or confusing.',
      },
      {
        title: 'Why "Clear" Monologues Backfire on Active Misconceptions',
        body:
          'In his physics-education research (iv-22), Derek Muller uncovered a paradox that overturns standard teaching advice: students who watched a crisp, polished expository video rated it wonderfully clear and felt dramatically more confident, yet their conceptual test scores barely moved. Why? Listeners do not arrive as blank slates; smooth exposition lowers mental effort and lets audiences quietly assimilate familiar words into pre-existing wrong intuitions. Staging a dialogue that voices, tests, and falsifies the common misconception first triggers productive cognitive effort and significantly stronger conceptual repair.',
        scholarlyAnchor:
          'Muller, Bewes, Sharma, & Reimann (2007), JCAL; Muller, Sharma, & Reimann (2008), Science Education; Derek Muller TEDxSydney analysis (iv-22).',
        misconception:
          'The clearest, smoothest, most concise explanation is always the most effective teaching tool, and mentioning wrong ideas only risks confusing the listener.',
      },
      {
        title: 'The 4-Part Missing Mental Model Diagnostic',
        body:
          'Weak explainers assume a confused listener merely lacks facts and respond by repeating definitions louder. Skilled explainers pinpoint which of four distinct gaps is blocking comprehension: (1) Missing Problem ("Why would anyone even invent this?"), (2) Missing Prerequisite Schema (an unstated building block missing underneath the target idea), (3) Active Competing Misconception (a plausible folk model actively distorting incoming words), or (4) Missing Scale / Reference Frame (orders of magnitude disconnected from human intuition). Each gap demands a different surgical repair.',
        scholarlyAnchor:
          'Audience Mental-Model Diagnosis (Artico Part VI.1); Chi et al. (1994) on mental-model repair.',
        misconception:
          'When someone looks blank during your explanation, the reliable fix is to slow down and repeat the textbook definition using simpler synonyms.',
      },
      {
        title: 'Scope Boundaries of Refutational Explaining',
        body:
          'Intellectual honesty applies to pedagogical rules too. Refutational framing excels when listeners hold entrenched everyday folk theories (Newtonian physics, seasons, antibiotic immunity, macroeconomic intuitions). However, two boundaries apply: (1) for brand-new arbitrary conventions or technical syntax where learners hold zero prior folk model, direct clear exposition is faster; and (2) for domain peers who already hold the accurate model, dwelling on beginner misconceptions triggers the Expertise Reversal Effect (Kalyuga et al., 2003) and wastes working memory.',
        scholarlyAnchor:
          'Kalyuga, Ayres, Chandler, & Sweller (2003), Educational Psychologist; Muller soundness evaluation (iv-22).',
        misconception:
          'Every explanation to every audience should start by debating a beginner misconception before stating the answer.',
      },
    ],
    beforeAfter: {
      question: 'Why does Earth experience summer and winter across the year?',
      weak:
        'Seasons occur because Earth\'s rotational axis is tilted approximately 23.4 degrees relative to its orbital plane around the Sun, altering solar declination and seasonal insolation angles across the tropical year.',
      weakDiagnosis:
        'Classic Tapper failure: dumps four insider chunks ("rotational axis", "orbital plane", "solar declination", "insolation") while completely ignoring the #1 active folk misconception ("summer happens when Earth swings closer to the Sun"). Listeners nod politely and keep their wrong mental model intact.',
      steps: [
        {
          name: '1. Diagnose the Blocking Gap',
          text:
            'Gap 3: Active Competing Misconception (most people intuitively picture an elliptical orbit moving closer to the Sun in July).',
          why: 'Identifies why repeating axial-tilt definitions alone fails to dislodge the wrong picture.',
        },
        {
          name: '2. Surface & Falsify the Folk Model Cleanly',
          text:
            'Most people reasonably guess summer happens when Earth swings closer to the Sun - yet if distance caused seasons, Canada and Australia would have summer at the same time (and Earth is actually slightly closer to the Sun during Northern winter).',
          why: 'One unmistakable geographic counterexample creates productive cognitive dissonance in seconds.',
        },
        {
          name: '3. Build Visual Mechanism on Cleared Ground',
          text:
            'Earth leans 23.4 degrees like a tilted spinning top as it orbits, so for half the year your hemisphere leans toward the Sun, bringing longer days and more direct overhead sunlight.',
          why: 'Replaces abstract orbital jargon with a physical mental model anyone can picture.',
        },
        {
          name: '4. Ground Energy Concentration with an Everyday Anchor',
          text:
            'Picture shining a flashlight straight down onto a table versus tilting it at a sharp angle: the exact same beam spreads weakly over a much wider patch when tilted.',
          why: 'Locks in why overhead light heats a hemisphere far more intensely than low-angle winter sun.',
        },
      ],
      strong:
        'Most people reasonably guess summer happens when Earth swings closer to the Sun. Yet if distance drove the seasons, Canada and Australia would have summer at the same time - and in fact Earth is slightly closer to the Sun during Northern winter. What actually drives seasons is Earth\'s 23.4-degree tilt: for half the year your hemisphere leans toward the Sun, giving longer days and direct overhead light, just like shining a flashlight straight down onto a table instead of spreading the same beam weakly across a wide angle.',
      soundnessCheck:
        'Notice how the refutation voices the folk model respectfully ("reasonably guess") and falsifies it cleanly before giving the mechanism, avoiding the continued-influence trap of leaving the myth louder than the correction. Once tilt and beam spread click, technical terms like "insolation" can be introduced effortlessly.',
    },
    lab: {
      kind: 'audience-diagnosis',
      title: 'Listener Diagnosis Unpacker: The Tapper Effect & 4 Missing Mental Models',
      titleJa: '聞き手診断アンパッカー: タッパー効果と4つの欠落メンタルモデル',
      instructions:
        'Step through Elizabeth Newton\'s (1990) Tappers & Listeners baseline and the four distinct mental-model gaps that stall audiences. Notice how diagnosing the exact gap immediately determines the right verbal fix.',
      instructionsJa:
        'エリザベス・ニュートン（1990）の「タッパーとリスナー」実験を起点に、聞き手の理解を止める4種類のメンタルモデル欠落を順に確認します。ギャップの正体を正確に見極めるだけで、取るべき説明の修正法がどう定まるか注目しましょう。',
      data: {
        scenario:
          'You understand a concept cold, explain it clearly, and watch your listener nod politely while failing to grasp the point. Instead of repeating the definition louder, walk through Elizabeth Newton\'s (1990) Tappers & Listeners baseline and the 4-Part Missing Mental Model Diagnostic to pinpoint the exact break.',
        initialConfidencePrompt:
          'Before unpacking: if you tap out the rhythm of "Happy Birthday" on a table for a listener, how accurately do you think people predict a stranger\'s recognition rate - and how confident are you right now that you can tell why a smart listener is stuck?',
        steps: [
          {
            id: 'ad-0',
            label: 'Baseline Bias: The Tapper Effect (Newton, 1990)',
            tag: '50% Predicted vs. 2.5% Actual',
            content:
              'In Elizabeth Newton\'s Stanford doctoral experiment, "tappers" tapped the rhythms of 25 well-known songs on a table and predicted listeners would recognize 50% of tunes. The actual success rate was 2.5% (3 out of 120 songs). Because tappers silently heard the melody and lyrics inside their own heads, bare taps sounded unmistakable; listeners heard disconnected Morse code.',
            diagnosticNote:
              'Explainer rule: you are always a Tapper. Before speaking, ask: "What hidden melody is playing in my head right now (unstated definitions, context, edge cases) that is completely silent to my listener?" Avoid assuming that because a sentence sounds clear to you, it reconstructs the same picture in someone else.',
          },
          {
            id: 'ad-1',
            label: 'Gap 1: Missing Problem ("Why does this even exist?")',
            tag: 'No Felt Bottleneck',
            content:
              'Symptom: the listener understands every individual word yet silently asks, "Wait, why would anyone bother inventing that?" Targeted fix: open with the concrete breakdown or bottleneck that forced humans to create the concept - for example, "Imagine mailing a private letter to a stranger across the country when postal workers read every unsealed envelope and you can\'t meet beforehand to share a padlock key."',
            diagnosticNote:
              'Wrong explainer response: repeating the formal dictionary definition more slowly or promising vague importance ("It is crucial for modern security"). Until the bottleneck feels vivid, the solution has nowhere to hook in memory.',
          },
          {
            id: 'ad-2',
            label: 'Gap 2: Missing Prerequisite Schema',
            tag: 'Missing Floor',
            content:
              'Symptom: the listener nods politely while failing to anchor an unstated foundational building block - such as explaining "inflation expectations" before establishing "real versus nominal wages". Targeted fix: run a 10-second backward check ("Quick check before I build on this: how familiar are you with nominal versus inflation-adjusted pay?") or ground the floor in one crisp sentence first.',
            diagnosticNote:
              'Wrong explainer response: stacking three higher-level abstractions on top of an unverified floor. One 10-second backward check prevents five minutes of silent confusion.',
          },
          {
            id: 'ad-3',
            label: 'Gap 3: Active Competing Misconception (Folk Model)',
            tag: 'Refutational Target (Muller, iv-22)',
            content:
              'Symptom: the listener hears your accurate words and quietly warps them to fit a plausible wrong intuition (e.g., believing seasons happen because Earth moves closer to the Sun, or believing antibiotic resistance means "my body gets immune to the drug"). Targeted fix: surface and falsify the folk model explicitly ("Most people picture distance from the Sun - yet if distance caused seasons, Canada and Australia would have summer at the same time").',
            diagnosticNote:
              'Wrong explainer response: delivering a smooth, polished monologue of the right answer without ever naming the wrong intuition. Per Derek Muller (iv-22), smooth monologues raise misplaced confidence while leaving folk models intact.',
          },
          {
            id: 'ad-4',
            label: 'Gap 4: Missing Scale / Reference Frame',
            tag: 'Order of Magnitude',
            content:
              'Symptom: the listener cannot intuit huge orders of magnitude or long time scales (conflating a million with a billion, or a cold winter week with a 30-year climate baseline). Targeted fix: translate raw digits into lived human units - "One million seconds is about 11.5 days; one billion seconds is nearly 31.7 years."',
            diagnosticNote:
              'Wrong explainer response: piling even more raw 10-digit statistics onto a slide. Human intuition needs a familiar physical, temporal, or $100 proportional unit to feel orders of magnitude.',
          },
        ],
        takeaway:
          'Clarity is not a solo speech performance; it is a diagnostic match between your internal melody and whichever of these four specific mental-model gaps is currently blocking your listener.',
      },
    },
    frames: [
      'Before explaining how [X] actually works, let\'s test the completely reasonable intuition that gets it backwards: most people picture...',
      'Quick ten-second check before I build on this: how familiar are you with [prerequisite Y]?',
      'To feel why anyone bothered inventing [concept X], picture the concrete bottleneck you hit without it...',
      'Raw numbers blur together at this scale: put in lived human units, one million seconds is 11.5 days while one billion seconds is nearly 32 years.',
      'If [folk model A] were true, we\'d expect [contradictory outcome B] - yet in reality we observe [C].',
    ],
    tasks: [
      {
        id: '16-a',
        title: 'Diagnosing & Repairing Two Stuck Audience Scenarios',
        kind: 'write',
        prompt:
          'Diagnose which of the 4 Missing Mental Model gaps is blocking comprehension in each scenario below, and write a targeted 2-to-3-sentence fix for each: (1) A policy analyst tells a general civic group, "Unanchored inflation expectations can trigger a wage-price spiral even before import costs settle," and the room goes blank. (2) A budget presenter says, "We cut $400 million from a $1.4 trillion program, showing major progress," and listeners cannot tell whether the cut is huge or tiny.',
        starting:
          '1. Blocking gap: ... Targeted fix: ... 2. Blocking gap: ... Targeted fix: ...',
        checks: [
          'Correctly identifies Gap 2 (Missing Prerequisite Schema) in Scenario 1 and Gap 4 (Missing Scale / Reference Frame) in Scenario 2.',
          'Fixes Scenario 1 with a brief backward check or one-sentence grounding of the prerequisite concept (e.g., real vs. nominal purchasing power / why expectations change wage demands).',
          'Fixes Scenario 2 by translating $400 million vs. $1.4 trillion into a lived proportional scale (roughly 0.03%, or about 3 cents out of $100).',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Clean Prerequisite & Lived-Scale Anchors)',
            text:
              '1. Blocking gap: Missing Prerequisite Schema (jumping straight to "unanchored expectations" without grounding how buyers and workers set prices around expected purchasing power). Targeted fix: "Quick grounding before we use the term inflation expectations: if workers and shop owners expect groceries and rent to jump 6% next year, workers ask for 6% raises today and stores raise menu prices ahead of time - meaning the expectation itself helps create the very price rise people feared." 2. Blocking gap: Missing Scale / Reference Frame (millions and trillions sound abstractly giant). Targeted fix: "Those big numbers blur together fast, so let\'s shrink them to a $100 household budget: trimming $400 million out of $1.4 trillion is like saving about three cents out of a hundred dollars - real money in isolation, yet barely a dent in the total program."',
            note: 'Pinpoints both gaps accurately and delivers immediate, respectful verbal repairs.',
          },
          {
            label: 'Approach B (Backward-Check & Time-Unit Scale)',
            text:
              '1. Blocking gap: Missing Prerequisite Schema (and partially Missing Problem). Targeted fix: "Before unpacking a wage-price spiral, let\'s check one building block: nominal pay is the dollar number on your paycheck, while real pay is what it actually buys. Once everyone expects prices to keep climbing, businesses and workers build those expected increases into contracts upfront, locking in higher inflation." 2. Blocking gap: Missing Scale. Targeted fix: "To feel the ratio between $400 million and $1.4 trillion, picture an annual budget as a full 365-day year: $400 million covers less than three hours of spending out of the entire year."',
            note: 'Demonstrates an equally vivid lived-time reference frame (~2.5 hours out of a year).',
          },
        ],
      },
      {
        id: '16-b',
        title: 'Refutational Explanation Aloud (Derek Muller, iv-22)',
        kind: 'speak',
        seconds: 90,
        prompt:
          'Choose one widespread misconception: (A) "Antibiotic resistance means my own body becomes immune to the medicine," (B) "Heavier objects always fall faster than lighter objects," or (C) "More data automatically eliminates bias in algorithms." Spend 25 seconds charitably articulating why a smart person holds that intuition, 20 seconds testing it with a concrete falsifier, and 45 seconds building the accurate mechanism on the cleared ground.',
        starting:
          'Before explaining how [X] actually works, it helps to examine the very reasonable intuition that gets it backwards...',
        checks: [
          'Voices the folk misconception respectfully without condescending to people who hold it.',
          'Uses a single crisp counterexample or test that visibly breaks the misconception.',
          'Spends the largest share of time building the accurate causal mechanism clearly so the correction outweighs the myth in memory.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (More Data Eliminates Algorithmic Bias)',
            text:
              'It\'s completely intuitive to assume that feeding an algorithm ten times more historical data will automatically iron out human bias - after all, larger samples reduce random noise in statistics. Yet test that intuition on a concrete hiring example: if a company historically promoted men over equally qualified women for twenty years, feeding a machine-learning model twenty years of hiring records instead of two years doesn\'t remove the skew; it just teaches the model that historical pattern with higher mathematical confidence. Random sampling noise shrinks as data grows, whereas systematic skew baked into the training labels gets amplified and automated. Reducing bias requires auditing what the labels actually measure and testing performance across subgroups, not merely piling up larger datasets.',
            note: 'Charitably explains why the intuition makes sense (noise reduction), falsifies it cleanly, and delivers the real mechanism.',
          },
          {
            label: 'Approach B (Antibiotic Resistance Misconception)',
            text:
              'Most of us naturally assume antibiotic resistance means our own bodies get "used to" a drug, just like building caffeine tolerance after drinking coffee every morning. That makes total everyday sense - except if resistance lived inside your body, a person who has never taken an antibiotic in their entire life couldn\'t catch a drug-resistant infection at a hospital. Yet they can, because the shift happens inside the bacteria, not inside you. Picture a lawn of a million weeds where five mutants happen to have tougher leaves: spraying weedkiller clears out the vulnerable majority and hands the whole yard to those five tough survivors to multiply unchecked. Overusing antibiotics runs that exact evolutionary filter inside bacterial populations.',
            note: 'Cleanly combines Muller\'s refutational counterexample with the vivid lawn-weed mechanism.',
          },
        ],
      },
    ],
  },

  {
    id: '17',
    partId: 'part-6',
    partNum: 'VI',
    title: 'Intuition Before Formalism & Concreteness Fading',
    titleJa: '形式化より直感・具体性の段階的フェードアウト',
    summary:
      'Reverse textbook formalism inversion by earning abstractions through concrete puzzles, separating genuine first-principles Feynman rigor from synonym swapping, and applying 3-stage Concreteness Fading.',
    summaryJa:
      '教科書の「定義先行」を逆転させ、具体的なパズルと極端な事例で直感を育ててから、具体→模式→抽象の3段階（具体性フェードアウト）で転移可能な理解へ導く。',
    goal:
      'Sequence technical and abstract explanations from grounded intuition through schematic structure to transferable formalism without trapping learners in either jargon or one-off stories.',
    goalJa:
      '専門用語の丸投げにも単なる雑談・例え話止まりにも陥らず、直感から構造モデルを経て抽象原理へ橋渡しできるようになる。',
    estimatedMinutes: 24,
    videoIds: ['iv-19', 'iv-21'],
    languageFunctionIds: ['fn-06', 'fn-08'],
    distinctionIds: ['dist-01'],
    intro:
      'Textbooks are routinely written backward from human discovery: pioneers wrestled with messy concrete puzzles first and invented compact symbols last, yet textbooks open Chapter 1 with cold formal axioms. Conversely, staying stuck inside one cute story prevents learners from applying an idea to new domains. Grounded in verified Richard Feynman primary history, Grant Sanderson\'s puzzle-first pedagogy (iv-19), Hannah Fry\'s concrete pattern-matching contrast (iv-21), and Fyfe et al.\'s Concreteness Fading research, this lesson shows how to earn every abstraction.',
    principles: [
      {
        title: 'The Verified Feynman Lineage: First Principles vs. Synonym Swapping',
        body:
          'Richard Feynman never copyrighted a 4-step study method called "the Feynman Technique". The true philosophy comes from two verified primary accounts: Caltech physicist David Goodstein (Feynman\'s Lost Lecture, 1996) recorded Feynman admitting he could not reduce spin-1/2 Fermi-Dirac statistics to a freshman lecture ("That means we don\'t really understand it"), and biographer James Gleick (Genius, 1992) documented Feynman\'s Princeton "NOTEBOOK OF THINGS I DON\'T KNOW ABOUT", rebuilding physical laws from scratch. Scott H. Young (2011) distilled this into a 4-step loop. Crucial upgrade: never confuse first-principles explanation with cutesy "synonym swapping" ("inflation is when money gets sleepy"); expose the irreducible causal constraint instead.',
        scholarlyAnchor:
          'Goodstein & Goodstein (1996), Feynman\'s Lost Lecture; Gleick (1992), Genius; Scott H. Young (2011).',
        misconception:
          'Using the Feynman Technique means translating technical concepts into playful elementary-school metaphors even if the actual causal mechanism stays hidden.',
      },
      {
        title: 'Reversing Formalism Inversion: Grant Sanderson\'s Four Rules',
        body:
          'Mathematician Grant Sanderson (3Blue1Brown; iv-19 TEDxBerkeley; 2023 JPBM Communications Award lecture "Math\'s Pedagogical Curse") shows why formal definitions alienate curious listeners: they answer questions the audience has not felt yet. Four transferable rules apply across finance, law, medicine, and software: (1) Earn the Abstraction so the definition arrives as relief; (2) Build Spatial/Dynamic Intuition First (show how the system moves when you tweak one knob); (3) Design for Possible Rediscovery; and (4) Test Extreme Cases Visually (push one variable to zero or infinity, like one billionaire walking into a coffee shop of ten students).',
        scholarlyAnchor:
          'Grant Sanderson (2020 TEDxBerkeley, iv-19; 2023 JPBM Communications Award lecture, Boston).',
        misconception:
          'Defining formal terminology cleanly in the opening two sentences is the most logical and respectful way to start a technical explanation.',
      },
      {
        title: 'Concreteness Fading: Concrete -> Schematic -> Abstract',
        body:
          'Leading with a concrete example solves cold formalism yet introduces a second hazard: if you freeze inside the story, learners assume the principle applies only to dice or coffee shops. In a landmark systematic review building on Jerome Bruner (1966) and Goldstone & Son (2005), Emily Fyfe, Nicole McNeil, Ji Son, and Robert Goldstone (2014) demonstrated that three-stage Concreteness Fading - Concrete Grounded Instance -> Schematic Idealized Model -> Compact Abstract Form - consistently outperforms both purely concrete and purely abstract instruction on cross-domain transfer.',
        scholarlyAnchor:
          'Fyfe, McNeil, Son, & Goldstone (2014), Educational Psychology Review; Goldstone & Son (2005), JLS; Bruner (1966).',
        misconception:
          'Once a listener understands a vivid concrete example, skipping straight to everyday stories is better than ever introducing formal models or equations.',
      },
      {
        title: 'Demystifying Abstract Systems with Surprising Concrete Benchmarks',
        body:
          'In segment iv-21, Hannah Fry bypasses neural-network math entirely and opens with a real peer-reviewed experiment (Levenson et al., 2015, PLOS ONE) showing trained pigeons classifying breast-cancer histopathology slides at ~86% individually and up to 99% pooled as a flock. One unexpected concrete benchmark instantly splits high-accuracy visual pattern matching from conscious human comprehension - while reminding us to note where the benchmark stops generalizing (pigeons failed to generalize on subtle mammographic mass densities and cannot perform holistic clinical diagnosis).',
        scholarlyAnchor:
          'Hannah Fry Royal Institution lecture analysis (iv-21); Levenson et al. (2015), PLOS ONE.',
        misconception:
          'Explaining complex technology like machine learning accurately requires starting from internal technical architecture (weights, gradients, loss functions).',
      },
    ],
    beforeAfter: {
      question:
        'Explain why the median often summarizes typical household income better than the arithmetic mean.',
      weak:
        'The sample mean is a non-robust estimator of central tendency sensitive to right-skewed distributions with high kurtosis and upper-tail outliers, whereas the 50th percentile order statistic remains invariant to extreme tail values.',
      weakDiagnosis:
        'Textbook Formalism Inversion Error: fires five abstract statistical terms ("non-robust estimator", "central tendency", "right-skewed", "kurtosis", "order statistic") before the listener experiences any concrete puzzle showing why averages fail.',
      steps: [
        {
          name: '1. Stage 1: Concrete Extreme-Case Hook (Sanderson Rule 4)',
          text:
            'Picture ten students in a coffee shop each earning $20,000 a year; the average is $20,000. Now one billionaire walks in. Instantly, the average income in the room jumps past $90 million - even though not a single student got a penny richer.',
          why: 'Makes the distortion viscerally unforgettable in 40 plain words with zero statistical jargon.',
        },
        {
          name: '2. Stage 2: Schematic Fade (Strip Away the Coffee Shop)',
          text:
            'Notice what happened structurally: adding everyone\'s income into one shared pool and dividing equally lets one extreme number drag the whole average far away from almost everyone in the room.',
          why: 'Fades out the coffee-shop story to expose the underlying weighting structure.',
        },
        {
          name: '3. Stage 3: Earn the Formal Labels (Mean vs. Median)',
          text:
            'That shared-pool average is the arithmetic mean. Line everyone up from lowest to highest and pick the middle person - the median - and it stays right at $20,000, tracking the typical person accurately.',
          why: 'Now the technical terms arrive as crisp labels for an intuition the listener already owns.',
        },
        {
          name: '4. Scope Check (When You Actually Need the Mean)',
          text:
            'Conversely, if you are forecasting total tax revenue or total insurance payouts across a city, the mean is indispensable precisely because those rare huge upper-tail values dominate total dollars.',
          why: 'Prevents a simplistic "mean bad, median good" takeaway by naming the exact boundary.',
        },
      ],
      strong:
        'Picture ten students in a coffee shop each earning $20,000 a year; the average income is $20,000. Now one billionaire walks in, and instantly the room\'s average jumps past $90 million - even though not a single student got richer. Whenever a few extreme numbers pull a shared total sharply to one side, the arithmetic mean reflects the total pool divided evenly, while the median - the middle value when everyone lines up in order - stays anchored at $20,000 and tracks the typical person.',
      soundnessCheck:
        'Earned simplicity never demonizes the mean: whenever total aggregate volume matters (such as airline passenger weight limits, hospital bed budgets, or total tax revenue), extreme tail values genuinely drive the sum, making the mean the right metric.',
    },
    lab: {
      kind: 'concreteness-fading',
      title: 'Concreteness Fading Stepper: From First Principles to Expected Value',
      titleJa: '具体性フェードアウト・ステッパー: 第一原理から期待値へ',
      instructions:
        'Step through all five beats below to see how Feynman\'s first-principles check, Grant Sanderson\'s puzzle hook, and Fyfe et al.\'s (2014) 3-stage Concreteness Fading transform Expected Value from a dry equation into transferable judgment.',
      instructionsJa:
        '以下の5ステップを順にたどり、ファインマンの第一原理チェック、グラント・サンダーソンのパズル導入、ファイフら（2014）の3段階の具体性フェードアウトが、期待値を無味乾燥な公式から応用可能な判断力へと変える過程を確認してください。',
      data: {
        scenario:
          'How do you explain Expected Value so a newcomer feels the exact decision intuition AND transfers it smoothly to startups, medicine, and hiring without plugging numbers blindly into a formula?',
        steps: [
          {
            id: 'cf-0',
            label: 'Foundation: Verified Feynman Check (No Synonym Swapping)',
            tag: 'Goodstein 1996 / Gleick 1992',
            content:
              'Before drafting, strip borrowed jargon without substituting cutesy baby-talk. Just as Feynman told David Goodstein he could not reduce spin-1/2 statistics to a freshman lecture until the mechanism was genuinely understood (and kept his Princeton "NOTEBOOK OF THINGS I DON\'T KNOW ABOUT"), verify every step exposes an irreducible causal constraint rather than synonym swapping ("a bet\'s lucky vibe").',
            diagnosticNote:
              'First-principles question: "If you repeat an uncertain bet hundreds of times, what happens to your average net gain per play?" Avoid hiding conceptual gaps behind either textbook notation ("probability-weighted first moment") or cute metaphors that leave the mechanism opaque.',
          },
          {
            id: 'cf-1',
            label: 'Launch Hook: Earn the Abstraction (Sanderson, iv-19)',
            tag: 'Puzzle Before Formula',
            content:
              'Never open by writing E[X] = sum(p_i * x_i) on the board. Start with a concrete decision tension that creates an itch: "Would you pay $2 to play a die game where you lose your $2 more than 80% of the time - yet on the rare roll of a 6, you win $18? Most instincts scream no because you usually lose. Let\'s check what happens if we play repeatedly."',
            diagnosticNote:
              'Avoid Textbook Formalism Inversion: opening with formal definitions triggers rote memorization without feeling what problem the concept solves. Make the notation arrive later as relief.',
          },
          {
            id: 'cf-2',
            label: 'Stage 1: Concrete / Grounded Instance (Fyfe et al., 2014)',
            tag: 'Tangible Arithmetic',
            content:
              '"Imagine paying $2 to roll a fair six-sided die: roll a 6 and you win $18; any other number wins $0. If you play 600 times, roughly 100 rolls land on 6 ($1,800 won) while your 600 entry fees cost $1,200 - leaving you $600 ahead, or +$1 per roll on average, even though you lost five times out of six."',
            diagnosticNote:
              'Risk if you freeze at Stage 1: the listener concludes expected value is merely a quirky casino dice trick and fails to recognize it in startup bets, hiring, or medical screening.',
          },
          {
            id: 'cf-3',
            label: 'Stage 2: Schematic / Idealized Model (Fyfe et al., 2014)',
            tag: 'Strip Surface Details',
            content:
              '"Now throw away the die and casino colors while keeping the relationship underneath: every uncertain bet is simply a weighted balance beam - multiply the size of each possible outcome by how often it occurs, add them up, and subtract the entry cost."',
            diagnosticNote:
              'Risk if Stage 1 was skipped: the weighted balance-beam picture feels ungrounded and abstract without the concrete 600-roll arithmetic anchoring it in intuition.',
          },
          {
            id: 'cf-4',
            label: 'Stage 3: Abstract / Transferable Form + Boundary',
            tag: 'Cross-Domain Transfer',
            content:
              '"Compactly: E[X] = sum(p_i * x_i). Because outcomes scale multiplicatively with probability, a 10% chance at a $1M upside ($100K expected value) beats a 90% chance at $50K ($45K expected value) - provided you can survive the 90% loss (the risk-of-ruin boundary)."',
            diagnosticNote:
              'Risk if you jump straight here OR omit the boundary: jumping straight to Stage 3 yields mindless formula plugging; omitting risk of ruin leads people to maximize expected value on one-shot gambles where a single loss wipes them out permanently.',
          },
        ],
        takeaway:
          'Great explainers neither drown newcomers in Stage 3 formulas nor leave them stranded in Stage 1 stories. They earn the abstraction and systematically fade concreteness until the principle transfers cleanly across domains.',
      },
    },
    frames: [
      'Before naming the formal concept, picture this concrete scenario where the puzzle shows up...',
      'Let\'s test an extreme case visually: what happens to the whole system if we push [variable X] to zero or a billion?',
      'Now strip away the surface story (the die / the coffee shop) and keep only the relationship underneath...',
      'Once you feel that weighted balance beam in your head, the compact symbol arrives as a relief rather than jargon.',
      'Just mark the boundary on that abstract rule: it transfers cleanly across domains as long as [constraint Y] holds.',
    ],
    tasks: [
      {
        id: '17-a',
        title: 'Design a 3-Stage Concreteness Fading Sequence',
        kind: 'write',
        prompt:
          'Choose ONE concept - Compound Interest, Survivorship Bias, or Database Indexing - and write a crisp 3-Stage Concreteness Fading sequence (2 to 3 sentences per stage): Stage 1 Concrete Grounded Instance -> Stage 2 Schematic Idealized Model (stripping surface details) -> Stage 3 Compact Abstract Rule + 1 Boundary Condition.',
        starting:
          'Stage 1 (Concrete): ... Stage 2 (Schematic): ... Stage 3 (Abstract + Boundary): ...',
        checks: [
          'Stage 1 uses a tangible, visualizable everyday instance with zero formal jargon.',
          'Stage 2 explicitly strips away surface details from Stage 1 to highlight the underlying structural relationship.',
          'Stage 3 states a compact, transferable abstract principle AND names one concrete boundary condition where it stops applying.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Database Indexing via Printed Book Index)',
            text:
              'Stage 1 (Concrete): Imagine searching a 900-page cookbook for every recipe using saffron. Reading every single page from page 1 to page 900 takes twenty minutes; flipping to the alphabetical index at the back sends you straight to pages 114, 382, and 709 in five seconds. Stage 2 (Schematic): Strip away cookbooks: an index is simply a small, pre-sorted lookup map pointing to exact locations inside a large unsorted collection so searches skip scanning every record. Stage 3 (Abstract + Boundary): Database indexing trades extra storage space and slower write updates (because every new row must also update the sorted map) for logarithmically faster read queries - meaning over-indexing a write-heavy table actually slows the system down.',
            note: 'Moves smoothly from kitchen book to lookup map to read-vs-write engineering trade-off.',
          },
          {
            label: 'Approach B (Survivorship Bias via WWII Planes / Startups)',
            text:
              'Stage 1 (Concrete): Suppose a magazine interviews ten billionaire college dropouts and concludes dropping out creates huge wealth. Notice who never gets invited onto the podcast: the thousands of dropouts whose businesses quietly failed and who vanished from the headlines. Stage 2 (Schematic): Drop the startup story: whenever a filter only lets "winners" remain visible in your sample, measuring traits solely among visible survivors systematically hides the exact failure rates of people who shared the same trait. Stage 3 (Abstract + Boundary): Survivorship bias distorts base-rate inference whenever selection filters remove failed cases prior to observation; valid causal inference requires sampling the full starting cohort, though inspecting survivors alone can still prove what is minimally possible (existence proofs).',
            note: 'Crisp fading progression ending with a sharp epistemic boundary.',
          },
        ],
      },
      {
        id: '17-b',
        title: 'Repairing "Synonym Swapping" into First-Principles Mechanism',
        kind: 'write',
        prompt:
          'A popular explainer writes: "Inflation is basically when money gets sleepy and shrinks in your pocket." Explain in 2 sentences why this commits the Synonym-Swapping trap (failing Feynman\'s first-principles standard), then write a 3-sentence plain-English first-principles explanation naming the actual causal constraint.',
        starting:
          'Why it fails: Calling money "sleepy" swaps a technical word for a cute image without showing... First-principles explanation: ...',
        checks: [
          'Pinpoints why "money gets sleepy" leaves the listener unable to predict what causes or slows inflation.',
          'Explains the real causal constraint (spending chasing goods faster than productive capacity, or rising input costs clearing through prices) in plain English.',
          'Stays concise and completely free of intimidating macroeconomic jargon.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Spending vs. Real Output Capacity)',
            text:
              'Why it fails: Calling money "sleepy" is cutesy synonym swapping: it renames shrinking purchasing power without giving the listener any causal gears explaining why prices rise or what stops them. First-principles explanation: Picture a small town with only ten loaves of bread baked each morning. If suddenly twice as much cash chases those exact same ten loaves - or if a wheat shortage cuts output to five loaves while spending stays flat - buyers bid against each other and bakers raise prices to clear the gap. Broad inflation happens when total spending across an economy outruns its real capacity to produce goods and services.',
            note: 'Uses a crisp 10-loaf town anchor to expose the irreducible real-world constraint.',
          },
          {
            label: 'Approach B (Supply Shock + Demand Channel)',
            text:
              'Why it fails: Personifying dollars as "sleepy" hides the real actors (buyers, sellers, and production limits) so the listener cannot reason about policy or supply shocks. First-principles explanation: Prices act as signals balancing how much people want to spend against how much an economy can actually make. When either total spending surges faster than factories and workers can expand output, or key inputs like energy spike across the board, sellers raise prices to cover costs and ration scarce supply - meaning each dollar buys less than it did a year ago.',
            note: 'Covers both demand-pull and cost-push channels in three crystal-clear sentences.',
          },
        ],
      },
      {
        id: '17-c',
        title: 'Puzzle-First, Jargon-Free Opening (Sanderson & Fry, iv-19 / iv-21)',
        kind: 'speak',
        seconds: 90,
        prompt:
          'Pick a technical concept from your own work or field (e.g., statistical power, version control, arbitrage, caching, or encryption). Deliver a 90-second opening modeled on Grant Sanderson (iv-19) or Hannah Fry (iv-21): ban EVERY technical term for the first 45 seconds while creating a concrete puzzle or surprising benchmark, then introduce the concept\'s name only in the second half as a relief.',
        starting:
          'Before I even name the concept, imagine this surprisingly tricky puzzle...',
        checks: [
          'Avoids technical jargon completely during the first half while building real cognitive tension or surprise.',
          'Makes the listener feel the concrete bottleneck before naming the formal concept.',
          'Introduces the concept name cleanly in the second half as the exact answer to the puzzle.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Statistical Power via Coin-Flip Puzzle)',
            text:
              'Before naming any statistics term, imagine a friend hands you a coin that might be slightly weighted to land heads 55% of the time instead of 50%. You flip it just ten times, get six heads, and shrug: "Looks totally normal to me!" Even if the coin really was biased, ten flips is way too noisy to tell a slight cheat from plain luck. Yet flip that exact same coin two thousand times, and a 55% bias jumps out unmistakably. In medicine and software A/B testing, running an experiment on too few people creates that exact blind spot: a genuinely helpful treatment looks like "no effect" purely because your sample was too small to spot it. Statisticians call the ability of a study to detect a real effect when one exists "statistical power" - and checking it upfront stops teams from declaring false failures on under-sized tests.',
            note: 'Earns the term "statistical power" completely through a 45-second intuitive coin puzzle.',
          },
          {
            label: 'Approach B (Version Control / Git via Shared Book Draft)',
            text:
              'Imagine five authors editing the exact same 300-page novel by emailing around Word files named "Chapter4_final_v2_REALfinal_MayaEdits.docx". Within two days, someone overwrites Tuesday\'s best scene, two people edit page 88 differently at the same time, and nobody can tell which version broke the plot. Now imagine instead a shared ledger that records every tiny line change with who made it and why, lets each author test an alternate ending on a private branch without touching the main manuscript, and cleanly merges the winning scenes back together. Software teams run into that exact collaboration mess across thousands of code files - which is why they invented distributed version control systems like Git.',
            note: 'Opens with an instantly recognizable headache so the technical label arrives as obvious relief.',
          },
        ],
      },
    ],
  },

  {
    id: '18',
    partId: 'part-6',
    partNum: 'VI',
    title: 'Explanatory Analogies, Breakdown Boundaries & 3-Depth Scaling',
    titleJa: '説明的アナロジーの限界境界と3段階の聞き手スケーリング',
    summary:
      'Build structure-mapping analogies with explicit expiration labels, audit four classic analogies where they break down, and calibrate one mechanism across Beginner, Generalist, and Domain Peer.',
    summaryJa:
      '構造対応アナロジーに必ず「破綻境界（負のアナロジー）」を添える技術を学び、4大定番比喩の限界と、初心者・一般教養層・専門家への3段階スケーリングを実践する。',
    goal:
      'Deploy explanatory analogies safely by naming their negative boundaries aloud, and adapt causal depth across expertise levels without falling into the Expertise Reversal Effect.',
    goalJa:
      'アナロジーの有効範囲と破綻点を明示し、専門性の逆転効果を踏まえて聞き手の知識水準ごとに最適な解像度へ説明を切り替えられるようになる。',
    estimatedMinutes: 28,
    videoIds: ['iv-20'],
    languageFunctionIds: ['fn-06', 'fn-04'],
    distinctionIds: ['dist-10'],
    intro:
      'A brilliant analogy acts like a cognitive jetpack: Steven Strogatz\'s "stretched rubber band" image for London\'s Millennium Bridge (iv-20) lets non-engineers feel sideways instability in five seconds. Yet every analogy carries hidden cargo that eventually breaks off the edge of the map - and elementary analogies that rescue beginners actively clutter and slow domain experts. Grounded in Dedre Gentner\'s Structure-Mapping Theory, Mary Hesse\'s positive/negative analogy framework, and Kalyuga & Sweller\'s Expertise Reversal Effect, this capstone lesson of Part VI trains you to mark every analogy\'s expiration label and scale one mechanism cleanly across three depths.',
    principles: [
      {
        title: 'Structure-Mapping Over Surface Resemblance (And Metaphor Nuance)',
        body:
          'Cognitive scientist Dedre Gentner (1983; Gentner & Markman, 1997) showed that strong analogies map systems of higher-order causal relations ("Systematicity Principle"), not surface looks. Comparing London\'s side-cable bridge to a stretched rubber band (Strogatz, iv-20) transfers lateral tension and low damping, whereas saying "an atom looks round like a billiard ball" maps useless surface shape. Meanwhile, George Lakoff & Mark Johnson (1980) and Thibodeau & Boroditsky (2011) highlighted how conceptual metaphors steer framing, though careful replication by Steen, Reijnierse, & Burgers (2014) reminds us that single metaphors do not mechanically brainwash audiences - framing depends heavily on sustained coherence and prior attitudes.',
        scholarlyAnchor:
          'Gentner (1983), Cognitive Science; Gentner & Markman (1997); Lakoff & Johnson (1980); Thibodeau & Boroditsky (2011); Steen, Reijnierse, & Burgers (2014).',
        misconception:
          'Any colorful everyday image that resembles the surface look of a concept makes a good analogy, and once a metaphor lands, extending it for four paragraphs deepens understanding.',
      },
      {
        title: 'Every Analogy Needs an Expiration Label (Mary Hesse\'s Negative Analogy)',
        body:
          'Philosopher of science Mary Hesse (1963/1966) divided every model into Positive Analogy (shared relations), Negative Analogy (where the model fails), and Neutral Analogy (open frontier). Gentner & Gentner (1983) empirically proved that different analogies for electricity (flowing water vs. teeming crowds) cause learners to excel on specific circuit problems and commit predictable errors on others. Golden Rule: never hand a listener an analogy without handing them its expiration label naming the exact misleading inference to avoid.',
        scholarlyAnchor:
          'Mary B. Hesse (1963/1966), Models and Analogies in Science; Gentner & Gentner (1983/2014), Mental Models.',
        misconception:
          'Pointing out where your own analogy breaks down weakens its impact and confuses the audience.',
      },
      {
        title: 'Why "Explain Like I\'m Five" Fails Experts (The Expertise Reversal Effect)',
        body:
          'A popular myth insists the best explanation is always the simplest one written for a child. Building on John Sweller\'s Cognitive Load Theory (1988), Slava Kalyuga, Paul Ayres, Paul Chandler, and John Sweller (2003) proved the Expertise Reversal Effect: elementary scaffolds and everyday metaphors that help novices actively impair or slow comprehension for domain peers, who must waste working memory translating cartoonish metaphors back into compact automated schemas. As Tania Lombrozo (2006) shows, novices need a clean macro-mechanism, whereas peers need boundary conditions, failure modes, and comparative trade-offs.',
        scholarlyAnchor:
          'Sweller (1988), Cognitive Science; Kalyuga, Ayres, Chandler, & Sweller (2003), Educational Psychologist; Lombrozo (2006), TiCS.',
        misconception:
          'A truly great communicator uses the exact same simple analogy whether addressing a curious high-schooler or a room of senior specialists.',
      },
      {
        title: 'The 5-Link Mechanism Spine & Scientific Humility',
        body:
          'At any depth (Beginner, Generalist, Domain Peer), strong causal explanations trace five calibrated links: Trigger -> Intermediate Pathway -> Bottleneck or Feedback Loop -> Observable Outcome -> Boundary Condition. Even exemplary explanations remain revisable as evidence improves: Strogatz\'s famous 2005 synchronized-footsteps model of the Millennium Bridge (iv-20) was later refined by Belykh et al. (2021, Nature Communications - co-authored with Allan McRobie from Strogatz\'s original 2005 team!), showing that lateral balance-widening ("negative damping") can start bridge wobble before pedestrians lock footsteps in phase.',
        scholarlyAnchor:
          'Strogatz et al. (2005), Nature; Belykh et al. (2021), Nature Communications (iv-20 soundness audit).',
        misconception:
          'Once a famous expert delivers a crystal-clear, intuitive causal explanation, the mechanism is permanently settled and immune to refinement.',
      },
    ],
    beforeAfter: {
      question:
        'Explain software "technical debt" to a non-engineering executive without triggering bad decisions.',
      weak:
        'Technical debt is just like a credit card loan, so engineering teams should avoid taking shortcuts because debt is always harmful.',
      weakDiagnosis:
        'Fails both halves of analogy discipline: ignores the positive relational nuance (borrowing speed strategically can be smart to hit a market window) AND omits the negative analogy boundary (unlike a bank loan with a known APR, software shortcuts carry hidden, nonlinear failure spikes).',
      steps: [
        {
          name: '1. Map the Positive Relational Structure',
          text:
            'Like taking a short-term business loan, shipping a quick software workaround trades future maintenance payments for immediate speed today.',
          why: 'Captures the real strategic trade-off rather than moralizing every shortcut as reckless.',
        },
        {
          name: '2. Attach the Negative Analogy (Expiration Label)',
          text:
            'Unlike a bank loan with a fixed monthly interest rate printed on a contract, technical debt hides its true interest rate until a routine upgrade breaks three unrelated modules at once.',
          why: 'Inoculates the executive against assuming technical debt can be predicted neatly on a linear repayment schedule.',
        },
        {
          name: '3. Connect to Actionable Governance',
          text:
            'Borrow deliberately when speed wins a critical launch window, then budget explicit paydown sprints before hidden coupling stalls the roadmap.',
          why: 'Turns the bounded analogy into a balanced executive operating rule.',
        },
        {
          name: '4. Respect Expertise Reversal with Engineering Peers',
          text:
            'With senior architects (Level 3), drop the bank-loan metaphor completely and discuss tight module coupling, missing integration coverage, and rising deployment lead times.',
          why: 'Prevents talking down to specialists or cluttering peer bandwidth.',
        },
      ],
      strong:
        'Roughly speaking, technical debt works like taking out a short-term loan to ship a feature faster: borrowing speed to hit a vital launch window can be completely smart. Where the loan analogy breaks down is predictability: unlike a bank loan with a published interest rate, software shortcuts hide their compounding cost until a routine upgrade suddenly triggers failures across three unrelated systems at once.',
      soundnessCheck:
        'Notice that marking the negative boundary ("unlike a bank loan with a published rate...") prevents two opposite errors: treating all shortcuts as sins, OR assuming technical shortcuts behave like tidy, predictable financial installments.',
    },
    lab: {
      kind: 'analogy-boundary-map',
      title: 'Analogy Breakdown Boundary Maps & 3-Depth Audience Scaling Studio',
      titleJa: 'アナロジーの破綻境界マップと3段階の聞き手スケーリング',
      instructions:
        'Part A: Inspect all four classic explanatory analogies to compare where they illuminate (Positive Analogy) versus where they dangerously mislead (Negative Analogy). Part B: Switch across Curious Beginner, Informed Generalist, and Domain Peer on two full 3-level scaling demonstrations.',
      instructionsJa:
        'Part Aでは4つの代表的な説明アナロジーを確認し、本質を照らす範囲（正のアナロジー）と誤解を生む境界（負のアナロジー）を比較します。Part Bでは2つの題材について、初心者・一般教養層・専門家の3段階の語り分けを切り替えて観察しましょう。',
      data: {
        analogies: [
          {
            id: 'an-electricity',
            title: 'Electricity as Water Flowing Through Pipes',
            source: 'Gentner & Gentner (1983 / 2014), Mental Models',
            positive: [
              'Water pressure difference maps to electrical voltage (potential difference) driving flow.',
              'Volume flow rate (gallons per second) maps to electrical current (amperes).',
              'Narrowing a pipe maps to electrical resistance impeding current.',
              'Two pumps stacked end-to-end map to batteries in series raising total pressure/voltage (Gentner & Gentner showed water-model learners excelled here, whereas crowd-model learners excelled on resistors).',
            ],
            negative: [
              'Open circuits: cut a water pipe and water sprays onto the floor; cut a wire and current stops instantly because air is an insulator and charge needs a closed path.',
              'Signal speed vs. particle drift: flipping a light switch energizes the bulb nearly instantly via an electromagnetic field near light speed, while individual electrons drift only millimeters per second.',
              'Alternating current (AC): wall outlets oscillate charge back and forth 60 times per second (North America) without net one-way delivery down a pipe.',
              'Parallel resistors: adding a parallel branch lowers total resistance, yet novices often misapply "more obstacles = more resistance" unless explicitly guided.',
            ],
            misleadingInference:
              '"Electricity leaks out of an unplugged wall socket like a dripping faucet," or "Electrons race from the power plant to my lamp at the speed of light."',
            markLimitAloud:
              'Think of voltage like water pressure and current like flow rate - just remember the analogy stops the second you cut the wire: electricity won\'t spill onto the carpet, and what races to your lamp at near light speed is the electromagnetic field, not individual electrons.',
          },
          {
            id: 'an-dna',
            title: 'DNA as an Architectural Blueprint',
            source: 'Evelyn Fox Keller (2000); Philip Ball (2023)',
            positive: [
              'Captures high-fidelity information storage copied across generations.',
              'Explains why single localized copying errors (mutations) can alter downstream molecular structures.',
              'Conveys why distinct cells across one body share the same underlying reference sequence.',
            ],
            negative: [
              'No 1-to-1 spatial map: on a house blueprint you can point to the kitchen window; you cannot point to a stretch of DNA and find a miniature drawing of a nose or personality trait - phenotypes emerge through nonlinear biochemical networks.',
              'No passive text read by an external contractor: DNA operates inside a living cellular ecosystem whose proteins, RNA transcripts, epigenetic marks, and mechanical forces actively regulate which genes express, splice, or silence.',
              'Context and environment interdependence: genetically identical worker bees and queen bees - or human liver cells and neurons - build radically different structures from the exact same genome depending on regulatory cues.',
            ],
            misleadingInference:
              'Crude genetic determinism ("We found the gene \'for\' intelligence or divorce") and the illusion that sequencing DNA lets us read off a finished organism like a CAD drawing.',
            markLimitAloud:
              'People often call DNA a blueprint, which works for showing it stores heritable instructions - though the analogy breaks down fast: it behaves far more like a vast recipe archive whose dishes depend completely on cellular context, regulatory networks, and environmental signals.',
          },
          {
            id: 'an-brain',
            title: 'The Human Brain as a Digital Computer',
            source: 'Matthew Cobb (2020); Romain Brette (2019), BBS',
            positive: [
              'Highlights that brains transform sensory inputs into internal representations and behavioral outputs.',
              'Captures functional specialization across interacting subsystems (like visual vs. auditory circuits).',
              'Bridges neuroscience and computational modeling (signal propagation, predictive coding, network weights).',
            ],
            negative: [
              'No hardware/software separation: a laptop runs Word or a game without physically rewiring its silicon; in a brain, every experience physically edits synaptic weights, dendritic spines, and myelination - the hardware IS the software.',
              'No bit-perfect addressed file retrieval: computers retrieve fixed static files; human episodic memory is reconstructive, partially rebuilding and subtly altering a trace every time you recall it.',
              'Embodied chemical and metabolic modulation: brains swim in neuromodulators (dopamine, cortisol, serotonin, sleep pressure, gut-brain feedback) that dynamically alter circuit computation, unlike a standard Von Neumann CPU.',
            ],
            misleadingInference:
              '"My memory works like a video recording I can play back accurately in court," or "Uploading a mind is just copying static data files onto a faster hard drive."',
            markLimitAloud:
              'Comparing the brain to a computer helps when discussing signal processing and parallel networks, yet it misleads the moment we discuss memory or learning: your brain holds no fixed video files on a separate hard drive, and every act of remembering physically edits the circuit itself.',
          },
          {
            id: 'an-economy',
            title: 'The National Economy / Government Budget as a Household Budget',
            source: 'Circular-Flow Identity (Y=C+I+G+NX); Keynes (1936) balanced with fiscal & real-resource constraints',
            positive: [
              'Highlights genuine opportunity cost and finite real resources (labor, steel, energy, hospital capacity): near full capacity, using real resources for Program A leaves fewer real resources for Program B.',
              'Reminds listeners that unbounded borrowing is not costless: rising debt-service costs, inflation pressure, or loss of lender confidence impose real constraints on states too.',
            ],
            negative: [
              'Fallacy of Composition (Circular Flow of Income): if one household slashes spending by 30%, its own paycheck does not drop; if every household and the government slash spending simultaneously during a recession, one person\'s spending is another\'s income, so collective austerity can shrink national income and tax revenue (Paradox of Thrift).',
              'Time horizon and retirement: a household must repay debt before retirement and death; a nation-state has no retirement date and typically manages debt relative to ongoing economic and tax-base growth (Debt/GDP).',
              'Monetary and fiscal instruments: households cannot levy economy-wide taxes or issue sovereign currency; monetarily sovereign nations face different financing mechanics (though nations borrowing in a foreign currency or locked in a shared currency union face much tighter household-like liquidity cliffs).',
            ],
            misleadingInference:
              'Symmetric traps: over-extending the analogy treats recessionary deficits identically to maxing out a family credit card; over-rejecting the analogy falsely pretends governments face zero inflation, interest-rate, or real-resource constraints.',
            markLimitAloud:
              'The household-budget analogy is useful for reminding us that real resources and borrowing costs aren\'t infinite - yet it breaks down sharply at the national level because in a macroeconomy, my spending is your income, and a country doesn\'t retire at sixty-five.',
          },
        ],
        scalingDemos: [
          {
            id: 'scale-crypto',
            topic: 'How Public-Key Cryptography (Asymmetric Encryption) Works',
            levels: [
              {
                level: 1,
                label: 'Curious Beginner',
                schemaAssumed: 'Physical padlocks, postal mail, and shared keys (zero mathematical notation).',
                text:
                  'Imagine you want to mail a private letter to a stranger across the country, and you know postal workers will read anything unsealed. Normally, you\'d need to meet beforehand to copy a shared padlock key - which defeats the point if you\'ve never met. Public-key encryption solves this with a clever trick: your friend mails you an open padlock (which anyone can see and copy) while keeping the only matching key in their pocket. You put your letter in a box, snap their open padlock shut, and mail it back. Even if a postal worker steals a copy of the open padlock earlier, knowing how to snap a lock shut gives them zero ability to open it - only the hidden private key in your friend\'s pocket unlocks the box.',
                calibrationNote:
                  'Role of analogy: central structural anchor (open padlock snaps shut without revealing how to unlock). Boundary surfaced: why copying the open lock still gives eavesdroppers zero ability to open the sealed box.',
              },
              {
                level: 2,
                label: 'Informed Generalist',
                schemaAssumed: 'Multiplication vs. prime factoring and everyday HTTPS web sessions.',
                text:
                  'To encrypt data safely over an untrusted network without pre-sharing a secret password, asymmetric cryptography relies on trapdoor one-way mathematical functions - problems that are effortless to compute in one direction yet astronomically costly to reverse without a hidden shortcut. For instance, multiplying two huge 300-digit prime numbers takes a computer milliseconds, whereas factoring the resulting product back into those exact primes would take conventional computers longer than the age of the universe. Your public key publishes the product (letting anyone scramble a message to you), while your private key holds the secret factors (letting only you unscramble it). Because this math is computationally heavier than shared-key ciphers, modern HTTPS uses public-key math mainly at the start of a connection to agree safely on a temporary symmetric session key, then switches to fast symmetric encryption for the rest of the traffic.',
                calibrationNote:
                  'Role of analogy: faded out cleanly and replaced by the prime-factoring trapdoor mechanism. Boundary surfaced: computational overhead solved in production via hybrid handoff to symmetric session keys.',
              },
              {
                level: 3,
                label: 'Domain Peer',
                schemaAssumed: 'TLS 1.3, AEAD, ECDHE, computational hardness reductions, Shor\'s algorithm, and ML-KEM.',
                text:
                  'Modern TLS 1.3 decouples authentication from key establishment by relying on ephemeral Elliptic Curve Diffie-Hellman (ECDHE) over curves like X25519 for forward-secret key exchange alongside EdDSA/ECDSA or RSA-PSS signatures for endpoint authentication, reserving symmetric AEAD ciphers (AES-GCM or ChaCha20-Poly1305) for bulk payload confidentiality and integrity. Security reduces to conjectured hardness assumptions - specifically the Discrete Logarithm Problem on elliptic-curve groups or integer factorization in legacy RSA - rather than information-theoretic security. Because Shor\'s algorithm collapses both DLP and factorization in polynomial time on a sufficiently large fault-tolerant quantum computer, high-sensitivity systems facing "harvest now, decrypt later" threats are transitioning toward hybrid post-quantum key encapsulation mechanisms such as ML-KEM (standardized by NIST from CRYSTALS-Kyber), grounded in Module Learning With Errors over structured lattices.',
                calibrationNote:
                  'Expertise Reversal compliance (Kalyuga et al., 2003): padlock analogies are eliminated completely because they waste peer working memory. Surfaces forward secrecy, conjectured vs. information-theoretic security, and post-quantum migration.',
              },
            ],
          },
          {
            id: 'scale-amr',
            topic: 'Why Antibiotic Resistance Emerges and Spreads',
            levels: [
              {
                level: 1,
                label: 'Curious Beginner',
                schemaAssumed: 'Everyday lawn weeds, weedkiller, and familiar antibiotic prescriptions.',
                text:
                  'First, a surprisingly common mix-up: antibiotic resistance doesn\'t mean your body stops responding to medicine - it means the bacteria evolve to survive it. Picture a yard full of a million dandelions, where five random weeds happen to have slightly tougher leaves. If you spray weedkiller once, almost all the weeds die, so the yard looks clean. If you stop early, those five tough survivors now have the whole yard to themselves with zero competition; they multiply until the entire lawn is filled with tough weeds that the original spray can\'t touch. Antibiotics do the exact same thing inside an infection: they don\'t intentionally train bacteria to resist; they wipe out the vulnerable majority and accidentally clear the field for the few mutants that already had a survival advantage.',
                calibrationNote:
                  'Folk misconception targeted immediately in sentence 1 ("my body gets used to the drug"). Causal resolution: pre-existing random variation + cleared competition allowing tough survivors to multiply; warm, respectful tone.',
              },
              {
                level: 2,
                label: 'Informed Generalist',
                schemaAssumed: 'Basic Darwinian natural selection, viral vs. bacterial infections, and public-health systems.',
                text:
                  'Antibiotic resistance is Darwinian natural selection running at bacterial speed, compounded by two mechanisms that make it far faster than animal evolution. First, whenever bacteria experience strong selection pressure - whether from unnecessary prescriptions for viral colds, sub-therapeutic dosing, or heavy routine use in livestock - rare pre-existing resistant mutants outcompete susceptible strains and dominate the population. Second, unlike mammals that pass genes only vertically to offspring, bacteria routinely trade resistance genes horizontally across completely different species via mobile loops of DNA called plasmids. That means a harmless gut bacterium carrying a resistance gene can hand that exact genetic defense to a dangerous pathogen in a hospital ward - turning local overuse into a shared public-health externality.',
                calibrationNote:
                  'Wider misconception targeted ("resistance only comes from patients skipping pills") -> adds horizontal plasmid gene transfer across species and agricultural reservoirs; plain technical terms defined in context.',
              },
              {
                level: 3,
                label: 'Domain Peer',
                schemaAssumed: 'Microbiology, ESBLs/carbapenemases, MIC/MPC pharmacodynamics, plasmid biology, and One Health stewardship.',
                text:
                  'Clinically relevant antimicrobial resistance reflects the interplay between mutational target modification, enzymatic drug inactivation (such as extended-spectrum beta-lactamases and carbapenemases like NDM-1 or KPC), decreased outer-membrane porin permeability, and upregulated multidrug efflux pumps - frequently mobilized on conjugative plasmids, integrons, and transposons. Selection intensifies when drug concentrations linger inside the mutant selection window (above the wild-type MIC but below the mutant prevention concentration), enriching resistant subpopulations. Crucially, while resistance mutations often impose an initial metabolic fitness cost in antibiotic-free environments, secondary compensatory mutations and plasmid addiction systems stabilize resistance even after prescribing declines - explaining why antimicrobial stewardship slows new emergence more reliably than it reverses entrenched resistance reservoirs across clinical and One Health agricultural interfaces.',
                calibrationNote:
                  'Targets expert-level misconception ("simply stopping antibiotic use quickly restores wild-type susceptibility") via compensatory mutations and plasmid addiction; dense peer lexicon respects Expertise Reversal.',
              },
            ],
          },
        ],
      },
    },
    frames: [
      'Roughly speaking, it behaves like [X] - though the analogy breaks down the moment you get to [Y].',
      'A useful structural analogy is [X], insofar as both share [relational property]; where the parallel stops is [mismatch].',
      'The [X] metaphor illuminates [aspect A], yet stretching it further hides [aspect B].',
      'Think of it as [X] for [beginner intuition], except unlike [X], here [critical difference].',
      'Since you already work in this field, I\'ll skip the introductory metaphor and go straight to the edge case and boundary condition.',
    ],
    tasks: [
      {
        id: '18-a',
        title: 'Analogy Expiration Lab: Positive Mapping + Negative Boundary',
        kind: 'write',
        prompt:
          'Choose one complex concept (such as vaccines, neural networks, market liquidity, compound interest, or browser caching). Write: (1) one everyday structural analogy naming two positive relational mappings, (2) the exact negative analogy (where it breaks down), and (3) one natural spoken sentence marking the limit aloud so your listener avoids a specific false inference.',
        starting:
          'Analogy: ... Positive mappings: (1) ... (2) ... Negative boundary: ... Spoken limit line: "Roughly speaking, it\'s like..., though the analogy breaks down once..."',
        checks: [
          'Maps causal/functional relations (Gentner Structure-Mapping) rather than superficial visual resemblance.',
          'Names a concrete, non-trivial negative analogy boundary (Mary Hesse).',
          'Explicitly identifies the false inference listeners would make if the boundary were left unstated.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Vaccines as a Fire Drill / Wanted Poster)',
            text:
              'Analogy: Vaccines as a wanted poster and fire drill for the immune system. Positive mappings: (1) Both expose defenders to a safe preview of an intruder\'s identifying features before a live emergency; (2) both shorten response time dramatically when the real threat arrives. Negative boundary: Unlike a paper wanted poster that stays identical forever, fast-mutating pathogens (such as seasonal influenza or coronaviruses) can alter their surface proteins over time, requiring updated recognition - and unlike a fire drill where you never feel unwell, an active immune response can produce temporary mild fever as proof your cells are mobilizing. Spoken limit line: "Roughly speaking, a vaccine works like a wanted poster and fire drill for your immune cells - though the analogy stops when a virus mutates its disguise faster than the old poster can match, which is why some shots need seasonal updates."',
            note: 'Clean relational mapping paired with a realistic biological expiration label.',
          },
          {
            label: 'Approach B (Computer Caching as Desk vs. Archive Basement)',
            text:
              'Analogy: Keeping frequently used files on your desk instead of walking down to the basement archive every hour. Positive mappings: (1) Trade small expensive fast space for massive speedups on repeated lookups; (2) infrequent items stay in cheap slow storage without cluttering immediate reach. Negative boundary: Unlike a solo paper desk where only you edit pages, in distributed software multiple servers copy the same file onto separate desks simultaneously, creating stale-data conflicts when one copy changes before the others invalidate. Spoken limit line: "Think of a cache like keeping your busiest folders on your desk instead of in the basement - just remember the parallel breaks once ten coworkers edit separate photocopies at the same time, because keeping every desk synchronized is the hardest problem in caching."',
            note: 'Pinpoints cache invalidation as the exact negative boundary with effortless clarity.',
          },
        ],
      },
      {
        id: '18-b',
        title: 'Three-Depth Audience Calibration Dial',
        kind: 'write',
        prompt:
          'Explain ONE mechanism you know well (such as inflation, herd immunity, compound interest, or neural-network overfitting) across three short paragraphs (45 to 75 words each): Level 1 Curious Beginner, Level 2 Informed Generalist, and Level 3 Domain Peer. Respect the Expertise Reversal Effect by removing novice metaphors completely at Level 3.',
        starting:
          'Level 1 (Beginner): ... Level 2 (Generalist): ... Level 3 (Domain Peer): ...',
        checks: [
          'Level 1 anchors intuition in a concrete everyday image or clears an active folk misconception without patronizing.',
          'Level 2 fades out the everyday metaphor and explains the real underlying mechanism and systems context.',
          'Level 3 eliminates beginner analogies entirely (Expertise Reversal compliance) and names exact technical parameters, failure modes, or boundary conditions.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Machine Learning Overfitting Across 3 Depths)',
            text:
              'Level 1 (Curious Beginner): Imagine a student who memorizes every exact question and answer on last year\'s practice exam without learning how to solve the math. They score 100% on the practice sheet, yet bomb the real exam the second the teacher changes the numbers. Overfitting happens when an AI model memorizes random quirks of its training examples instead of learning the real underlying pattern. Level 2 (Informed Generalist): Overfitting occurs when a statistical model has so much flexibility relative to its training sample that it fits random noise alongside the true signal. As a result, accuracy looks deceptively high on historical training data while collapsing on fresh, unseen real-world inputs. Engineers detect this by holding back an untouched test set and penalizing unnecessary model complexity. Level 3 (Domain Peer): Overfitting reflects excessive variance relative to bias when effective hypothesis-space capacity exceeds sample complexity, minimizing empirical risk while inflating generalization error on out-of-distribution or held-out draws. Practitioners manage the trade-off via L1/L2 weight decay, dropout, early stopping, cross-validation, and data augmentation - though modern overparameterized deep networks also exhibit double-descent regimes where implicit optimization bias alters classical U-shaped capacity curves.',
            note: 'Clean Concreteness Fading across levels 1->2->3, culminating in peer-level nuance (double descent) with zero wasted metaphor.',
          },
          {
            label: 'Approach B (Herd Immunity Across 3 Depths)',
            text:
              'Level 1 (Curious Beginner): Think of a wildfire jumping from dry tree to dry tree across a forest. If enough trees are fireproof or soaked with rain, sparks from one burning tree simply land on wet wood and die out before reaching the rest of the woods. Herd immunity protects even vulnerable people who cannot be vaccinated by breaking the chain of jumps a germ needs to keep spreading. Level 2 (Informed Generalist): Herd immunity is a population-level transmission threshold: once enough people hold immunity through vaccination or prior infection, each infected person passes the pathogen to fewer than one new host on average, causing outbreaks to shrink rather than grow exponentially. More contagious germs require a much higher immune share to reach that tipping point. Level 3 (Domain Peer): Under homogeneous mixing, the classical herd-immunity threshold scales as HIT = 1 - 1/R0, driving effective reproduction Rt below unity. Real-world thresholds diverge substantially under heterogeneous contact networks, spatially clustered vaccine refusal, imperfect transmission-blocking immunity, and antigenic drift - explaining why localized outbreaks still ignite even when national coverage exceeds the idealized R0 threshold.',
            note: 'Respects Expertise Reversal rigorously and introduces real epidemiological boundary conditions at Level 3.',
          },
        ],
      },
      {
        id: '18-c',
        title: 'Four-Beat System-Failure Explainer (Steven Strogatz, iv-20)',
        kind: 'speak',
        seconds: 90,
        prompt:
          'Explain an unexpected system failure or unintended feedback loop (such as a bank run, a phantom highway traffic jam, or a viral rumor cascade) in 90 seconds using Steven Strogatz\'s exact Millennium Bridge arc (iv-20): (1) show why smart designers or participants did not expect trouble, (2) anchor the vulnerability with a physical everyday analogy, (3) describe what an ordinary participant experiences on the ground, and (4) name the feedback mechanism only in your closing two sentences.',
        starting:
          'At first glance, nothing looks broken about [system X]... You\'re used to picturing..., yet this works more like... Suddenly, on the ground...',
        checks: [
          'Establishes why the system looks stable before the breakdown (avoids blaming cartoon stupidity).',
          'Uses a crisp physical analogy that transmits the exact relational vulnerability.',
          'Delays the abstract feedback-loop terminology until after the concrete human experience feels vivid.',
        ],
        workedApproaches: [
          {
            label: 'Approach A (Phantom Highway Traffic Jam)',
            text:
              'Picture a wide, dry, four-lane interstate on a sunny afternoon: no crashes, no roadwork, no stalled cars, and plenty of asphalt engineered for steady sixty-five-mile-an-hour flow. You\'re used to assuming traffic jams require a physical bottleneck like a closed lane. Yet dense highway traffic behaves less like steady flowing cars and more like a tightly compressed Slinky spring: touch one end gently and a tight wave ripples backward. Now put yourself in the driver\'s seat: one person taps their brakes for a second to merge, the driver behind taps slightly harder to stay safe, and ten cars back someone slows to thirty, then five, then a dead stop - leaving drivers miles behind staring at empty road ahead wondering where the accident went. It is a classic amplified reaction wave: tiny human braking delays create a backward-traveling shockwave even when the road itself is completely clear.',
            note: 'Follows Strogatz\'s 4-beat cadence with a clean Slinky relational analogy and delayed technical label.',
          },
          {
            label: 'Approach B (Bank Run on a Healthy Bank)',
            text:
              'Imagine a well-managed local bank holding solid thirty-year home mortgages and business loans that more than cover every dollar customers deposited. Most people picture a bank vault holding stacks of cash waiting for each depositor. Structurally, though, a bank works more like a theater seating five hundred guests safely through two normal exit doors - completely fine until someone yells fire and all five hundred rush the doorway in the same thirty seconds. Once a rumor spreads online, an ordinary depositor who doesn\'t even believe the rumor thinks, "Wait, if my neighbors pull their money out today, I could be stuck waiting last," so she joins the line just to be safe. That self-fulfilling liquidity loop - where rational individual fear turns a solvent long-term lender into an instant cash shortage - is how a bank run builds out of panic alone.',
            note: 'Turns an abstract financial fragility mechanism (maturity mismatch + self-fulfilling run) into vivid physical intuition.',
          },
        ],
      },
    ],
  },
];
