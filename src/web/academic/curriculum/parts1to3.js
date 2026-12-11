/**
 * Artico Academic & Research Writing
 * Parts I-III Curriculum Data (Lessons 01-10)
 *
 * Verified scholarly foundations drawn from docs/academic-redesign/:
 * - 01-research-foundations-sentences-coherence.md
 * - 03-research-manuscript-scicomm-disciplines.md
 * - 04-research-language-corpus-functions.md
 *
 * Every instructional draft or simulated dataset is explicitly labeled as
 * instructional/simulated so learners can distinguish pedagogical exercises
 * from live-verified published scholarship.
 */

export const PARTS_1_TO_3_LESSONS = [
  // ===========================================================================
  // LESSON 01: The Scholarly Contract & Register Contrasts
  // ===========================================================================
  {
    id: '01',
    partId: 'part-01',
    legacyIds: ['01.01', '01.02'],
    title: 'The Scholarly Contract & Register Contrasts',
    jaTitle: '学術的契約とレジスター（文体領域）の対比',
    subtitle: 'Understand academic prose as a knowledge-justification technology shaped by phrasal compression and the patient, skeptical peer contract.',
    jaSubtitle: '学術英語を「難しい語彙の飾り」ではなく、懐疑的な査読者に根拠を検証させるための圧縮構造と文脈設計として捉え直します。',
    guidingQuestion: 'Why does peer-reviewed research prose delay its headline claim, pack information into dense noun phrases, and insist on boundary caveats that journalism cuts away?',
    jaGuidingQuestion: 'なぜ査読論文は結論を冒頭で断定せず、名詞句に情報を圧縮し、一般報道では省かれる前提条件や限界を明記するのでしょうか。',
    estMinutes: 25,
    labKind: 'register-lab',
    paperIds: ['figueroa-2023'],
    languageFunctionIds: ['fn-01', 'fn-04'],
    videoIds: ['vid-mcenerney-01'],
    pillars: {
      what: 'Academic writing is a specialized knowledge-justification technology, not formalized everyday conversation with rarer words. Linguistically, it relies on phrasal compression rather than clausal elaboration (Biber & Gray, 2010, 2016); structurally, it follows Context-Content-Conclusion (C-C-C) rather than the journalistic inverted pyramid (Mensh & Kording, 2017).',
      why: 'Peer reviewers are skeptical, patient readers whose professional job is to test whether your methods and evidence actually warrant your claim. If you drop context, exaggerate certainty, or mimic conversational drift, reviewers cannot audit the inferential chain and reject the work regardless of how impressive the underlying data may be.',
      how: 'Anchor every unit of prose to the reader contract: establish shared disciplinary context before delivering novel results, compress repeated procedural details into disciplined noun phrases without burying your core verbs, and pair quantitative findings with explicit temporal or methodological boundary conditions.',
      whenNot: 'Do NOT force academic phrasal compression or delayed C-C-C framing onto press releases, executive summaries, or clinical policy briefs. Busy clinicians, policymakers, and journalists need Bottom Line Up Front (BLUF) or inverted-pyramid recommendations immediately, and excessive noun-phrase stacking alienates cross-disciplinary or public readers.',
    },
    jaSummary: '学術ライティングは日常会話に難しい単語を当てはめたものではありません。Biber & Gray (2010) がコーパス研究で示した通り、会話が従属節を連ねる「節的展開」に頼るのに対し、学術英語は名詞句に情報を凝縮する「句的圧縮」を特徴とします。また Mensh & Kording (2017) が述べるように、報道記事が結論先出しの逆三角形構造をとるのに対し、査読論文は懐疑的な専門家のために「文脈 -> 内容 -> 結論 (C-C-C)」の順で検証可能性を担保します。',
    sections: [
      {
        heading: 'Beyond "Formal English": Biber & Gray on Phrasal Compression',
        body: [
          'Many university handbooks describe academic writing as "more explicit and more elaborated" than everyday speech. Large-scale corpus research by Douglas Biber and Bethany Gray (2010, 2016) overturned that stereotype. Spoken conversation actually contains far more finite subordinate clauses (that-clauses, because-clauses, if-clauses) and explicit relational verbs ("I think that he said we should stop because the samples went bad").',
          'Published research prose achieves high informational density through the opposite strategy: phrasal compression. Scholars pack modifiers tightly around head nouns using attributive nouns, participles, and post-modifying prepositional phrases (for example, "a dose-dependent reduction in post-transcriptional gene silencing"). Because phrasal modifiers omit explicit linking verbs, academic prose is actually less grammatically explicit to outsiders while remaining far more compact for disciplinary specialists.',
          'For developing scholars, this explains why memorizing lists of "banned informal words" rarely makes a draft sound publishable. Register competence comes from knowing how to package familiar background tightly inside noun phrases while keeping the central causal claim clear and auditable.',
        ],
        keyTakeaway: 'Academic prose differs from conversation structurally, not merely lexically: it trades long chains of finite clauses for compressed, information-dense noun phrases.',
      },
      {
        heading: 'The Patient Skeptic vs. the Impatient Decision-Maker',
        body: [
          'Every professional register is governed by an implicit contract between writer and reader. Journalists write for time-constrained readers who may stop after paragraph two, so news stories follow the inverted pyramid: lead with the most dramatic takeaway, simplify uncertainty into binary headlines, and push caveats toward the bottom. Business memos and policy briefs follow BLUF (Bottom Line Up Front), placing an actionable recommendation and its cost or risk profile at the top for an executive decision-maker.',
          'Peer-reviewed scholarship serves a fundamentally different reader: a skeptical, patient specialist who refuses to accept a conclusion until the intellectual stakes, experimental regime, and boundary conditions are visible. As Mensh and Kording (2017) explain in PLOS Computational Biology, memorable scientific prose follows Context-Content-Conclusion (C-C-C) so the reader never asks "Why was I told that?" (missing context) or "So what?" (missing conclusion).',
          'You can see this compact C-C-C contract in real published abstracts. In Figueroa et al. (2023, PLOS Biology, CC BY 4.0), four crisp sentences define anti-CRISPR proteins (context), note rapid family discovery (shared background), pivot on what remains unknown about within-family sequence diversity (gap), and announce how the study uses AcrIF7 to resolve that exact problem (purpose).',
        ],
        keyTakeaway: 'Register choices are epistemic choices: journalism prioritizes rapid salience, policy briefs prioritize action, and scholarship prioritizes auditable justification through Context-Content-Conclusion.',
      },
      {
        heading: 'Calibrating Uncertainty Across Four Registers',
        body: [
          'The sharpest diagnostic separating academic prose from journalistic and conversational summaries is how each register handles uncertainty and recovery caveats. In everyday speech, uncertainty sounds casual and unfocused ("kind of," "pretty much," "like a third"). In popular media, uncertainty often vanishes behind sensational verbs ("wipes out," "lingering damage") to maximize reader engagement.',
          'In scholarly prose, uncertainty is neither vague nor hidden; it is quantified and bounded. Rather than writing that an antibiotic "wiped out gut bacteria," a researcher specifies the drug regimen, the taxonomic metric, the recovery window, and the exact persistence exception ("although community composition largely recovered within four weeks, several previously abundant taxa remained undetectable six months post-treatment").',
          'Mastering register translation lets you move fluently across audiences. When you understand why a clinical policy brief opens with a prescribing restriction while a research article opens with dosing parameters and recovery kinetics, you stop treating academic style as arbitrary gatekeeping and start using it deliberately.',
        ],
        keyTakeaway: 'Never strip methodological caveats or temporal boundaries out of scholarly prose to make a finding sound punchier; precision about limits is what makes a claim credible.',
      },
    ],
    labData: {
      title: 'Four-Register Live Transformation Lab',
      finding: 'Instructional four-register comparison modeled on empirical antibiotic-microbiota disruption findings (cf. Dethlefsen et al., 2008, PLOS Biology, DOI: 10.1371/journal.pbio.0060280): a 5-day ciprofloxacin course lowered distal gut taxonomic richness by ~30%, with broad community recovery within 4 weeks yet several previously abundant taxa remaining undetectable at 6 months.',
      registers: [
        {
          id: 'conversational',
          label: 'Conversational',
          audience: 'Co-present friend or colleague who can interrupt to ask follow-up questions',
          contract: 'Social sharing & clausal elaboration',
          markers: ['crazy study', 'like a third', 'some of the bugs'],
          text: 'So I read this crazy study where taking one round of antibiotics wiped out like a third of people\'s gut bacteria, and even months later some of the bugs still hadn\'t come back.',
          notes: [
            'Clausal elaboration: chains multiple finite clauses ("I read...", "taking... wiped out...", "some of the bugs still hadn\'t come back") with contractions and discourse fillers ("So", "like").',
            'Informal vagueness: uses approximate colloquial quantifiers ("one round", "like a third", "months later", "some of the bugs") without specifying drug, dosage, or measurement method.',
            'Missing caveat: omits the fact that overall community composition largely recovered within four weeks, skewing the listener toward an unqualified disaster narrative.',
          ],
        },
        {
          id: 'journalistic',
          label: 'Journalistic',
          audience: 'Time-constrained lay reader scanning for public-health relevance and narrative salience',
          contract: 'Inverted pyramid for an impatient reader',
          markers: ['wipe out nearly a third', 'lingering damage', 'researchers report today'],
          text: 'A single five-day course of a common urinary-tract antibiotic can wipe out nearly a third of the beneficial bacteria living in the human gut, with lingering damage lasting months, researchers report today.',
          notes: [
            'Inverted pyramid lead: opens immediately with the most dramatic public-facing impact ("wipe out nearly a third") and delays source attribution to a brief tag ("researchers report today").',
            'Vivid accessible imagery: translates "taxonomic richness in the distal gut microbiota" into everyday health framing ("beneficial bacteria living in the human gut", "lingering damage").',
            'Compressed nuance: drops the specific antibiotic name (ciprofloxacin) and the 4-week partial recovery caveat to keep the headline punchy and emotionally resonant.',
          ],
        },
        {
          id: 'policy',
          label: 'Clinical Policy Brief',
          audience: 'Hospital pharmacy committee or clinician deciding prescribing protocol under time pressure',
          contract: 'BLUF (Bottom Line Up Front) for decision-makers',
          markers: ['Recommendation:', 'Restrict empiric ciprofloxacin', 'Rationale:', 'secondary dysbiosis risk'],
          text: 'Recommendation: Restrict empiric ciprofloxacin prescribing for uncomplicated urinary tract infections to nitrofurantoin-intolerant patients. Rationale: Deep sequencing shows a ~30% drop in gut microbial richness following a 5-day course, with incomplete recovery at 6 months, increasing secondary dysbiosis risk.',
          notes: [
            'BLUF macro-structure: places an imperative operational decision ("Recommendation: Restrict...") in sentence 1 before presenting the supporting scientific evidence.',
            'Action-oriented framing: translates biological persistence directly into clinical risk management ("secondary dysbiosis risk") and names a concrete prescribing alternative.',
            'Selective concision: retains exact clinical parameters (5-day course, ~30% drop, 6 months) while stripping mechanistic detail irrelevant to formulary governance.',
          ],
        },
        {
          id: 'academic',
          label: 'Academic Research',
          audience: 'Skeptical specialist peer reviewer evaluating whether methods and evidence support the claim',
          contract: 'Context-Content-Conclusion & phrasal compression',
          markers: ['taxonomic richness in the human distal gut microbiota', 'although community composition largely recovered within four weeks', 'indicating prolonged perturbation'],
          text: 'A 5-day course of ciprofloxacin reduced taxonomic richness in the human distal gut microbiota by approximately one-third; although community composition largely recovered within four weeks, several previously abundant taxa remained undetectable six months post-treatment, indicating prolonged perturbation of host-associated microbial diversity.',
          notes: [
            'Phrasal compression (Biber & Gray): packs complex variables into tight noun phrases ("taxonomic richness in the human distal gut microbiota", "prolonged perturbation of host-associated microbial diversity").',
            'Semicolon + concessive balance: pairs the primary drop with an immediate recovery caveat ("although community composition largely recovered within four weeks") before landing the exact persistence result.',
            'Calibrated epistemic stance: uses "approximately" and "indicating" rather than sensational verbs ("wiped out", "lingering damage") so the conclusion stays strictly proportional to sequencing evidence.',
          ],
        },
      ],
    },
    practice: {
      diagnostic: {
        kind: 'choice',
        title: 'Diagnosing the Scholarly Register Contract',
        prompt: 'A research team tracked 18 municipal buildings for six summer weeks after applying high-albedo cool-roof coatings (simulated instructional dataset). Peak attic temperatures fell by 6.4 C and afternoon HVAC electricity use dropped 14%, but winter heating penalties were not measured. Which sentence best fulfills the academic register contract for a peer-reviewed journal?',
        jaPrompt: '高日射反射率の遮熱屋根塗料を18棟に塗布し夏期6週間追跡した模擬データ（屋根裏最高温度が6.4℃低下、午後空調電力が14%減、ただし冬期暖房負荷は未測定）について、査読論文の学術的契約に最も適合する文を選んでください。',
        options: [
          {
            label: 'High-albedo roof coatings slash city building electricity bills by 14% and dramatically cool sweltering attics, offering an immediate breakthrough for municipal climate budgets.',
            rationale: 'This is journalistic hype ("slash", "sweltering", "breakthrough"). It drops the 6-week summer window and hides the unmeasured winter heating penalty.',
          },
          {
            label: 'Across 18 municipal buildings monitored over six summer weeks, high-albedo roof coatings lowered peak attic temperatures by 6.4 C and reduced afternoon cooling demand by 14%; however, year-round net energy savings remain uncertain because winter heating penalties were not assessed.',
            rationale: 'Correct. It anchors scope and sample in context, uses compressed technical phrasing ("peak attic temperatures", "afternoon cooling demand"), reports exact metrics, and explicitly states the unmeasured seasonal boundary condition.',
          },
          {
            label: 'It is extremely notable and undeniable that the utilization of reflective architectural coating methodologies completely eliminated summer thermal issues in the buildings that we looked at.',
            rationale: 'This mimics pseudo-academic bloat ("utilization of reflective architectural coating methodologies") while overclaiming ("completely eliminated") and lapsing into casual phrasing ("that we looked at").',
          },
          {
            label: 'Recommendation: Mandate reflective roof coatings on all city-owned buildings before June to capture a 14% afternoon peak-load reduction across municipal facilities.',
            rationale: 'This is an effective BLUF municipal policy directive, not a peer-reviewed academic finding: it leads with an operational mandate rather than an auditable, bounded empirical claim.',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Four-Register Shift: From Casual Note to C-C-C Academic Summary',
        prompt: 'Transform the simulated conversational note below into a concise, peer-review-ready academic paragraph (90-140 words). Follow Context-Content-Conclusion (C-C-C) order, replace clausal filler with disciplined phrasal modifiers, and explicitly bound the claim using the missing winter caveat.',
        jaPrompt: '下の口語的なメモ（模擬教材データ）を、90〜140語の査読論文向け学術パラグラフに書き換えてください。C-C-C（文脈・内容・結論）構造を用い、口語的な節の羅列を簡潔な名詞句に圧縮し、冬期データが未測定である限界を明示してください。',
        sourceMaterial: '[Simulated Instructional Dataset - Conversational Lab Note]\n"So everyone talks about how urban roofs soak up summer heat and force air conditioners to work overtime. Last July and August, our engineering group painted 18 flat-roofed municipal offices in Osaka with a white high-albedo coating and compared them for six weeks against 18 similar uncoated buildings nearby. Our sensors showed that peak attic heat dropped by 6.4 C on average, and afternoon air-conditioning electricity dropped by about 14% (95% CI: 10%-18%). Still, we stopped logging in September, so we honestly have no idea whether the white roofs make winter heating bills go up."',
        targetWords: '90-140 words',
        criteria: [
          'Opens with disciplinary Context (urban heat gain and cooling electricity demand) before presenting the specific intervention and results.',
          'Uses phrasal compression ("high-albedo roof coatings", "peak attic temperatures", "afternoon cooling demand") rather than conversational clausal strings.',
          'Reports exact quantitative evidence including sample size (18 coated vs. 18 matched uncoated buildings), duration (6 summer weeks), temperature drop (6.4 C), and electricity reduction with 95% CI.',
          'Closes with a calibrated Conclusion that explicitly states the unmeasured winter heating penalty as a boundary condition.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Context-First C-C-C Empirical Summary',
            text: 'Dark commercial roofs absorb substantial solar radiation, elevating urban cooling loads during peak summer months. To evaluate a passive mitigation strategy, we monitored 18 flat-roofed municipal buildings in Osaka treated with a high-albedo white coating alongside 18 matched uncoated control buildings over six summer weeks. Coated roofs exhibited a mean 6.4 C reduction in peak attic temperature and a 14% decrease in afternoon air-conditioning electricity demand (95% CI: 10%-18%). These findings indicate that reflective roof coatings can substantially attenuate summer cooling demand in dense urban building stock; however, because monitoring ended in September, annual net energy savings cannot be determined until potential winter heating penalties are quantified.',
            whyItWorks: 'Follows Mensh & Kording C-C-C cleanly: Sentence 1 frames the physical problem (Context), Sentences 2-3 deliver the controlled design and exact metrics with phrasal compression (Content), and Sentence 4 synthesizes a calibrated verdict bounded by the winter-season gap (Conclusion).',
          },
          {
            label: 'Approach B: Comparative Design Framing with Semicolon Pivot',
            text: 'Reducing peak summer electricity demand in urban commercial buildings requires cost-effective alternatives to mechanical cooling expansion. In a six-week summer field comparison across 36 flat-roofed municipal offices in Osaka, 18 buildings treated with a high-albedo roof coating maintained peak attic temperatures 6.4 C lower than 18 matched uncoated controls and consumed 14% less afternoon HVAC electricity (95% CI: 10%-18%). Although these measurements demonstrate clear summer thermal and electrical benefits, the absence of cold-season monitoring leaves potential winter heating penalties unmeasured. Full-year instrumentation is therefore required before extrapolating short-term cooling gains to annual building energy budgets.',
            whyItWorks: 'Uses a crisp problem-solution context opener, compresses the 36-building comparative design into a single smooth prepositional opener, and separates the summer finding from the winter caveat using an explicit concessive clause ("Although...") plus a concrete next-step condition.',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 02: Epistemic Units, Inference & Toulmin Arguments
  // ===========================================================================
  {
    id: '02',
    partId: 'part-01',
    legacyIds: ['01.03'],
    title: 'Epistemic Units, Inference & Toulmin Arguments',
    jaTitle: '認識論的単位・推論の三類型・トゥールミン論証構造',
    subtitle: 'Distinguish data, evidence, hypotheses, theories, and laws; align deductive, inductive, and abductive inference; and expose hidden warrants before peer reviewers attack them.',
    jaSubtitle: 'データ・証拠・仮説・理論・法則の役割を厳密に区別し、演繹・帰納・アブダクションの違いと、査読者が突く「隠れた論拠（ワラント）」の可視化法を学びます。',
    guidingQuestion: 'Why do peer reviewers reject manuscripts whose statistical calculations are completely error-free?',
    jaGuidingQuestion: '統計計算に一切の誤りがない論文でも、なぜ査読者にリジェクト（採択拒否）されることがあるのでしょうか。',
    estMinutes: 30,
    labKind: 'toulmin-lab',
    paperIds: ['dudschig-2022'],
    languageFunctionIds: ['fn-05', 'fn-09'],
    videoIds: [],
    pillars: {
      what: 'Academic reasoning rests on functionally distinct epistemic units (data, evidence, assumptions, falsifiable hypotheses, claims, descriptive laws, explanatory theories, and revisable knowledge), three Peircean inference modes (Deduction, Induction, Abduction), and Toulmin\'s six-part practical argument architecture (Claim, Data, Warrant, Backing, Qualifier, Rebuttal).',
      why: 'Novice writers routinely conflate observations with interpretations, repeat the false textbook myth that hypotheses "graduate" into theories and then laws, treat abductive explanations as deductive proofs, and omit fragile warrants connecting their measurements to their conclusions. Peer review is overwhelmingly an audit of unstated warrants.',
      how: 'Apply the Bridge Test ("Given [Data], we can conclude [Claim] ONLY IF [Hidden Warrant] holds") between every finding and conclusion, state model assumptions explicitly (as in Chevin et al., 2010), match verb strength to your inference mode, and attach proportional Qualifiers and Rebuttals.',
      whenNot: 'Do NOT spell out universally shared textbook warrants in every sentence for a specialist audience (for example, explaining why PCR amplifies DNA to molecular biologists clutters your prose). Surface warrants explicitly whenever an inference crosses disciplinary boundaries, relies on a surrogate endpoint, rests on a simplifying assumption, or faces a plausible rival explanation.',
    },
    jaSummary: '科学的推論では「仮説が証明されると理論になり、やがて法則へ昇格する」という通説は誤りです（米国科学アカデミー, 2008）。法則は一定条件下の規則性を記述し、理論はその仕組みを統合説明する別個の枠組みです。またパースの三推論（演繹・帰納・アブダクション）を混同して帰納や仮説形成を「証明」と書く過大主張を防ぐため、トゥールミンモデルの6要素（主張・データ・論拠・裏付け・限定辞・反証条件）で隠れた前提を点検します。',
    sections: [
      {
        heading: 'Debunking the Certainty Ladder: Functional Epistemic Units',
        body: [
          'A persistent schoolbook myth claims that scientific ideas climb a linear ladder of certainty: a "guess" becomes a hypothesis, a well-tested hypothesis graduates into a theory, and a proven theory finally graduates into a law. The National Academy of Sciences and Institute of Medicine (2008, Science, Evolution, and Creationism) explicitly refute this hierarchy. Scientific laws and scientific theories do different intellectual jobs: a law (such as the Beer-Lambert law or Newton\'s law of universal gravitation) describes what regularly happens under stated boundary conditions, whereas a theory (such as evolutionary theory or general relativity) is a comprehensive, well-substantiated explanatory framework that integrates laws, facts, and causal mechanisms. Theories never graduate into laws; theories explain why laws hold.',
          'At the manuscript level, precision begins by separating raw Data (measurements recorded by an instrument) from Evidence (data selected and marshaled to bear on a specific claim) and from a Hypothesis (a specific, falsifiable proposition specifying what observation would refute it; Popper, 1959/2005). Equally crucial is treating Assumptions not as embarrassing weaknesses to hide, but as explicit boundary premises that make a model auditable.',
          'In PLOS Biology (2010, CC BY 4.0), Chevin, Lande, and Mace demonstrate this standard in three transparent sentences: "Our model includes a number of simplifying assumptions. We assume a constant shape of the fitness function across environments... However, the strength of stabilizing selection around the optimum phenotype may depend on the environment." Naming the assumption and its breaking point upfront strengthens credibility rather than weakening it.',
        ],
        keyTakeaway: 'Data are not self-interpreting evidence, assumptions are strengths when disclosed, and theories explain laws rather than graduating into them.',
      },
      {
        heading: 'Peirce\'s Triad: Deduction, Induction, and Abduction',
        body: [
          'Charles Sanders Peirce (1878/1992; analyzed by Douven, 2011/2025, Stanford Encyclopedia of Philosophy) demonstrated that scientific inquiry iterates across three logically distinct inference modes. Deduction moves from a general theory and initial conditions to a necessary, falsifiable prediction: if premises are true and logic is valid, the conclusion must follow. When LIGO observed a gravitational-wave strain sweeping from 35 to 250 Hz, physicists compared that signal directly against the waveform deduced from general relativity for a binary black hole merger (Abbott et al., 2016, Physical Review Letters, CC BY 3.0).',
          'Induction moves from repeated specific observations to a general pattern, parameter estimate, or empirical regularity (for example, profiling antibiotic-induced microbiota shifts across participants in Dethlefsen et al., 2008). Because induction generalizes beyond observed samples, it is ampliative rather than truth-preserving and remains vulnerable to sampling bias and confounders.',
          'Abduction moves from a surprising or anomalous observation back to a candidate explanatory hypothesis that would make the surprise "a matter of course." In Peirce\'s historical formulation, abduction generates hypotheses in the context of discovery; in modern philosophy of science (Inference to the Best Explanation, IBE), it compares rival hypotheses on explanatory scope, parsimony, and coherence (Pietarinen & Stanley, 2025, CC BY 4.0). Most manuscript overclaiming occurs when writers dress an inductive correlation or an abductive mechanism in deductive language ("this proves that X causes Y").',
        ],
        keyTakeaway: 'Only valid deduction preserves certainty from premises; induction and abduction are ampliative inferences that require calibrated probability language and independent testing.',
      },
      {
        heading: 'Toulmin\'s Six-Part X-Ray and the Hidden-Warrant Audit',
        body: [
          'Formal textbook syllogisms almost never appear in empirical journals. Stephen Toulmin (1958/2003, The Uses of Argument) showed that real scholarly arguments are field-dependent and probabilistic, built from six interlocking roles: Claim (the assertion offered for acceptance), Data or Grounds (observations or citations supporting it), Warrant (the inferential bridge authorizing the move from Data to Claim), Backing (theoretical, empirical, or statistical authority supporting the Warrant), Qualifier (modal strength such as "may" or "with 95% confidence"), and Rebuttal (explicit conditions or counter-evidence under which the Claim would fail).',
          'Published authors rarely omit Data or Claims; they routinely omit Warrants because they assume readers share the same inferential bridge. Peer reviewers target those silent bridges immediately. If an author writes that Compound K lowered LDL cholesterol over 12 weeks and "therefore reduces five-year cardiovascular mortality," the hidden warrant assumes that short-term LDL lowering always lowers long-term mortality regardless of off-target toxicity. Historical failures of CETP inhibitors shatter that warrant.',
          'Notice how Carolin Dudschig (2022, Royal Society Open Science, CC BY 4.0) enforces strict warrant discipline in her two preregistered cognitive-control replications: even when an exploratory subset analysis in Experiment 2 produced an isolated error-rate effect, she refused to let that single data fragment warrant a cross-domain claim because it failed to converge across reaction times and pooled experiments. Use Artico\'s Bridge Test on every draft: insert "Given [Data], we can conclude [Claim] ONLY IF [Warrant] is true." Any fragile warrant tells you exactly what Backing, Qualifier, or Rebuttal your prose still needs.',
        ],
        keyTakeaway: 'Peer review audits your hidden warrants: use the Bridge Test to expose implicit leaps from data to claim and repair them with backing, qualifiers, and explicit rebuttals.',
      },
    ],
    labData: {
      argument: {
        title: 'Toulmin Warrant X-Ray: Surrogate Biomarker vs. Clinical Mortality Claim',
        context: '[Simulated Instructional Case modeled on clinical-pharmacology surrogate-endpoint reasoning] Flawed draft under review: "Compound K lowered fasting serum LDL-C by 18% over 12 weeks (p < 0.01); therefore, Compound K reduces five-year cardiovascular mortality." Click each highlighted clause in the repaired Toulmin-calibrated passage below to inspect all six roles.',
        components: [
          {
            role: 'Data / Grounds',
            text: 'Compound K lowered fasting serum LDL-C by 18% over 12 weeks (95% CI: 13%-23%; p < 0.01) in the phase-II trial cohort.',
            analysis: 'Verified empirical observation from the 12-week trial. Strong as a descriptive surrogate biomarker finding, but bounded in both endpoint (LDL-C) and follow-up duration (12 weeks).',
          },
          {
            role: 'Backing',
            text: 'Prior Mendelian randomization analyses and multi-year statin outcome trials',
            analysis: 'Provides field-specific empirical authority legitimizing why LDL-C lowering is a credible therapeutic pathway, without assuming every drug class shares identical safety.',
          },
          {
            role: 'Warrant',
            text: 'link sustained pharmacological LDL-C reduction to lower cumulative atherogenic risk;',
            analysis: 'Makes the inferential bridge explicit! In the flawed draft, the hidden warrant silently assumed short-term LDL lowering ALWAYS lowers mortality, an assumption shattered historically by drugs like torcetrapib.',
          },
          {
            role: 'Qualifier',
            text: 'accordingly, Compound K may',
            analysis: 'Downgrades the dogmatic deductive leap ("therefore reduces") to an appropriately calibrated modal claim proportional to 12-week surrogate biomarker evidence.',
          },
          {
            role: 'Claim',
            text: 'reduce long-term major cardiovascular events,',
            analysis: 'States a defensible clinical hypothesis clearly distinguished from the already-observed 12-week lipid change.',
          },
          {
            role: 'Rebuttal',
            text: 'provided that multi-year outcome trials confirm the absence of off-target hemodynamic toxicity.',
            analysis: 'Explicitly specifies the exact empirical condition under which the claim would fail, signaling intellectual honesty and preempting the peer reviewer\'s strongest objection.',
          },
        ],
      },
      inferences: [
        {
          id: 'deduction',
          mode: 'Deduction',
          structure: 'General theory or law + initial conditions -> Specific necessary, falsifiable consequence.',
          example: 'Physics prediction (Abbott et al., 2016, PRL, CC BY 3.0): General relativity deduces an exact frequency-sweeping ("chirp") strain waveform for two inspiraling black holes; LIGO matched observed strain (35-250 Hz, peak 1.0 x 10^-21) directly against that deductive prediction.',
          strength: 'Truth-preserving when premises hold and logic is valid. Prose markers: "General relativity predicts...", "If Model X holds, then Y must scale as...". Pitfall: writing deductive conclusions without testing whether boundary assumptions (equilibrium, closed system) hold in real samples.',
        },
        {
          id: 'induction',
          mode: 'Induction',
          structure: 'Repeated specific empirical observations -> Parameter estimate, probability bound, or empirical generalization.',
          example: 'Observational microbiome profiling (Dethlefsen et al., 2008, PLOS Biology, CC BY 4.0): Deep 16S rRNA sequencing across participants before, during, and after ciprofloxacin revealed reproducible richness drops alongside individualized recovery patterns.',
          strength: 'Ampliative (NOT truth-preserving); vulnerable to sampling bias, confounders, and future counterexamples. Prose markers: "Across 15 samples...", "95% CI...", "Consistent with prior cohorts...". Pitfall: inflating finite-sample patterns into universal laws.',
        },
        {
          id: 'abduction',
          mode: 'Abduction',
          structure: 'Surprising observation C -> Candidate explanatory hypothesis A that would make C "a matter of course" (Peirce, CP 5.189; modern Inference to the Best Explanation).',
          example: 'Clinical diagnostic reasoning (Pietarinen & Stanley, 2025, CC BY 4.0): Subacute fever, splinter hemorrhages, a new murmur, and hematuria point abductively to infective endocarditis, generating deductive tests (blood cultures, echocardiography) and inductive validation.',
          strength: 'Ampliative and underdetermined (multiple rival mechanisms can predict C). Prose markers: "One plausible explanation is that...", "These observations are best accounted for by...". Pitfall: claiming your favorite mechanism is "proven" without ruling out rival explanations (affirming the consequent).',
        },
      ],
    },
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Spot the Hidden Warrant Under Peer Review',
        prompt: 'Read the simulated instructional excerpt below from an education study and identify the primary structural flaw a peer reviewer would flag using Toulmin\'s framework.',
        jaPrompt: '以下の教育研究の模擬抜粋を読み、トゥールミンモデルの観点から査読者が最も強く指摘する構造的欠陥を選んでください。',
        passage: '[Simulated Instructional Excerpt] "Undergraduate biology students who enrolled in our active-learning section scored 9 points higher on the final multiple-choice exam than students who enrolled in the traditional lecture section (p = 0.004). Therefore, active learning is superior to lecturing for university STEM instruction."',
        options: [
          {
            label: 'Missing hidden warrants regarding baseline equivalence, instructor confounders, and exam construct validity',
            flawType: 'Unstated Fragile Warrants',
            rationale: 'Correct. Moving from a 9-point exam difference to universal superiority silently assumes that students did not self-select into sections by motivation/prior GPA, that instructor quality and exam alignment were identical, and that one multiple-choice exam measures durable STEM learning.',
          },
          {
            label: 'Failure to convert the statistical finding into a universal scientific law',
            flawType: 'Epistemic Category Confusion',
            rationale: 'Incorrect. Empirical education studies do not "graduate" into laws; the flaw is overclaiming beyond an unrandomized single-exam comparison.',
          },
          {
            label: 'Use of the first-person possessive pronoun "our" inside an empirical report',
            flawType: 'False Grammar Myth',
            rationale: 'Incorrect. First-person pronouns ("our active-learning section") are standard and encouraged by APA 7th and modern journals for clarity of ownership.',
          },
          {
            label: 'Incorrect use of Simple Past tense for "scored" and "enrolled"',
            flawType: 'Tense Misdiagnosis',
            rationale: 'Incorrect. Simple Past is the exact right IMRaD tense for reporting specific completed cohort behaviors and test outcomes.',
          },
        ],
        correctIndex: 0,
      },
      writingTask: {
        title: 'Draft a Toulmin-Calibrated Inference Paragraph',
        prompt: 'Using the simulated clinical biomarker dataset below, write one tightly reasoned analytical paragraph (100-150 words) that clearly separates empirical Data from an abductive mechanistic hypothesis, names the explicit Warrant or Backing, calibrates the Claim with a Qualifier, and includes a concrete Rebuttal condition.',
        jaPrompt: '以下の模擬バイオマーカーデータを用い、経験的データとアブダクション仮説を明確に区別し、論拠・裏付け・限定辞・反証条件を組み込んだ100〜150語の論証パラグラフを作成してください。',
        sourceMaterial: '[Simulated Instructional Dataset]\n- Study design: Cross-sectional single-hospital study (n = 42 patients with biopsy-confirmed early-stage interstitial nephritis; n = 40 age-matched healthy volunteers).\n- Primary observation: Urinary metabolite M-4 was 2.6-fold higher in nephritis patients than in controls (AUC = 0.81, 95% CI: 0.72-0.90).\n- Background biology: Prior rodent experiments showed renal tubular epithelial cells release M-4 during acute oxidative stress.\n- Unresolved confounder / rebuttal risk: Patients with chronic hypertension or non-inflammatory diabetes were not included as disease controls, so M-4 might reflect general tubular injury rather than nephritis specifically.',
        targetWords: '100-150 words',
        criteria: [
          'Reports the exact empirical Data (2.6-fold elevation, AUC = 0.81 with 95% CI, n = 42 vs. n = 40) in Simple Past without exaggerating into diagnostic proof.',
          'Frames the tubular oxidative-stress mechanism explicitly as an abductive hypothesis backed by prior rodent evidence.',
          'Includes an explicit Qualifier ("may serve as", "suggests potential utility") proportional to a single-center cross-sectional design.',
          'Explicitly incorporates the disease-control Rebuttal condition (ruling out non-specific tubular injury from diabetes or hypertension).',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Data-to-Qualified-Claim with Explicit Backing & Rebuttal',
            text: 'In this single-center cross-sectional cohort, urinary metabolite M-4 concentrations were 2.6-fold higher in patients with biopsy-confirmed early interstitial nephritis (n = 42) than in age-matched healthy volunteers (n = 40), discriminating between groups with an AUC of 0.81 (95% CI: 0.72-0.90). Because prior rodent models show that renal tubular epithelial cells release M-4 during acute oxidative stress, this elevation could plausibly reflect early inflammatory tubular injury. Accordingly, urinary M-4 may hold promise as a noninvasive screening biomarker for interstitial nephritis, provided that prospective multicenter cohorts incorporating hypertensive and diabetic disease controls confirm that M-4 elevation is specific to nephritis rather than a generic marker of chronic renal stress.',
            whyItWorks: 'Maps every Toulmin role seamlessly into natural academic prose: Data (sentence 1), Backing + Abductive Warrant (sentence 2), Qualified Claim ("may hold promise", sentence 3), and Rebuttal ("provided that... confirm...", end of sentence 3).',
          },
          {
            label: 'Approach B: Hypothesis-Testing Sequence Separating Discovery from Validation',
            text: 'Our cross-sectional comparison of 42 patients with early interstitial nephritis and 40 healthy controls revealed a 2.6-fold elevation in urinary M-4 (AUC = 0.81, 95% CI: 0.72-0.90). Consistent with preclinical rodent evidence linking M-4 secretion to oxidative stress in tubular epithelium, one plausible abductive explanation is that M-4 tracks acute inflammatory damage prior to overt functional decline. However, comparing patients solely against healthy volunteers leaves a critical warrant untested: whether M-4 distinguishes interstitial nephritis from non-inflammatory tubular injury. External validation against hypertensive and diabetic kidney disease controls is therefore required before M-4 can be adopted for differential clinical diagnosis.',
            whyItWorks: 'Explicitly labels the explanatory step as an abductive hypothesis, highlights the exact untested warrant using a colon for peak clarity, and concludes with the exact deductive/empirical validation needed next.',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 03: Authorial Voice, Objectivity & Clear Thinking
  // ===========================================================================
  {
    id: '03',
    partId: 'part-01',
    legacyIds: ['01.04'],
    title: 'Authorial Voice, Objectivity & Clear Thinking',
    jaTitle: '著者の声・客観性と非人称性の違い・明晰な思考',
    subtitle: 'Separate genuine epistemic objectivity from stylistic impersonality, debunk the first-person pronoun myth with APA 7 and Nature standards, and write with accountable precision.',
    jaSubtitle: '真の客観性（検証可能性と透明な責任所在）と単なる非人称文体を区別し、APA第7版やNatureの基準に基づき一人称（I/we）を戦略的に使い分けます。',
    guidingQuestion: 'Does erasing "I" and "we" through agentless passive voice actually make a research paper more objective, or does it conceal who made critical analytical decisions?',
    jaGuidingQuestion: '受動態で「I / we」を消去すると論文は本当に客観的になるのでしょうか、それとも重要な分析判断の責任主体を隠してしまうのでしょうか。',
    estMinutes: 25,
    labKind: 'revision-diff',
    paperIds: ['dethlefsen-2008'],
    languageFunctionIds: ['fn-07', 'fn-10'],
    videoIds: ['vid-sword-07'],
    pillars: {
      what: 'Objectivity in scholarship means epistemic accountability (transparent criteria, reproducible steps, falsifiable claims, and candid reporting of null results), NOT stylistic impersonality ("It was decided that..."). Authorial voice uses disciplined first-person pronouns (exclusive "we" for methodological ownership; inclusive "we" for shared reasoning) alongside concrete, precise prose.',
      why: 'Many international STEM students are taught an absolute taboo against "I" and "we," yet APA 7th Edition (Section 4.16), Nature editorial guidelines, and corpus research by Hyland (2001) and Sword (2012) confirm that agentless evasion obscures who chose exclusion thresholds, creates confusing third-person self-references ("the authors"), and breeds muddy thinking.',
      how: 'Use exclusive "we" (or "I" for solo authors) whenever claiming methodological judgment, exclusion rules, or analytical choices; reserve inclusive "we" sparingly to guide peers through logical reasoning; replace vague intensifiers ("very significant", "large") with exact metrics; and calibrate claims to your study design ceiling.',
      whenNot: 'Do NOT use the vague "editorial we" ("In modern society, we rely on technology"), do NOT narrate personal emotions ("I was thrilled to find"), and do NOT force "we" into every sentence of a standardized lab Methods sequence where specimens or reagents are the coherent narrative subject (cf. Dethlefsen et al., 2008).',
    },
    jaSummary: '「科学論文で I や we を使ってはいけない」という指導は広く残っていますが、APA第7版（4.16節）や Nature 投稿指針、Hyland (2001)・Sword (2012) のコーパス実証はこれを明確に否定しています。客観性とは人間の主語を消すこと（非人称性）ではなく、外れ値除外やモデル選択といった判断を誰がどの基準で行ったかを透明に開示する「認識論的説明責任」です。研究チームを指す排他的 we と読者を巻き込む包括的 we を使い分けます。',
    sections: [
      {
        heading: 'Objectivity Is Not Impersonality: Primary Editorial Authority',
        body: [
          'Generations of university students have been instructed to erase human actors from academic prose on the assumption that passive impersonality guarantees scientific neutrality. That assumption confuses grammar with epistemology. Objectivity consists of transparent methodology, pre-specified decision rules, reproducible evidence, and willingness to report inconvenient or null outcomes. Impersonality ("It was decided that three outliers should be removed") merely hides who made a subjective judgment call and on what grounds.',
          'Primary editorial authorities explicitly overturn the first-person ban. The APA Publication Manual (7th ed., Section 4.16, 2020) directs authors to use "I" (solo) or "we" (coauthors) to describe their own work, warning that third-person self-reference ("the authors investigated") forces readers to guess whether you mean your own study or a cited paper. Likewise, Nature editorial guidelines recommend direct, active constructions including "we" whenever clarity improves.',
          'Corpus studies verify that published scholars follow these principles across every field. Ken Hyland (2001) analyzed 240 articles across eight hard and soft disciplines and found self-mention functioning routinely to claim methodological decisions and original contributions; Helen Sword (2012) examined over 1,000 peer-reviewed papers and demonstrated that engaging, concrete prose with visible human agency thrives in top-tier venues.',
        ],
        keyTakeaway: 'Erasing human agents with "it was decided" does not create objectivity; disclosing who made each analytical judgment and why creates objectivity.',
      },
      {
        heading: 'Exclusive "We", Inclusive "We", and the Banned Editorial "We"',
        body: [
          'Applied linguists Chih-Hua Kuo (1999) and Nigel Harwood (2005) distinguish two legitimate scholarly uses of "we" from one illegitimate conversational habit. Exclusive "we" refers strictly to the research team taking responsibility for concrete choices ("We excluded three participants who failed attention checks"; "From a larger number of samples collected, we chose five time points..."). Inclusive "we" binds writer and specialist reader as peers walking together through an inference ("when we consider that antibiotic resistance... can be acquired far more rapidly", Dethlefsen et al., 2008, PLOS Biology, CC BY 4.0).',
          'In pure mathematics and theoretical computer science, even a single author conventionally uses inclusive mathematical "we" ("We know that d_B(M,N) >= d_I(M,N)", Bjerkevik, 2021, Discrete & Computational Geometry, CC BY 4.0) to invite the reader through each step of a proof. Outside mathematical proof conventions, however, a solo author should write "I" rather than falsely pretending to be a team.',
          'What APA 7th explicitly forbids is the vague "editorial we" referring loosely to humanity or society ("We live in an increasingly digital world"). Replace vague editorial "we" with the concrete population or domain actually under study ("Clinicians increasingly rely on digital triage tools").',
        ],
        keyTakeaway: 'Use exclusive "we" (or "I") to own methodological judgments, inclusive "we" selectively to guide shared reasoning, and never use vague editorial "we" to stand for humanity.',
      },
      {
        heading: 'Clear Thinking, Lexical Precision, and Intellectual Humility',
        body: [
          'Muddy, pompous prose almost always reflects unclarified thinking. When an author has not decided whether an effect is statistically robust or practically large, they write "a very significant improvement." As Kristin Sainani (2009) emphasizes, quantitative scholars must reserve "significant" strictly for formal statistical tests (accompanied by effect sizes and confidence intervals) and use concrete words ("substantial", "pronounced", "clinically meaningful") for real-world magnitude.',
          'Equally vital is intellectual humility: anchoring every assertion strictly to the evidential ceiling of the research design. A cross-sectional survey supports association, an in-vitro assay supports mechanistic plausibility in that system, and a randomized controlled trial supports an average causal effect within its eligibility criteria. Refusing to inflate borderline p-values (p = 0.08) into "trends toward significance" or spin null outcomes as "proof of safety" (Altman & Bland, 1995) signals mature scholarly authority.',
          'Notice how Dethlefsen et al. (2008) model both voice control and humility in a single paper: they use crisp passive voice when specimens undergo standardized storage ("Samples of approximately 5 g were collected... and immediately stored"), pivot instantly to exclusive "we" when making a selection judgment ("we chose five time points"), and openly concede unmeasured history in the Discussion ("their earlier exposure to Cp or other antibiotics is unknown").',
        ],
        keyTakeaway: 'Authorial authority grows from transparency and precision: state exact criteria, match verbs to your design ceiling, and disclose limitations without defensiveness.',
      },
    ],
    labData: {
      title: 'Progressive Voice & Objectivity Audit',
      context: '[Instructional Draft - Methods & Results Excerpt] Watch how three targeted passes convert impersonal, vague, overclaimed prose into accountable, publication-grade scholarship.',
      steps: [
        {
          label: 'Pass 1: Replace Evasive Impersonality with Transparent Agency',
          summary: 'Eliminate agentless evasion ("It was decided by the authors") and disclose the exact exclusion rule using exclusive "we".',
          segments: [
            { type: 'del', text: 'It was decided by the authors that three outlying observations should be eliminated prior to modeling. ' },
            { type: 'add', text: 'We excluded three observations exceeding 3 SD from the baseline calibration mean prior to regression modeling, following our pre-specified quality-control rule. ' },
            { type: 'same', text: 'The updated algorithm produced a very significant and large error drop, proving superior real-world accuracy across all hospital settings.' },
          ],
          rationale: 'Replaces ambiguous third-person evasion ("the authors") and hidden judgment ("should be eliminated") with accountable exclusive "we" plus the objective pre-specified threshold (3 SD).',
        },
        {
          label: 'Pass 2: Replace Fuzzy Adjectives & Overclaiming with Metrics',
          summary: 'Replace vague intensifiers ("very significant and large") and dogmatic "proving" with exact effect size, CI, and calibrated reporting.',
          segments: [
            { type: 'same', text: 'We excluded three observations exceeding 3 SD from the baseline calibration mean prior to regression modeling, following our pre-specified quality-control rule. ' },
            { type: 'del', text: 'The updated algorithm produced a very significant and large error drop, proving superior real-world accuracy across all hospital settings.' },
            { type: 'add', text: 'The updated algorithm reduced mean prediction error by 14.2% (95% CI: 9.8%-18.6%; p < 0.001) on the retrospective validation set, indicating improved internal accuracy across all hospital settings.' },
          ],
          rationale: 'Replaces unquantified hype with an exact estimate and 95% CI, removes the non-statistical intensifier "very significant," and replaces "proving" with calibrated "indicating."',
        },
        {
          label: 'Pass 3: Calibrate Scope with Intellectual Humility',
          summary: 'Bound the generalization honestly to the study design instead of extrapolating to "all hospital settings."',
          segments: [
            { type: 'same', text: 'We excluded three observations exceeding 3 SD from the baseline calibration mean prior to regression modeling, following our pre-specified quality-control rule. The updated algorithm reduced mean prediction error by 14.2% (95% CI: 9.8%-18.6%; p < 0.001) on the retrospective validation set, ' },
            { type: 'del', text: 'indicating improved internal accuracy across all hospital settings.' },
            { type: 'add', text: 'indicating improved internal accuracy; however, prospective external validation across independent hospital networks is required before clinical deployment.' },
          ],
          rationale: 'A retrospective internal validation cannot warrant universal clinical claims ("across all hospital settings"). Naming the exact external validation boundary turns vulnerability into scholarly rigor.',
        },
      ],
      whenNot: 'Do NOT force exclusive "we" into routine, standardized reagent-handling sentences inside a Methods section where the specimens or instruments are the narrative focus (for example, "Samples were centrifuged at 3,000 g for 10 min and stored at -80 C"). Similarly, during double-blind peer review, follow journal anonymization rules by avoiding self-identifying phrasing like "In our earlier 2022 paper (Smith et al., 2022)..." and write neutrally ("Prior work [Smith et al., 2022]...") until acceptance.',
    },
    practice: {
      diagnostic: {
        kind: 'choice',
        title: 'Evaluating Authorial Voice & First-Person Usage',
        prompt: 'A two-author team is revising a Methods and Discussion manuscript for an APA-style behavioral science journal. Which sentence uses authorial voice most appropriately?',
        jaPrompt: '2名の共著者による行動科学論文（APAスタイル）の推敲において、著者の声と一人称代名詞の使い方が最も適切な文を選んでください。',
        options: [
          {
            label: 'As humans in the modern era, we are constantly distracted by notifications, so the authors felt it was important to test phone-free study sessions.',
            rationale: 'Combines two flaws explicitly discouraged by APA 7th: vague "editorial we" ("we are constantly distracted") and confusing third-person self-reference ("the authors") paired with emotional phrasing ("felt").',
          },
          {
            label: 'We preregistered a two-sided alpha of 0.05 and excluded four participants whose eye-tracking calibration error exceeded 1.5 degrees; however, we cannot rule out fatigue effects during the final block.',
            rationale: 'Correct. Uses exclusive "we" cleanly to own pre-specified analytical decisions and transparent limitations without emotional fluff or third-person evasion.',
          },
          {
            label: 'It was determined by the current researchers that four noisy participants had to be deleted, which proves objectively that the final dataset is completely free of bias.',
            rationale: 'Uses stiff circumlocution ("It was determined by the current researchers"), hides the numerical exclusion criterion, and makes an impossible claim ("completely free of bias").',
          },
          {
            label: 'I personally was surprised and excited to observe that the study group performed much better than expected.',
            rationale: 'Uses singular "I" for a two-author paper, inserts diary-like emotional narration ("surprised and excited"), and replaces quantitative reporting with vague phrasing ("much better than expected").',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Revising Impersonal Evasion into Accountable Scholarly Prose',
        prompt: 'Rewrite the impersonal, overclaimed instructional draft below into 90-140 words of clear, objective, intellectually humble prose. Use exclusive "we" strategically for analytical judgment calls, keep routine specimen handling concise, replace fuzzy intensifiers with exact figures, and bound the conclusion honestly.',
        jaPrompt: '以下の非人称的かつ誇張された模擬ドラフトを、90〜140語の明晰で説明責任のある学術文に書き換えてください。分析上の判断には排他的 we を用いつつ、曖昧な強調語を具体的な数値へ改め、結論の適用範囲を適切に限定してください。',
        sourceMaterial: '[Instructional Draft - Impersonal & Overclaimed Electrochemistry Note]\n"In today\'s world, we desperately need greener batteries. During our recent lab tests on a new cobalt-free cathode material, it was decided by the authors that four voltage traces should be thrown out because they looked weird after a brief power fluctuation in the room. After testing 12 coin cells over 100 charge-discharge cycles at 25 C, it was observed that capacity retention stayed at 91.4% (SD = 1.8%), compared to 84.1% (SD = 2.3%) for the baseline cathode. These very significant findings prove that the cobalt-free cathode guarantees long-term electric-vehicle durability under all operating conditions."',
        targetWords: '90-140 words',
        criteria: [
          'Eliminates vague editorial "we" ("In today\'s world, we desperately need...") and opens with concrete technical context.',
          'Uses accountable exclusive "we" to state the exact exclusion reason (four traces corrupted by a recorded laboratory power fluctuation) rather than vague "looked weird."',
          'Reports exact comparison metrics (12 coin cells, 100 cycles at 25 C; 91.4% +/- 1.8% vs. 84.1% +/- 2.3%) without misusing "very significant" in the absence of a stated statistical test.',
          'Replaces universal overclaiming ("guarantees... under all operating conditions") with calibrated scope acknowledging untested high-cycle aging and extreme temperatures.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Accountable Exclusive "We" Throughout Analysis',
            text: 'Developing cobalt-free cathodes with durable cycling stability remains a central challenge for sustainable lithium-ion batteries. We evaluated 12 coin cells containing a candidate cobalt-free cathode over 100 charge-discharge cycles at 25 C alongside baseline control cells. Prior to analysis, we excluded four voltage traces corrupted by a documented laboratory power interruption. Across the remaining cells, the cobalt-free cathode maintained higher capacity retention than the baseline material (mean 91.4%, SD = 1.8% vs. 84.1%, SD = 2.3%). These preliminary bench-scale results indicate promising room-temperature cycling stability; however, extended multi-thousand-cycle testing and thermal stress evaluations are needed before assessing suitability for electric-vehicle deployment.',
            whyItWorks: 'Replaces editorial "we" with crisp technical context, owns the data exclusion candidly with a verifiable cause ("documented laboratory power interruption"), strips unverified "very significant," and calibrates the conclusion to 100 room-temperature coin-cell cycles.',
          },
          {
            label: 'Approach B: Hybrid Specimen-Focused Protocol + Active Analytical Ownership (Dethlefsen Model)',
            text: 'Reducing reliance on cobalt without sacrificing cycling durability is critical for next-generation lithium-ion cathodes. Twelve coin cells assembled with a candidate cobalt-free cathode were cycled 100 times at 25 C and compared against baseline control cells. Four voltage traces affected by an equipment power interruption were recorded as instrumentation artifacts; we excluded these traces before calculating performance metrics. The cobalt-free cells retained 91.4% capacity (SD = 1.8%), exceeding the 84.1% retention (SD = 2.3%) of baseline controls. Although these laboratory metrics demonstrate improved short-term retention at ambient temperature, long-term durability under high-rate cycling and variable vehicle temperatures remains to be tested.',
            whyItWorks: 'Follows the exact voice shift modeled in Dethlefsen et al. (2008): uses clean passive voice while the coin cells undergo standardized cycling, then shifts deliberately to exclusive "we" ("we excluded") at the moment of researcher judgment.',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 04: Precision, Collocations & Technical vs. Complicated Prose
  // ===========================================================================
  {
    id: '04',
    partId: 'part-02',
    legacyIds: [],
    title: 'Precision, Collocations & Technical vs. Complicated Prose',
    jaTitle: '語彙の精密さ・コロケーション・専門性と難解さの峻別',
    subtitle: 'Master corpus-grounded academic collocations (AVL/ACL), distinguish essential technical terminology from pretentious jargon, and learn both how to unpack zombie nouns and when Halliday\'s cohesive nominalizations must stay.',
    jaSubtitle: 'AVL・ACLに基づく学術コロケーションと紛らわしい専門語の区別を身につけ、ゾンビ名詞の解体法と同時に、結束機能を持つ正当な名詞化を「あえて残す」判断基準を習得します。',
    guidingQuestion: 'How do expert scholars write highly technical prose without sounding pompous, and when should you KEEP a nominalization instead of deleting it?',
    jaGuidingQuestion: '一流の研究者は専門用語を使いながらなぜ読みやすいのか、そして「名詞化」を解体すべき場合とあえて残すべき場合の境界はどこにあるのでしょうか。',
    estMinutes: 25,
    labKind: 'revision-diff',
    paperIds: ['somhorst-2023'],
    languageFunctionIds: ['fn-01', 'fn-08'],
    videoIds: [],
    pillars: {
      what: 'Lexical precision in scholarship depends on three corpus-verified systems: lemma-and-collocation partnerships (Gardner & Davies\'s 2014 AVL; Ackermann & Chen\'s 2013 ACL), exact semantic boundaries between technical false friends (reproduce vs. replicate; validity vs. reliability; significant vs. substantial), and discriminating between bloated "zombie nouns" (Sword, 2012) and functional cohesive nominalizations (Halliday & Martin, 1993/2003).',
      why: 'Single academic words rarely derail advanced L2 writers on their own; unnatural word partnerships ("make an experiment", "give results") and false-friend conflations ("high validity because Cronbach\'s alpha was 0.91") immediately erode peer credibility. Meanwhile, mechanical anti-nominalization rules destroy scientific concision when applied blindly.',
      how: 'Replace L1 light-verb calques with ACL verb-noun partnerships ("conduct an experiment", "yield estimates", "account for variance"), rescue buried actions from multi-noun cascades, and deliberately preserve nominalizations when they act as cohesive shells ("This depletion..."), domain constructs ("randomization"), or measured variables ("rate of crystallization").',
      whenNot: 'Do NOT simplify indispensable domain terminology ("unitary evolution", "heteromeric complexes") into vague lay paraphrases that break scientific accuracy, and do NOT unpack nominalizations that encapsulate a preceding clause in Topic Position or name an established technical entity.',
    },
    jaSummary: '高度な学術英語でつまずきやすいのは単独の難語ではなく、語と語の自然な結びつき（コロケーション：Ackermann & Chen 2013 の ACL や Gardner & Davies 2014 の AVL）と、reproduce / replicate、validity / reliability といった専門的類義語の混同です。また Sword (2012) が批判する冗長な名詞化（ゾンビ名詞）は動詞へ戻すべきですが、Halliday & Martin (1993) が示す通り、前文を要約して主語に置く結束的名詞化（This depletion...）や定着した専門概念は残すのが適切です。',
    sections: [
      {
        heading: 'From Word Lists to Collocations: AVL, ACL, and Disciplinary Precision',
        body: [
          'Academic vocabulary instruction long centered on Averil Coxhead\'s (2000) Academic Word List (AWL, 570 word families covering ~10% of academic text). More recently, Dee Gardner and Mark Davies (2014) constructed the Academic Vocabulary List (AVL) from the 120-million-word COCA academic corpus (~3,000 lemmas reaching ~14% coverage), preserving part-of-speech distinctions that word families blur. Crucially, Ken Hyland and Polly Tse (2007) proved that even "core" academic words split into field-specific meanings and grammatical preferences: "significant" denotes a statistical test in quantitative science but interpretive importance in literary criticism.',
          'Even more decisive for advanced writers is Kirsten Ackermann and Yu-Hua Chen\'s (2013) Academic Collocation List (ACL), containing 2,468 expert-vetted lexical partnerships extracted from over 25 million words of academic prose. Researchers rarely forget the word "experiment" or "conclusion"; they slip by pairing it with a translated light verb ("make an experiment", "get a conclusion", "give results") instead of the idiomatic partnership ("conduct an experiment", "draw a conclusion", "yield results", "account for variance", "warrant caution").',
          'Precision also requires guarding high-stakes scientific false friends. "Reproduce" (regenerating results from the original data and code) is not "replicate" (collecting new independent data); "reliability" (measurement consistency, such as Cronbach\'s alpha) is not "validity" (measuring the intended construct); "comprise" takes no "of" (the whole comprises the parts; the parts constitute the whole); and data "imply" while analysts "infer."',
        ],
        keyTakeaway: 'Learn academic vocabulary as verb-noun and modifier-noun collocations with field-specific boundaries, never as isolated single-word dictionary equivalents.',
      },
      {
        heading: 'Technical Precision vs. Pretentious Complication',
        body: [
          'Developing scholars often mistake dense, unreadable prose for intellectual sophistication. Yet top peer-reviewed articles distinguish sharply between technical precision (which compresses indispensable scientific meaning) and pretentious complication (which inflates simple actions with Latinate padding).',
          'Consider how Somhorst et al. (2023, Nature Communications, CC BY 4.0) open their quantum thermodynamics abstract: "One of the core questions of quantum physics is how to reconcile the unitary evolution of quantum states, which is information-preserving and time-reversible, with evolution following the second law of thermodynamics, which, in general, is neither." Every technical term ("unitary evolution", "multi-partite quantum state", "maximum-entropy states") does exact physical work, while the surrounding syntax remains crystal clear and immediately glosses key properties ("information-preserving and time-reversible").',
          'Pretentious complication does the exact opposite: phrases such as "utilize a novel methodological framework for the facilitation of the evaluation of" carry zero technical precision that "evaluate ... using a new method" does not already deliver faster and more transparently.',
        ],
        keyTakeaway: 'Keep technical terms that carry exact disciplinary definitions, and strip pretentious Latinate wrappers that inflate ordinary actions.',
      },
      {
        heading: 'Zombie Nouns AND Halliday\'s Three Legitimate Uses of Nominalization',
        body: [
          'Helen Sword (2012, Stylish Academic Writing) coined the vivid label "zombie nouns" for verbs and adjectives converted into abstract nouns (often ending in -tion, -ment, -ance, -ity) that cannibalize finite verbs and drain agency from sentences. Compare "The performance of an optimization of the hyperparameters resulted in the achievement of a substantial improvement in classification accuracy" (18 words, four zombie nouns, five prepositions) with "Optimizing the hyperparameters substantially improved classification accuracy" (7 words, crisp action).',
          'However, automated style checkers make a serious scholarly mistake when they flag every "-tion" noun as an error. Systemic functional linguists M. A. K. Halliday and J. R. Martin (1993/2003, Writing Science) and Joseph Williams and Joseph Bizup (2021) show that grammatical metaphor (nominalization) evolved in science for three essential reasons that you should preserve deliberately:',
          'First, cohesive encapsulation: turning a finite verb from Sentence 1 into a concise nominalized Topic in Sentence 2 ("Ciprofloxacin rapidly depleted one-third of bacterial taxa. This depletion persisted for six months"). Second, established domain constructs ("phosphorylation", "randomization", "stratification") whose unpacked definitions would ruin concision. Third, naming an action or property as a measured variable ("The rate of crystallization depended linearly on supersaturation"). Unpack bloated cascades; keep cohesive and technical nominalizations.',
        ],
        keyTakeaway: 'Dismantle zombie-noun cascades that bury your main verb, but deliberately keep nominalizations that bridge prior sentences, name technical constructs, or represent measured variables.',
      },
    ],
    labData: {
      title: 'Precision, Collocation & Nominalization Triage',
      context: '[Instructional Draft - Machine Learning & Validation Excerpt] Inspect how three progressive edits remove zombie nouns, fix ACL collocations and scientific false friends, and deliberately retain a cohesive nominalization.',
      steps: [
        {
          label: 'Pass 1: Unpack the Zombie-Noun Cascade',
          summary: 'Rescue buried actions ("performance of an optimization", "achievement of an improvement") into clean finite verbs.',
          segments: [
            { type: 'del', text: 'The performance of an optimization of the hyperparameters resulted in the achievement of a substantial improvement in classification accuracy ' },
            { type: 'add', text: 'Optimizing the hyperparameters substantially improved classification accuracy ' },
            { type: 'same', text: '(from 78.4% to 89.2%). Our benchmark dataset is comprised of 14 clinics, and we replicated the authors\' original Python script to give significant speed gains.' },
          ],
          rationale: 'Eliminates four stacked zombie nouns ("performance", "optimization", "achievement", "improvement") and five chaining prepositions, cutting 18 words to 7 while preserving exact meaning.',
        },
        {
          label: 'Pass 2: Repair ACL Collocations & Scientific False Friends',
          summary: 'Fix "is comprised of", distinguish "reproduce" from "replicate", replace light verb "give", and reserve "significant" for tested statistics.',
          segments: [
            { type: 'same', text: 'Optimizing the hyperparameters substantially improved classification accuracy (from 78.4% to 89.2%). Our benchmark dataset ' },
            { type: 'del', text: 'is comprised of 14 clinics, and we replicated the authors\' original Python script to give significant speed gains.' },
            { type: 'add', text: 'comprises 14 clinics; we first reproduced the authors\' baseline outputs using their original Python script before tuning parameters to yield substantial runtime reductions.' },
          ],
          rationale: 'Fixes four high-stakes lexical traps: "comprises" (no "of"), "reproduced" (re-running original code/data vs. collecting new data for replication), ACL collocation "yield reductions", and "substantial" (non-statistical magnitude).',
        },
        {
          label: 'Pass 3: Preserve a Halliday Cohesive Nominalization',
          summary: 'Add a follow-up sentence deliberately keeping "This optimization" to bridge cleanly from Sentence 1 without awkward repetition.',
          segments: [
            { type: 'same', text: 'Optimizing the hyperparameters substantially improved classification accuracy (from 78.4% to 89.2%). ' },
            { type: 'add', text: 'This optimization also reduced inference latency by 40% across all test batches. ' },
            { type: 'same', text: 'Our benchmark dataset comprises 14 clinics; we first reproduced the authors\' baseline outputs using their original Python script before tuning parameters to yield substantial runtime reductions.' },
          ],
          rationale: 'Demonstrates Halliday\'s cohesive encapsulation rule: keeping the nominalization "This optimization" in Topic Position locks Sentence 2 directly onto Sentence 1 concisely.',
        },
      ],
      whenNot: 'Do NOT mechanically convert every "-tion" or "-ment" word back into a verb clause. Deleting cohesive bridges ("This attenuation", "This discrepancy"), recognized technical concepts ("hyperparameter optimization", "randomization"), or measured quantities ("crystallization rate") produces wordy, amateurish prose that slows specialist readers down.',
    },
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Audit High-Stakes Scientific False Friends & Collocations',
        prompt: 'Read the instructional psychology Methods excerpt below and identify the most severe conceptual-lexical error that would immediately concern a methodological reviewer.',
        jaPrompt: '以下の心理学Methods（模擬抜粋）を読み、方法論の査読者が直ちに問題視する最も重大な概念的・語彙的誤りを選んでください。',
        passage: '[Instructional Draft] "We made an online survey experiment whose sample is comprised of 210 adults. Because Cronbach\'s alpha reached 0.91 across the 12 items, our questionnaire demonstrated high construct validity."',
        options: [
          {
            label: 'Conflating internal-consistency reliability (Cronbach\'s alpha) with construct validity',
            flawType: 'Conceptual False Friend',
            rationale: 'Correct. Cronbach\'s alpha measures internal-consistency reliability (whether items co-vary consistently), NOT construct validity (whether the scale actually measures the intended psychological construct). Although "made an experiment" and "is comprised of" are also non-idiomatic, equating alpha with validity is a direct methodological error.',
          },
          {
            label: 'Using the noun "questionnaire" instead of the broader term "instrument"',
            flawType: 'Stylistic Non-Error',
            rationale: 'Incorrect. "Questionnaire" is completely accurate and standard in survey research; changing it to "instrument" is optional.',
          },
          {
            label: 'Using the past tense verb "reached" to report a psychometric statistic',
            flawType: 'Tense Misdiagnosis',
            rationale: 'Incorrect. Simple Past is standard when reporting sample-specific psychometric values obtained in your cohort.',
          },
          {
            label: 'Using a numerical sample size ("210 adults") without spelling it out in words',
            flawType: 'Formatting Misdiagnosis',
            rationale: 'Incorrect. APA 7th and scientific style guides use numerals for numbers 10 and above ("210 adults").',
          },
        ],
        correctIndex: 0,
      },
      writingTask: {
        title: 'Strip Jargon & Fix Collocations While Keeping One Cohesive Nominalization',
        prompt: 'Revise the bloated, calque-heavy instructional draft below into 70-110 words of crisp, technically precise academic prose. Unpack zombie-noun cascades, fix ACL collocations and scientific false friends ("affect/effect", "significant", "make a measurement", "is comprised of"), and deliberately preserve at least one legitimate cohesive or technical nominalization.',
        jaPrompt: '以下の冗長で直訳的コロケーションを含む模擬ドラフトを、70〜110語の精密な学術英語に推敲してください。ゾンビ名詞の連鎖を解体し、affect/effect や significant などの誤用を修正したうえで、結束機能や専門概念を担う正当な名詞化を最低1つは意図的に残してください。',
        sourceMaterial: '[Instructional Draft - Optical Sensor Calibration]\n"The execution of the calibration of our optical array was undertaken for the facilitation of the reduction of background drift. We made a measurement of fluorescence intensity across five temperature steps using a sensor panel that is comprised of 32 photodiodes. Temperature strongly effected baseline signal stability, producing a significant 22% affect on readout variance (no statistical hypothesis test was conducted on this calibration check). The minimization of thermal drift enabled the detection of trace analytes at nanomolar concentrations."',
        targetWords: '70-110 words',
        criteria: [
          'Unpacks the opening zombie-noun cascade ("execution of the calibration... for the facilitation of the reduction") into clean active verbs.',
          'Repairs all collocation and false-friend traps: "measured" (not "made a measurement"), "comprises" or "consists of" (not "is comprised of"), "affected" (verb) and "effect" (noun), and "substantial" (not untested "significant").',
          'Retains concise technical precision ("32 photodiodes", "fluorescence intensity", "nanomolar concentrations") without dumbing down domain terms.',
          'Deliberately preserves at least one legitimate cohesive or technical nominalization (such as "This calibration" or "Thermal drift minimization") to maintain smooth Topic-Position flow.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Active-Verb Unpacking + Cohesive Shell Nominalization',
            text: 'We calibrated the optical array to reduce background drift, measuring fluorescence intensity across five temperature steps on a panel comprising 32 photodiodes. Temperature strongly affected baseline signal stability, exerting a substantial 22% effect on readout variance. Compensating for this thermal drift enabled reliable detection of trace analytes at nanomolar concentrations.',
            whyItWorks: 'Cuts 91 bloated words to 51 razor-sharp words while fixing every false friend ("comprising", "affected", "substantial", "effect"), deploying strong ACL verbs ("exerting an effect"), and preserving the Halliday cohesive shell ("this thermal drift") to anchor the closing result.',
          },
          {
            label: 'Approach B: Measured-Variable Framing Preserving Domain Nominalizations',
            text: 'To suppress background drift in a 32-photodiode optical array, we performed a five-step thermal calibration of fluorescence intensity. Across the tested temperature range, ambient heating strongly affected baseline stability and produced a substantial 22% increase in readout variance. This calibration corrected the temperature-dependent offset, enabling trace-analyte detection at nanomolar concentrations.',
            whyItWorks: 'Shows an equally valid scholarly structure: preserves established technical nominalizations ("thermal calibration", "trace-analyte detection") and uses "This calibration" as an explicit cohesive bridge into the final capability claim.',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 05: High-Stakes Academic Grammar for Non-Native Scholars
  // ===========================================================================
  {
    id: '05',
    partId: 'part-02',
    legacyIds: [],
    title: 'High-Stakes Academic Grammar for Non-Native Scholars',
    jaTitle: 'ノンネイティブ研究者のための重要学術文法システム',
    subtitle: 'Master the five grammar systems that cause the most manuscript-level friction for East Asian scholars: articles, academic prepositions, long-distance agreement, IMRaD tense logic, and high-load punctuation.',
    jaSubtitle: '日本語・東アジア圏の研究者が論文執筆で最もつまずく5領域（冠詞判断ツリー・学術前置詞・長距離主語動詞一致・IMRaD時制ロジック・厳密な句読点）を体系的に攻略します。',
    guidingQuestion: 'How can one missing article, one misplaced comma around "which," or one tense slip unintentionally alter the scientific meaning of your inclusion criteria or findings?',
    jaGuidingQuestion: 'たった1つの冠詞の誤り、which の前のカンマの有無、あるいは時制の揺れが、なぜ研究の組入基準や結果の科学的意味まで変えてしまうのでしょうか。',
    estMinutes: 35,
    labKind: 'grammar-lab',
    paperIds: ['kamat-2022'],
    languageFunctionIds: ['fn-02', 'fn-08'],
    videoIds: [],
    pillars: {
      what: 'Five interlocking micro-grammatical systems carry heavy epistemic meaning in English research prose: the 4-step Article Decision Tree (definiteness vs. specificity and mass nouns), academic preposition collocations, long-distance subject-verb agreement across compressed noun phrases, IMRaD rhetorical tense logic, and precision punctuation (semicolons, colons, restrictive "that" vs. nonrestrictive ", which", and compound hyphens).',
      why: 'SLA research on Japanese, Korean, and Chinese academic writers (Ionin, Ko, & Wexler, 2004; Butler, 2002; Master, 1997, 2002) shows that L1 transfer causes systematic errors that go far beyond surface polish: misusing ", which" can falsify a clinical exclusion rule, confusing "result in" with "result from" reverses cause and effect, and tense drift blurs study-bound data with established law.',
      how: 'Apply the 4-Step Article Tree to every noun phrase, locate the true grammatical head noun before choosing singular/plural verbs, select Simple Present / Simple Past / Present Perfect by epistemic status rather than clock time alone, and verify every semicolon, colon, restrictive clause, and compound hyphen systematically.',
      whenNot: 'Do NOT memorize brittle surface bans like "never put the before uncountable nouns" (post-modified mass nouns like "the evidence reported by Tanaka et al." REQUIRE "the") or "never mix past and present in one sentence" (Results/Discussion sentences routinely shift from Simple Past data to Simple Present general inference).',
    },
    jaSummary: '冠詞を持たない日本語母語話者は、聞き手にとって未知でも書き手が特定の対象を思い浮かべている場合に誤って the を使う「特定性・定性の揺れ（Fluctuation Hypothesis: Ionin et al., 2004）」を起こしがちです。本レッスンでは4段階の冠詞判定ツリー、原因と結果を逆転させない前置詞、圧縮名詞句を越えた主語動詞一致、認識論的ステータスに応じたIMRaD時制設計、そして意味を変えてしまう制限用法 that と非制限用法 , which の使い分けを実践的に定着させます。',
    sections: [
      {
        heading: 'The Article System & Fluctuation Hypothesis for East Asian Scholars',
        body: [
          'Because Japanese, Korean, and Mandarin do not encode obligatory articles, learners face two subtle traps documented in second-language acquisition research. First, Ionin, Ko, and Wexler\'s (2004) Fluctuation Hypothesis shows that speakers of article-less L1s systematically confuse speaker specificity with reader definiteness. Because you intimately know the biosensor you spent two years building, it feels specific, tempting you to write "We developed the novel biosensor." Yet on first mention, the reader cannot uniquely identify it, so English demands indefinite "a" ("We developed a novel biosensor"). Only on second mention does it shift to "The biosensor" (Master, 1997, 2002).',
          'Second, Butler (2002) demonstrated that Japanese learners often pluralize strictly uncountable scientific mass nouns. Words such as evidence, research, information, equipment, software, hardware, literature (published scholarship), feedback, progress, and funding never take "an" or plural "-s" (*an evidence, *researches, *equipments). Note that "data" is traditionally plural in APA 7th, Nature, and biomedical journals ("these data show") though treated as singular mass in parts of CS; choose journal convention and stay 100% consistent. Dual-behavior nouns shift meaning by countability ("further analysis" [process] vs. "three regression analyses" [discrete tests]).',
          'Run Artico\'s 4-Step Article Decision Tree whenever auditing a noun: (1) Singular countable? It cannot stand bare; add a/an, the, or a determiner. (2) Uniquely identifiable to the reader right now (prior mention, immediate post-modification like "the rate of diffusion", unique shared object like "the cerebral cortex", or ordinal/superlative)? Use "the". (3) First-mention single member of a class? Use "a/an". (4) Generic plural or generic uncountable mass noun? Use zero article ("Antibiotics disrupt gut microbial diversity").',
        ],
        keyTakeaway: 'Choose "a/an" versus "the" from the reader\'s current ability to identify the referent, never from whether you personally know which specimen or device you used.',
      },
      {
        heading: 'Prepositions, Long-Distance Agreement & IMRaD Rhetorical Tense',
        body: [
          'Postpositions do not map one-to-one onto English prepositions. Memorize zero-preposition transitive verbs that frequently attract redundant prepositions: discuss (NOT *discuss about), investigate (NOT *investigate into), emphasize (NOT *emphasize on), comprise (NOT *comprise of), and affect (verb: "affects solubility" vs. noun: "has an effect on solubility"). Watch causal direction and numerical precision closely: "result in" introduces an effect while "result from" introduces a cause; "increase in [variable]", "increase of [magnitude noun]", and "increased by [verb amount]"; and analytical comparisons take "compared with" rather than figurative "compared to."',
          'Because academic English compresses multiple prepositional phrases inside subject noun phrases (Biber & Gray, 2010), intervening plural nouns routinely hijack verb agreement. Strip out prepositional modifiers to isolate the grammatical head: "The concentration [singular head] of pro-inflammatory cytokines in serum samples collected from elderly patients was [NOT were] elevated." Guard quantifier traps as well: "A number of studies have shown" (plural) vs. "The number of studies has increased" (singular); "Each of the five replicates was..."; and additive phrases ("together with", "as well as") never turn a singular subject plural.',
          'Following Oster (1981), Malcolm (1987), and Swales & Feak (2012), verb tense across IMRaD encodes epistemic status rather than simple chronology. Use Simple Present for established knowledge, enduring laws, and figure/table pointers ("Table 1 summarizes...", "Platinum is an important material...", Kamat et al., 2022, Communications Chemistry, CC BY 4.0); Simple Past for completed study-bound procedures and cohort measurements ("We prepared 0.1 M electrolyte solutions...", Kamat et al., 2022); and Present Perfect for cumulative research history extending into a current gap ("Several methods have been recently developed...", Jin et al., 2021). Mixing Past and Present inside one sentence is completely proper when moving from cohort data to general implication.',
        ],
        keyTakeaway: 'Isolate the true head noun across compressed phrases for agreement, verify causal prepositions, and let epistemic status (general truth vs. study-bound event vs. research history) govern tense.',
      },
      {
        heading: 'High-Load Academic Punctuation: Meaning, Not Decoration',
        body: [
          'In scholarly prose, punctuation carries logical and experimental meaning. A semicolon (;) joins two closely related independent clauses without a coordinating conjunction, prevents the classic ", however," comma splice ("...decreased; however, diversity remained..."), and separates list items that already contain internal commas ("Kyoto, Japan; Basel, Switzerland; and Boston, USA"). A colon (:) must follow a grammatically complete independent clause to announce an explanation, definition, or list ("The model included three predictors: age, sex, and BMI") and must NEVER sever a verb or preposition from its object (*"The predictors included: age, sex, and BMI").',
          'In General American academic English, confusing restrictive "that" (no commas) with nonrestrictive ", which" (paired commas) can literally falsify a study\'s inclusion criteria. "The trials that lacked double-blinding were excluded" means ONLY the unblinded subset was excluded while blinded trials remained. Adding commas ("The trials, which lacked double-blinding, were excluded") states that ALL of the trials lacked double-blinding and every trial was thrown out!',
          'Finally, hyphenate multi-word compound modifiers placed BEFORE a noun so readers parse the unit instantaneously ("high-resolution microscopy", "dose-dependent inhibition", "six-month follow-up"), generally omit the hyphen after a linking verb ("The inhibition was dose dependent"), and NEVER hyphenate "-ly" adverbs modifying an adjective or participle ("statistically significant difference", "rapidly dividing cells", NOT "statistically-significant").',
        ],
        keyTakeaway: 'Treat punctuation as syntactic precision engineering: semicolons stop comma splices, colons require complete lead-in clauses, and restrictive "that" vs. nonrestrictive ", which" controls who belongs in your dataset.',
      },
    ],
    labData: {
      title: 'Five-System L2 Academic Grammar Explorer',
      intro: 'Inspect each high-stakes grammar system, compare authentic L2 error patterns against publication-ready repairs, and review the exact boundary exception.',
      topics: [
        {
          id: 'articles',
          title: '1. 4-Step Article Tree & Uncountable Nouns',
          rule: 'Follow the 4-step decision sequence from the READER\'S perspective (not speaker specificity) and verify scientific mass nouns (evidence, research, equipment, information, software, literature, data).',
          decisionSteps: [
            'Is the noun singular countable? It cannot stand bare: it must take a/an, the, or another determiner (this, each, our).',
            'Can the READER uniquely identify the exact referent right now (prior mention, immediate post-modification like "the rate of diffusion", unique shared object, or ordinal/superlative)? -> Use "the".',
            'Is it a first-mention single member of a class (even if you, the writer, know which specific biosensor or cohort you built)? -> Use "a/an".',
            'Is it a plural countable noun or uncountable mass noun used generically? -> Use zero article ("Evidence suggests...").',
          ],
          examples: [
            {
              flawed: 'In this study, we developed the novel biosensor to detect trace arsenic.',
              fixed: 'In this study, we developed a novel biosensor to detect trace arsenic. The biosensor achieved a 2 nM detection limit.',
              why: 'Fluctuation Hypothesis fix (Ionin et al., 2004): the writer knows which biosensor they built, but the reader has never heard of it yet -> "a" on first mention, "The" on second mention.',
            },
            {
              flawed: 'Recent researches provided the strong evidence that sleep loss impairs the cognitive performance using a specialized equipments.',
              fixed: 'Recent studies have provided strong evidence that sleep loss impairs cognitive performance, measured with specialized equipment.',
              why: '"Research", "evidence", "performance", and "equipment" are uncountable mass nouns taking zero article in generic use and never plural "-s".',
            },
            {
              flawed: 'Figure 2 shows result from first replicate.',
              fixed: 'Figure 2 shows the result from the first replicate.',
              why: 'Singular countable nouns ("result", "replicate") cannot stand bare; post-modification ("from the first replicate") and the ordinal ("first") make both uniquely identifiable -> "the".',
            },
          ],
          exception: 'Uncountable mass nouns DO take "the" the instant they are uniquely restricted by a post-modifying phrase or prior mention: "The evidence reported by Kamat et al. (2022) confirms anion-specific adsorption on platinum."',
        },
        {
          id: 'prepositions',
          title: '2. Academic Prepositions & Transitive Verbs',
          rule: 'Drop redundant prepositions after transitive verbs (discuss, investigate, emphasize, comprise, affect), align causal prepositions (result in = effect; result from = cause), and distinguish increase in / of / by.',
          examples: [
            {
              flawed: 'We discussed about why hypoxia was different compared to controls, resulting from impaired synaptic plasticity.',
              fixed: 'We discussed why gene expression under hypoxia differed from that of controls, resulting in impaired synaptic plasticity.',
              why: '"Discuss" takes a direct object (no "about"); analytical difference takes "from"; and because impaired plasticity is the CONSEQUENCE (not the cause), causal direction demands "resulting in."',
            },
            {
              flawed: 'Adding perchloric acid caused an increase of catalytic activity by 35% compared to sulfuric acid.',
              fixed: 'Adding perchloric acid caused an increase in catalytic activity of 35% compared with sulfuric acid.',
              why: 'Use "increase in [the variable]", "increase of [noun magnitude]", and "compared with" for quantitative side-by-side scientific comparison.',
            },
            {
              flawed: 'We investigated into how salinity emphasizes on enzymatic stability.',
              fixed: 'We investigated how salinity affects enzymatic stability.',
              why: 'Both "investigate" and "affect" are direct transitive verbs requiring zero preposition; "emphasize" also takes no "on."',
            },
          ],
          exception: 'When the scientific relationship genuinely runs in the opposite causal direction (impaired plasticity causing gene-expression shifts), "resulting from" is mandatory. Always audit physical causality, not just word pairing.',
        },
        {
          id: 'sva',
          title: '3. Long-Distance Subject-Verb Agreement',
          rule: 'Strip out all prepositional phrases and parenthetical additives ("together with", "as well as") to match the verb strictly to the grammatical head noun.',
          examples: [
            {
              flawed: 'The concentration of pro-inflammatory cytokines in serum samples from elderly patients were elevated.',
              fixed: 'The concentration of pro-inflammatory cytokines in serum samples from elderly patients was elevated.',
              why: 'The head noun is singular "concentration" (not the intervening plural nouns "cytokines", "samples", or "patients"), requiring singular "was."',
            },
            {
              flawed: 'The number of single-cell datasets have grown rapidly, whereas a number of legacy pipelines fails to scale.',
              fixed: 'The number of single-cell datasets has grown rapidly, whereas a number of legacy pipelines fail to scale.',
              why: '"The number of" refers to a single numerical count (singular verb "has"); "A number of" means "several" (plural verb "fail").',
            },
            {
              flawed: 'Temperature, together with salinity and pH, govern enzymatic activity in estuarine sediments.',
              fixed: 'Temperature, together with salinity and pH, governs enzymatic activity in estuarine sediments.',
              why: 'Parenthetical additives ("together with", "along with", "as well as") do NOT create a compound plural subject; the verb agrees with singular "Temperature."',
            },
          ],
          exception: 'With correlative pairs ("Neither X nor Y", "Either X or Y"), the verb agrees with the NEARER subject: "Neither the baseline covariates nor the treatment arm was significant" vs. "Neither the treatment arm nor the baseline covariates were significant."',
        },
        {
          id: 'tense',
          title: '4. IMRaD Rhetorical Tense Logic',
          rule: 'Select verb tense by epistemic status and rhetorical generality across IMRaD rather than simple clock time.',
          decisionSteps: [
            'Simple Present: established general knowledge, physical laws, enduring properties, figure/table signposts ("Table 1 summarizes..."), and general Discussion interpretations.',
            'Simple Past: completed Methods procedures, cohort-specific Results measurements, and author-prominent citations of discrete past experiments.',
            'Present Perfect: cumulative research trends extending from the past into the present and unresolved research gaps ("Few studies have examined...").',
          ],
          examples: [
            {
              flawed: 'Figure 3 showed that serum cortisol drops sharply after training in our 40 participants.',
              fixed: 'Figure 3 shows that serum cortisol dropped sharply after training in our 40 participants.',
              why: 'The figure remains permanently on the page (Simple Present "shows"), while the cohort\'s measured response occurred in a bounded past experiment (Simple Past "dropped").',
            },
            {
              flawed: 'Over the past decade, several groups developed tools for single-cell signaling, yet few studies examined heteromeric complexes.',
              fixed: 'Over the past decade, several groups have developed tools for single-cell signaling, yet few studies have examined heteromeric complexes.',
              why: 'Present Perfect signals an active research trajectory and an unresolved gap extending right up to the present manuscript.',
            },
            {
              flawed: 'Antibiotic treatment reduced microbial richness by 30%, which suggested that fluoroquinolones disrupted community stability in general.',
              fixed: 'Antibiotic treatment reduced microbial richness by 30%, which suggests that fluoroquinolones disrupt community stability.',
              why: 'Within-sentence epistemic shift: Simple Past ("reduced") marks our specific sample outcome; Simple Present ("suggests", "disrupt") marks the ongoing general biological inference.',
            },
          ],
          exception: 'In author-prominent historical citations of one completed study ("Kamat et al. [2022] prepared 0.1 M electrolyte solutions"), Simple Past is preferred over Present Perfect because the focus is a discrete completed past procedure.',
        },
        {
          id: 'punctuation',
          title: '5. Semicolons, Colons, "That" vs. ", Which", & Hyphens',
          rule: 'Use "; however," between independent clauses; place ":" only after a complete clause; use restrictive "that" (no comma) to define a subset vs. nonrestrictive ", which" (paired commas) for parenthetical facts; hyphenate pre-nominal compounds but never "-ly" adverbs.',
          examples: [
            {
              flawed: 'Mean latency decreased, however, error rates rose in the high-load block.',
              fixed: 'Mean latency decreased; however, error rates rose in the high-load block.',
              why: 'Joining two independent clauses with ", however," creates a comma splice; a semicolon (or period) is mandatory before conjunctive adverbs.',
            },
            {
              flawed: 'The regression model included: age, baseline BMI, and smoking status.',
              fixed: 'The regression model included three covariates: age, baseline BMI, and smoking status.',
              why: 'Never split a verb ("included") from its direct object with a colon. Complete the lead-in clause ("three covariates") or remove the colon.',
            },
            {
              flawed: 'The clinical trials, which lacked double-blinding, were excluded from the meta-analysis.',
              fixed: 'The clinical trials that lacked double-blinding were excluded from the meta-analysis.',
              why: 'With paired commas (", which...,"), the sentence claims ALL trials lacked double-blinding and all were excluded! Restrictive "that" without commas excludes only the unblinded subset.',
            },
            {
              flawed: 'We observed a statistically-significant difference using high resolution imaging on a rapidly-converging solver.',
              fixed: 'We observed a statistically significant difference using high-resolution imaging on a rapidly converging solver.',
              why: 'Hyphenate pre-nominal compound modifiers ("high-resolution imaging") so readers parse them as one unit, but NEVER hyphenate "-ly" adverbs ("statistically significant", "rapidly converging").',
            },
          ],
          exception: 'Keep paired commas around ", which" or ", who" ONLY when the clause truly describes the ENTIRE already-defined group (for example, "All 30 participants, who were recruited from a single clinic, completed follow-up"), and drop compound hyphens after a linking verb ("The imaging was high resolution").',
        },
      ],
    },
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Catch the Inclusion-Altering Grammar & Punctuation Error',
        prompt: 'Inspect the instructional Results sentence below. Besides a tense slip and comma splice, one punctuation error actually FALSIFIES the scientific meaning of the study cohort. Identify that critical error.',
        jaPrompt: '以下の模擬Results文には時制の揺れとカンマ・スプライスに加え、研究対象コホートの科学的意味そのものを誤って変えてしまう句読点の誤りが含まれています。最も重大な誤りを選んでください。',
        passage: '[Instructional Draft] "Figure 3 showed that serum cortisol drops sharply after mindfulness training, however, the participants, who reported high baseline anxiety, exhibit no change."',
        options: [
          {
            label: 'The paired commas around ", who reported high baseline anxiety," turn a subgroup filter into a claim that EVERY participant had high baseline anxiety',
            flawType: 'Restrictive vs. Nonrestrictive Clause Error',
            rationale: 'Correct. Removing those paired commas makes the relative clause restrictive ("the participants who reported high baseline anxiety"), accurately isolating only the high-anxiety subgroup rather than contradicting the first half of the sentence. (The full repair also fixes "Figure 3 shows", "dropped", "; however,", and "exhibited".)',
          },
          {
            label: 'The word "sharply" is an "-ly" adverb that requires a hyphen before "after"',
            flawType: 'False Hyphenation Rule',
            rationale: 'Incorrect. "-ly" adverbs are never hyphenated, and "after" begins a prepositional phrase rather than forming a compound pre-nominal modifier.',
          },
          {
            label: '"Serum cortisol" is a singular countable noun that requires the indefinite article "a"',
            flawType: 'Mass Noun Misclassification',
            rationale: 'Incorrect. "Serum cortisol" is an uncountable biochemical substance taking zero article in generic measurement contexts.',
          },
          {
            label: '"Figure 3" must take Simple Past "showed" because the experiment is already finished',
            flawType: 'IMRaD Tense Misconception',
            rationale: 'Incorrect. Figures and tables remain permanently present for the reader, so IMRaD convention uses Simple Present ("Figure 3 shows").',
          },
        ],
        correctIndex: 0,
      },
      writingTask: {
        title: 'Five-System Copyedit of an L2 Electrochemistry Draft',
        prompt: 'Edit the 105-word instructional L2 draft below to repair all planted errors across articles, uncountable nouns, prepositions, long-distance subject-verb agreement, IMRaD tense logic, and punctuation (semicolons, colons, restrictive "that", and compound hyphens). Keep every technical measurement intact.',
        jaPrompt: '以下の模擬ドラフト（105語）に含まれる冠詞・不可算名詞・前置詞・長距離一致・IMRaD時制・句読点（セミコロン、コロン、that/which、ハイフン）の誤りをすべて修正してください。専門数値はそのまま保持してください。',
        sourceMaterial: '[Instructional L2 Draft - Electrocatalysis Note]\n"Recent researches provided the strong evidence that acid anions affect on platinum electrocatalysis. In our experiment, we developed the novel flow cell using a specialized equipments and tested three electrolytes: perchloric, nitric, and sulfuric acid. We discussed about why the stability of platinum nanoparticles in acidic electrolytes were significantly different compared to neutral buffers, however, Table 2 showed a statistically-significant decline only in the electrodes, which exceeded 500 cycles. The number of active sites have decreased by 18% during long term testing, resulting from reduced catalytic turnover."',
        targetWords: '90-125 words',
        criteria: [
          'Fixes article and mass-noun traps ("Recent studies have provided strong evidence", "a novel flow cell", "specialized equipment").',
          'Fixes prepositions and causal direction ("affect platinum", "discussed why", "different from", and "resulting in reduced catalytic turnover").',
          'Fixes long-distance SVA ("the stability... was") and quantifier agreement ("The number of active sites decreased" or "has decreased").',
          'Aligns IMRaD tense ("Table 2 shows", past for cohort findings), repairs the comma splice ("; however,"), switches ", which exceeded 500 cycles" to restrictive "that exceeded 500 cycles", removes the "-ly" hyphen ("statistically significant"), and hyphenates "long-term testing."',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Conservative Copyedit Preserving Original Sentence Structure',
            text: 'Recent studies have provided strong evidence that acid anions affect platinum electrocatalysis. In our experiment, we developed a novel flow cell using specialized equipment and tested three electrolytes: perchloric, nitric, and sulfuric acid. We discussed why the stability of platinum nanoparticles in acidic electrolytes differed significantly from that in neutral buffers; however, Table 2 shows a statistically significant decline only in the electrodes that exceeded 500 cycles. The number of active sites decreased by 18% during long-term testing, resulting in reduced catalytic turnover.',
            whyItWorks: 'Repairs every grammatical defect cleanly without altering the author\'s sequence: fixes Fluctuation Hypothesis ("a novel flow cell"), mass nouns, transitive verbs, SVA head noun ("stability... differed"), restrictive "that", "; however,", "statistically significant", "long-term", and causal "resulting in."',
          },
          {
            label: 'Approach B: Tightened Synthesis with Explicit Past-to-Present Epistemic Shift',
            text: 'Recent research has provided strong evidence that acid anions modulate platinum electrocatalysis. Using specialized equipment, we built a novel flow cell to evaluate platinum nanoparticle stability across three acidic electrolytes: perchloric, nitric, and sulfuric acid. Although nanoparticle stability in acidic media differed significantly from that in neutral buffers, Table 2 shows a statistically significant decline only among electrodes that exceeded 500 cycles. Across long-term testing, the number of active sites fell by 18%, resulting in lower catalytic turnover; this finding suggests that anion-specific degradation accelerates beyond 500 operational cycles.',
            whyItWorks: 'Combines flawless five-system grammar with tighter subordination ("Although...") and demonstrates an intentional Past-to-Present IMRaD epistemic shift in the closing clause ("fell... suggests... accelerates").',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 06: Active vs. Passive Voice, Concision & Ambiguity Repair
  // ===========================================================================
  {
    id: '06',
    partId: 'part-02',
    legacyIds: [],
    title: 'Active vs. Passive Voice, Concision & Ambiguity Repair',
    jaTitle: '能動態と受動態の戦略的選択・簡潔性・曖昧性の解消',
    subtitle: 'Cut syntactic clutter, rescue weak verbs, repair parallelism and dangling modifiers, and deploy passive voice deliberately in the four exact situations where it outperforms active voice.',
    jaSubtitle: 'Kristin Sainaniの簡潔化原則と並列構造・懸垂修飾語の修正法を学びつつ、受動態が能動態に勝る4つの正当な戦略的場面（Methodsやトピック位置の維持）を正確に使い分けます。',
    guidingQuestion: 'If active voice is shorter and clearer, why do top PLOS Biology and Nature papers still switch deliberately into passive voice in specific Methods and Results sentences?',
    jaGuidingQuestion: '能動態の方が短く明快であるにもかかわらず、なぜ PLOS Biology や Nature の一流論文は特定の Methods や Results の文で意図的に受動態へ切り替えるのでしょうか。',
    estMinutes: 25,
    labKind: 'revision-diff',
    paperIds: ['dethlefsen-2008'],
    languageFunctionIds: ['fn-07', 'fn-08'],
    videoIds: ['vid-sainani-05'],
    pillars: {
      what: 'Sentence-level clarity pairs ruthless concision (cutting throat-clearing openers, wordy prepositional bridges, and weak expletives; Sainani, Stanford), grammatical symmetry (parallelism and controlled branching; Williams & Bizup, 2021), and ambiguity elimination (dangling modifiers, squinting modifiers, broad-reference "which", and strict "respectively" alignment) with a principled rubric for active vs. passive voice.',
      why: 'Bloated phrases waste working memory without adding nuance, while passive-induced dangling modifiers ("After incubating at 37 C, we harvested the cells") create unintentionally absurd literal claims. Yet blindly obeying "never use passive voice" damages Topic-Position cohesion and makes Methods sections read like repetitive technician diaries.',
      how: 'Default to active voice with concrete characters as subjects and decisive actions as finite verbs; audit every introductory participial or infinitive phrase against the first subject of the main clause; align coordinate series into matching grammatical forms; and reserve passive voice for its four exact strategic functions.',
      whenNot: 'Do NOT eliminate passive voice when (1) keeping Old Information in Topic Position while pushing the New Agent into Stress Position, (2) narrating standardized specimen handling in Methods, (3) the agent is unknown or irrelevant, or (4) maintaining a uniform Topic String across a paragraph. Also do NOT force flat coordinate parallelism when one item is actually a causal condition of the others.',
    },
    jaSummary: 'Kristin Sainani（スタンフォード大学）や Williams & Bizup が説く通り、前置き表現（It is important to note that...）や冗長な接続句（due to the fact that -> because）を削り、動詞に本来の動作を戻すことで英文は劇的に明晰になります。また受動態は懸垂修飾語（dangling modifier）の最大の原因になりますが、受動態全面禁止も誤りです。旧情報をトピック位置に保つ場合や、Dethlefsen et al. (2008) のように試料処理を主役にする Methods では戦略的受動態が最も有効です。',
    sections: [
      {
        heading: 'Cutting Clutter & Controlling Sentence Sprawl (Sainani & Williams)',
        body: [
          'Academic writers frequently accumulate syntactic fat because long sentences feel superficially scholarly. Kristin Sainani (Stanford Writing in the Sciences) and the Duke Scientific Writing Resource identify five high-yield clutter families to prune systematically: throat-clearing openers ("It is important to note that..." -> delete), wordy prepositional bridges ("due to the fact that" -> "because"; "in order to" -> "to"; "in the event that" -> "if"), empty framing ("a total of 42 patients" -> "42 patients"; "the presence of" -> delete), redundant pairs ("completely eliminate", "past history", "brief summary"), and weak expletives ("There is evidence to suggest that..." -> "Evidence suggests that...").',
          'Cutting clutter does not mean turning every sentence into a choppy ten-word stub. As Williams and Bizup (2021, Lesson 10) explain, long sentences remain graceful when they arrive quickly at the main Subject and finite Verb and then branch cleanly through coordinated parallel clauses or summative modifiers (packaging a clause into a summary noun after a comma: "...reduced variance by 40%, an improvement that enabled real-time decoding").',
          'Parallelism is the engine of readable multi-part sentences. Coordinate elements linked by "and", "or", "but", or "not only... but also" must share the same grammatical shape. Changing "The sensor detects compounds, is capable of operating at ambient temperature, and there is also real-time transmission of alerts" into "The sensor detects compounds, operates at ambient temperature, and transmits alerts in real time" removes 12 dead words while allowing readers to parse all three capabilities effortlessly.',
        ],
        keyTakeaway: 'Long sentences fail from sprawl and deadweight fillers, not length; pair fast Subject-Verb arrival with strict grammatical parallelism and zero throat-clearing.',
      },
      {
        heading: 'Repairing Dangling Modifiers and Syntactic Ambiguity',
        body: [
          'An introductory participial or infinitive phrase ("Using cryo-EM, ...", "To test this hypothesis, ...", "After incubating for 24 h, ...") grammatically attaches to the very first subject of the main clause. Agentless passive voice is the number-one creator of scientific dangling modifiers: writing "Using a 3-Tesla MRI scanner, cortical thickness was measured" literally states that cortical thickness operated the MRI scanner! Even active voice can dangle when the biological step is compressed carelessly: "After incubating at 37 C for 24 h, we harvested the cells" places the researchers inside the 37 C incubator.',
          'Three other subtle ambiguities routinely slip through copyediting. Squinting modifiers sit between two verbs so readers cannot tell which verb they modify ("Participants who exercised frequently reported lower fatigue": exercised frequently, or frequently reported?). Broad-reference "which" or unattended "this" leaves the antecedent blurry ("Sample evaporation altered solute concentration, which complicated calibration" -> "...altered solute concentration, a shift that complicated calibration").',
          'Finally, enforce the Duke Scientific Writing Resource rule for "respectively": deploy it strictly to map two explicit, ordered parallel sets of equal length ("Catalysts A and B yielded 12% and 19% recovery, respectively"), never as a vague synonym for "individually" or "separately."',
        ],
        keyTakeaway: 'Audit every introductory modifier against the main-clause subject, anchor broad "which/this" with a summative noun, and restrict "respectively" to exact ordered parallel pairs.',
      },
      {
        heading: 'The Four Legitimate Strategic Uses of Passive Voice',
        body: [
          'Dogmatic "never use passive voice" advice is just as harmful as the old "always use passive voice" taboo. Both Sainani and the Duke Scientific Writing Resource teach an exact decision rubric: default to active voice for clarity and explicit agency, but choose passive voice deliberately in four specific situations.',
          'First, Topic-Position / Given-to-New cohesion: when the recipient of an action is Old Information from the prior sentence and the agent is New Information belonging in the Stress Position ("Macrophages secrete cytokine IL-10. IL-10 is subsequently bound by surface receptors on neighboring T cells"). Second, standardized Methods protocols where specimens or reagents are the coherent characters, preventing monotonous "We centrifuged... We pipetted... We froze..." repetition. Third, when the agent is unknown, generic, or mechanistically irrelevant ("Approximately 1.8 million new cases are diagnosed annually"). Fourth, preserving a uniform Topic String across a paragraph profiling a single entity.',
          'Dethlefsen et al. (2008, PLOS Biology, CC BY 4.0) model this exact balance in a single Methods paragraph: "Healthy adults... were recruited to donate stool samples... Samples of approximately 5 g were collected... and immediately stored... From a larger number of samples collected, we chose five time points..." Passive keeps participants and samples in focus during routine handling; active "we chose" steps forward the instant an analytical decision occurs.',
        ],
        keyTakeaway: 'Default to active voice, and deploy passive voice strategically whenever it preserves Old-to-New flow, focuses standardized Methods on specimens, omits irrelevant agents, or maintains a unified Topic String.',
      },
    ],
    labData: {
      title: 'Clutter, Dangling Modifier, Parallelism & Voice Lab',
      context: '[Instructional Draft - Biochemistry & Sensor Methods] Step through four edits removing clutter, fixing a double dangling modifier, aligning parallelism, and comparing an intentional Methods passive alternative.',
      steps: [
        {
          label: 'Pass 1: Cut Throat-Clearing Clutter & Wordy Connectors',
          summary: 'Delete empty openers ("It is important to note that", "due to the fact that", "a total of") so the scientific condition leads immediately.',
          segments: [
            { type: 'del', text: 'It is important to note that due to the fact that a total of ' },
            { type: 'add', text: 'Because ' },
            { type: 'same', text: '12 enzyme variants showed rapid unfolding, to evaluate thermal stability across physiological pH values, the purified enzymes were assayed at 37 C after dialyzing overnight.' },
          ],
          rationale: 'Replaces 12 words of pure throat-clearing and empty framing ("It is important to note that due to the fact that a total of") with one crisp causal conjunction ("Because").',
        },
        {
          label: 'Pass 2: Repair the Passive-Induced Double Dangling Modifier',
          summary: 'Restore human agency ("we") and chronological sequence so the enzymes no longer "evaluate stability" or "dialyze themselves."',
          segments: [
            { type: 'same', text: 'Because 12 enzyme variants showed rapid unfolding, ' },
            { type: 'del', text: 'to evaluate thermal stability across physiological pH values, the purified enzymes were assayed at 37 C after dialyzing overnight.' },
            { type: 'add', text: 'we evaluated their thermal stability across physiological pH values by dialyzing the purified enzymes overnight and assaying them at 37 C.' },
          ],
          rationale: 'Eliminates both dangling modifiers ("to evaluate..." and "after dialyzing..." attached to "enzymes") while ordering the physical steps chronologically (dialyze -> assay).',
        },
        {
          label: 'Pass 3: Repair Faulty Parallelism & Broad-Reference "Which"',
          summary: 'Align three coordinated sensor capabilities into parallel active verbs and replace ambiguous "which" with a summative modifier.',
          segments: [
            { type: 'same', text: 'The automated assay platform ' },
            { type: 'del', text: 'monitors fluorescence decay, is capable of maintaining pH within 0.02 units, and there is real-time logging of denaturation curves, which minimized operator bias.' },
            { type: 'add', text: 'monitors fluorescence decay, maintains pH within 0.02 units, and logs denaturation curves in real time, a workflow that minimized operator bias.' },
          ],
          rationale: 'Three matching finite verbs ("monitors", "maintains", "logs") eliminate sprawl, and the summative modifier ("a workflow that...") removes broad-reference ambiguity from "which."',
        },
        {
          label: 'Pass 4: Valid Strategic Passive Alternative (No Dangling Modifier)',
          summary: 'Verify how passive voice CAN remain clean in specimen-focused Methods when introductory modifiers are rewritten as noun phrases.',
          segments: [
            { type: 'del', text: 'After dialyzing overnight, the purified enzymes were assayed at 37 C to evaluate thermal stability.' },
            { type: 'add', text: 'After overnight dialysis, the purified enzymes were assayed at 37 C to assess thermal stability across physiological pH values.' },
          ],
          rationale: 'Replacing the dangling gerund ("After dialyzing") with a prepositional noun phrase ("After overnight dialysis") and moving the purpose infinitive to the end keeps specimen-focused Methods passive completely grammatical.',
        },
      ],
      whenNot: 'Do NOT force flat coordinate parallelism ("A, B, and C") when one element actually explains WHY the others work; in that case, subordinate the causal clause ("Because it operates at ambient temperature, the array continuously detects compounds and transmits alerts"). Likewise, keep passive voice when anchoring Topic Position on an experimental specimen across consecutive Methods sentences.',
    },
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Diagnose the Passive-Induced Dangling Modifier',
        prompt: 'Read the instructional biochemistry Methods sentence below and identify the exact grammatical ambiguity created by the passive construction.',
        jaPrompt: '以下の生化学Methods文（模擬例）において、受動態によって引き起こされている正確な文法的曖昧性を特定してください。',
        passage: '[Instructional Draft] "To evaluate enzymatic stability under acidic conditions, the purified catalysts were assayed at 37 C after dialyzing overnight in phosphate buffer."',
        options: [
          {
            label: 'Both introductory and trailing participial/infinitive phrases dangle, implying the catalysts evaluated stability and dialyzed themselves',
            flawType: 'Double Dangling Modifier',
            rationale: 'Correct. Because "the purified catalysts" is the grammatical subject of the passive main clause, both "To evaluate..." and "after dialyzing..." attach directly to the inanimate catalysts rather than the researchers.',
          },
          {
            label: 'The phrase "under acidic conditions" is a squinting modifier that must be hyphenated',
            flawType: 'False Modifier Diagnosis',
            rationale: 'Incorrect. "Under acidic conditions" cleanly modifies "enzymatic stability" and is a prepositional phrase, not a pre-nominal compound requiring hyphens.',
          },
          {
            label: '"Purified" is a zombie noun that must be expanded into a full relative clause',
            flawType: 'Nominalization Confusion',
            rationale: 'Incorrect. "Purified" is a concise past-participial adjective carrying exact chemical meaning, not a bloated nominalization.',
          },
          {
            label: 'Simple Past "were assayed" violates IMRaD tense logic for experimental procedures',
            flawType: 'Tense Misdiagnosis',
            rationale: 'Incorrect. Simple Past is the standard tense for completed Methods procedures; the flaw is dangling modification, not tense.',
          },
        ],
        correctIndex: 0,
      },
      writingTask: {
        title: 'Clutter Surgery, Parallelism & Ambiguity Repair',
        prompt: 'Revise the 116-word instructional draft below into 65-95 words of lean, unambiguous academic prose. Cut all clutter and redundant phrases, fix the dangling modifier, align the three sensor capabilities in clean parallelism, replace the broad-reference "which", and correct the misuse of "respectively."',
        jaPrompt: '以下の116語の模擬ドラフトを65〜95語の簡潔かつ明晰な学術文に推敲してください。冗長な前置き・反復表現を削り、懸垂修飾語・並列の崩れ・曖昧な which・respectively の誤用をすべて修正してください。',
        sourceMaterial: '[Instructional Draft - Wearable Biosensor Evaluation]\n"It is very important to note that in order to completely eliminate motion noise, the wearable biosensor patches were tested on a total of 24 volunteers after calibrating at 22 C. Due to the fact that there is high sweat variability across individuals, each patch samples interstitial fluid, is able to filter baseline drift automatically, and there is wireless streaming of calibrated glucose readings to a tablet, which improved continuous monitoring. Both sensors recorded hourly measurements respectively without overheating."',
        targetWords: '65-95 words',
        criteria: [
          'Cuts all clutter ("It is very important to note that", "in order to", "completely eliminate", "a total of", "Due to the fact that", "there is").',
          'Repairs the dangling modifier ("after calibrating at 22 C" attached to "patches" or ambiguous agent) either via active "we" or a clean prepositional noun phrase ("after calibration at 22 C").',
          'Aligns the three sensor actions into parallel finite verbs ("samples..., filters..., and streams...") and anchors the broad-reference "which" with a summative noun.',
          'Removes or repairs the incorrect use of "respectively" (there are not two ordered parallel sets being paired) without changing the technical meaning.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Active-Voice Agency + Parallel Finite Verbs',
            text: 'To eliminate motion noise, we calibrated the wearable biosensor patches at 22 C and tested them on 24 volunteers. Despite high inter-individual sweat variability, each patch samples interstitial fluid, filters baseline drift automatically, and streams calibrated glucose readings wirelessly to a tablet, an architecture that improved continuous monitoring. Both sensor prototypes recorded hourly measurements independently without overheating.',
            whyItWorks: 'Slices 116 cluttered words to 61 crisp words (or ~70 with full experimental context), resolves the dangling modifier via active "we", establishes smooth three-verb parallelism, anchors "which" with "an architecture that", and replaces misused "respectively" with exact "independently."',
          },
          {
            label: 'Approach B: Strategic Specimen/Device-Focused Passive + Subordinated Causal Clarity',
            text: 'Following calibration at 22 C, the wearable biosensor patches were tested on 24 volunteers to eliminate motion noise. Because sweat composition varies widely across individuals, each patch samples interstitial fluid, filters baseline drift automatically, and transmits calibrated glucose readings wirelessly to a tablet, a design that enhanced continuous monitoring. Both sensor prototypes recorded hourly measurements separately without overheating.',
            whyItWorks: 'Demonstrates legitimate Methods passive without dangling ("Following calibration at 22 C" is a clean noun phrase, and "to eliminate..." attaches cleanly to the main clause). Replaces misused "respectively" with "separately" without inventing new paired figures; reserve "respectively" strictly for pairing two ordered sets (e.g., "Patch A and Patch B achieved X and Y, respectively").',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 07: Reader Expectations: Topic Position, Stress Position & Hedging
  // ===========================================================================
  {
    id: '07',
    partId: 'part-02',
    legacyIds: ['03.04'],
    title: 'Reader Expectations: Topic Position, Stress Position & Hedging',
    jaTitle: '読者の期待構造：トピック位置・ストレス位置・ヘッジ調整',
    subtitle: 'Align English syntax with human working memory using Gopen & Swan\'s reader-expectation architecture, and calibrate claim strength on Hyland\'s hedging-to-booster spectrum.',
    jaSubtitle: 'Gopen & Swan (1990) の読者期待理論（トピック位置・主語動詞の近接・ストレス位置）に沿って文構造を設計し、Hyland の基準で弱すぎる二重ヘッジと過大主張の双方を回避します。',
    guidingQuestion: 'Why can two grammatically flawless sentences containing the exact same scientific facts produce completely opposite interpretations of what the paper actually discovered?',
    jaGuidingQuestion: 'まったく同じ科学的事実を含み文法的な誤りもない2つの文が、語順の違いだけで「この論文の主発見は何か」という読者の解釈を正反対に変えてしまうのはなぜでしょうか。',
    estMinutes: 30,
    labKind: 'topic-stress-lab',
    paperIds: ['jumper-2021'],
    languageFunctionIds: ['fn-10', 'fn-12'],
    videoIds: ['vid-gopen-04', 'vid-mcenerney-08'],
    pillars: {
      what: 'Reader-expectation theory (Gopen & Swan, 1990) establishes four fixed cognitive slots in English prose: Topic Position (opening = Old Information and perspective), Subject-Verb Proximity (minimal intervening interruption), Verb-Action Alignment, and Stress Position (terminal syntactic closure = New, emphatic discovery). Paired with Ken Hyland\'s (1996, 1998, 2005) hedges and boosters, these slots govern both comprehension and epistemic credibility.',
      why: 'Readers do not wait until a period to assemble meaning; they allocate peak cognitive emphasis to the Stress Position and treat long gaps between Subject and Verb as skimmable interruptions. Simultaneously, East Asian EFL writers often fall into two opposite stance traps: stacking apologetic double/triple hedges ("might possibly seem to suggest") or overclaiming observational data with boosters ("proves").',
      how: 'Place familiar backward-linking context in Topic Position, keep the finite Verb immediately behind the grammatical Subject, reserve the terminal Stress Position (and optional internal closure before ":" or ";") for your highest-priority claim, and use ONE calibrated stance marker matched to your research design.',
      whenNot: 'Do NOT hedge direct descriptive measurements ("Mean body mass fell by 4.2 kg", NOT "may have appeared to fall by 4.2 kg") or high-certainty replicated detections (such as AlphaFold\'s blind CASP14 validation in Jumper et al., 2021, where exact quantitative failure thresholds replace vague qualitative hedging).',
    },
    jaSummary: 'Gopen & Swan (1990) は、英語読者が文頭（トピック位置）に既知情報と視点、文末の統語的終結部（ストレス位置）に最も重要な新情報を期待することを示しました。主語と動詞の間に長い修飾句を挟むと作業記憶が圧迫され、文末に "in this study" のような添え物を置くと本来の発見が霞みます。また Hyland (1996, 2005) のヘッジとブースター理論に基づき、研究デザインの上限に見合う「過不足ない1つの認識論的調整」を行う技術（二重ヘッジと断定過多の回避）を学びます。',
    sections: [
      {
        heading: 'Gopen & Swan\'s Four Structural Reader Expectations',
        body: [
          'In their landmark American Scientist essay "The Science of Scientific Writing" (1990; expanded in Gopen, 2022, 2023), George Gopen and Judith Swan showed that readers do not decode words neutrally from left to right and compute emphasis afterward. Readers carry hard-wired structural expectations about where English prose places backward links, actions, and discoveries.',
          'First, Topic Position (the opening of a sentence or clause) signals "whose story this is" and links backward to Old Information from the prior sentence. Second, Subject-Verb Proximity matters because once a reader meets a grammatical subject, working memory holds an open syntactic promise waiting for its verb; wedging 20 words of parenthetical caveats between Subject and Verb forces readers either to lose the sentence thread or to skim past the very methodological qualifier you wanted them to notice.',
          'Third, Stress Position (the moment a clause reaches syntactic closure right before a period, semicolon, or colon) naturally receives peak prosodic and cognitive weight. Tacking throwaway phrases ("...in our experiment", "...as shown in Table 2") onto the end of a sentence hijacks the Stress Position and flattens your scientific breakthrough. Move routine context up front, and let your most important result land squarely at the period.',
        ],
        keyTakeaway: 'Put Old Information in Topic Position, follow Subject immediately with Verb, and reserve the Stress Position before periods, semicolons, and colons for your decisive new finding.',
      },
      {
        heading: 'Calibrating Hedges and Boosters (Ken Hyland)',
        body: [
          'Ken Hyland\'s corpus studies of academic metadiscourse (1996, 1998, 2005) reveal that hedges and boosters are complementary epistemic dials, not timid weaknesses versus arrogant boasts. Hedges ("may", "suggest", "is associated with", "consistent with") perform two scientific duties: accuracy-oriented hedging registers the exact boundary of uncertainty, while reader-oriented hedging invites skeptical peers into scholarly dialogue rather than closing off debate.',
          'Boosters ("demonstrate", "confirm", "greatly outperforming") are equally legitimate when convergent, high-powered evidence earns them. Observe how Jumper et al. (2021, Nature, CC BY 4.0) calibrate both dials in their AlphaFold paper: in the Summary Paragraph they use earned boosters anchored to blind external validation ("demonstrating accuracy competitive with experimental structures in a majority of cases and greatly outperforming other methods"), and in the Results they immediately replace vague caveats with exact quantitative failure boundaries ("the accuracy decreases substantially when the median alignment depth is less than around 30 sequences").',
          'For East Asian L2 researchers, two symmetrical miscalibrations recur constantly. The first is polite over-hedging (double or triple hedging: "These findings might possibly seem to tentatively suggest..."), which signals uncertainty about your own methodology rather than scientific modesty. The second is uncalibrated overclaiming ("Our cross-sectional survey proves that X causes Y"). The rule is disciplined economy: select ONE precise stance marker matched to your study design.',
        ],
        keyTakeaway: 'Use ONE calibrated hedge or booster matched to your evidential ceiling: exploratory data suggest possibilities, observational cohorts show associations, and replicated trials or benchmarks demonstrate effects within explicit boundaries.',
      },
      {
        heading: 'Pairing Stress Position with Quantitative Boundary Conditions',
        body: [
          'When Gopen & Swan\'s Stress Position works together with Hyland\'s epistemic calibration, a single two-part sentence can simultaneously highlight a real discovery and protect it from reviewer attack. Using a semicolon or colon creates two internal Stress Positions: the first lands the exact quantitative effect, and the second lands the boundary condition or next required test.',
          'Compare an uncalibrated draft ("Our survey proves screen time causes poor sleep in teens") and a timid over-hedged draft ("Our survey might perhaps possibly seem to link screens to sleep") against a Gopen-and-Hyland-aligned revision: "In our cross-sectional cohort, higher evening screen exposure was associated with shorter self-reported sleep duration (beta = -0.34, 95% CI: -0.48 to -0.20); longitudinal studies are needed to distinguish causal effects from reverse causation."',
          'Notice how every slot works in harmony: Topic Position frames the study design ("In our cross-sectional cohort"), Subject and Verb stay adjacent ("exposure was associated with"), the first Stress Position delivers the exact quantified association, and the terminal Stress Position places the boundary condition ("reverse causation") cleanly in view without a single apologetic double hedge.',
        ],
        keyTakeaway: 'Combine Gopen & Swan\'s punctuation-created Stress Positions with exact effect sizes and explicit boundary conditions to sound simultaneously authoritative and intellectually honest.',
      },
    ],
    labData: {
      title: 'Gopen-Swan Zone Inspector & Hyland Hedge Calibrator',
      sentences: [
        {
          id: 'sv-gap',
          label: '1. Repairing a 22-Word Subject-Verb Gap & Hijacked Stress Position',
          draft: [
            { text: 'The attenuation of hippocampal neurogenesis,', zone: 'topic' },
            { text: 'which has been linked in multiple rodent and nonhuman primate studies conducted over the past two decades to chronic glucocorticoid elevation,', zone: 'gap' },
            { text: 'was prevented', zone: 'bridge' },
            { text: 'by voluntary wheel running', zone: 'neutral' },
            { text: 'in our experiment.', zone: 'stress' },
          ],
          revised: [
            { text: 'Chronic glucocorticoid elevation', zone: 'topic' },
            { text: 'has long been linked', zone: 'bridge' },
            { text: 'in rodent and primate studies to', zone: 'neutral' },
            { text: 'reduced hippocampal neurogenesis.', zone: 'stress' },
            { text: 'In our experiment, voluntary wheel running', zone: 'topic' },
            { text: 'prevented', zone: 'bridge' },
            { text: 'this reduction.', zone: 'stress' },
          ],
          note: '[Instructional Example] Splitting the 22-word interruption lets Sentence 1 end cleanly on "reduced hippocampal neurogenesis" (Stress Position), while Sentence 2 moves "in our experiment" out of the Stress Position and snaps actor ("voluntary wheel running") directly onto action ("prevented") plus cohesive shell ("this reduction").',
        },
        {
          id: 'colon-stress',
          label: '2. Creating a Secondary Stress Position with a Colon',
          draft: [
            { text: 'Although AlphaFold achieves high accuracy on most deposited structures,', zone: 'topic' },
            { text: 'factors that affect accuracy or limit model applicability, especially when median alignment depth drops below about 30 sequences,', zone: 'gap' },
            { text: 'still exist', zone: 'bridge' },
            { text: 'as shown in Fig. 5a.', zone: 'stress' },
          ],
          revised: [
            { text: 'Although AlphaFold achieves high accuracy across most deposited structures,', zone: 'topic' },
            { text: 'model performance exhibits', zone: 'bridge' },
            { text: 'a clear quantitative boundary:', zone: 'stress' },
            { text: 'accuracy drops substantially', zone: 'bridge' },
            { text: 'when median MSA depth falls below ~30 sequences (Fig. 5a).', zone: 'stress' },
          ],
          note: '[Instructional Revision modeled on Jumper et al., 2021 quantitative threshold reporting] Eliminates the weak verb ("exist") and prevents "as shown in Fig. 5a" from stealing emphasis; the colon creates a crisp internal Stress Position before landing the exact numerical threshold.',
        },
        {
          id: 'strategic-passive',
          label: '3. Aligning Topic & Stress Positions via Strategic Passive',
          draft: [
            { text: 'Macrophages secrete cytokine IL-10.', zone: 'neutral' },
            { text: 'Surface receptors on neighboring T cells', zone: 'topic' },
            { text: 'subsequently bind', zone: 'bridge' },
            { text: 'IL-10.', zone: 'stress' },
          ],
          revised: [
            { text: 'Macrophages secrete cytokine IL-10.', zone: 'neutral' },
            { text: 'IL-10', zone: 'topic' },
            { text: 'is subsequently bound by', zone: 'bridge' },
            { text: 'surface receptors on neighboring T cells.', zone: 'stress' },
          ],
          note: '[Instructional Example] In the draft, Sentence 2 puts brand-new "Surface receptors" into Topic Position and dumps Old Information ("IL-10") into Stress Position. Strategic passive restores exact Given-to-New flow.',
        },
      ],
      hedgeScale: [
        {
          level: '1. Over-Hedged (Timid Stack)',
          sentence: 'Our cross-sectional survey data might perhaps possibly seem to tentatively suggest that higher evening screen exposure could potentially be somewhat linked to poorer adolescent sleep.',
          stance: 'Seven stacked hedges ("might", "perhaps", "possibly", "seem", "tentatively", "could potentially", "somewhat")',
          verdict: 'Ineffective: sounds evasive and undermines confidence in the empirical measurement. Strip down to one calibrated verb.',
        },
        {
          level: '2. Exploratory / Pilot Hedge',
          sentence: 'These preliminary survey patterns raise the possibility that evening screen exposure may co-occur with shorter adolescent sleep, warranting larger confounder-adjusted studies.',
          stance: 'Single tentative frame ("raise the possibility", "warranting")',
          verdict: 'Appropriate ONLY for small, unadjusted pilot or exploratory datasets without precision intervals.',
        },
        {
          level: '3. Calibrated Observational (Target)',
          sentence: 'In our cross-sectional cohort, higher evening screen exposure was associated with shorter self-reported sleep duration (beta = -0.34, 95% CI: -0.48 to -0.20); longitudinal studies are needed to distinguish causal effects from reverse causation.',
          stance: 'Exact observational verb ("was associated with") + effect size/CI + explicit boundary',
          verdict: 'Gold standard for a confounder-adjusted cross-sectional survey: authoritative, quantitative, and epistemically honest.',
        },
        {
          level: '4. Earned Causal Booster (RCT Only)',
          sentence: 'Randomized evening screen restriction extended actigraphy-verified adolescent sleep duration by 24 min per night (95% CI: 15-33 min), demonstrating a direct behavioral effect under supervised protocol.',
          stance: 'Earned booster ("extended", "demonstrating") backed by randomized experimental intervention',
          verdict: 'Valid ONLY for a well-powered randomized controlled trial, NEVER for a cross-sectional observational survey.',
        },
        {
          level: '5. Dogmatic Overclaim (Spin)',
          sentence: 'Our cross-sectional survey proves beyond any doubt that evening screen exposure directly causes chronic adolescent insomnia.',
          stance: 'Uncalibrated universal boosters ("proves beyond any doubt", "directly causes")',
          verdict: 'Fatal peer-review error: ignores reverse causation (insomniac teens use screens because they are awake) and unmeasured confounding.',
        },
      ],
    },
    practice: {
      diagnostic: {
        kind: 'choice',
        title: 'Applying Gopen & Swan Reader Expectations',
        prompt: 'A draft sentence reads: "Thermal inactivation of the engineered ligase, which retains full catalytic activity across three freeze-thaw cycles and remains stable in 15% DMSO according to our pilot assays, occurred above 68 C in Table 1." Which revision best applies Topic Position, Subject-Verb Proximity, and Stress Position without dropping the key stability details?',
        jaPrompt: '次のドラフト文（主語と動詞が大きく離れ、文末のストレス位置が Table 1 に奪われている）について、重要な安定性情報を落とさず Gopen & Swan の原則を最も適切に適用した推敲案を選んでください。',
        options: [
          {
            label: 'Although the engineered ligase retained full activity across three freeze-thaw cycles and in 15% DMSO, it underwent thermal inactivation above 68 C (Table 1).',
            rationale: 'Correct. Keeps Subject and Verb tightly adjacent in both clauses ("ligase retained", "it underwent"), moves the routine table pointer into clean parentheses, and lands the key temperature threshold ("above 68 C") squarely in the Stress Position.',
          },
          {
            label: 'Table 1 shows that thermal inactivation, which happened above 68 C after three freeze-thaw cycles and 15% DMSO exposure, occurred in the engineered ligase.',
            rationale: 'Incorrect. Distorts the experimental fact (implies inactivation happened because of freeze-thaw/DMSO) and still separates Subject ("thermal inactivation") from Verb ("occurred") by 14 words.',
          },
          {
            label: 'Above 68 C, the engineered ligase, retaining full catalytic activity across three freeze-thaw cycles and remaining stable in 15% DMSO, thermally inactivated in Table 1.',
            rationale: 'Incorrect. Still leaves a 16-word interruption between Subject and Verb and lets "in Table 1" hijack the Stress Position (literally suggesting the enzyme inactivated inside the table!).',
          },
          {
            label: 'The engineered ligase might perhaps possibly seem to undergo some kind of thermal inactivation above 68 C in our pilot assays.',
            rationale: 'Incorrect. Deletes essential stability metrics and stacks four apologetic hedges onto a direct physical measurement.',
          },
        ],
        correctIndex: 0,
      },
      writingTask: {
        title: 'Re-Architecting Topic-Stress Flow & Epistemic Calibration',
        prompt: 'Rewrite the simulated 3-sentence nutrition survey draft below (90-140 words) to eliminate the 23-word Subject-Verb separation, rescue the hijacked Stress Position, remove stacked double-hedging, and replace the final causal overclaim with calibrated observational stance language.',
        jaPrompt: '以下の模擬栄養調査ドラフト（3文）を90〜140語で推敲してください。23語の主語動詞分断と奪われたストレス位置を修正し、過剰な二重ヘッジと最後の因果断定を観察研究にふさわしい認識論的表現へ調整してください。',
        sourceMaterial: '[Simulated Instructional Draft - Cross-Sectional Nutrition Survey]\n"The diversity of short-chain-fatty-acid-producing gut bacteria, which we quantified via 16S rRNA amplicon sequencing of stool samples collected from 340 community-dwelling adults across three Kyoto wards after adjusting for age, sex, and total energy intake, might perhaps possibly appear to be somewhat higher among participants consuming fermented soy daily in our study. Higher daily fermented-soy intake showed a Shannon diversity difference of +0.42 units (95% CI: 0.21-0.63; p < 0.001) in Table 3. Consequently, our cross-sectional findings definitively prove that eating fermented soy directly causes durable microbiome rejuvenation."',
        targetWords: '90-140 words',
        criteria: [
          'Eliminates the 23-word Subject-Verb interruption by separating methodological context from the core empirical finding.',
          'Places the quantitative discovery (+0.42 Shannon diversity units, 95% CI: 0.21-0.63) cleanly in the Stress Position rather than letting "in our study" or "in Table 3" steal emphasis.',
          'Removes stacked double hedging ("might perhaps possibly appear to be somewhat") AND replaces dogmatic "definitively prove... directly causes" with calibrated observational language ("was associated with").',
          'Explicitly states a boundary condition (cross-sectional design cannot exclude dietary confounding or reverse causation; longitudinal or interventional trials are needed).',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Clean Two-Sentence Gopen Split + Calibrated Observational Boundary',
            text: 'We profiled stool microbiota via 16S rRNA amplicon sequencing in 340 community-dwelling adults across three Kyoto wards, adjusting for age, sex, and total energy intake. Daily fermented-soy consumption was associated with a higher abundance of short-chain-fatty-acid-producing taxa and a +0.42-unit increase in Shannon diversity (95% CI: 0.21-0.63; p < 0.001; Table 3). Although these adjusted associations point to a potential link between fermented-soy intake and microbial richness, the cross-sectional design cannot separate direct dietary effects from broader lifestyle confounding; randomized feeding trials are required to test causality.',
            whyItWorks: 'Sentence 1 frames cohort and adjustment context cleanly; Sentence 2 pairs adjacent Subject-Verb ("consumption was associated with") with the exact quantified discovery in Stress Position; Sentence 3 calibrates stance with zero double-hedging and zero causal spin.',
          },
          {
            label: 'Approach B: Colon-Anchored Secondary Stress Position',
            text: 'After adjusting for age, sex, and total energy intake across 340 Kyoto adults profiled by 16S rRNA sequencing, daily fermented-soy intake exhibited a clear observational pattern: consumers harbored richer short-chain-fatty-acid-producing communities and higher Shannon diversity (+0.42 units, 95% CI: 0.21-0.63; p < 0.001; Table 3). Rather than demonstrating a direct causal effect on microbiome rejuvenation, these cross-sectional data suggest a testable dietary association that warrants longitudinal and controlled-intervention follow-up.',
            whyItWorks: 'Uses a colon to create two crisp Stress Positions ("a clear observational pattern:" -> exact Shannon metric), keeps every Subject-Verb gap minimal, and explicitly contrasts what cross-sectional data can and cannot claim.',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 08: Paragraph Architecture & Controlling Ideas
  // ===========================================================================
  {
    id: '08',
    partId: 'part-03',
    legacyIds: ['03.01', '03.02'],
    title: 'Paragraph Architecture & Controlling Ideas',
    jaTitle: 'パラグラフの知的構造とコントロール・アイデア',
    subtitle: 'Design every paragraph as a self-contained analytical move using fractal C-C-C architecture, claim-bearing topic sentences, and disciplined delayed-conclusion build-ups.',
    jaSubtitle: 'パラグラフを単なる改行の区切りではなく「1つの知的論証単位」として設計します。主張を担うトピックセンテンス、C-C-C構造、さらに結論を末尾に置く遅延結論型パラグラフの使い分けを学びます。',
    guidingQuestion: 'Why do "chronological lab-diary" paragraphs frustrate peer reviewers, and when is placing your main conclusion at the END of a paragraph superior to putting it in Sentence 1?',
    jaGuidingQuestion: '実験手順を時系列に並べた「実験日誌型パラグラフ」がなぜ査読者を苛立たせるのか、そしてトピックセンテンスではなく最終文に結論を置くべきなのはどのような場面でしょうか。',
    estMinutes: 25,
    labKind: 'paragraph-architect',
    paperIds: ['figueroa-2023'],
    languageFunctionIds: ['fn-08', 'fn-09'],
    videoIds: [],
    pillars: {
      what: 'An academic paragraph is one self-contained cognitive move built on fractal Context-Content-Conclusion (C-C-C) architecture (Mensh & Kording, 2017): an opening sentence framing the topic and controlling idea (or analytical issue), a middle body supplying concrete evidence and inferential warrant, and a closing sentence delivering the synthesized implication.',
      why: 'Three structural pathologies undermine student manuscripts: Chronological Lab-Diary paragraphs (narrating "First we did X, then Y" without an analytical claim), Double-Core Fused paragraphs (silently switching ideas mid-block), and Orphan Journalistic micro-paragraphs (fragmenting reasoning into unsupported single-sentence assertions).',
      how: 'Replace weak topic announcements ("This paragraph discusses...") with claim-bearing topic sentences pairing a backward-anchoring Topic with a scope-limiting Controlling Idea, ensure every internal sentence serves Claim -> Evidence -> Warrant -> Implication, and check that your first and last sentences match cleanly.',
      whenNot: 'Do NOT rigidly force every paragraph into "main verdict in Sentence 1." Delayed-conclusion paragraphs (verdict in the terminal Stress Position) are rhetorically superior for counterintuitive claims, mathematical or mechanistic derivations, and multi-study syntheses, provided Sentence 1 still frames an explicit Issue/Context Opener.',
    },
    jaSummary: 'パラグラフは視覚的な休憩ではなく、論文の議論を1歩進める独立した思考単位です。Mensh & Kording (2017) の C-C-C（文脈・内容・結論）構造は論文全体だけでなく1パラグラフ内部でもフラクタルに機能します。「本段落では〜を論じる」という単なる予告文（Announcement）ではなく、論証可能な制約を含む「主張型トピックセンテンス」を立て、実験日誌型の羅列や二重焦点パラグラフを防ぎます。また反直感的主張や演繹的導出では、第1文で問いを提示し最終文に結論を置く遅延結論型が有効です。',
    sections: [
      {
        heading: 'Fractal C-C-C and the Three Paragraph Pathologies',
        body: [
          'A scholarly paragraph is not a visual breathing break inserted every 120 words; it is a single self-contained cognitive move in an argument. Mensh and Kording (2017, PLOS Computational Biology, CC BY 4.0) emphasize that Context-Content-Conclusion (C-C-C) operates fractally across scales: "Applying C-C-C at the paragraph scale, the first sentence defines the topic or context, the body hosts the novel content put forth for the reader\'s consideration, and the last sentence provides the conclusion to be remembered."',
          'When writers draft without an explicit paragraph function, three structural pathologies appear repeatedly. First is the Chronological Lab-Diary Paragraph ("First we downloaded the RNA counts. Then we tried PCA. That looked noisy, so next we ran UMAP..."), which narrates the researcher\'s personal timeline rather than the analytical insight the reader actually needs. Second is the Double-Core ("Fused") Paragraph, which begins by analyzing assay sensitivity and silently pivots halfway through to recruitment costs without a paragraph break.',
          'Third is the Orphan Journalistic Micro-Paragraph, imported from blog posts and news articles, which fractures a connected argument into isolated one-sentence assertions stripped of warrant and evidence. Auditing every paragraph with a 6-word margin summary ("What single intellectual job does this block perform?") catches all three pathologies instantly.',
        ],
        keyTakeaway: 'Every paragraph must execute one identifiable intellectual job (C-C-C); split double-core blocks, merge orphan assertions, and convert chronological lab diaries into claim-led analysis.',
      },
      {
        heading: 'Claim-Bearing Topic Sentences vs. Weak Announcements',
        body: [
          'In roughly four out of five academic paragraphs, Sentence 1 works best as a Point-First Topic Sentence built from two functional halves: a Topic (usually in Topic Position, hooking backward to the prior paragraph) and a Controlling Idea (usually in Stress Position, stating a specific, arguable, scope-limiting assertion that every sentence inside the paragraph must prove or qualify).',
          'Never settle for a content-free announcement. "This paragraph examines the limitations of one-to-one ligand-receptor inference tools" tells the reader what area you will visit without stating what is actually wrong. Contrast that with a claim-bearing opening modeled on Jin et al. (2021, Nature Communications, CC BY 4.0): "Existing scRNA-seq communication methods typically model only single ligand-receptor pairs, overlooking the multi-subunit receptor complexes required by major signaling pathways." Instantly, the reader knows the exact claim, expects biological proof (such as TGFbeta heteromeric complexes), and can verify whether the paragraph delivers.',
          'Inside the body of the paragraph, maintain a disciplined Claim -> Evidence -> Warrant -> Implication sequence. Look at how Figueroa et al. (2023, PLOS Biology, CC BY 4.0) achieve tight unity in their closing Discussion paragraph: a concrete empirical fact (62% sequence similarity detected via BLAST in Table A in S2 Data) drives directly into a disciplined methodological implication (caution when inferring anti-CRISPR function from sequence homology alone).',
        ],
        keyTakeaway: 'Replace "This paragraph discusses X" announcements with claim-bearing topic sentences whose controlling idea predicts the exact evidence and warrant that follow.',
      },
      {
        heading: 'When to Delay the Conclusion to the Final Sentence',
        body: [
          'Many students are taught a rigid formula: "Always put the main conclusion in Sentence 1." Experienced scholars know that rigid rule breaks down in three crucial situations where a Delayed-Conclusion (inductive-deductive) paragraph outperforms a point-first layout (Mensh & Kording, 2017; Williams & Bizup, 2021).',
          'First, counterintuitive or controversial claims: if your peers hold a strong consensus belief, opening cold with a blunt contradiction invites defensive resistance; starting with shared context and presenting the empirical anomaly first lets readers arrive at the conclusion alongside you. Second, mathematical or mechanistic derivations: premises, assumptions, and intermediate equations must precede "Therefore, extinction risk diverges whenever environmental change exceeds rate rc." Third, multi-study syntheses that integrate three separate lines of evidence into a unifying takeaway at the close.',
          'Crucially, delaying the verdict does NOT mean starting with a random orphan detail. Following the Duke Scientific Writing Resource ("Make sure the first and last sentences of a paragraph match"), Sentence 1 of a delayed-conclusion paragraph must still serve as an explicit Issue/Context Opener defining the exact question or tension that the final sentence resolves.',
        ],
        keyTakeaway: 'Delay your paragraph\'s conclusion to the final Stress Position for derivations, syntheses, and counterintuitive claims, while using Sentence 1 as an explicit Issue Opener that frames the closing verdict.',
      },
    ],
    labData: {
      title: 'C-C-C Paragraph Architect & Lab-Diary Surgery',
      sentences: [
        {
          id: 's3',
          role: 'Mechanistic Warrant',
          text: 'Within intact biofilms, extracellular polymeric matrices slow antibiotic diffusion and harbor metabolically dormant persister cells that standard planktonic assays fail to capture.',
          given: 'intact biofilms (linking from the 78% biofilm survival evidence)',
          newInfo: 'diffusion barriers and dormant persister cells absent in planktonic tests',
        },
        {
          id: 's1',
          role: 'Claim-Bearing Topic Sentence (Context + Controlling Idea)',
          text: 'Standard single-strain planktonic susceptibility assays consistently overestimate the clinical efficacy of fluoroquinolones against chronic catheter-associated infections.',
          given: 'Standard single-strain planktonic susceptibility assays',
          newInfo: 'overestimate clinical fluoroquinolone efficacy against chronic catheter infections',
        },
        {
          id: 's4',
          role: 'Calibrated Implication (Conclusion)',
          text: 'Preclinical screening pipelines should therefore pair planktonic minimum-inhibitory tests with mature biofilm eradication assays before advancing candidate dosing regimens.',
          given: 'Preclinical screening pipelines (acting on the mechanistic gap)',
          newInfo: 'pairing planktonic tests with mature biofilm eradication assays',
        },
        {
          id: 's2',
          role: 'Empirical Evidence (Instructional Dataset)',
          text: 'In our instructional benchmark comparison across 16 clinical Pseudomonas isolates, concentrations that eradicated 99% of free-floating cells left a median of 78% of biofilm-embedded bacteria viable after 24 hours.',
          given: 'concentrations that eradicated 99% of free-floating cells (planktonic efficacy)',
          newInfo: 'median 78% biofilm-embedded survival after 24 hours',
        },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      linkerComparison: {
        overstuffed: '[Instructional Lab-Diary Draft] This paragraph describes our single-cell clustering workflow. First, we downloaded the 14,000-cell count matrix from the hospital server. Next, we ran standard PCA because it is fast. However, PCA did not separate the rare dendritic cells very well. Then we tried UMAP with three different neighbor settings. Finally, we found a small cluster of 112 cells expressing LAMP3.',
        deletedLinkers: ['This paragraph describes our single-cell clustering workflow.', 'First,', 'Next,', 'However,', 'Then', 'Finally,'],
        clean: '[Revised Claim-Bearing C-C-C Paragraph] Linear dimensionality reduction obscured a rare dendritic-cell subpopulation that became clearly resolvable under nonlinear manifold embedding. When we projected the 14,000-cell transcriptomic matrix using standard principal component analysis, rare LAMP3-positive cells remained intermingled with conventional monocytes. Re-embedding the same normalized counts with UMAP separated these 112 cells into a distinct cluster across three neighborhood settings, demonstrating that nonlinear local-structure preservation is essential for detecting low-abundance immune states in this cohort.',
        why: 'Replaces a weak announcement ("This paragraph describes...") and chronological diary narration ("First... Next... Then... Finally...") with an arguable Controlling Idea in Sentence 1, concise comparative evidence in Sentences 2-3, and a memorable methodological conclusion.',
      },
    },
    practice: {
      diagnostic: {
        kind: 'order',
        title: 'Assemble a Delayed-Conclusion Synthesis Paragraph',
        prompt: 'Reorder the four scrambled sentences below into a coherent Delayed-Conclusion paragraph: open with the explicit Issue/Context Opener, lay out two converging pieces of evidence, and land the unifying verdict in the final Stress Position.',
        jaPrompt: '以下の4文を、明確な問題提起（Issue Opener）から2つの根拠を経て最終文の統合結論へ至る「遅延結論型パラグラフ」として正しい順序に並べ替えてください。',
        items: [
          'Across 14 field stations, soil respiration rose 21% during mild droughts even as surface vegetation visibly yellowed.',
          'Taken together, these subsurface observations indicate that satellite greenness indices alone systematically underestimate dry-season carbon release in temperate grasslands.',
          'Whether satellite-derived leaf greenness accurately tracks whole-ecosystem carbon fluxes during moderate drought remains contested.',
          'Simultaneously, deep-root sensors revealed that microbial decomposition persisted below 30 cm depth where residual moisture remained stable.',
        ],
        correctOrder: [2, 0, 3, 1],
        rationale: 'Sentence 3 (index 2) sets the explicit Issue/Context Opener ("Whether satellite-derived leaf greenness accurately tracks... remains contested"). Sentence 1 (index 0) presents the surprising surface anomaly (respiration rose while leaves yellowed). Sentence 4 (index 3) supplies the subsurface mechanistic evidence (deep microbial decomposition). Sentence 2 (index 1) lands the delayed Conclusion ("Taken together...") answering Sentence 3 directly.',
      },
      writingTask: {
        title: 'Repair a Fused Double-Core Lab-Diary Draft',
        prompt: 'The instructional draft below suffers from two classic flaws: it narrates in chronological lab-diary order AND fuses two unrelated controlling ideas (assay limit-of-detection performance vs. hospital recruitment delays and reagent pricing). Extract ONLY the analytical assay-performance evidence and rewrite it into ONE tightly unified C-C-C paragraph (95-140 words) with a claim-bearing topic sentence.',
        jaPrompt: '以下の模擬ドラフトは「実験日誌型の時系列羅列」と「無関係な2主題の混在（測定感度 vs. 被験者リクルート遅延・試薬価格）」という2つの欠陥を抱えています。測定感度の分析証拠だけを抽出し、主張型トピックセンテンスを備えた1つの C-C-C パラグラフ（95〜140語）に再構成してください。',
        sourceMaterial: '[Simulated Instructional Draft - Fused Lab-Diary Paragraph]\n"This paragraph talks about our colorimetric malaria dipstick tests and clinic logistics. First, we ordered reagents in March, though shipping took three weeks and prices increased by 12%. Then in April we tested our newly redesigned gold-nanoparticle strip against the standard commercial lateral-flow dipstick on 90 archived blood samples with PCR-confirmed parasite densities. Standard commercial dipsticks detected only 58% of low-density infections (<100 parasites/uL), whereas the redesigned strip detected 89% (95% CI: 80%-95%) with 98% specificity. The higher sensitivity happened because dual-antibody silver enhancement amplified faint visual bands. Also, two rural clinics had trouble recruiting asymptomatic volunteers during harvest season."',
        targetWords: '95-140 words',
        criteria: [
          'Removes the unrelated recruitment-delay and reagent-shipping sentences completely so the paragraph serves ONE unified controlling idea.',
          'Replaces the weak announcement ("This paragraph talks about...") with a claim-bearing Topic Sentence (or explicit Issue Opener for a delayed conclusion).',
          'Presents the comparative sensitivity and specificity data accurately (90 PCR-confirmed archived samples; <100 parasites/uL: 89% [95% CI: 80%-95%] vs. 58% commercial; 98% specificity).',
          'Includes the mechanistic warrant (dual-antibody silver enhancement amplifying faint visual bands) and ends with a calibrated clinical or screening implication.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Point-First Deductive C-C-C Paragraph',
            text: 'Incorporating dual-antibody silver enhancement substantially improved lateral-flow detection of low-density malaria infections without sacrificing specificity. Across 90 archived blood specimens with PCR-confirmed parasite loads below 100 parasites/uL, standard commercial dipsticks identified only 58% of cases, whereas our redesigned gold-nanoparticle strip detected 89% (95% CI: 80%-95%) while maintaining 98% specificity. This sensitivity gain arises because silver enhancement intensifies faint colorimetric bands that typically fall below visual thresholds in submicroscopic infections. Because asymptomatic carriers frequently harbor low parasite densities, integrating signal amplification into rapid strips could strengthen point-of-care field surveillance once validated prospectively outside archived laboratory panels.',
            whyItWorks: 'Discards shipping and recruitment clutter cleanly, opens with a sharp claim-bearing topic sentence, moves smoothly from comparative metrics to mechanistic warrant ("This sensitivity gain arises because..."), and closes with a bounded field implication.',
          },
          {
            label: 'Approach B: Delayed-Conclusion Problem-to-Verdict Paragraph',
            text: 'Standard commercial lateral-flow dipsticks routinely miss low-density malaria infections, leaving asymptomatic reservoirs undetected during routine screening. To evaluate whether signal amplification closes this diagnostic gap, we compared a redesigned gold-nanoparticle strip featuring dual-antibody silver enhancement against a commercial dipstick across 90 PCR-confirmed archived blood samples (<100 parasites/uL). Whereas the commercial assay detected only 58% of low-density specimens, the silver-enhanced strip achieved 89% sensitivity (95% CI: 80%-95%) alongside 98% specificity by visibly amplifying faint binding bands. Together, these benchmark results indicate that simple colorimetric amplification can substantially expand rapid-test sensitivity at low parasite burdens without elevating false-positive rates.',
            whyItWorks: 'Opens with an explicit clinical Issue Opener, lays out method, comparative metrics, and mechanism concisely, and lands the synthesized conclusion in the terminal Stress Position matching Sentence 1.',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 09: Cohesion vs. Coherence, Given-to-New Flow & Transitions
  // ===========================================================================
  {
    id: '09',
    partId: 'part-03',
    legacyIds: ['03.03'],
    title: 'Cohesion vs. Coherence, Given-to-New Flow & Transitions',
    jaTitle: '結束性（Cohesion）と一貫性（Coherence）・主題展開・接続語診断',
    subtitle: 'Distinguish local cohesion from global coherence, orchestrate Daneš\'s three thematic progression patterns and demonstrative shell nouns, and break the sentence-initial "Furthermore / Moreover" trap.',
    jaSubtitle: '隣り合う文のつながり（結束性）と段落全体の論理統一（一貫性）の違いを理解し、ダネシュの3主題展開、指示語＋シェル名詞、そして「接続語削除診断」による脱・機械的リンカーを実現します。',
    guidingQuestion: 'How can a paragraph link every adjacent sentence with perfect given-to-new vocabulary and smooth transitions yet still feel completely incoherent to a reader?',
    jaGuidingQuestion: '隣り合う文どうしが旧情報から新情報へ完璧につながっているにもかかわらず、読み終えると「何が言いたいのか全く分からない」と感じられるパラグラフが生まれるのはなぜでしょうか。',
    estMinutes: 30,
    labKind: 'paragraph-architect',
    paperIds: ['matarazzo-2022'],
    languageFunctionIds: ['fn-06', 'fn-09'],
    videoIds: [],
    pillars: {
      what: 'Cohesion is the local semantic and lexical glue connecting Sentence N to Sentence N+1 (Halliday & Hasan, 1976/2014); coherence is the global unity of a paragraph\'s Topic String advancing one controlling idea (Williams & Bizup, 2021). Expert writers engineer both using Daneš\'s (1974) three thematic progression patterns (Constant Theme, Simple Linear, Derived Themes), demonstrative + evaluative shell nouns ("This limitation..."), and structural subordination rather than mechanical sentence-initial linkers.',
      why: 'Corpus studies of non-native and specifically Japanese/East Asian academic writers (Granger & Tyson, 1996; Bolton, Nelson, & Hung, 2002; Narita, Sato, & Sugiura, 2004; Lei, 2012) reveal massive overuse of sentence-initial additive connectors ("Furthermore", "Moreover", "In addition", "Therefore"). Mechanical linkers create an illusion of logical flow while disguising abrupt topic jumps and false causal leaps.',
      how: 'Track your paragraph\'s Topic String vertically to confirm global coherence, match your Daneš pattern to your analytical task, replace unattended "This" with "This + evaluative shell noun" (Schmid, 2000; Flowerdew, 2003), and run the Delete-the-Linker Diagnostic to replace stacked additive adverbials with concession, colons, and conceptual chaining.',
      whenNot: 'Do NOT delete genuine contrastive, concessive, or inferential transitions ("However", "By contrast", "Nevertheless", "Therefore") when signaling an authentic reversal of expectations or a major section-level pivot. Often, placing a contrastive marker medially ("The control cohort, by contrast, showed...") preserves Topic Position better than forcing it before the subject.',
    },
    jaSummary: '結束性（Cohesion）は隣接する2文の局所的なつなぎであり、一貫性（Coherence）は段落全体の主語群（トピック・ストリング）が1つの中心主張を支える大局的統一です。ダネシュ（1974）の3つの主題展開（定主題型・線状連鎖型・派生主題型）と、曖昧な単独 This を置き換える「This＋評価的シェル名詞（This limitation...）」を活用します。さらに Narita et al. (2004) が日本語母語話者に顕著と指摘した文頭リンカー（Furthermore / Moreover）の過剰使用を「接続語削除診断」で解消します。',
    sections: [
      {
        heading: 'Cohesion vs. Coherence: Why Local Glue Is Never Enough',
        body: [
          'Writers routinely receive vague reviewer feedback: "This section does not flow." Halliday and Hasan (1976/2014), Williams and Bizup (2021), and the Duke Scientific Writing Resource resolve "flow" into two measurable mechanics. Cohesion is local sentence-to-sentence glue: the ending (Stress Position) of Sentence N hands off smoothly to the opening (Topic Position) of Sentence N+1. Coherence is global unity: every sentence\'s Topic Position draws from a disciplined, predictable Topic String serving one controlling idea.',
          'You can prove they are separate by inspecting a paragraph that is 100% cohesive yet 0% coherent: "Mitochondrial dysfunction impairs neuronal ATP synthesis. ATP synthesis depends on the proton gradient across the inner membrane. Membrane lipid bilayers are also widely studied in industrial liposome drug delivery. Drug delivery startups attracted record venture capital in 2021. Venture capital cycles closely track central-bank interest rates." Every consecutive pair hooks seamlessly, yet the paragraph collapses because the Topic String drifts across five unrelated disciplines.',
          'To test global coherence in your own drafts, highlight only the grammatical subjects (Topic Positions) of every sentence in a paragraph and read them vertically as a list. If those subjects stay tightly centered on your controlling concepts (as in Matarazzo et al., 2022, Communications Engineering, CC BY 4.0: "Controlled data... Uncontrolled data... Partially controlled data..."), the paragraph feels unified even when the science is complex.',
        ],
        keyTakeaway: 'Cohesion chains neighboring sentences together, while coherence keeps all sentence subjects orbiting one controlling idea; audit your Topic String vertically to detect drift.',
      },
      {
        heading: 'Daneš\'s Three Thematic Patterns & Demonstrative Shell Nouns',
        body: [
          'Czech linguist František Daneš (1974) mapped three canonical patterns linking Theme (Topic Position / Given Information) and Rheme (Stress Position / New Information) across coherent paragraphs. Constant Theme (T1 -> R1; T1 -> R2; T1 -> R3) repeats one anchor subject to profile multiple attributes of a single tool, organism, or cohort. Simple Linear Progression (T1 -> R1; T2 [= R1] -> R2; T3 [= R2] -> R3) zig-zags forward to explain causal chains, physical mechanisms, or stepwise derivations. Derived Themes introduce an overarching Hypertheme ("Plasticity entails two distinct fitness costs: constitutive and induced") and assign each branch to its own subsequent sentence.',
          'One of the sharpest cohesion devices in published scholarship is the Demonstrative + Evaluative Shell Noun ("This limitation", "This attenuation", "This discrepancy"; Schmid, 2000; Flowerdew, 2003; Swales & Feak, 2012). An unattended pronoun "This" leaves readers guessing whether you mean the previous noun or the entire previous clause. Naming the clause with a shell noun both locks down Old Information and signals your analytical stance in two words.',
          'See how Jin et al. (2021, Nature Communications, CC BY 4.0) execute this move in their CellChat Introduction: after noting that prior scRNA-seq tools pair single ligands with single receptors and illustrating multi-subunit TGFbeta signaling, Sentence 4 opens "More recently, to address this limitation, CellPhoneDB v2.0 has been developed..." Two words ("this limitation") encapsulate two entire preceding sentences and evaluate them simultaneously.',
        ],
        keyTakeaway: 'Match Daneš\'s thematic pattern (Constant, Linear, or Derived) to your analytical goal, and replace bare "This" with "This + evaluative shell noun" to anchor and judge prior claims cleanly.',
      },
      {
        heading: 'Breaking the Sentence-Initial Linker Overuse Trap',
        body: [
          'Multiple learner-corpus studies document a signature habit among non-native and especially East Asian academic writers: heavy overuse of sentence-initial additive and corroborative adverbials ("Furthermore", "Moreover", "In addition", "Besides", "Therefore") alongside underuse of nuanced contrastive and concessive subordination (Granger & Tyson, 1996; Bolton, Nelson, & Hung, 2002; Narita, Sato, & Sugiura, 2004 on Japanese EFL essays; Lei, 2012 on Chinese doctoral dissertations).',
          'Stuffing "Furthermore" and "Moreover" onto consecutive sentences creates two intellectual hazards. First, it produces an illusion of argumentation when the writer is merely listing disconnected facts. Second, it disguises broken logic: writers frequently drop "Moreover" before a contradiction or paste "Therefore" between two ideas missing a warrant.',
          'Use the Delete-the-Linker Diagnostic on every draft paragraph: temporarily strike out every sentence-initial "Furthermore", "Moreover", "In addition", and "Therefore." Read the naked sentences aloud. If the logical relation disappears, do NOT put the additive linker back; rebuild the true relationship through subordination ("Although...", "Whereas..."), colon-framed Derived Themes, medial contrast ("The control group, by contrast, ..."), or a shell-noun bridge ("To overcome this hardware-induced shift, ..."). Look at Matarazzo et al. (2022): one crisp semicolon pivot ("; yet extracting useful information in the field with sufficient precision remains challenging") outperforms three clunky additive adverbials.',
        ],
        keyTakeaway: 'Run the Delete-the-Linker Diagnostic: strip mechanical "Furthermore / Moreover" crutches and let concession, shell nouns, and thematic chaining carry real logical structure.',
      },
    ],
    labData: {
      title: 'Linear Thematic Progression & Delete-the-Linker Lab',
      sentences: [
        {
          id: 's3',
          role: 'Linear Step 3 (T3 = R2 -> R3)',
          text: 'Reduced nutrient supply, in turn, depresses phytoplankton primary productivity across oligotrophic ocean gyres.',
          given: 'Reduced nutrient supply (= restricted vertical nutrient mixing from Sentence 2)',
          newInfo: 'depresses phytoplankton primary productivity',
        },
        {
          id: 's1',
          role: 'Linear Step 1 (T1 -> R1)',
          text: 'Rising ocean surface temperatures accelerate the thermal stratification of upper water columns.',
          given: 'Rising ocean surface temperatures (T1)',
          newInfo: 'thermal stratification of upper water columns (R1)',
        },
        {
          id: 's4',
          role: 'Shell-Noun Synthesis (T4 = R3 -> Implication)',
          text: 'This biological slowdown weakens oceanic carbon export to deep waters, amplifying long-term warming feedbacks.',
          given: 'This biological slowdown (demonstrative + shell noun encapsulating R3)',
          newInfo: 'weakens oceanic carbon export and amplifies warming feedbacks',
        },
        {
          id: 's2',
          role: 'Linear Step 2 (T2 = R1 -> R2)',
          text: 'This stratification restricts vertical nutrient mixing from cooler deep layers into the sunlit photic zone.',
          given: 'This stratification (shell noun recapturing R1)',
          newInfo: 'restricts vertical nutrient mixing from deep layers (R2)',
        },
      ],
      correctOrder: ['s1', 's2', 's3', 's4'],
      linkerComparison: {
        overstuffed: '[Instructional Draft - Linker-Stuffed] Deep learning improves radiographic triage speed. Moreover, annotated medical datasets are expensive to curate. Furthermore, hospital scanners vary across manufacturers. Therefore, domain adaptation is important.',
        deletedLinkers: ['Moreover,', 'Furthermore,', 'Therefore,'],
        clean: '[Revised - Zero Additive Linkers, True Logical Architecture] Although deep learning accelerates radiographic triage, clinical deployment faces two bottlenecks: expensive expert annotation and cross-manufacturer scanner heterogeneity. To overcome this hardware-induced shift, domain-adaptation methods align feature distributions across imaging sites without requiring full re-annotation.',
        why: 'Deleting "Moreover", "Furthermore", and "Therefore" exposes that Sentences 2-3 actually contrast with Sentence 1 (bottlenecks, not additive benefits!) and Sentence 4 lacked a causal bridge. Replacing linkers with concession ("Although"), a Derived-Theme colon ("two bottlenecks:"), and a shell-noun bridge ("this hardware-induced shift") makes the argument airtight.',
      },
    },
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Diagnose Cohesive-Yet-Incoherent Topic Drift',
        prompt: 'Inspect the instructional five-sentence passage below. Every adjacent sentence pair repeats the final concept of the preceding sentence. Why does the paragraph still fail as academic prose?',
        jaPrompt: '以下の5文（模擬教材例）では、すべての隣接する文が前文末の語句を受け継いでいます。それでも学術パラグラフとして破綻している理由を正確に診断してください。',
        passage: '[Instructional Proof-of-Concept Passage] "Mitochondrial dysfunction impairs neuronal ATP synthesis. ATP synthesis depends on the proton gradient across the inner membrane. Membrane lipid bilayers are also widely studied in industrial liposome drug delivery. Drug delivery startups attracted record venture capital in 2021. Venture capital cycles closely track central-bank interest rates."',
        options: [
          {
            label: 'It achieves 100% local cohesion through given-to-new repetition but has 0% global coherence because its Topic String wanders across five unrelated domains',
            flawType: 'Cohesive Yet Incoherent',
            rationale: 'Correct. Local given-to-new chaining alone never guarantees coherence; without a unified Topic String anchored to one controlling idea, the paragraph dissolves into associative drift.',
          },
          {
            label: 'It lacks sentence-initial additive transitions such as "Furthermore" and "Moreover" between sentences',
            flawType: 'Linker-Overuse Myth',
            rationale: 'Incorrect. Dropping "Furthermore" or "Moreover" between neuronal mitochondria and central-bank interest rates would only mask broken global coherence without fixing it.',
          },
          {
            label: 'It violates IMRaD tense logic by using Simple Present in Sentences 1-3 and Simple Past in Sentence 4',
            flawType: 'Tense Misdiagnosis',
            rationale: 'Incorrect. Sentence 4 refers to a dated past event ("in 2021"), so Simple Past is grammatically valid; the fatal flaw is complete breakdown of global topic unity.',
          },
          {
            label: 'It uses passive voice in Sentence 3 ("are also widely studied")',
            flawType: 'False Passive Taboo',
            rationale: 'Incorrect. Passive voice in Sentence 3 actually preserves local cohesion ("Membrane lipid bilayers") cleanly; the error is semantic drift away from neuronal bioenergetics.',
          },
        ],
        correctIndex: 0,
      },
      writingTask: {
        title: 'Delete-the-Linker Reconstruction with Shell Nouns & Thematic Progression',
        prompt: 'Apply the Delete-the-Linker Diagnostic to the instructional draft below (modeled on smartphone bridge-monitoring challenges) and rewrite it into 85-130 words. Use ZERO sentence-initial additive linkers ("Furthermore", "Moreover", "In addition"), replace the unattended "This" with a demonstrative + evaluative shell noun, and organize the paragraph cleanly using Derived Themes or Linear Progression.',
        jaPrompt: '以下の接続語過多な模擬ドラフトに「接続語削除診断」を適用し、85〜130語に再構成してください。文頭の付加リンカー（Furthermore / Moreover / In addition）を一切使わず、単独の This を「指示語＋評価的シェル名詞」に改め、ダネシュの主題展開で論理を明確にしてください。',
        sourceMaterial: '[Instructional Linker-Stuffed Draft - Mobile Infrastructure Sensing]\n"Crowdsourced smartphone accelerometers offer a low-cost alternative to dedicated bridge sensor networks. Moreover, everyday passenger vehicles have heterogeneous suspension dynamics that distort raw vibration signals. Furthermore, urban GPS positioning errors introduce spatial uncertainty along multi-span bridges. In addition, uncontrolled rideshare trips vary unpredictably in driving speed and lane position. This makes modal frequency estimation difficult. Therefore, signal-aggregation algorithms across hundreds of vehicle passes are needed to isolate true structural resonances."',
        targetWords: '85-130 words',
        criteria: [
          'Contains zero sentence-initial additive linkers ("Furthermore", "Moreover", "In addition") and avoids mechanical "Therefore" padding.',
          'Recasts the hidden contrast between low-cost promise and field noise cleanly via concession ("Although...", "While...", or "; yet...").',
          'Replaces unattended "This" with a precise demonstrative + evaluative shell noun (such as "These sensing confounds", "This signal heterogeneity", or "To overcome these field distortions").',
          'Uses a clear Daneš pattern (Derived Themes listing the confounds, or Linear chaining from noise sources -> aggregation -> isolated modal frequencies).',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Concessive Frame + Derived-Theme Colon + Shell-Noun Bridge',
            text: 'Although crowdsourced smartphone accelerometers promise a low-cost alternative to dedicated bridge sensor networks, field deployment confronts three confounding noise sources: heterogeneous vehicle suspension dynamics, urban GPS positioning drift along multi-span decks, and unpredictable speed and lane variation across uncontrolled rideshare trips. Together, these sensing confounds obscure subtle structural vibrations within any single vehicle pass. Aggregating vibration spectra across hundreds of independent trips cancels vehicle-specific and spatial noise, allowing engineers to isolate a bridge\'s true modal frequencies reliably.',
            whyItWorks: 'Deletes all four mechanical linkers ("Moreover", "Furthermore", "In addition", "Therefore"), frames the promise-vs.-noise contrast with "Although", structures all three obstacles as clean Derived Themes after a colon, and replaces bare "This" with the evaluative shell noun "these sensing confounds."',
          },
          {
            label: 'Approach B: Semicolon Contrast + Linear Causal Chaining',
            text: 'Crowdsourced smartphone accelerometers could replace costly permanent sensor arrays on aging bridges; yet extracting accurate structural signals from everyday traffic remains technically demanding. Unlike laboratory instruments, uncontrolled rideshare trips introduce heterogeneous vehicle suspension resonances, variable driving speeds, and urban GPS positioning offsets. Because these field distortions corrupt single-trip measurements, individual recordings rarely reveal underlying bridge dynamics. Multi-trip spectral aggregation resolves this limitation by averaging out vehicle-dependent noise across hundreds of passes until coherent structural modal frequencies emerge.',
            whyItWorks: 'Echoes the crisp semicolon pivot seen in Matarazzo et al. (2022), chains linearly from uncontrolled trips -> "these field distortions" -> "this limitation" -> multi-trip spectral aggregation, and achieves complete logical flow with zero additive adverbials.',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // LESSON 10: Complex Arguments, Counterarguments & Complete Academic Essays
  // ===========================================================================
  {
    id: '10',
    partId: 'part-03',
    legacyIds: ['04.01'],
    title: 'Complex Arguments, Counterarguments & Complete Academic Essays',
    jaTitle: '複合論証・反論への誠実な応答・学術エッセイの全体設計',
    subtitle: 'Execute comparative and classificatory analysis, steelman rival interpretations through the Three-Move Concession Sequence, diagnose and repair six critical scientific fallacies, and bridge essay architecture directly into IMRaD manuscripts.',
    jaSubtitle: '比較・分類・定義による高度な論証、対立仮説を最強の形で受け止めるスティールマン反論構造、6大論理誤謬の診断と修復、そして学術エッセイ全体構成からIMRaD論文への架橋を完成させます。',
    guidingQuestion: 'Why does presenting your opponent\'s STRONGEST possible objection make your own scholarly thesis harder to refute, and how do six recurring scientific fallacies slip past smart researchers?',
    jaGuidingQuestion: '対立する立場を最も強力な形（スティールマン）で提示する方が、なぜ自分の主張をむしろ反駁されにくくするのか。また熟練研究者でも陥りやすい6つの論理誤謬をどう見抜き修復すべきでしょうか。',
    estMinutes: 35,
    labKind: 'fallacy-lab',
    paperIds: ['flores-2023'],
    languageFunctionIds: ['fn-06', 'fn-13'],
    videoIds: [],
    pillars: {
      what: 'Complex scholarly argumentation integrates analytical operations (criterion-based comparison, mutually exclusive classification, operational definition), the Three-Move Concession Sequence (Steelman -> Weigh/Delimit -> Recalibrate/Refute), rigorous defense against six high-impact scientific fallacies (Strawman, Post Hoc, Ecological Fallacy, Affirming the Consequent, Circular Reasoning, and Absence of Evidence != Evidence of Absence), and a complete Inverted-Funnel-to-Expanding-Funnel essay architecture.',
      why: 'Ignoring rival explanations invites immediate peer-review rejection, caricaturing them (Strawman) destroys trust, and committing statistical or inferential fallacies (like reading p = 0.24 in an underpowered sample as proof of safety; Altman & Bland, 1995) produces harmful scientific misinformation.',
      how: 'Organize comparisons by analytical criteria rather than isolated source summaries, state the strongest version of each counterargument before weighing its scope (modeled on Flores & Woodard, 2023), audit every causal and null claim against the six fallacy checks, and map your essay moves directly onto the IMRaD hourglass.',
      whenNot: 'Do NOT waste manuscript space refuting trivial, implausible objections that no competent specialist actually holds, and do NOT turn your Conclusion into a verbatim copy-paste of your Introduction thesis or sneak brand-new empirical data into the final paragraph.',
    },
    jaSummary: '高度な学術論証は、明確な評価軸に基づく比較・分類・操作的定義を土台とし、対立見解に対して「スティールマン化（最強の形で承認） -> 説明範囲の計量 -> 論証の再調整または反駁」の3段階で誠実に応答します（Flores & Woodard, 2023）。さらに、わら人形論法・前後即因果・生態学的誤謬（Robinson, 1950）・後件肯定・循環論法・「証拠の不在＝不在の証拠」の混同（Altman & Bland, 1995）という6大誤謬を修復し、逆三角形の導入から展開する学術エッセイ全体をIMRaD論文へ直結させます。',
    sections: [
      {
        heading: 'Comparing, Classifying, Defining & Steelmanning Counterarguments',
        body: [
          'Complex arguments rest on disciplined analytical operations before persuasion even begins. Effective comparison organizes prose by explicit analytical criteria (sensitivity, cost, scalability) rather than summarizing Option A in one isolated block and Option B in another. Effective classification creates mutually exclusive, exhaustive categories backed by crisp operational definitions, just as Matarazzo et al. (2022, Communications Engineering, CC BY 4.0) formally define Controlled, Uncontrolled, and Partially Controlled field datasets across seven exact controllability dimensions.',
          'Once your thesis is established, scholarly credibility depends on how you treat rival explanations. Weak writers either ignore objections or mock distorted caricatures. Publication-grade argumentation follows the Three-Move Concession Sequence: (1) Steelman / Acknowledge the strongest version of the counterargument or confounder honestly ("Although...", "An alternative interpretation is that..."); (2) Weigh / Delimit how much of the evidence that rival can actually explain; and (3) Recalibrate your claim\'s boundary or Refute the objection with targeted reasoning.',
          'Observe this engine at full power in Carolina Flores and Elise Woodard (2023, Philosophical Studies, CC BY 4.0): in Section 4 ("Objections and replies"), they signpost three distinct philosophical objections, grant genuine shared premises charitably ("The first objection grants that we criticize agents for their evidence-gathering..."), preview their thesis verdict ("We argue that each objection fails"), and systematically engage each one. Empirical scientists apply the same honesty when disclosing unmeasured confounders (Dethlefsen et al., 2008) or model boundaries (Chevin et al., 2010).',
        ],
        keyTakeaway: 'Never dodge or caricature rival explanations: define terms rigorously, steelman the strongest objection, weigh its explanatory reach, and either recalibrate your scope or refute it directly.',
      },
      {
        heading: 'Diagnosing and Repairing Six Critical Scientific Fallacies',
        body: [
          'Even mathematically sophisticated drafts fall prey to six recurring inferential fallacies. First, Strawman distorts a prior study\'s qualified estimate into an extreme caricature ("Previous studies claimed genetics completely determines intelligence") to inflate one\'s own novelty. Second, Post Hoc Ergo Propter Hoc infers causation solely from temporal sequence (claiming a dashboard cut hospital readmissions by 11% without checking seasonality, staffing, regression to the mean, or a concurrent control arm). Third, Ecological Fallacy (Robinson, 1950) projects aggregate group-level correlations (such as country-level chocolate sales vs. Nobel laureates) onto individual people.',
          'Fourth, Affirming the Consequent treats confirmation of one deductive prediction ("If our pathway drives stress response, proline rises; proline rose; therefore our pathway is confirmed") as conclusive proof while ignoring rival mechanisms (osmotic or thermal stress) that produce the exact same observation. Fifth, Circular Reasoning (Petitio principii / begging the question) smuggles the conclusion into the premise or measurement tool (validating Drug X solely via a self-built "Drug-X Improvement Index"). Note the Duke usage precision: "begs the question" means circular reasoning, NOT "raises the question."',
          'Sixth, Conflating Absence of Evidence with Evidence of Absence (Altman & Bland, 1995, BMJ; Sainani, 2009) misreads a non-significant p-value (for example, p = 0.24 in a small trial of n = 38 per arm with a wide 95% CI of 0.78 to 2.70) as proof of safety or zero effect. Always inspect statistical power and confidence-interval bounds before concluding that an effect is absent.',
        ],
        keyTakeaway: 'Audit every causal, comparative, and null claim against the six core fallacies: check control arms, units of analysis, rival mechanisms, independent metrics, and confidence-interval widths.',
      },
      {
        heading: 'Complete Academic Essay Architecture & the Direct Bridge to IMRaD',
        body: [
          'Every skill from Parts I, II, and III converges inside the architecture of a complete academic essay, which maps directly onto the IMRaD research manuscript taught in Part VI. The Introduction works as an Inverted Funnel across four disciplined moves: Territory/Shared Context (Present / Present Perfect, zero hype) -> Complication, Gap, or Debate ("However...") -> Exact Scope or Research Question -> Controlling Thesis and structural Roadmap (Claim + primary Warrant).',
          'The Body executes a chain of modular C-C-C paragraphs held together by thematic coherence and shell-noun bridges: Foundation Evidence Strands build the positive case, Escalation Strands deepen mechanisms or comparative criteria, and a dedicated Counterargument / Concession Block steelmans the strongest rival interpretation before recalibrating or refuting it.',
          'The Conclusion operates as an Expanding Funnel: it opens with a Synthesized Verdict (integrating the evidence arc without copy-pasting the Introduction thesis verbatim), articulates Theoretical or Practical Implications ("So what?"), names Explicit Limitations / Boundary Conditions with intellectual humility, and closes on a Generative Next Question identifying the exact empirical or conceptual test that follows next. Notice the one-to-one mapping: Essay Introduction = IMRaD CARS Introduction; Evidence Blocks = Methods & Results; Warrant Analysis & Counterargument = Discussion & Limitations; Expanding Conclusion = Closing Discussion.',
        ],
        keyTakeaway: 'An academic essay is an hourglass: narrow from shared territory to a defensible thesis, build modular evidence and steelmanned concession blocks, and expand out to synthesized implications, limits, and next tests.',
      },
    ],
    labData: {
      title: 'Six Critical Scientific Fallacies: X-Ray & Repair Lab',
      cases: [
        {
          id: 'strawman',
          fallacy: 'Strawman',
          flawedClaim: 'Previous researchers claimed that genetics completely determines intelligence, ignoring the environment altogether. (Instructional case)',
          diagnosis: 'Distorts prior quantitative behavioral genetics into an extreme, unheld caricature to make the current paper appear more original. Audit question: Did the cited studies assert total determinism, or did they report bounded heritability estimates within specific strata?',
          repairedClaim: 'Prior twin studies estimated moderate-to-high heritability for cognitive test scores within homogeneous socioeconomic strata, leaving open how severe environmental deprivation modifies genetic expression.',
          steelman: 'Proponents of high-heritability twin estimates explicitly emphasize that heritability is a population-specific variance ratio that depends on environmental homogeneity and does not imply fixed genetic determinism.',
          principle: 'Steelman prior literature accurately by preserving its original boundary conditions and statistical qualifiers before carving out your research gap.',
        },
        {
          id: 'post-hoc',
          fallacy: 'Post Hoc Ergo Propter Hoc',
          flawedClaim: 'Hospital readmissions fell 11% in the quarter after deploying our AI triage dashboard; thus, the dashboard reduced readmissions. (Instructional case)',
          diagnosis: 'Infers causation solely from temporal before-and-after order. Without a concurrent non-intervention control unit, seasonal respiratory cycles, concurrent staffing changes, discharge coding shifts, or regression to the mean could explain the 11% drop.',
          repairedClaim: 'Hospital readmissions fell 11% in the quarter following dashboard deployment; however, without a concurrent non-intervention control unit, seasonal declines and concurrent staffing changes cannot be ruled out.',
          steelman: 'An alternative explanation is that winter-to-spring declines in respiratory admissions and newly hired discharge nurses accounted for most of the 11% readmission drop independently of the triage dashboard.',
          principle: 'Temporal sequence alone never warrants causal claims; specify what concurrent controls or quasi-experimental designs are missing.',
        },
        {
          id: 'ecological',
          fallacy: 'Ecological Fallacy (Robinson, 1950)',
          flawedClaim: 'Countries with higher per-capita chocolate consumption win more Nobel Prizes (r = 0.79); therefore, individuals who eat more chocolate enhance their cognitive achievement. (Instructional case)',
          diagnosis: 'Commits a unit-of-analysis leap (Robinson, 1950): infers an individual-level dietary mechanism directly from an aggregate country-level correlation heavily confounded by national GDP, education systems, and R&D investment.',
          repairedClaim: 'National per-capita chocolate consumption correlates positively with Nobel laureate density at the country level (r = 0.79), an ecological association likely confounded by national wealth and R&D investment rather than reflecting an individual-level dietary effect.',
          steelman: 'Because national wealth simultaneously drives luxury food purchasing and long-term public research funding, aggregate country statistics can exhibit strong correlations even when zero dietary effect exists within individuals.',
          principle: 'Keep the unit of your claim (country, city, hospital) identical to the unit of your statistical analysis unless individual-level data confirm the mechanism.',
        },
        {
          id: 'affirming-consequent',
          fallacy: 'Affirming the Consequent',
          flawedClaim: 'Our model predicts that stressed plants will accumulate proline; because treated plants showed elevated proline, our drought-signaling pathway is confirmed. (Instructional case)',
          diagnosis: 'Treats observing one predicted outcome (O) as conclusive proof of Hypothesis H1 ("If H1 -> O; O observed; therefore H1"), ignoring underdetermination: rival mechanisms (osmotic shock, heat stress, nitrogen imbalance) independently induce proline accumulation.',
          repairedClaim: 'Elevated proline in treated plants is consistent with our proposed drought-signaling pathway; however, because osmotic and thermal stress independently induce proline accumulation, targeted receptor-knockout assays are required to isolate the specific mechanism.',
          steelman: 'Because non-specific osmotic shock and thermal damage trigger proline synthesis via independent transcriptional routes, elevated proline alone cannot distinguish our proposed receptor pathway from general cellular stress.',
          principle: 'An observation matching your prediction is "consistent with" your hypothesis, never conclusive proof until competing hypotheses predicting the same observation are ruled out.',
        },
        {
          id: 'circular',
          fallacy: 'Circular Reasoning / Begging the Question',
          flawedClaim: 'Drug X improves sleep quality because patients taking Drug X achieved higher scores on our newly created Drug-X Sleep-Improvement Index. (Instructional case)',
          diagnosis: 'Smuggles the desired conclusion into an unvalidated, non-independent measurement instrument (Petitio principii). Also remember Duke\'s usage precision: "begs the question" means circular assumption, NOT "raises the question."',
          repairedClaim: 'Patients randomized to Drug X showed a 22-minute reduction in polysomnography-verified sleep-onset latency (95% CI: 14-30 min) compared with placebo.',
          steelman: 'Without validation against an external clinical benchmark such as polysomnography, an author-constructed composite index may simply weight subjective sensations associated with the drug rather than genuine restorative sleep.',
          principle: 'Anchor claims to objective, independently validated outcome measures defined prior to testing the intervention.',
        },
        {
          id: 'absence-of-evidence',
          fallacy: 'Absence of Evidence != Evidence of Absence (Altman & Bland, 1995)',
          flawedClaim: 'Adverse cardiac events did not differ significantly between Drug A and placebo (n = 38 per arm, p = 0.24), proving that Drug A is cardiovascularly safe. (Instructional case)',
          diagnosis: 'Misinterprets a non-significant p-value in an underpowered sample (n = 38 per arm) as proof of zero risk. When the 95% confidence interval spans RR = 0.78 to 2.70, the data remain fully compatible with a more than twofold increase in cardiac harm!',
          repairedClaim: 'Adverse cardiac event rates did not differ significantly between Drug A and placebo (RR = 1.45, 95% CI: 0.78-2.70, p = 0.24); given the wide confidence interval and limited sample size (n = 38 per arm), a clinically meaningful increase in risk cannot be excluded.',
          steelman: 'Although the observed p-value exceeded 0.05, the point estimate (RR = 1.45) and upper 95% CI bound (2.70) remain consistent with substantial cardiac harm that a 76-patient trial lacks statistical power to rule out.',
          principle: 'Always pair non-significant p-values with effect estimates and 95% confidence intervals so readers can see what magnitude of harm or benefit the sample could still conceal.',
        },
      ],
    },
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Identify the Statistical & Logical Fallacy in a Clinical Safety Claim',
        prompt: 'Read the simulated clinical trial excerpt below and identify which of the six critical scientific fallacies invalidates its conclusion.',
        jaPrompt: '以下の模擬臨床試験の抜粋を読み、この結論を破綻させている論理誤謬を6類型の中から特定してください。',
        passage: '[Simulated Instructional Clinical Excerpt] "In our phase-II trial (n = 38 per arm), adverse cardiac events did not differ significantly between Drug A and placebo (RR = 1.45, 95% CI: 0.78-2.70, p = 0.24). Therefore, these results prove that Drug A carries no elevated cardiovascular risk."',
        options: [
          {
            label: 'Conflating Absence of Evidence with Evidence of Absence (Altman & Bland, 1995)',
            flawType: 'Absence of Evidence != Evidence of Absence',
            rationale: 'Correct. A non-significant p-value (0.24) in a small trial of 38 patients per arm with a wide 95% CI extending up to RR = 2.70 merely shows insufficient statistical power to detect an effect; it cannot prove cardiovascular safety.',
          },
          {
            label: 'Ecological Fallacy (Robinson, 1950)',
            flawType: 'Unit-of-Analysis Confusion',
            rationale: 'Incorrect. The trial analyzed individual randomized patients rather than aggregate city- or country-level averages.',
          },
          {
            label: 'Strawman Fallacy',
            flawType: 'Caricature of Prior Literature',
            rationale: 'Incorrect. No rival researcher\'s position is being caricatured here; the flaw lies in misinterpreting an underpowered null p-value.',
          },
          {
            label: 'Circular Reasoning (Petitio principii)',
            flawType: 'Self-Referential Definition',
            rationale: 'Incorrect. Adverse cardiac events are a standard clinical endpoint rather than a circularly constructed index; the error is treating p > 0.05 as proof of zero risk.',
          },
        ],
        correctIndex: 0,
      },
      writingTask: {
        title: 'Construct a Fallacy-Free Argument + Steelmanned Counterargument Sequence',
        prompt: 'Using the simulated urban epidemiology brief below, write a cohesive two-paragraph scholarly argument (150-220 words) consisting of: Paragraph 1 (bounded thesis + calibrated ecological evidence avoiding both Ecological Fallacy and Post Hoc overclaiming) and Paragraph 2 (Three-Move Concession Sequence steelmanning the socioeconomic/healthcare-access counterargument, weighing what remains plausible, and proposing the exact longitudinal or natural-experiment test required next).',
        jaPrompt: '以下の模擬都市疫学データを用い、2パラグラフ構成の学術論証（150〜220語）を執筆してください。第1段落では生態学的誤謬と前後即因果を避けて慎重な主張と根拠を述べ、第2段落では社会経済・医療アクセス要因という最強の反論をスティールマン化したうえで3段階の譲歩・再調整と次の検証設計を示してください。',
        sourceMaterial: '[Simulated Instructional Epidemiology Brief]\n- Aggregate observation: Across 24 mid-sized European cities, municipalities in the top quartile of protected bike-lane density (km per 100,000 residents) reported 14% lower age-standardized cardiovascular mortality than bottom-quartile cities (r = -0.62, p = 0.001).\n- Proposed public-health hypothesis: Protected cycling infrastructure encourages routine moderate aerobic commuting, lowering cardiovascular risk over time.\n- Strongest competing explanation (to steelman): Wealthier, higher-education municipalities simultaneously invest more in cycling infrastructure, maintain stricter air-pollution rules, and offer better preventive cardiology access; individual cycling habits were NOT measured in this city-level dataset.\n- Next scientific step: Individual-level longitudinal cohorts or natural-experiment difference-in-differences studies tracking residents before and after new bike-lane corridors open.',
        targetWords: '150-220 words',
        criteria: [
          'Avoids Ecological Fallacy explicitly: keeps the observed correlation strictly at the city level (r = -0.62, 14% lower age-standardized mortality across 24 cities) without claiming individual commuters gained proven protection.',
          'Steelmans the competing socioeconomic, air-quality, and preventive-care confounder charitably and accurately rather than dismissing it.',
          'Executes the Three-Move Concession Sequence cleanly (Acknowledge rival -> Weigh/delimit what city data can and cannot establish -> Recalibrate claim and propose an individual-level longitudinal or difference-in-differences test).',
          'Demonstrates Parts I-III mastery: claim-bearing topic sentences, demonstrative + shell noun cohesion, zero stacked additive linkers, and calibrated Hyland stance.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Two-Paragraph Thesis + Three-Move Steelmanned Concession',
            text: 'Cross-city ecological data point to a meaningful municipal-level link between protected cycling infrastructure and lower cardiovascular mortality, though they fall short of establishing individual causal benefit. Across 24 mid-sized European cities, municipalities in the top quartile of protected bike-lane density recorded 14% lower age-standardized cardiovascular mortality than bottom-quartile cities (r = -0.62, p = 0.001). While this correlation is consistent with the hypothesis that safe cycling networks foster habitual aerobic commuting, treating a city-level association as proof of individual risk reduction would commit an ecological fallacy because individual commuting behaviors were not measured.\n\nA strong competing explanation holds that municipal wealth and governance confound this association. Higher-income, better-educated cities routinely fund cycling lanes alongside stricter air-pollution standards and broader access to preventive cardiology, all of which independently lower cardiovascular mortality. Because aggregate municipal indices cannot disentangle physical-activity pathways from broader socioeconomic advantages, policymakers should treat these findings as hypothesis-generating rather than definitive causal evidence. Natural-experiment difference-in-differences studies tracking individual-level health outcomes before and after new protected bike corridors open are therefore needed to test whether infrastructure expansion directly reduces cardiovascular risk.',
            whyItWorks: 'Combines Parts I-III craft at full essay scale: Paragraph 1 keeps the ecological boundary intact without Post Hoc or individual-level leaps; Paragraph 2 steelmans the socioeconomic rival charitably, weighs its scope via "this association" and "these findings", and closes with a generative quasi-experimental next step.',
          },
          {
            label: 'Approach B: Compact Mini-Essay Arc (Funnel Intro -> Steelmanned Audit -> Expanding Horizon)',
            text: 'Expanding protected cycling infrastructure is widely promoted as a scalable cardiovascular prevention strategy, yet aggregate urban comparisons require careful inferential boundaries. In an analysis of 24 mid-sized European cities, top-quartile bike-lane density correlated inversely with age-standardized cardiovascular mortality (r = -0.62, p = 0.001), corresponding to a 14% mortality gap relative to bottom-quartile municipalities. Although routine active commuting offers a plausible biological mechanism for this city-level disparity, the dataset lacks individual-level exposure tracking, preventing direct inference about individual commuters.\n\nAdmittedly, structural confounding provides an equally compelling account of the observed gradient. Affluent cities with strong municipal tax bases invest simultaneously in protected bike networks, clean-air regulations, and preventive healthcare services; attributing lower mortality solely to bike lanes risks both ecological fallacy and confounding bias. Nevertheless, the magnitude and consistency of the urban gradient justify rigorous causal evaluation. Future longitudinal cohorts linking individual cycling uptake to staggered bike-lane rollouts across socioeconomically matched districts can isolate infrastructure effects from municipal wealth and guide evidence-based urban health investment.',
            whyItWorks: 'Demonstrates a complete mini-essay arc: inverted-funnel opening, precise quantitative scope, candid steelmanning ("Admittedly..."), calibrated defense ("Nevertheless..."), and an expanding-funnel conclusion proposing the exact matched longitudinal design required.',
          },
        ],
      },
    },
  },
];
