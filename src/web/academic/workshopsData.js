// Longitudinal Writing Workshops & Specialized Non-IMRaD Genre Studios
// All 6 research dossiers below are SIMULATED INSTRUCTIONAL DATASETS created solely
// for longitudinal academic writing practice inside Artico. Never cite them as real studies.

export const WORKSHOP_DISCLAIMER = {
  en: 'Simulated Instructional Research Datasets: Created solely for longitudinal writing practice. Do not cite these simulated cases as real published papers.',
  ja: '学習用シミュレーション研究データセット：論文執筆プロセスの段階的な練習のために作成した架空事例です。実在の学術論文として引用しないでください。',
}

export const WORKSHOPS = [
  // =========================================================================
  // 1. BIOMEDICAL / PUBLIC HEALTH RCT (8-STAGE MANUSCRIPT WORKSHOP)
  // =========================================================================
  {
    slug: 'circadian-rct',
    kind: 'manuscript',
    simulatedBadge: 'Simulated Dataset (Instructional Only)',
    jaSimulatedBadge: '学習用シミュレーションデータ（架空事例）',
    discipline: 'Biomedical / Public Health RCT',
    jaDiscipline: '医学・公衆衛生（ランダム化比較試験）',
    shortTitle: 'Circadian Light-Timing RCT',
    jaShortTitle: '交代勤務看護師の光介入RCT',
    title: 'Digital Light-Timing Protocol vs. Standard Sleep-Hygiene Coaching on Rotating-Shift Nurse Sleep Efficiency and Morning Cortisol',
    jaTitle: '交代勤務看護師の睡眠効率および朝のコルチゾールに対するデジタル光タイミング介入と標準睡眠衛生指導の比較試験',
    targetVenue: 'Simulated Target: Journal of Occupational & Behavioral Sleep Medicine (CONSORT 2025)',
    reportingStandard: 'CONSORT 2025 (30-item checklist + participant flow diagram)',
    studySummary: 'Simulated two-site, 6-week, parallel-group randomized controlled trial (N = 112 rotating-shift hospital nurses; 1:1 allocation stratified by hospital site and ICU vs. medical-surgical unit). Primary outcome: 7-day wrist actigraphy sleep efficiency improved by +4.8 percentage points (95% CI: 1.9 to 7.7, p = 0.002, d = 0.56). Secondary outcome: salivary cortisol awakening response (CAR) was null/inconclusive (-0.8 nmol/L, 95% CI: -2.4 to 0.8, p = 0.31).',
    jaStudySummary: '2病院の交代勤務看護師112名を対象とした6週間・1:1割付のランダム化比較試験（架空事例）。主要評価項目のアクチグラフィ睡眠効率は+4.8パーセントポイント改善（95% CI: 1.9〜7.7, p = 0.002, d = 0.56）。副次評価項目の起床時コルチゾール反応（CAR）は差が不明確（-0.8 nmol/L, 95% CI: -2.4〜0.8, p = 0.31）。',
    backgroundNotes: [
      'Rotating-shift hospital nurses experience recurrent circadian misalignment between work schedules and endogenous melatonin/cortisol rhythms, contributing to fragmented recovery sleep.',
      'Standard hospital wellness programs rely on static sleep-hygiene handouts that ignore individual shift-transition direction (day-to-night vs. night-to-day).',
      'Timed blue-enriched light exposure and blue-blocking glasses can shift circadian phase in controlled laboratory protocols, but pragmatic hospital effectiveness across active rotating-shift wards remains uncertain.',
      'Trial design note (simulated): Participants were unblinded due to behavioral light exposure; wrist actigraphy scorers and salivary ELISA technicians remained blinded to arm allocation.',
    ],
    datasetTable: {
      caption: 'Table 1 (Simulated Instructional Dataset). Baseline-Adjusted 6-Week Outcomes in Rotating-Shift Nurses (N = 112 Randomized; ITT Mixed-Effects Model)',
      columns: ['Outcome / Metric', 'Light-Timing Arm (n = 56)', 'Standard Coaching (n = 56)', 'Adjusted Diff (95% CI)', 'Exact p / Effect'],
      rows: [
        ['Baseline sleep efficiency, mean (SD)', '76.4% (7.8)', '76.6% (8.0)', 'Balanced at baseline', 'Stratified 1:1'],
        ['Week 6 actigraphy sleep efficiency (Primary)', '82.1% (7.1)', '77.4% (7.9)', '+4.8 pp (1.9 to 7.7)', 'p = 0.002, d = 0.56'],
        ['Baseline salivary CAR, mean (SD)', '8.9 nmol/L (4.1)', '9.1 nmol/L (4.3)', 'Balanced at baseline', '2 recovery mornings'],
        ['Week 6 salivary CAR (Secondary)', '8.2 nmol/L (3.9)', '9.1 nmol/L (4.2)', '-0.8 nmol/L (-2.4 to 0.8)', 'p = 0.31 (inconclusive)'],
        ['Night-shift ICU subgroup attrition', '4 / 28 (14.3%)', '2 / 28 (7.1%)', '+7.1 pp higher loss', 'Sensitivity check needed'],
        ['Overall 6-week completion', '50 / 56 (89.3%)', '52 / 56 (92.9%)', '102 / 112 (91.1%) total', 'MI + tipping-point'],
        ['Mild transient evening glare / eye strain', '5 / 56 (8.9%)', '0 / 56 (0.0%)', '0 serious adverse events', 'CONSORT 2025 harms'],
      ],
      footnote: 'Simulated instructional data only. CAR = cortisol awakening response (area under the curve with respect to increase across 0, 30, and 45 min post-wake). pp = percentage points. ITT = intention-to-treat using linear mixed-effects models adjusted for baseline value, site, and unit stratum with multiple imputation (m = 20).',
    },
    chartData: {
      kind: 'grouped-ci',
      title: 'Simulated Figure 1. Week-6 Primary and Secondary Trial Outcomes (95% CIs)',
      subtitle: 'Primary wrist actigraphy sleep efficiency improved (+4.8 pp, p = 0.002), whereas secondary salivary CAR remained inconclusive (-0.8 nmol/L, p = 0.31).',
      caption: 'Points and whiskers show Week-6 arm means with 95% confidence intervals (simulated ITT dataset, n = 56 per arm). Between-group adjusted differences (95% CI) are summarized below each panel.',
      panels: [
        {
          id: 'sleep',
          label: 'Panel A: Actigraphy Sleep Efficiency (%)',
          unit: '%',
          min: 70,
          max: 88,
          ticks: [70, 74, 78, 82, 86],
          annotation: 'Adj. diff: +4.8 pp (95% CI: 1.9 to 7.7, p = 0.002, d = 0.56)',
          bars: [
            { label: 'Light-Timing', value: 82.1, ciLow: 80.2, ciHigh: 84.0, tone: 'primary' },
            { label: 'Standard Coaching', value: 77.4, ciLow: 75.3, ciHigh: 79.5, tone: 'neutral' },
          ],
        },
        {
          id: 'car',
          label: 'Panel B: Salivary CAR (nmol/L)',
          unit: 'nmol/L',
          min: 4,
          max: 13,
          ticks: [4, 6, 8, 10, 12],
          annotation: 'Adj. diff: -0.8 nmol/L (95% CI: -2.4 to 0.8, p = 0.31)',
          bars: [
            { label: 'Light-Timing', value: 8.2, ciLow: 7.1, ciHigh: 9.3, tone: 'primary' },
            { label: 'Standard Coaching', value: 9.1, ciLow: 7.9, ciHigh: 10.3, tone: 'neutral' },
          ],
        },
      ],
    },
    limitations: [
      'Unblinded participants: Nurses knew whether they received dynamic light-timing schedules or static sleep-hygiene coaching, introducing potential expectancy and behavioral co-intervention bias.',
      'Differential attrition in night-shift ICU arm: 4 of 28 (14.3%) intervention ICU nurses dropped out vs. 2 of 28 (7.1%) control ICU nurses, raising missing-not-at-random (MNAR) sensitivity concerns.',
      'Short 6-week duration: Establishes short-term actigraphic sleep efficiency gains only; cannot determine 6- or 12-month adherence, burnout, or clinical error reduction.',
      'Inconclusive endocrine outcome: Salivary CAR variability was high and lacked phase-reference biomarkers such as dim-light melatonin onset (DLMO).',
    ],
    reviewerComments: [
      {
        id: 'R1.1',
        reviewer: 'Reviewer 1 (Biostatistics & Trial Methodology)',
        severity: 'Major Methodological Critique',
        quote: 'Attrition in the night-shift ICU intervention subgroup reached 14.3% (4/28), twice the rate in the control ICU subgroup (7.1%, 2/28). Because missing-at-random (MAR) multiple imputation may bias treatment estimates upward if non-completers experienced poor sleep adaptation, the authors must report complete-case results and a delta-adjusted MNAR tipping-point analysis, alongside a CONSORT flow breakdown by unit.',
        editorialHint: 'Apply Noble (2017) Rules 2, 4, 7, 8: thank the reviewer, lead directly with the sensitivity analysis result (e.g., showing how large an unfavorable shift in dropouts would be required to move the lower 95% CI below zero), quote the exact new Methods/Results text, and specify revised section/line locations.',
      },
      {
        id: 'R1.2',
        reviewer: 'Reviewer 1 (Biostatistics & Trial Methodology)',
        severity: 'Major Spin / Overclaiming Warning',
        quote: 'In the Abstract and Discussion, the manuscript describes the protocol as "clinically transformative for physiological stress recovery." However, the secondary salivary CAR difference was -0.8 nmol/L (95% CI: -2.4 to 0.8, p = 0.31), which is statistically compatible with both a small reduction and a small increase. Please remove all claims of endocrine stress recovery and calibrate interpretation to the observed actigraphy outcome.',
        editorialHint: 'Accept full responsibility (Noble Rule 3), strip all spin/hype language, explain the CAR compatibility interval transparently, and quote the exact calibrated Abstract and Discussion replacements.',
      },
      {
        id: 'R2.1',
        reviewer: 'Reviewer 2 (Occupational Sleep Medicine)',
        severity: 'Out-of-Scope Extension Request',
        quote: 'Six weeks is too brief to demonstrate durable workplace impact. Before this manuscript can be considered further, the authors should extend follow-up to 12 months and collect hospital sick-leave and nurse turnover records.',
        editorialHint: 'Politely decline an infeasible new trial phase with clear scientific and ethical rationale (protocol and IRB consent covered 6 weeks only; cohort is already closed), explicitly bound all efficacy claims in Title/Abstract/Discussion to 6-week short-term outcomes, and reframe 12-month durability as a concrete next-phase trial question.',
      },
    ],
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Research Argument, Question & Contribution',
        jaTitle: '研究の論拠・問い・貢献の定義',
        targetWords: '110-180 words',
        goal: 'Formulate a crisp PICO research question, falsifiable primary hypothesis, and calibrated contribution claim that respects both the positive primary finding and the inconclusive secondary biomarker.',
        prompt: 'Draft a structured Stage 1 Brief containing: (1) a single-sentence PICO research question, (2) separate primary and secondary hypotheses (explicitly avoiding post-hoc HARKing), and (3) a 2-sentence contribution statement stating what this simulated 6-week trial adds and what it does NOT establish.',
        jaPrompt: '次の3要素を含むステージ1の要旨を作成してください：(1) PICO形式の1文のリサーチクエスチョン、(2) 主要・副次仮説の明確な区別、(3) この6週間試験が示すことと示さないことを限定した2文の貢献声明。',
        sourceBrief: {
          heading: 'Stage 1 Raw Inputs (Simulated RCT Dossier)',
          points: [
            'Population: N = 112 rotating-shift nurses across 2 urban teaching hospitals (ICU and medical-surgical units).',
            'Intervention vs. Comparator: 6-week dynamic app-guided light-timing protocol + blue-blocking glasses vs. standard static sleep-hygiene coaching.',
            'Primary Outcome: 7-day wrist actigraphy sleep efficiency (%) at Week 6 (+4.8 pp, 95% CI: 1.9 to 7.7, p = 0.002, d = 0.56).',
            'Secondary Outcome: Salivary CAR (-0.8 nmol/L, 95% CI: -2.4 to 0.8, p = 0.31).',
          ],
        },
        criteria: [
          'Research question specifies Population, Intervention, Comparator, Primary Outcome, and 6-week timeframe (PICO).',
          'Distinguishes clearly between the prespecified primary behavioral outcome (actigraphy sleep efficiency) and the secondary endocrine outcome (salivary CAR).',
          'Contribution statement avoids hype words ("transformative", "proves") and bounds efficacy to short-term 6-week actigraphic sleep efficiency.',
          'Explicitly acknowledges that endocrine stress modulation was not demonstrated.',
        ],
        workedModel: {
          label: 'Worked Stage 1 Model (Calibrated Biomedical Framing)',
          text: 'Research Question: Among hospital nurses working rotating shifts (P), does a 6-week digital light-timing protocol (I), compared with standard sleep-hygiene coaching (C), improve wrist-actigraphy sleep efficiency (primary O) and attenuate morning salivary cortisol awakening response (secondary O)?\n\nHypotheses: We hypothesized that shift-synchronized light exposure and evening blue-light attenuation would increase 6-week actigraphic sleep efficiency relative to static sleep-hygiene coaching, and secondarily reduce morning salivary CAR.\n\nContribution Statement: This two-site randomized trial translates laboratory circadian-lighting schedules into an active hospital rotating-shift workflow, showing a moderate short-term improvement in objective sleep efficiency (+4.8 percentage points over 6 weeks) with mild, self-limiting glare side effects. However, the trial does not establish endocrine stress recovery, given the inconclusive CAR estimate (-0.8 nmol/L, 95% CI: -2.4 to 0.8), nor does it evaluate durability beyond 6 weeks.',
          editorialNotes: [
            'Front-loads all five PICO elements in a single testable sentence rather than a vague topic phrase.',
            'Separates primary from secondary outcomes upfront so later null reporting reads as transparent science rather than failure.',
            'Explicitly scopes the claim to 6 weeks and objective actigraphy, preempting peer-review spin warnings.',
          ],
        },
      },
      {
        id: 's2',
        step: 2,
        title: 'Structured Manuscript Outline & Figure Arc',
        jaTitle: '論文全体の構成案と図表ストーリー',
        targetWords: '140-220 words',
        goal: 'Architect an evidence-first IMRaD outline and declarative figure/table plan following Mensh & Kording (2017) before writing body prose.',
        prompt: 'Build a figure-led IMRaD skeleton for this trial: (1) list the planned CONSORT visual architecture (Figure 1 Participant Flow, Table 1 Baseline Characteristics, Figure 2 Primary & Secondary Week-6 Outcomes, Table 2 Harms & Sensitivity Analyses) with a 1-sentence declarative takeaway under each visual, and (2) map the 4 IMRaD sections in 1-2 bullets each so every Introduction question matches a Method, a Result, and a Discussion answer.',
        jaPrompt: '図表主導（Mensh & Kording 2017）のIMRaD構成案を作成してください。(1) CONSORTに沿った主要図表4点のタイトルと1文の主張、(2) Introduction〜Discussionの対応関係（対称性）を簡潔に整理してください。',
        sourceBrief: {
          heading: 'Stage 2 Figure-Led Planning Notes',
          points: [
            'CONSORT 2025 requires a participant flow diagram documenting screening, randomization (n = 56 vs. 56), unit-level retention (14.3% ICU intervention attrition vs. 7.1% ICU control), and ITT analysis counts.',
            'Primary visual must display both the positive primary outcome (+4.8 pp) and the inconclusive secondary CAR outcome (-0.8 nmol/L) side by side with 95% CIs.',
            'Harms table must capture mild evening glare (5/56 vs. 0/56) and confirm zero serious adverse events.',
          ],
        },
        criteria: [
          'Includes a CONSORT participant flow figure explicitly accounting for differential night-shift ICU attrition.',
          'Gives each planned figure/table a concrete takeaway sentence instead of a vague label like "Results graph".',
          'Maintains strict IMRaD symmetry between research question, statistical methods, results order, and discussion opening.',
          'Schedules sensitivity and harms reporting explicitly rather than hiding them.',
        ],
        workedModel: {
          label: 'Worked Stage 2 Model (Figure-Led IMRaD Blueprint)',
          text: 'Planned Visual Arc:\n- Figure 1 (CONSORT 2025 Flow Diagram): Tracks screening, 1:1 stratified randomization (n = 56 per arm across 2 sites), and differential Week-6 follow-up (14.3% attrition in night-shift ICU intervention vs. 7.1% control), confirming N = 112 analyzed by ITT.\n- Table 1 (Baseline Characteristics): Demonstrates balanced demographics, shift rotation ratios, baseline sleep efficiency (76.4% vs. 76.6%), and baseline CAR (8.9 vs. 9.1 nmol/L) across arms.\n- Figure 2 (Week-6 Primary & Secondary Outcomes with 95% CIs): Displays the +4.8 pp sleep efficiency gain (p = 0.002, d = 0.56) alongside the inconclusive CAR difference (-0.8 nmol/L, p = 0.31) so readers inspect both endpoints simultaneously.\n- Table 2 (Sensitivity Analyses & Harms): Reports complete-case and MNAR tipping-point bounds alongside mild transient evening glare (5/56 vs. 0/56; 0 serious adverse events).\n\nIMRaD Symmetry Plan:\n- Introduction (CARS): Shift-work circadian burden -> failure of static handouts -> pragmatic 2-site RCT testing dynamic light-timing on sleep efficiency and CAR.\n- Methods (CONSORT 2025): Stratified randomization, intervention dosing, blinded actigraphy/ELISA scoring, ITT mixed-effects model, MI + MNAR sensitivity.\n- Results (Storyline): Recruitment/retention -> Primary actigraphy gain -> Secondary null CAR -> Subgroup/sensitivity checks & harms.\n- Discussion (Inverted Funnel): Direct 6-week verdict -> comparison to lab phase-shift studies -> why CAR stayed inconclusive -> limitations (unblinding, ICU attrition, 6-week horizon) -> multicenter durability trial next step.',
          editorialNotes: [
            'Pairing the positive primary endpoint and null secondary endpoint in Figure 2 enforces visual transparency.',
            'Checking IMRaD symmetry before drafting prevents writing an Introduction that promises long-term burnout prevention.',
          ],
        },
      },
      {
        id: 's3',
        step: 3,
        title: 'Title, Abstract & CARS Introduction',
        jaTitle: 'タイトル・構造化アブストラクト・CARS序論',
        targetWords: '220-320 words',
        goal: 'Write a CONSORT-compliant compound title, a concise structured abstract with exact estimates and limitations, and a tight 3-move CARS Introduction.',
        prompt: 'Draft: (1) a CONSORT-compliant study title identifying the randomized controlled design, (2) a structured Abstract (Background, Methods, Results, Conclusions - include exact estimates, 95% CIs, exact p-values, and key limitation), and (3) a focused 1-paragraph CARS Introduction executing Move 1 (Territory), Move 2 (Collegial Gap Pivot), and Move 3 (Present Study Objective).',
        jaPrompt: '(1) 試験デザインを明示したCONSORT準拠のタイトル、(2) 具体的な推定値・95%信頼区間・正確なp値・主要限界を含む構造化アブストラクト、(3) SwalesのCARS 3ムーブを満たす簡潔な序論段落を執筆してください。',
        sourceBrief: {
          heading: 'Stage 3 Drafting Rules (CONSORT 2025 + Swales 2004)',
          points: [
            'Title must front-load search terms and disclose "a randomized controlled trial" without hype adjectives.',
            'Structured Abstract must match Results numbers to the decimal place (+4.8 pp, 95% CI: 1.9 to 7.7, p = 0.002; CAR -0.8 nmol/L, 95% CI: -2.4 to 0.8, p = 0.31) and name unblinding/6-week duration.',
            'CARS Move 2 must credit static sleep-hygiene programs fairly before pivoting to their limitation on rotating shifts.',
          ],
        },
        criteria: [
          'Title names intervention, population, primary outcome, and "randomized controlled trial" without hype.',
          'Abstract reports exact point estimates, 95% CIs, and exact p-values for BOTH primary and secondary outcomes.',
          'Abstract conclusions state a calibrated 6-week claim and acknowledge key methodological constraints.',
          'CARS Introduction progresses cleanly from Move 1 (territory) -> Move 2 (collegial gap pivot) -> Move 3 (present trial objective).',
        ],
        workedModel: {
          label: 'Worked Stage 3 Model (CONSORT Title, Structured Abstract & CARS Intro)',
          text: 'Title: Digital Light-Timing Protocol Versus Standard Sleep-Hygiene Coaching for Sleep Efficiency in Rotating-Shift Nurses: A Two-Site Randomized Controlled Trial\n\nStructured Abstract:\nBackground: Rotating-shift nurses experience chronic circadian misalignment, yet standard hospital sleep-hygiene programs rarely adapt to dynamic shift transitions. We evaluated whether a digital light-timing protocol improves objective sleep efficiency and morning cortisol regulation over 6 weeks.\nMethods: Across two teaching hospitals, 112 rotating-shift nurses were randomized 1:1 (stratified by site and ICU vs. medical-surgical unit) to a smartphone-guided light-timing protocol with evening blue-blocking glasses (n = 56) or standard sleep-hygiene coaching (n = 56). Actigraphy analysts and laboratory technicians were blinded; participants were unblinded. Primary outcome was 7-day wrist-actigraphy sleep efficiency at Week 6; secondary outcome was morning salivary cortisol awakening response (CAR), analyzed by intention-to-treat linear mixed-effects models.\nResults: Overall 6-week retention was 102/112 (91.1%), with higher attrition in the night-shift ICU intervention subgroup (4/28 [14.3%] vs. 2/28 [7.1%] control). At Week 6, adjusted sleep efficiency was 4.8 percentage points higher in the light-timing arm (82.1% vs. 77.4%; 95% CI: 1.9 to 7.7, p = 0.002, d = 0.56). Salivary CAR did not differ clearly between arms (-0.8 nmol/L, 95% CI: -2.4 to 0.8, p = 0.31). Five intervention nurses (8.9%) reported mild transient evening glare; no serious adverse events occurred.\nConclusions: Over 6 weeks, a digital light-timing protocol moderately improved objective sleep efficiency among rotating-shift nurses without demonstrating a clear effect on morning cortisol. Unblinded delivery, differential ICU attrition, and short follow-up limit long-term generalizability.\n\nCARS Introduction Paragraph:\nRotating-shift hospital nurses face repeated phase shifts between occupational light exposure and endogenous circadian clocks, leading to persistent sleep fragmentation and occupational fatigue (Move 1: Territory). Conventional hospital sleep-hygiene coaching provides accessible behavioral guidance on caffeine timing and bedroom ergonomics; however, static recommendations cannot dynamically schedule circadian light exposure across alternating day and night rotations, and controlled laboratory lighting protocols have rarely been tested pragmatically on active hospital wards (Move 2: Collegial Gap). To address this gap, we conducted a 6-week, two-site randomized controlled trial evaluating whether a shift-synchronized digital light-timing protocol improves wrist-actigraphy sleep efficiency and morning salivary cortisol awakening response compared with standard sleep-hygiene coaching (Move 3: Occupying the Niche).',
          editorialNotes: [
            'Uses a compound colon title that front-loads core index terms and explicitly discloses the RCT design per CONSORT 2025.',
            'Reports both primary and secondary outcomes with exact CIs and p-values inside the abstract, eliminating reporting spin.',
            'Move 2 credits standard sleep-hygiene coaching accurately before pivoting with "however" to the rotating-shift scheduling gap.',
          ],
        },
      },
      {
        id: 's4',
        step: 4,
        title: 'Reproducible Methods & Data Description',
        jaTitle: '再現可能な方法論とデータ記述',
        targetWords: '180-260 words',
        goal: 'Write reproducible Methods subsections covering stratified randomization, operational outcome definitions, blinding boundaries, missing-data handling, and CONSORT 2025 Open Science disclosures.',
        prompt: 'Draft concise Methods subsections covering: (1) Study Design, Randomization & Blinding (explicitly distinguishing unblinded participants from blinded outcome assessors), (2) Operational Definitions of Primary & Secondary Outcomes, and (3) Statistical Analysis & Missing-Data Strategy (ITT mixed-effects model, multiple imputation, and sensitivity checks for differential ICU attrition).',
        jaPrompt: '(1) 試験デザイン・層別ランダム化・盲検化の範囲、(2) 主要・副次評価項目の操作的定義、(3) ITT混合効果モデルと欠測データ感度分析（ICU脱落への対応）を含む再現可能なMethodsセクションを執筆してください。',
        sourceBrief: {
          heading: 'Stage 4 Methodological Specifications (Simulated)',
          points: [
            'Allocation: Computer-generated permuted blocks (block sizes 4 and 6), stratified by hospital site (A vs. B) and unit type (ICU vs. medical-surgical), concealed via centralized web randomization.',
            'Primary metric: 7-day continuous wrist actigraphy (1-min epochs); sleep efficiency = (total sleep time / time in bed) x 100%, scored by a blinded sleep technologist.',
            'Secondary metric: Salivary cortisol sampled at 0, 30, and 45 min post-awakening on 2 consecutive recovery mornings; CAR computed as AUC_I (nmol/L) via blinded duplicate ELISA.',
            'Analysis: Linear mixed-effects model adjusted for baseline score, site, and unit stratum; missing outcomes handled by multiple imputation (m = 20 chained equations) plus complete-case and delta-adjusted MNAR tipping-point sensitivity checks.',
          ],
        },
        criteria: [
          'Specifies exact allocation ratio (1:1), stratification factors, and concealment mechanism.',
          'States transparently who was blinded (actigraphy/ELISA analysts) and who was not (participants).',
          'Operationalizes both sleep efficiency and salivary CAR with concrete measurement windows and units.',
          'Details ITT modeling and an explicit sensitivity check addressing differential attrition.',
        ],
        workedModel: {
          label: 'Worked Stage 4 Model (Reproducible CONSORT 2025 Methods)',
          text: 'Study Design, Randomization, and Blinding: We conducted a 6-week, two-site, parallel-group randomized controlled trial across two urban teaching hospitals (Simulated IRB Protocol #SIM-2026-014; prospectively registered prior to enrollment). Eligible full-time rotating-shift nurses (N = 112) were randomized 1:1 via a centralized web platform using computer-generated permuted blocks (sizes 4 and 6), stratified by hospital site and clinical unit (night-shift ICU vs. medical-surgical). Because the behavioral light-timing protocol required visible device use, participants could not be blinded; however, wrist-actigraphy scorers and salivary assay technicians remained blinded to arm assignment throughout data processing.\n\nOutcome Definitions: The prespecified primary outcome was 7-day wrist-actigraphy sleep efficiency at Week 6, defined as (total sleep time / time in bed) x 100% across 1-minute epochs. The prespecified secondary outcome was the morning salivary cortisol awakening response (CAR), calculated as the area under the curve with respect to increase (AUC_I, nmol/L) from saliva samples collected at 0, 30, and 45 minutes post-awakening across two consecutive recovery days and assayed in duplicate by ELISA. Adverse events, including ocular discomfort, were queried weekly.\n\nStatistical Analysis: Primary and secondary outcomes were evaluated under the intention-to-treat (ITT) principle using linear mixed-effects models with fixed effects for treatment arm, baseline outcome score, hospital site, and unit stratum. Missing Week-6 outcomes were addressed via multiple imputation by chained equations (m = 20 imputations including baseline sleep, shift density, and unit). To evaluate robustness against differential ICU attrition, we performed prespecified complete-case analyses and delta-adjusted missing-not-at-random (MNAR) tipping-point sensitivity analyses.',
          editorialNotes: [
            'Blends active "We conducted / We performed" for design choices with clean past passive for technical assay steps.',
            'Operationalizes sleep efficiency and CAR mathematically so another research group could reproduce both calculations.',
            'Addresses CONSORT 2025 transparency expectations (allocation concealment, blinding boundaries, harms monitoring, and MNAR sensitivity).',
          ],
        },
      },
      {
        id: 's5',
        step: 5,
        title: 'Storyline Results, Null Findings & Discussion',
        jaTitle: 'ストーリーラインに基づく結果・帰無結果・考察',
        targetWords: '240-340 words',
        goal: 'Present Results in claim-driven storyline order with exact precision and non-dichotomous interpretation of the null CAR outcome, then draft an inverted-funnel Discussion paragraph pair.',
        prompt: 'Write: (1) a concise Results narrative integrating Table 1 and Figure 1 parenthetically (primary sleep efficiency gain, null/inconclusive CAR compatibility interval, attrition, and mild glare harms), and (2) the opening two paragraphs of the Discussion (Paragraph 1: direct 6-week verdict without background rehash; Paragraph 2: plausible explanations for the sleep-vs-CAR divergence plus honest limitations).',
        jaPrompt: '(1) 図表を括弧内で参照しながら主要結果・帰無結果（適合区間）・脱落・有害事象を報告するResults本文と、(2) 冒頭で結論を直接示し、睡眠効率とCARの乖離理由・研究限界を論じるDiscussionの冒頭2段落を作成してください。',
        sourceBrief: {
          heading: 'Stage 5 Statistical & Interpretive Guardrails (ASA 2016 + Amrhein 2019)',
          points: [
            'Report percentage points (+4.8 pp), NOT "4.8% increase" (which is mathematically ambiguous).',
            'Never write "CAR showed no effect (NS)"! Explain what the compatibility interval (-2.4 to 0.8 nmol/L, p = 0.31) rules out and leaves plausible.',
            'Discussion Paragraph 1 must answer the research question immediately without recycling Introduction background.',
            'Limitations must distinguish what biases exist (unblinding, 14.3% ICU attrition, 6-week horizon) from what inferences remain defensible.',
          ],
        },
        criteria: [
          'Uses parenthetical visual pointers ("...improved by +4.8 pp (Figure 1, Table 1)") rather than "Table 1 shows...".',
          'Reports absolute percentage points, 95% CIs, exact p-values, and effect size accurately.',
          'Interprets the null CAR result via its 95% compatibility interval without declaring "proof of zero effect" or spinning it as a "trend".',
          'Discussion opens immediately with the study verdict and integrates unblinding, differential attrition, and 6-week bounds honestly.',
        ],
        workedModel: {
          label: 'Worked Stage 5 Model (Storyline Results + Calibrated Discussion)',
          text: 'Results:\nOf 112 randomized nurses (56 per arm), 102 (91.1%) completed Week-6 assessments; attrition was higher in the night-shift ICU intervention subgroup (4/28 [14.3%]) than in the ICU control subgroup (2/28 [7.1%]; Table 1). At Week 6, nurses assigned to the digital light-timing protocol achieved higher wrist-actigraphy sleep efficiency than those receiving standard sleep-hygiene coaching (82.1% vs. 77.4%; baseline-adjusted difference +4.8 percentage points, 95% CI: 1.9 to 7.7, p = 0.002, d = 0.56; Figure 1A). By contrast, morning salivary CAR did not separate clearly between arms (8.2 vs. 9.1 nmol/L; adjusted difference -0.8 nmol/L, 95% CI: -2.4 to 0.8, p = 0.31; Figure 1B), an interval compatible with outcomes ranging from a modest reduction to a slight increase. Mild transient evening glare was reported by 5 of 56 (8.9%) intervention participants and 0 of 56 controls, with no serious adverse events.\n\nDiscussion:\nIn this two-site randomized trial, a 6-week shift-synchronized digital light-timing protocol produced a moderate, clinically plausible improvement in objective sleep efficiency (+4.8 percentage points) among rotating-shift nurses relative to static sleep-hygiene coaching, while leaving morning cortisol awakening response inconclusive. These findings indicate that dynamic light scheduling can improve behavioral sleep consolidation on active hospital wards without requiring costly institutional remodeling, even though downstream endocrine regulation did not shift measurably within six weeks.\n\nTwo factors may explain the divergence between improved actigraphic sleep efficiency and inconclusive CAR estimates. First, salivary CAR exhibits substantial day-to-day variance across irregular shift transitions and may require longer circadian entrainment or phase-aligned melatonin benchmarks (such as DLMO) to detect physiological change. Second, several design constraints bound our inference: participants were necessarily unblinded to light-exposure schedules, 14.3% attrition in the night-shift ICU intervention subgroup introduces potential missing-not-at-random bias that warrants cautious reliance on sensitivity bounds, and the 6-week follow-up cannot address long-term adherence or burnout. Nevertheless, blinded actigraphy scoring and balanced baseline stratification support the internal credibility of the short-term sleep efficiency benefit.',
          editorialNotes: [
            'Foregrounds findings as grammatical subjects and cites Figure 1 / Table 1 parenthetically.',
            'Replaces binary "non-significant" framing with a compatibility-interval reading (-2.4 to 0.8 nmol/L).',
            'Closes the limitations paragraph constructively by specifying what remains robust (blinded actigraphy scoring and baseline balance) rather than ending in self-sabotage.',
          ],
        },
      },
      {
        id: 's6',
        step: 6,
        title: 'First-Draft Assembly & 4-Pass Revision',
        jaTitle: '初稿統合と4パス推敲プロトコル',
        targetWords: '150-230 words',
        goal: 'Apply artico\'s 4-Pass Revision Protocol (Reverse Outline -> Cohesion -> Gopen-Swan/Sainani Clarity -> Numerical Integrity) to rescue a bloated, hype-laden trial excerpt.',
        prompt: 'Revise the flawed draft excerpt below across Passes 1-4: eliminate nominalizations, passive deadwood, AI excess vocabulary ("delves", "pivotal", "underscores"), ambiguous "% vs. pp" math, and spin, while preserving every verified simulated statistic accurately.\n\nFlawed Draft to Revise:\n"It is important to note that our pivotal study delves into the utilization of a groundbreaking light-timing intervention, which clearly proved a highly significant 4.8% improvement in sleep (p < 0.05) and demonstrated a promising downward trend in stress cortisol (-0.8 nmol/L) that underscores transformative endocrine recovery across all hospital nurses."',
        jaPrompt: '下記の問題ある初稿（名詞化・過剰なAI語彙・%とppの混同・スピン表現を含む）に対し、4パス推敲を適用して、正確で簡潔な学術英語へと全面改訂してください。',
        sourceBrief: {
          heading: 'Stage 6 Defect Audit Checklist',
          points: [
            'Pass 1 (Argument/Spin): Remove "proved", "promising downward trend", "transformative endocrine recovery", and "across all hospital nurses" (overgeneralization).',
            'Pass 2 (Cohesion): Link primary sleep gain and secondary null CAR via explicit contrast ("whereas" / "by contrast").',
            'Pass 3 (Sainani + Gopen-Swan): Cut "It is important to note that", "delves into", "utilization of", "pivotal", "groundbreaking", "underscores".',
            'Pass 4 (Numerical Audit): Restore exact units (+4.8 percentage points, NOT 4.8%), 95% CIs, exact p-values (p = 0.002 and p = 0.31), and 6-week scope.',
          ],
        },
        criteria: [
          'Cuts all deadwood openers and AI-excess hype words ("pivotal", "delves", "groundbreaking", "underscores").',
          'Corrects "4.8% improvement" to "+4.8 percentage points" with exact 95% CI (1.9 to 7.7) and exact p = 0.002.',
          'Removes spin ("promising downward trend") on salivary CAR and reports -0.8 nmol/L (95% CI: -2.4 to 0.8, p = 0.31) neutrally.',
          'Bounds scope accurately to the 6-week trial sample of rotating-shift nurses.',
        ],
        workedModel: {
          label: 'Worked Stage 6 Model (Post-4-Pass Revised Excerpt)',
          text: 'Over 6 weeks in rotating-shift hospital nurses (N = 112), the digital light-timing protocol increased wrist-actigraphy sleep efficiency by 4.8 percentage points compared with standard sleep-hygiene coaching (95% CI: 1.9 to 7.7, p = 0.002, d = 0.56). By contrast, morning salivary cortisol awakening response did not differ clearly between arms (-0.8 nmol/L, 95% CI: -2.4 to 0.8, p = 0.31), indicating that short-term sleep efficiency gains did not translate into demonstrable endocrine recovery within the 6-week study window.',
          editorialNotes: [
            'Reduced word count while substantially increasing quantitative precision and epistemic honesty.',
            'Every verb is concrete and active ("increased", "did not differ", "did not translate"); zero zombie nominalizations or AI buzzwords.',
            'Passes the Pass 4 numerical parity check against Table 1 and Figure 1.',
          ],
        },
      },
      {
        id: 's7',
        step: 7,
        title: 'Submission Cover Letter & Reporting Checklist',
        jaTitle: '投稿カバーレターと報告チェックリスト',
        targetWords: '180-260 words',
        goal: 'Draft a concise 5-move editorial cover letter tailored to a handling editor making a 90-second desk-triage decision, paired with CONSORT 2025, FAIR data, and AI disclosure compliance.',
        prompt: 'Write a 5-move submission cover letter to the Editor-in-Chief of the simulated Journal of Occupational & Behavioral Sleep Medicine covering: (1) Formal framing & metadata, (2) Crisp non-copy-pasted contribution pitch, (3) Specific journal readership fit, (4) Mandatory compliance statements (originality, ICMJE/CRediT authorship, IRB/CONSORT 2025 checklist, FAIR controlled-access data plan, and transparent AI/language-tool disclosure), and (5) Suggested reviewer expertise criteria.',
        jaPrompt: '編集長の90秒デスク判定を想定した5ムーブ構成の投稿カバーレターを作成してください（形式情報・要旨の焼き直しでない貢献提示・誌面適合性・CONSORT 2025/FAIR/AI開示を含むコンプライアンス宣言・査読候補者の専門領域）。',
        sourceBrief: {
          heading: 'Stage 7 Submission Compliance Inputs (CONSORT 2025 + ICMJE)',
          points: [
            'Article Type: Original Research Article (Randomized Controlled Trial); ~3,400 words, 2 figures, 2 tables, completed CONSORT 2025 30-item checklist attached.',
            'FAIR Data Statement: De-identified participant-level actigraphy and CAR CSV files + R analysis scripts archived under controlled institutional Data Access Committee review via persistent repository DOI (simulated placeholder), protecting nurse schedule privacy.',
            'AI Policy Compliance: Explicitly state whether any generative AI tool was used solely for grammar/clarity checks under full human authorship responsibility, or confirm no generative AI was used.',
          ],
        },
        criteria: [
          'Pitches the contribution crisply in plain prose rather than copy-pasting the Abstract.',
          'Explains concrete fit with occupational sleep medicine readership without empty flattery ("your prestigious journal").',
          'Includes all core compliance confirmations: originality, ICMJE authorship approval, CONSORT 2025 checklist, FAIR data/code access, and AI disclosure.',
          'Maintains restrained, objective editorial tone with zero hype.',
        ],
        workedModel: {
          label: 'Worked Stage 7 Model (5-Move Editorial Cover Letter)',
          text: 'Dear Editor-in-Chief,\n\nPlease consider our Original Research Article, "Digital Light-Timing Protocol Versus Standard Sleep-Hygiene Coaching for Sleep Efficiency in Rotating-Shift Nurses: A Two-Site Randomized Controlled Trial" (3,420 words; 2 figures; 2 tables), for publication in the Journal of Occupational & Behavioral Sleep Medicine.\n\nHospital wellness programs routinely rely on static sleep-hygiene handouts that fail to align with alternating day-night shift rotations. In this preregistered two-site randomized trial (N = 112), a smartphone-guided light-timing protocol increased 6-week wrist-actigraphy sleep efficiency by 4.8 percentage points over standard coaching (95% CI: 1.9 to 7.7, p = 0.002), while yielding an inconclusive salivary cortisol awakening response (-0.8 nmol/L, 95% CI: -2.4 to 0.8, p = 0.31) and low-grade ocular side effects (8.9% mild glare; zero serious adverse events). By transparently reporting both objective sleep improvement and null endocrine findings alongside ICU retention challenges, our manuscript directly serves clinicians and hospital administrators designing pragmatic shift-work interventions.\n\nWe confirm that this manuscript is original, has not been published elsewhere, and is not under review at another journal. All authors meet ICMJE authorship criteria, have approved the final submission, and document individual roles via the CRediT taxonomy. Institutional ethics approval (Simulated Protocol #SIM-2026-014) and a completed CONSORT 2025 30-item checklist accompany this submission. De-identified trial datasets and versioned R mixed-effects scripts are curated under FAIR controlled-access governance to safeguard hospital employee privacy. No generative AI tools were used to generate scientific text, analyses, or figures (language verification was performed solely by the authors).\n\nFor fair external review, we recommend independent specialists in (1) circadian photobiology and shift-work actigraphy, (2) biostatistical missing-data sensitivity methods for behavioral trials, and (3) occupational nursing implementation science, none of whom share institutional or collaborative conflicts with our team.\n\nSincerely,\n[Corresponding Author Name, MD/PhD, on behalf of all co-authors]',
          editorialNotes: [
            'Executes all 5 editorial moves cleanly within ~300 words so a handling editor can triage in under 90 seconds.',
            'Demonstrates maturity by disclosing the null CAR outcome and controlled-access FAIR privacy rationale right in the pitch.',
          ],
        },
      },
      {
        id: 's8',
        step: 8,
        title: 'Point-by-Point Reviewer Response & Final Revision',
        jaTitle: '査読コメントへの逐条回答と最終改訂',
        targetWords: '260-380 words',
        goal: 'Construct a self-contained, polite, evidence-anchored rebuttal letter addressing R1.1 (ICU attrition sensitivity), R1.2 (CAR spin removal), and R2.1 (respectfully declining out-of-scope 12-month follow-up) using Noble (2017) Ten Simple Rules.',
        prompt: 'Inspect the three Peer Reviewer Comments in the left dossier panel (R1.1, R1.2, R2.1). Draft a Point-by-Point Response Letter containing: (1) a 2-sentence overview of major revisions, followed by (2) structured 4-part responses to ALL three comments (Direct Reply -> Specific Action/Evidence -> Exact Revised Location -> Verbatim Quoted Manuscript Revision). Remember to politely decline R2.1 while addressing its valid underlying concern about durability!',
        jaPrompt: '左パネルの3つの査読コメント（R1.1: ICU脱落の感度分析、R1.2: コルチゾール過剰解釈の修正、R2.1: 研究範囲外の12か月追跡要求）に対し、Noble (2017) の原則に従った逐条回答書を作成してください（直接回答・根拠・修正箇所・改訂文の抜粋）。R2.1は礼儀正しく断りつつ、限界の明記で建設的に対応してください。',
        sourceBrief: {
          heading: 'Stage 8 Simulated Sensitivity Results Available for Your Rebuttal',
          points: [
            'R1.1 Data to cite: Complete-case sleep efficiency difference = +4.6 pp (95% CI: 1.6 to 7.6, p = 0.003). In delta-adjusted MNAR tipping-point analysis, ICU intervention dropouts would need to average 6.4 percentage points WORSE than MAR predictions before the lower 95% CI crosses zero.',
            'R1.2 Action: Replace "clinically transformative for physiological stress recovery" in Abstract and Discussion with exact neutral CAR compatibility-interval language.',
            'R2.1 Constraint: IRB protocol #SIM-2026-014 and participant consent covered 6 weeks only; cohort follow-up closed. Cannot collect 12-month turnover data retrospectively, but have bounded Title/Abstract/Discussion strictly to 6-week efficacy.',
          ],
        },
        criteria: [
          'Opens with a calm, respectful overview before responding individually to R1.1, R1.2, and R2.1.',
          'Begins each block with a direct answer and includes verbatim quoted revised manuscript prose + revised section/line pointers.',
          'Accepts responsibility cleanly on R1.2 without defensiveness and eliminates all spin language.',
          'Politely declines R2.1 with concrete IRB/scope grounds while constructively bounding claims to 6 weeks.',
        ],
        workedModel: {
          label: 'Worked Stage 8 Model (Noble 2017 Point-by-Point Rebuttal)',
          text: 'Dear Editor and Reviewers,\n\nWe thank the reviewers for their rigorous, constructive evaluation. In response, we added complete-case and MNAR tipping-point sensitivity analyses for differential ICU attrition, stripped all overstated claims regarding cortisol stress recovery, and explicitly bounded all efficacy conclusions to the 6-week intervention horizon. Line numbers below refer to the clean revised manuscript.\n\n[R1.1 - Differential ICU Attrition & MNAR Sensitivity]\nDirect Reply: We agree that differential attrition in the night-shift ICU intervention subgroup (4/28 [14.3%] vs. 2/28 [7.1%] control) requires explicit sensitivity testing beyond MAR multiple imputation. We have now added a unit-stratified CONSORT flow breakdown (Figure 1), complete-case estimates (+4.6 pp, 95% CI: 1.6 to 7.6, p = 0.003), and a delta-adjusted MNAR tipping-point analysis showing that intervention dropouts would need to score 6.4 percentage points worse than MAR predictions before the lower 95% confidence bound crosses zero.\nLocation: Methods (Section 2.4, lines 168-174), Results (Section 3.3, lines 234-242), Figure 1, and Table 2.\nVerbatim Revision: "In complete-case analysis (n = 102), the adjusted sleep efficiency difference was +4.6 percentage points (95% CI: 1.6 to 7.6, p = 0.003). Under delta-adjusted MNAR tipping-point modeling, missing intervention participants would need a mean downward shift of 6.4 percentage points relative to MAR expectations to render the lower 95% confidence bound below zero (Table 2)."\n\n[R1.2 - Removal of Endocrine Spin]\nDirect Reply: We apologize for the overstated phrasing regarding physiological stress recovery and fully agree with the reviewer. We have removed "clinically transformative for physiological stress recovery" from both the Abstract and Discussion and rewritten our CAR interpretation strictly around the observed 95% compatibility interval (-2.4 to 0.8 nmol/L, p = 0.31).\nLocation: Abstract (lines 28-31) and Discussion (Section 4.1, lines 265-272).\nVerbatim Revision: "Morning salivary CAR did not differ clearly between arms (-0.8 nmol/L, 95% CI: -2.4 to 0.8, p = 0.31), providing no evidence of short-term endocrine stress recovery within six weeks."\n\n[R2.1 - Request for 12-Month Follow-Up & Turnover Data]\nDirect Reply: We appreciate the reviewer highlighting the clinical importance of long-term adherence and nurse retention. Respectfully, we are unable to collect 12-month actigraphy or administrative turnover records for this cohort because IRB protocol #SIM-2026-014 and participant consent were bounded to the closed 6-week study window. To ensure readers do not extrapolate beyond our evidence, we now explicitly qualify all efficacy statements as short-term (6-week) outcomes in the Abstract and Discussion and frame 12-month durability and workforce retention as concrete primary endpoints for a dedicated multicenter follow-up trial.\nLocation: Abstract (lines 32-34) and Discussion Limitations (Section 4.3, lines 318-326).\nVerbatim Revision: "Because follow-up ended at 6 weeks, these data cannot establish sustained adherence, burnout reduction, or nurse retention over 12 months; evaluating long-term durability requires a prospective multicenter cluster trial."',
          editorialNotes: [
            'Every single comment receives a self-contained 4-part block so returning reviewers never have to hunt across files.',
            'Demonstrates mature handling of an infeasible reviewer demand (R2.1): polite refusal grounded in IRB/scope constraints plus immediate tightening of manuscript claims.',
          ],
        },
      },
    ],
  },

  // =========================================================================
  // 2. COMPUTER SCIENCE & ENGINEERING SYSTEMS (8-STAGE MANUSCRIPT WORKSHOP)
  // =========================================================================
  {
    slug: 'sparse-edge-ai',
    kind: 'manuscript',
    simulatedBadge: 'Simulated Benchmark (Instructional Only)',
    jaSimulatedBadge: '学習用シミュレーションベンチマーク（架空事例）',
    discipline: 'Computer Science & Engineering Systems',
    jaDiscipline: '計算機科学・システム工学（ベンチマーク論文）',
    shortTitle: '4-Bit Block-Sparse Edge Speech AI',
    jaShortTitle: 'エッジ音声強調向け4ビット疎注意モデル',
    title: '4-Bit Quantization-Aware Block-Sparse Attention for Real-Time On-Device Speech Enhancement',
    jaTitle: 'リアルタイム・オンデバイス音声強調のための4ビット量子化対応ブロックスパース注意機構',
    targetVenue: 'Simulated Target: IEEE/ACM Transactions on Audio, Speech & Systems / NeurIPS Systems Track',
    reportingStandard: 'NeurIPS / IEEE Systems Reproducibility Checklist (hardware specs, seeds, ablations, failure bounds)',
    studySummary: 'Simulated edge-systems benchmark comparing a 4-bit quantization-aware block-sparse conformer (Q4-BlockSparse) against Dense-FP16 and Dense-INT8 baselines on single-core ARM Cortex-A76 (16 kHz audio, 20 ms frame hop, 10 ms real-time budget) across LibriMix and DNS-Challenge-style simulated synthetic reverberation tiers. Cuts latency by -58% (14.2 ms -> 6.0 ms) and peak RAM by -61% (186 MB -> 72.5 MB) while preserving PESQ 3.18 vs. 3.22 in low/moderate reverb (RT60 <= 0.4s), BUT degrades sharply by -0.41 PESQ under heavy reverb (RT60 >= 0.8s).',
    jaStudySummary: '単一コアARM Cortex-A76上で4ビット量子化対応ブロックスパース音声強調モデルを評価したシステムベンチマーク（架空事例）。低・中残響（RT60 <= 0.4秒）ではレイテンシ58%削減（14.2ms→6.0ms）・メモリ61%削減を達成しつつPESQ 3.18（FP16基準3.22）を維持したが、強残響（RT60 >= 0.8秒）ではPESQが-0.41急落する限界を持つ。',
    backgroundNotes: [
      'Transformer and Conformer speech-enhancement models deliver strong perceptual speech quality (PESQ) on server GPUs, but O(T^2) self-attention latency and FP16 weight footprints exceed the < 10 ms per-frame latency budgets of low-power ARM edge CPUs.',
      'Uniform INT8 quantization reduces memory footprint but still leaves dense attention compute near the 10 ms real-time ceiling on single-core embedded CPUs.',
      'Combining 4-bit quantization-aware training (QAT) with a fixed 256 ms local block-sparse attention window accelerates edge inference dramatically, yet truncating long temporal context risks degrading late acoustic reverberation tails.',
      'Simulated benchmark note: All acoustic mixtures and reverberation tiers are simulated instructional benchmark numbers inspired by standard LibriMix/DNS evaluation practices, not published results from an existing paper.',
    ],
    datasetTable: {
      caption: 'Table 1 (Simulated Instructional Benchmark). Edge Efficiency (ARM Cortex-A76, 1 Thread) and Perceptual Speech Quality Across Synthetic Reverb Tiers',
      columns: ['Model Variant (ONNX/NEON)', 'Latency (ms / 20 ms hop)', 'Peak RAM (MB)', 'PESQ Low/Mod (RT60 <= 0.4s)', 'PESQ Heavy (RT60 >= 0.8s)'],
      rows: [
        ['Dense-FP16 Baseline', '14.2 ms (violates 10 ms)', '186.0 MB', '3.22 (SI-SDR 14.6 dB)', '2.74 (SI-SDR 10.1 dB)'],
        ['Dense-INT8 Baseline', '9.8 ms (-31% vs. FP16)', '112.0 MB (-40%)', '3.19 (SI-SDR 14.3 dB)', '2.69 (SI-SDR 9.7 dB)'],
        ['Q4-Dense (Ablation: Q4 only)', '10.9 ms (-23% vs. FP16)', '91.0 MB (-51%)', '3.20 (SI-SDR 14.4 dB)', '2.68 (SI-SDR 9.6 dB; -0.06 vs. FP16)'],
        ['FP16-BlockSparse (Ablation: Sparse only)', '8.6 ms (-39% vs. FP16)', '134.0 MB (-28%)', '3.19 (SI-SDR 14.3 dB)', '2.39 (SI-SDR 7.7 dB; -0.35 vs. FP16)'],
        ['Q4-BlockSparse (Proposed)', '6.0 ms (-58% vs. FP16; -39% vs. INT8)', '72.5 MB (-61% vs. FP16; -35% vs. INT8)', '3.18 (SI-SDR 14.2 dB; -0.04 vs. FP16)', '2.33 (SI-SDR 7.2 dB; -0.41 vs. FP16)'],
      ],
      footnote: 'Simulated instructional benchmark data only. Latency measured as median single-frame inference time over 10,000 frames on single-core ARM Cortex-A76 (2.4 GHz, 4 GB LPDDR4, compiled via ONNX Runtime ARM NEON). PESQ = Perceptual Evaluation of Speech Quality (higher is better, 1.0-4.5). RT60 = simulated room reverberation decay time.',
    },
    chartData: {
      kind: 'latency-scatter',
      title: 'Simulated Figure 1. Latency vs. PESQ Pareto Frontier Across Reverberation Regimes',
      subtitle: 'Q4-BlockSparse achieves 6.0 ms (-58% latency) with near-parity quality at RT60 <= 0.4s (3.18 vs. 3.22), but drops -0.41 PESQ under heavy reverberation (RT60 >= 0.8s).',
      caption: 'Filled circles plot Low/Moderate reverb (RT60 <= 0.4s); hollow squares plot Heavy reverb (RT60 >= 0.8s). Vertical dashed line marks the 10 ms real-time frame budget on ARM Cortex-A76.',
      xLabel: 'Inference Latency (ms / frame, lower is faster)',
      yLabel: 'PESQ Score (higher is better)',
      xMin: 4,
      xMax: 16,
      yMin: 2.1,
      yMax: 3.4,
      budgetX: 10.0,
      points: [
        { id: 'fp16', label: 'Dense-FP16', latency: 14.2, pesqLow: 3.22, pesqHeavy: 2.74, tone: 'neutral' },
        { id: 'int8', label: 'Dense-INT8', latency: 9.8, pesqLow: 3.19, pesqHeavy: 2.69, tone: 'secondary' },
        { id: 'q4bs', label: 'Q4-BlockSparse', latency: 6.0, pesqLow: 3.18, pesqHeavy: 2.33, tone: 'primary' },
      ],
    },
    limitations: [
      'Severe heavy-reverberation failure mode: PESQ drops by -0.41 (2.74 -> 2.33) at RT60 >= 0.8s because the fixed 256 ms local block window truncates late reverberation tails (confirmed by ablation: sparsity drives -0.35 of the -0.41 drop).',
      'Synthetic RIR generalization gap: Evaluation used simulated synthetic room impulse responses rather than recorded far-field conference rooms or real microphone arrays.',
      'Instrumental metrics only: Evaluated with PESQ and SI-SDR without human Mean Opinion Score (MOS) listening tests.',
      'Single hardware profile: Latency and memory speedups were benchmarked solely on ARM Cortex-A76 NEON and may differ on neural DSP accelerators.',
    ],
    reviewerComments: [
      {
        id: 'R1.1',
        reviewer: 'Reviewer 1 (Speech Signal Processing)',
        severity: 'Major Failure-Mode Critique',
        quote: 'A -0.41 PESQ degradation under heavy reverberation (RT60 >= 0.8s) is a substantial perceptual failure that contradicts the manuscript\'s claim of "general-purpose real-time edge speech enhancement." The authors must diagnose the exact architectural mechanism behind this cliff and explicitly bound the operational deployment regime.',
        editorialHint: 'Acknowledge the valid critique directly, cite the mechanistic window-truncation explanation (256 ms local block < 800 ms tail) backed by the 2x2 ablation, and narrow all claims in Title/Abstract/Conclusion explicitly to low-to-moderate reverberation regimes (RT60 <= 0.4s).',
      },
      {
        id: 'R2.1',
        reviewer: 'Reviewer 2 (ML Systems & Edge Compilation)',
        severity: 'Major Baseline Fairness Concern',
        quote: 'Headlining "-58% latency and -61% RAM" relative solely to Dense-FP16 overstates the practical systems advance, because production edge pipelines already deploy INT8 quantization. Please report relative gains against the strong Dense-INT8 baseline (9.8 ms -> 6.0 ms; 112 MB -> 72.5 MB) with equal prominence in the Abstract and Table 1.',
        editorialHint: 'Accept this fairness standard cleanly (Noble Rule 8): report BOTH Dense-FP16 (-58% latency, -61% RAM) AND Dense-INT8 (-39% latency, -35% RAM) side by side in Abstract and Results.',
      },
      {
        id: 'R2.2',
        reviewer: 'Reviewer 2 (ML Systems & Edge Compilation)',
        severity: 'Major Missing Ablation',
        quote: 'Without isolating 4-bit QAT alone versus block-sparse attention alone under identical ARM NEON kernels, readers cannot tell whether quantization noise or temporal sparsity drives the speedup and the heavy-reverb collapse.',
        editorialHint: 'Present the exact 2x2 ablation rows from Table 1 (Q4-Dense vs. FP16-BlockSparse), proving that sparsity yields the larger latency win (14.2 -> 8.6 ms) AND accounts for -0.35 of the -0.41 heavy-reverb PESQ penalty, whereas 4-bit QAT contributes -0.06 PESQ.',
      },
    ],
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Research Argument, Question & Contribution',
        jaTitle: 'システム論文の問題設定・仮説・貢献箇条書き',
        targetWords: '120-190 words',
        goal: 'Formulate a CS/Systems problem statement and a crisp, honest 3-bullet "Our contributions" block that highlights both the Pareto efficiency advance and its explicit reverberation boundary.',
        prompt: 'Draft a CS/Systems Stage 1 Contribution Brief containing: (1) a 2-sentence engineering problem framing (real-time < 10 ms constraint on ARM Cortex-A76), and (2) a 3-bullet Contributions list reporting exact efficiency gains against BOTH Dense-FP16 and Dense-INT8 alongside the verified heavy-reverb failure boundary (RT60 >= 0.8s).',
        jaPrompt: 'CS・システム論文向けに、(1) ARM Cortex-A76の10ms未満リアルタイム制約に関する2文の問題提起、(2) Dense-FP16およびDense-INT8双方との比較と強残響限界（RT60 >= 0.8s）を誠実に含む3項目の貢献リストを作成してください。',
        sourceBrief: {
          heading: 'Stage 1 Systems Benchmark Numbers (Simulated)',
          points: [
            'Real-time constraint: 20 ms hop audio streaming with < 10 ms median single-frame inference latency on single-core ARM Cortex-A76.',
            'Q4-BlockSparse vs. Dense-FP16: 6.0 ms vs. 14.2 ms (-58% latency), 72.5 MB vs. 186.0 MB (-61% RAM), PESQ 3.18 vs. 3.22 at RT60 <= 0.4s.',
            'Q4-BlockSparse vs. Dense-INT8: 6.0 ms vs. 9.8 ms (-39% latency), 72.5 MB vs. 112.0 MB (-35% RAM), PESQ 3.18 vs. 3.19 at RT60 <= 0.4s.',
            'Failure boundary: -0.41 PESQ drop at RT60 >= 0.8s (2.33 vs. 2.74 FP16).',
          ],
        },
        criteria: [
          'Defines the exact hardware constraint (ARM Cortex-A76, single thread, < 10 ms latency budget).',
          'Benchmarks proposed gains fairly against BOTH Dense-FP16 and Dense-INT8.',
          'Quantifies quality preservation at RT60 <= 0.4s AND explicitly discloses the -0.41 PESQ failure mode at RT60 >= 0.8s.',
          'Uses concrete, measurable engineering claims instead of vague words ("ultra-fast", "state-of-the-art").',
        ],
        workedModel: {
          label: 'Worked Stage 1 Model (Systems Problem Framing + 3-Bullet Contributions)',
          text: 'Problem Framing: Deploying attention-based speech enhancement on low-power edge CPUs requires sub-10 ms per-frame latency under tight memory ceilings. Dense FP16 conformers violate this budget on single-core ARM Cortex-A76 hardware (14.2 ms, 186 MB RAM), while uniform INT8 quantization remains near the real-time threshold (9.8 ms).\n\nOur contributions are threefold:\n1. Joint Edge Architecture: We combine 4-bit quantization-aware training (QAT) with a 256 ms local block-sparse attention kernel compiled for ARM NEON, cutting median frame latency to 6.0 ms (-58% vs. Dense-FP16; -39% vs. Dense-INT8) and peak RAM to 72.5 MB (-61% vs. FP16; -35% vs. INT8).\n2. Bounded Quality-Efficiency Validation: Across simulated LibriMix and DNS-style low-to-moderate reverberation tiers (RT60 <= 0.4s), Q4-BlockSparse preserves perceptual speech quality within 0.04 PESQ of Dense-FP16 (3.18 vs. 3.22; SI-SDR 14.2 vs. 14.6 dB).\n3. Mechanistic Failure-Mode Characterization: Through a 2x2 sparsity-versus-quantization ablation, we isolate a -0.41 PESQ collapse under heavy reverberation (RT60 >= 0.8s) and show that local window truncation (-0.35 PESQ), rather than 4-bit quantization (-0.06 PESQ), drives late-tail degradation.',
          editorialNotes: [
            'Matches the canonical CS/ML Systems architecture (explicit numbered contributions list in Section 1).',
            'Turning the heavy-reverb failure mode into Contribution #3 (a mechanistic ablation insight) makes the paper stronger rather than hiding a flaw.',
          ],
        },
      },
      {
        id: 's2',
        step: 2,
        title: 'Structured Manuscript Outline & Figure Arc',
        jaTitle: 'システム論文の構成案とパレート図表設計',
        targetWords: '140-220 words',
        goal: 'Design a non-IMRaD CS Systems section map (Problem -> Architecture -> Evaluation -> Ablation/Error Analysis -> Related Work -> Limitations) anchored by a crisp visual Pareto arc.',
        prompt: 'Outline a 6-section CS/Systems paper architecture for Q4-BlockSparse, explicitly mapping: (1) where Related Work sits and why, (2) a 3-visual evidence arc (Figure 1 Architecture/Block-Mask Diagram, Figure 2 Latency-vs-PESQ Pareto Scatter across Reverb Tiers, Table 1 2x2 Ablation & Hardware Profile) with a 1-sentence claim for each visual.',
        jaPrompt: '非IMRaDのCSシステム論文構成（問題設定・アーキテクチャ・評価・アブレーションとエラー分析・関連研究・限界）を設計し、主要3図表それぞれの1文の主張を明記してください。',
        sourceBrief: {
          heading: 'Stage 2 CS Architecture Principles',
          points: [
            'CS Systems / ML papers use Problem -> Architecture -> Experimental Setup & Benchmarks -> Ablations & Error Analysis -> Related Work -> Limitations & Conclusion.',
            'Figure 2 (Pareto scatter) must plot both RT60 <= 0.4s and RT60 >= 0.8s so reviewers immediately inspect the efficiency-vs-reverb trade-off.',
            'Dedicated Ablation & Error Analysis subsection must separate Q4 quantization from 256 ms block sparsity.',
          ],
        },
        criteria: [
          'Follows authentic CS Systems section flow rather than forcing biomedical IMRaD subheadings.',
          'Includes a dedicated Ablations & Error Analysis section isolating sparsity vs. quantization.',
          'Gives each planned figure/table a concrete empirical claim.',
          'Places Related Work intentionally (either Section 2 for Systems or Section 5 for ML) with clear justification.',
        ],
        workedModel: {
          label: 'Worked Stage 2 Model (CS Architecture-Evaluation Skeleton)',
          text: 'Section Architecture (Problem-Architecture-Evaluation):\n1. Introduction: Edge latency bottleneck (< 10 ms ARM budget), gap between FP16/INT8 baselines and real-time headroom, and 3-bullet contributions.\n2. System Architecture (Q4-BlockSparse): 256 ms local block-sparse attention topology, asymmetric 4-bit weight/activation QAT scheme, and fused ARM NEON int4-unpacking kernel.\n3. Experimental Setup & Main Benchmarks: Simulated LibriMix/DNS synthetic reverb tiers (RT60 <= 0.2s, 0.2-0.4s, >= 0.8s), ONNX/NEON compiler parity across all baselines, and Cortex-A76 profiling protocol.\n4. Ablations & Heavy-Reverb Error Analysis: 2x2 factor isolation (Q4-Dense vs. FP16-BlockSparse) plus spectrogram/tail analysis explaining the -0.41 PESQ cliff at RT60 >= 0.8s.\n5. Related Work (placed after evaluation so readers already understand our sparsity-quantization trade-off): Compares pruning, linear attention, and speech-enhancement quantization literature.\n6. Limitations & Conclusion: Explicit RT60 <= 0.4s deployment boundary, lack of human MOS/real RIRs, and future dilated global-anchor blocks.\n\nVisual Evidence Arc:\n- Figure 1 (System Schematic): Illustrates how 256 ms block masking and 4-bit QAT fuse inside the conformer attention block.\n- Figure 2 (Latency-vs-PESQ Pareto Plot): Shows Q4-BlockSparse crossing well below the 10 ms real-time budget (6.0 ms) at near-FP16 quality for RT60 <= 0.4s while visualizing the -0.41 PESQ drop at RT60 >= 0.8s.\n- Table 1 (Benchmark & 2x2 Ablation Matrix): Quantifies latency, peak RAM, PESQ, and SI-SDR across Dense-FP16, Dense-INT8, Q4-Dense, FP16-BlockSparse, and Q4-BlockSparse.',
          editorialNotes: [
            'Demonstrates cross-disciplinary genre fluency: CS Systems replaces IMRaD with Architecture + Benchmarks + Ablations + Error Analysis.',
            'Justifies Related Work placement explicitly rather than treating section order as arbitrary.',
          ],
        },
      },
      {
        id: 's3',
        step: 3,
        title: 'Title, Abstract & CARS Introduction',
        jaTitle: 'タイトル・システムアブストラクト・CARS序論',
        targetWords: '200-290 words',
        goal: 'Write a precise descriptive CS title, a single-paragraph unstructured systems abstract (150-210 words) covering BOTH baselines and the failure regime, and a collegial CARS Move 1-3 introduction paragraph.',
        prompt: 'Draft: (1) a descriptive, hype-free title scoped accurately to edge speech enhancement, (2) a crisp single-paragraph unstructured Abstract (150-210 words) reporting exact latency/RAM gains vs. Dense-FP16 AND Dense-INT8 plus the RT60 <= 0.4s preservation and RT60 >= 0.8s degradation, and (3) a collegial CARS Introduction paragraph pivoting fairly from dense INT8 quantization to joint Q4 block sparsity.',
        jaPrompt: '(1) 誇張のない的確なタイトル、(2) Dense-FP16およびDense-INT8との比較と強残響限界を網羅した150〜210語の単一段落アブストラクト、(3) 既存INT8量子化の功績を認めた上で課題へ橋渡しするCARS序論段落を作成してください。',
        sourceBrief: {
          heading: 'Stage 3 CS Writing Constraints',
          points: [
            'IEEE / NeurIPS abstracts are single unstructured paragraphs (~150-220 words), NOT biomedical structured headings.',
            'Must avoid hype ("revolutionary", "novel lightweight paradigm") and disclose the RT60 >= 0.8s degradation openly inside the abstract.',
            'Include exact metrics: 6.0 ms vs. 14.2 ms FP16 (-58%) / 9.8 ms INT8 (-39%); 72.5 MB vs. 186 MB FP16 (-61%) / 112 MB INT8 (-35%); PESQ 3.18 vs. 3.22 (RT60 <= 0.4s) and 2.33 vs. 2.74 (-0.41 at RT60 >= 0.8s).',
          ],
        },
        criteria: [
          'Uses a concise, searchable descriptive title with no vague hype adjectives.',
          'Abstract is a cohesive single unstructured paragraph reporting exact latency, RAM, and PESQ values across BOTH reverb regimes.',
          'Fairly cites Dense-INT8 alongside Dense-FP16 in the Abstract.',
          'CARS Move 2 credits prior quantization/conformer work accurately before stating the unmet real-time headroom gap.',
        ],
        workedModel: {
          label: 'Worked Stage 3 Model (Unstructured Systems Abstract & CARS Intro)',
          text: 'Title: 4-Bit Quantization-Aware Block-Sparse Attention for Real-Time On-Device Speech Enhancement Under Low-to-Moderate Reverberation\n\nAbstract:\nReal-time neural speech enhancement on low-power edge CPUs must satisfy strict sub-10 ms frame-latency budgets under limited memory. We present Q4-BlockSparse, a conformer speech-enhancement architecture combining 4-bit quantization-aware training (QAT) with a fixed 256 ms local block-sparse attention kernel compiled for ARM NEON. Across simulated LibriMix and DNS-style synthetic reverberation benchmarks on a single-core ARM Cortex-A76 CPU (20 ms hop), Q4-BlockSparse reduces median inference latency to 6.0 ms (-58% vs. 14.2 ms Dense-FP16; -39% vs. 9.8 ms Dense-INT8) and peak RAM to 72.5 MB (-61% vs. 186.0 MB FP16; -35% vs. 112.0 MB INT8). Under low-to-moderate reverberation (RT60 <= 0.4s), perceptual speech quality remains close to dense models (PESQ 3.18 vs. 3.22 FP16 and 3.19 INT8; SI-SDR 14.2 vs. 14.6 dB). However, under heavy reverberation (RT60 >= 0.8s), quality degrades sharply by 0.41 PESQ (2.33 vs. 2.74 FP16). Factor-isolated ablations demonstrate that local attention truncation (-0.35 PESQ), rather than 4-bit quantization (-0.06 PESQ), drives this collapse, bounding practical deployment to low-to-moderate reverberation environments.\n\nCARS Introduction Paragraph:\nConformer-based speech-enhancement networks achieve strong noise suppression in cloud deployments, but quadratic self-attention complexity and floating-point memory traffic prevent reliable real-time execution on embedded CPUs (Move 1: Territory). Uniform INT8 quantization substantially compresses model footprints and brings dense conformers just inside a 10 ms latency budget (9.8 ms on ARM Cortex-A76); however, it leaves minimal computational headroom for concurrent edge tasks and still incurs quadratic sequence scaling (Move 2: Collegial Gap). In this work, we investigate whether pairing 4-bit QAT with 256 ms local block-sparse attention expands real-time edge efficiency while characterizing its exact acoustic failure boundaries across reverberation regimes (Move 3: Present Work).',
          editorialNotes: [
            'Appending "Under Low-to-Moderate Reverberation" to the title calibrates scope immediately and prevents reviewer pushback.',
            'Single-paragraph unstructured abstract hits every quantitative benchmark and discloses the -0.41 PESQ heavy-reverb cliff transparently.',
          ],
        },
      },
      {
        id: 's4',
        step: 4,
        title: 'Reproducible Methods & Data Description',
        jaTitle: '再現可能なベンチマーク設定とハードウェア計測記述',
        targetWords: '180-260 words',
        goal: 'Specify architecture hyperparameters, quantization bit-width calibration, synthetic benchmark tiers, compiler parity, and hardware latency profiling so any systems engineer can replicate the numbers.',
        prompt: 'Draft a reproducible Experimental Setup & Profiling subsection detailing: (1) the simulated acoustic corpora and exact RT60 reverberation tier definitions, (2) architectural parity across all five variants (Dense-FP16, Dense-INT8, Q4-Dense, FP16-BlockSparse, Q4-BlockSparse), and (3) exact ARM Cortex-A76 benchmarking rules (single-thread pinning, warmup iterations, median over 10,000 frames, peak RSS measurement, and random seeds).',
        jaPrompt: '(1) 模擬音声コーパスとRT60残響階層の定義、(2) 全5モデル変種の公平なコンパイラ・実装条件、(3) ARM Cortex-A76でのシングルスレッド固定・ウォームアップ・10,000フレーム中央値計測・乱数シードを含む再現可能な実験設定を記述してください。',
        sourceBrief: {
          heading: 'Stage 4 Systems Reproducibility Specs (Simulated)',
          points: [
            'Audio setup: 16 kHz mono, 512-point STFT (32 ms window, 20 ms hop); strict causal streaming real-time ceiling = 10.0 ms/frame.',
            'Simulated evaluation splits: LibriMix-style noisy mixtures convolved with synthetic image-source RIRs partitioned into Low (RT60 <= 0.2s), Moderate (0.2s < RT60 <= 0.4s), and Heavy (RT60 >= 0.8s); 3 training seeds reported.',
            'Hardware profiling: Single ARM Cortex-A76 core pinned at 2.4 GHz (performance governor, DVFS disabled), 4 GB LPDDR4, ONNX Runtime v1.19 with ARM NEON SIMD kernels; 500 warmup frames discarded, median latency + peak RSS logged over 10,000 streaming frames.',
          ],
        },
        criteria: [
          'Specifies audio framing parameters (16 kHz, 20 ms hop) and exact RT60 cutoffs defining each tier.',
          'Guarantees baseline fairness by compiling all models with the same backend (ONNX Runtime / ARM NEON).',
          'Controls hardware measurement noise (CPU core pinning, fixed clock governor, warmup discard, 10,000-frame median).',
          'Discloses simulated synthetic RIR construction transparently without implying real room recordings.',
        ],
        workedModel: {
          label: 'Worked Stage 4 Model (Reproducible Edge-Systems Setup)',
          text: 'Acoustic Benchmarks and Reverberation Tiers: All models operated causally on 16 kHz monaural audio using a 512-point STFT (32 ms Hann window, 20 ms frame hop) under a strict 10.0 ms per-frame latency ceiling. Using a simulated LibriMix and DNS-style evaluation suite, clean-noise mixtures were convolved with synthetic image-source room impulse responses partitioned into three mutually exclusive reverberation regimes: Low (RT60 <= 0.2s), Moderate (0.2s < RT60 <= 0.4s), and Heavy (RT60 >= 0.8s). Each variant was trained across three fixed random seeds, and perceptual quality was quantified via wideband PESQ and scale-invariant signal-to-distortion ratio (SI-SDR, dB).\n\nBaseline Parity and Ablation Design: To isolate architectural effects fairly, all five variants (Dense-FP16, Dense-INT8, Q4-Dense, FP16-BlockSparse, and Q4-BlockSparse) shared identical 8-layer conformer backbones (d_model = 256, 4 attention heads) and were exported through the same ONNX Runtime (v1.19) ARM NEON backend. Block-sparse variants restricted attention to a causal 256 ms local window (13 frames), whereas 4-bit variants applied per-channel symmetric weight quantization with learned activation clipping during QAT.\n\nHardware Profiling Protocol: Latency and peak resident memory (RSS) were measured on a single ARM Cortex-A76 core pinned at a locked 2.4 GHz clock (Linux performance governor, dynamic frequency scaling disabled, 4 GB LPDDR4). After discarding 500 warmup frames to stabilize caches, we recorded median single-frame latency and peak RAM across 10,000 consecutive streaming frames.',
          editorialNotes: [
            'Eliminates the classic systems reviewer objection ("Did you compare your custom C++ kernel against an unoptimized Python baseline?").',
            'Pinning clock frequency and discarding warmup frames demonstrates genuine systems-engineering rigor.',
          ],
        },
      },
      {
        id: 's5',
        step: 5,
        title: 'Storyline Results, Null Findings & Discussion',
        jaTitle: 'ベンチマーク結果・アブレーション・失敗モード分析',
        targetWords: '230-330 words',
        goal: 'Walk the reader through the Pareto scatter (Figure 1) and 2x2 ablation (Table 1) in storyline order, then explain the heavy-reverb failure mechanism and operational deployment bounds candidly.',
        prompt: 'Draft: (1) a Results & Ablation narrative integrating Figure 1 and Table 1 parenthetically (reporting efficiency wins vs. FP16 and INT8, RT60 <= 0.4s parity, the -0.41 PESQ collapse at RT60 >= 0.8s, and the 2x2 factor decomposition), and (2) an Error Analysis & Limitations Discussion paragraph diagnosing the 256 ms window truncation mechanism and bounding practical deployment.',
        jaPrompt: '(1) 図1・表1を参照しながらFP16/INT8双方に対する効率改善、RT60 <= 0.4sでの品質維持、RT60 >= 0.8sでの-0.41 PESQ低下、2x2アブレーション分解を報告するResults本文と、(2) 256ms局所窓による残響尾部の切断メカニズムと運用範囲の限界を論じる考察段落を作成してください。',
        sourceBrief: {
          heading: 'Stage 5 Key Quantitative Anchors',
          points: [
            'Efficiency: 6.0 ms vs. 14.2 ms FP16 (-58%) and 9.8 ms INT8 (-39%); RAM 72.5 MB vs. 186.0 MB FP16 (-61%) and 112.0 MB INT8 (-35%).',
            'Low/Mod Reverb (RT60 <= 0.4s): Q4-BlockSparse PESQ 3.18 (SI-SDR 14.2 dB) vs. Dense-FP16 3.22 (14.6 dB) and Dense-INT8 3.19 (14.3 dB).',
            'Heavy Reverb (RT60 >= 0.8s): Q4-BlockSparse PESQ 2.33 vs. Dense-FP16 2.74 (-0.41 PESQ; SI-SDR 7.2 vs. 10.1 dB).',
            '2x2 Ablation at RT60 >= 0.8s: Q4-Dense drops only -0.06 PESQ (2.68, latency 10.9 ms), whereas FP16-BlockSparse drops -0.35 PESQ (2.39, latency 8.6 ms).',
          ],
        },
        criteria: [
          'Leads with the Pareto efficiency/quality trade-off rather than narrating Table 1 cell by cell.',
          'Reports exact ablation values proving sparsity (-0.35) vs. 4-bit QAT (-0.06) shares of the heavy-reverb penalty.',
          'Explains the acoustic mechanism (256 ms attention span truncating >= 800 ms late reverberation tails).',
          'Explicitly names synthetic RIRs, lack of human MOS testing, and single-CPU profiling as limitations.',
        ],
        workedModel: {
          label: 'Worked Stage 5 Model (Benchmark Results + Mechanistic Error Analysis)',
          text: 'Results and Factor Ablation:\nOn single-core ARM Cortex-A76 hardware, Q4-BlockSparse reduced median frame latency from 14.2 ms (Dense-FP16) and 9.8 ms (Dense-INT8) to 6.0 ms (-58% and -39%, respectively) while cutting peak RAM to 72.5 MB (-61% vs. FP16; -35% vs. INT8; Table 1). Within low-to-moderate reverberation (RT60 <= 0.4s), this speedup incurred minimal perceptual loss: Q4-BlockSparse scored 3.18 PESQ (14.2 dB SI-SDR), remaining within 0.04 PESQ of Dense-FP16 (3.22) and 0.01 PESQ of Dense-INT8 (3.19; Figure 1). Under heavy reverberation (RT60 >= 0.8s), however, Q4-BlockSparse degraded sharply to 2.33 PESQ (7.2 dB SI-SDR), losing 0.41 PESQ relative to Dense-FP16 (2.74). Isolating each compression mechanism revealed an asymmetric trade-off (Table 1): 4-bit QAT alone (Q4-Dense) preserved heavy-reverb quality within 0.06 PESQ (2.68) but stayed above the 10 ms budget (10.9 ms), whereas block sparsity alone (FP16-BlockSparse) cut latency to 8.6 ms but triggered -0.35 PESQ degradation at RT60 >= 0.8s.\n\nError Analysis and Limitations:\nThe factor ablation identifies temporal context truncation as the primary cause of heavy-reverb failure. Because reverberation energy at RT60 >= 0.8s persists well beyond our fixed 256 ms local block window, sparse attention layers lose access to early direct-path reference cues needed to suppress late-tail smearing, amplifying residual quantization noise in low-SNR frames. Consequently, Q4-BlockSparse should be scoped strictly to near-field or low-to-moderate reverberant settings (RT60 <= 0.4s) such as headset telephony and office conferencing. Three additional constraints warrant follow-up validation: all reverberant conditions relied on synthetic RIRs rather than recorded far-field rooms, perceptual quality was assessed solely via instrumental PESQ/SI-SDR without human MOS listening tests, and hardware profiling covered only ARM Cortex-A76 NEON CPUs. Adding lightweight dilated global anchor tokens represents a targeted next step to recover late-tail context without restoring quadratic compute.',
          editorialNotes: [
            'Extracts the core insight from Table 1 (asymmetric trade-off between Q4-Dense and FP16-BlockSparse) cleanly in prose.',
            'Provides a physical/algorithmic mechanism (256 ms window vs. >= 800 ms acoustic decay) rather than hand-waving.',
          ],
        },
      },
      {
        id: 's6',
        step: 6,
        title: 'First-Draft Assembly & 4-Pass Revision',
        jaTitle: '初稿統合と4パス推敲（誇張・曖昧比較の除去）',
        targetWords: '140-210 words',
        goal: 'Apply the 4-Pass Revision Protocol to eliminate benchmark cherry-picking, buried verbs, AI verbosity, and concealed failure modes in a defective systems paragraph.',
        prompt: 'Revise the flawed systems draft below across Passes 1-4 so it reports fair FP16 + INT8 comparisons, restores exact metrics, cuts nominalizations/AI buzzwords ("leveraging", "meticulous", "seamlessly", "unprecedented"), and discloses the heavy-reverb failure boundary transparently.\n\nFlawed Draft to Revise:\n"By leveraging a meticulous, unprecedented 4-bit sparse architecture, our system seamlessly achieves a massive 58% latency acceleration and 61% memory minimization, thereby facilitating universal real-time speech enhancement across all edge acoustic landscapes with negligible quality compromise."',
        jaPrompt: '下記の問題ある初稿（INT8比較の欠落、強残響失敗の隠蔽、過剰なAI語彙・名詞化を含む）に対し4パス推敲を適用し、正確かつ誠実なシステム論文の一節に改訂してください。',
        sourceBrief: {
          heading: 'Stage 6 Systems Audit Checklist',
          points: [
            'Pass 1 (Integrity): Remove "universal" and "across all edge acoustic landscapes" (false at RT60 >= 0.8s) and add Dense-INT8 fairness.',
            'Pass 2 (Cohesion): Contrast the RT60 <= 0.4s success directly against the RT60 >= 0.8s degradation.',
            'Pass 3 (Sainani Clarity): Strip "leveraging", "meticulous", "unprecedented", "seamlessly", "massive", "facilitation/minimization/acceleration".',
            'Pass 4 (Numeric Parity): Confirm 6.0 ms (vs. 14.2 FP16 / 9.8 INT8), 72.5 MB (vs. 186 / 112 MB), PESQ 3.18 vs. 3.22, and -0.41 PESQ drop at RT60 >= 0.8s.',
          ],
        },
        criteria: [
          'Removes all AI-excess hype adjectives ("meticulous", "unprecedented", "seamlessly", "massive").',
          'Replaces buried nominalizations ("acceleration", "minimization") with active engineering verbs ("reduces", "cuts").',
          'Includes BOTH Dense-FP16 and Dense-INT8 reference numbers.',
          'Explicitly qualifies success to RT60 <= 0.4s and discloses the -0.41 PESQ collapse at RT60 >= 0.8s.',
        ],
        workedModel: {
          label: 'Worked Stage 6 Model (Post-4-Pass Systems Prose)',
          text: 'Combining 4-bit QAT with 256 ms block-sparse attention reduces single-core ARM Cortex-A76 latency to 6.0 ms (-58% vs. 14.2 ms Dense-FP16; -39% vs. 9.8 ms Dense-INT8) and peak RAM to 72.5 MB (-61% vs. 186.0 MB FP16; -35% vs. 112.0 MB INT8). In low-to-moderate reverberation (RT60 <= 0.4s), perceptual quality remains close to dense baselines (PESQ 3.18 vs. 3.22 FP16); however, performance drops by 0.41 PESQ under heavy reverberation (RT60 >= 0.8s), limiting practical deployment to moderately damped acoustic environments.',
          editorialNotes: [
            'Replaces hype marketing prose with verifiable hardware and acoustic numbers.',
            'Places the exact deployment boundary in the terminal Stress Position of sentence 2.',
          ],
        },
      },
      {
        id: 's7',
        step: 7,
        title: 'Submission Cover Letter & Reporting Checklist',
        jaTitle: '投稿カバーレターと再現性チェックリスト',
        targetWords: '170-250 words',
        goal: 'Write a crisp IEEE/Systems submission cover letter with FAIR code/artifact availability, double-anonymized hygiene confirmation (if applicable), and reproducibility compliance.',
        prompt: 'Draft a 5-move submission cover letter to the Associate Editor of the simulated IEEE/ACM Audio & Systems venue summarizing: (1) metadata, (2) systems contribution + candid RT60 boundary, (3) journal scope alignment, (4) reproducibility & ethics compliance (anonymized code/ONNX profiling scripts, fixed seeds, synthetic dataset disclosure, AI-tool disclosure), and (5) diverse reviewer expertise areas.',
        jaPrompt: 'IEEE/ACM系システム誌の担当編集者宛てに、5ムーブ構成のカバーレターを作成してください（再現性・匿名コード・固定シード・合成RIR開示・AI利用開示・査読専門領域を含む）。',
        sourceBrief: {
          heading: 'Stage 7 Systems Reproducibility Disclosures',
          points: [
            'Artifact availability: Versioned PyTorch QAT training scripts, ONNX export configs, and ARM NEON benchmarking harness archived with MIT license (Zenodo DOI ready upon acceptance; anonymized bundle provided for review).',
            'Reproducibility transparency: 3 random seeds, locked CPU frequency profiling script, and explicit disclosure that RIRs are simulated synthetic benchmarks without human MOS trials.',
            'Compliance: Original unpublished work, ICMJE/IEEE authorship approval, CRediT roles, transparent generative-AI statement.',
          ],
        },
        criteria: [
          'Summarizes efficiency AND failure-mode characterization accurately without overselling.',
          'Includes concrete reproducibility details (ONNX/NEON scripts, fixed seeds, persistent archival plan).',
          'Addresses ethical/AI disclosure and originality cleanly.',
          'Proposes objective reviewer domains free of conflicts of interest.',
        ],
        workedModel: {
          label: 'Worked Stage 7 Model (Systems Submission Cover Letter)',
          text: 'Dear Editor-in-Chief,\n\nWe submit our manuscript, "4-Bit Quantization-Aware Block-Sparse Attention for Real-Time On-Device Speech Enhancement Under Low-to-Moderate Reverberation," for consideration as a Regular Paper in IEEE/ACM Transactions on Audio, Speech & Systems.\n\nWhile neural conformers excel at speech enhancement, meeting sub-10 ms single-core CPU latency budgets on edge hardware remains challenging even after INT8 quantization. Our manuscript demonstrates that fusing 4-bit quantization-aware training with a 256 ms local block-sparse ARM NEON kernel lowers single-core Cortex-A76 latency to 6.0 ms (-58% vs. Dense-FP16; -39% vs. Dense-INT8) and peak RAM to 72.5 MB while retaining near-parity PESQ (3.18 vs. 3.22) at RT60 <= 0.4s. Equally important for systems practitioners, our 2x2 ablation isolates a -0.41 PESQ collapse at RT60 >= 0.8s and attributes -0.35 PESQ of that loss to local temporal window truncation rather than 4-bit quantization. This balance of kernel optimization and rigorous boundary characterization fits the journal\'s focus on deployable speech-processing systems.\n\nThis manuscript is original, unpublished, and not under review elsewhere. All authors meet authorship criteria and approve submission. To ensure full computational reproducibility, our PyTorch QAT pipeline, ONNX export scripts, 3-seed evaluation logs, and ARM CPU profiling harness are provided as an anonymized artifact and will be archived under an MIT license with a Zenodo DOI upon acceptance. Generative AI tools were not used to generate scientific claims, code benchmarks, or figures.\n\nWe suggest independent reviewers with expertise in (1) neural speech enhancement and dereverberation, (2) low-bit model quantization and sparse attention, and (3) embedded ARM/SIMD audio inference profiling.\n\nSincerely,\n[Corresponding Author Name]',
          editorialNotes: [
            'Distinguishes mutable GitHub links from archival Zenodo DOIs per FAIR standards (Wilkinson et al., 2016).',
            'Signals strong engineering honesty right in the editorial pitch by highlighting the 2x2 ablation of the RT60 >= 0.8s failure.',
          ],
        },
      },
      {
        id: 's8',
        step: 8,
        title: 'Point-by-Point Reviewer Response & Final Revision',
        jaTitle: '査読コメントへの逐条回答と最終改訂',
        targetWords: '260-380 words',
        goal: 'Write a forensic, non-defensive NeurIPS/IEEE rebuttal answering R1.1 (heavy-reverb failure mode), R2.1 (INT8 baseline fairness), and R2.2 (2x2 quantization vs. sparsity ablation).',
        prompt: 'Inspect Reviewer Comments R1.1, R2.1, and R2.2 in the left dossier panel. Draft a complete Point-by-Point Rebuttal Letter with a concise revision overview followed by structured 4-part responses (Direct Reply, Evidence/Action, Location, Verbatim Revised Text) to all three critiques.',
        jaPrompt: '左パネルの査読コメント3点（R1.1: 強残響失敗モード、R2.1: INT8比較の公平性、R2.2: 量子化vs疎性の2x2アブレーション）に対し、直接回答・根拠・修正箇所・改訂抜粋を備えた逐条回答書を作成してください。',
        sourceBrief: {
          heading: 'Stage 8 Rebuttal Evidence Summary',
          points: [
            'R1.1: Narrowed Title, Abstract, and Conclusion explicitly to RT60 <= 0.4s; added mechanistic diagnosis showing 256 ms local window truncates >= 800 ms late reverberation tails.',
            'R2.1: Added Dense-INT8 comparisons (-39% latency: 9.8 -> 6.0 ms; -35% RAM: 112 -> 72.5 MB; PESQ 3.18 vs. 3.19) alongside Dense-FP16 everywhere in Abstract, Intro, and Table 1.',
            'R2.2: Added full 2x2 ablation in Table 1: Q4-Dense (10.9 ms, 91 MB, heavy-reverb PESQ 2.68 [-0.06]) vs. FP16-BlockSparse (8.6 ms, 134 MB, heavy-reverb PESQ 2.39 [-0.35]).',
          ],
        },
        criteria: [
          'Opens with a structured summary of the three major manuscript upgrades.',
          'Answers R1.1, R2.1, and R2.2 directly in sentence 1 of each response block without defensive framing.',
          'Provides exact numerical comparisons from the 2x2 ablation and Dense-INT8 baseline.',
          'Quotes verbatim revised manuscript sentences and specifies clean revised section/line locations.',
        ],
        workedModel: {
          label: 'Worked Stage 8 Model (IEEE/NeurIPS Point-by-Point Rebuttal)',
          text: 'Dear Associate Editor and Reviewers,\n\nWe sincerely thank both reviewers for their insightful technical feedback. In this revision, we (1) narrowed all deployment claims explicitly to low-to-moderate reverberation (RT60 <= 0.4s) with a mechanistic diagnosis of the heavy-reverb cliff, (2) elevated Dense-INT8 comparisons alongside Dense-FP16 throughout the Abstract, Introduction, and Table 1, and (3) added a complete 2x2 ablation isolating 4-bit QAT from block sparsity. Line numbers refer to the clean revised manuscript.\n\n[R1.1 - Heavy-Reverb Failure Mode & Scope]\nDirect Reply: We agree that claiming "general-purpose edge speech enhancement" was unwarranted given the -0.41 PESQ drop at RT60 >= 0.8s. We have retitled and reframed the manuscript explicitly around low-to-moderate reverberation (RT60 <= 0.4s) and added a mechanistic error analysis demonstrating that the 256 ms local block truncates late acoustic tails exceeding 800 ms.\nLocation: Title, Abstract (lines 18-24), and Section 4.2 Error Analysis (lines 288-304).\nVerbatim Revision: "Because reverberation tails at RT60 >= 0.8s exceed our fixed 256 ms local window, block-sparse attention loses early direct-path reference cues, yielding a -0.41 PESQ penalty (2.33 vs. 2.74 FP16). Practical deployment of Q4-BlockSparse is therefore bounded to low-to-moderate reverberation regimes (RT60 <= 0.4s)."\n\n[R2.1 - Baseline Fairness Against Dense-INT8]\nDirect Reply: We thank the reviewer for emphasizing realistic production baselines. We now report relative latency and memory reductions against both Dense-INT8 (-39% latency: 9.8 ms to 6.0 ms; -35% RAM: 112.0 MB to 72.5 MB) and Dense-FP16 (-58% latency; -61% RAM) with equal prominence in the Abstract, Contributions, and Table 1.\nLocation: Abstract (lines 11-16), Section 1 (lines 68-74), and Table 1.\nVerbatim Revision: "Q4-BlockSparse lowers median single-core latency to 6.0 ms (-58% vs. 14.2 ms Dense-FP16; -39% vs. 9.8 ms Dense-INT8) and peak RAM to 72.5 MB (-61% vs. FP16; -35% vs. INT8), moving comfortably below the 10 ms real-time ceiling."\n\n[R2.2 - Missing 2x2 Quantization vs. Sparsity Ablation]\nDirect Reply: We have run and integrated the full 2x2 ablation under identical ONNX Runtime ARM NEON kernels (Table 1 and Section 4.1). The factor decomposition proves that block sparsity drives both the larger latency win (14.2 -> 8.6 ms) and -0.35 of the -0.41 heavy-reverb PESQ loss, whereas 4-bit QAT alone contributes only -0.06 PESQ (2.68 vs. 2.74).\nLocation: Table 1 (rows 3-4) and Section 4.1 Ablations (lines 256-274).\nVerbatim Revision: "Isolating each factor at RT60 >= 0.8s shows that Q4-Dense retains 2.68 PESQ (-0.06 vs. FP16; 10.9 ms), whereas FP16-BlockSparse drops to 2.39 PESQ (-0.35 vs. FP16; 8.6 ms), confirming that temporal window truncation accounts for 85% of the heavy-reverb quality loss."',
          editorialNotes: [
            'Computes the clean quantitative takeaway ("85% of the heavy-reverb quality loss", i.e. 0.35 / 0.41 = 85.4%) directly inside the revised manuscript text.',
            'Every response follows Noble (2017) precision: zero defensiveness, immediate direct action, verifiable numbers, and verbatim revisions.',
          ],
        },
      },
    ],
  },

  // =========================================================================
  // 3. EDUCATION & SOCIAL SCIENCE QUASI-EXPERIMENT (EXPANDED RIVERBEND STUDY)
  // =========================================================================
  {
    slug: 'riverbend-cohort',
    kind: 'manuscript',
    simulatedBadge: 'Expanded Simulated Riverbend Case (Instructional Only)',
    jaSimulatedBadge: '学習用架空事例（拡張版リバーベンド研究）',
    discipline: 'Education & Social Science Quasi-Experiment',
    jaDiscipline: '教育学・社会科学（準実験・非ランダム化比較）',
    shortTitle: 'Riverbend Peer-Checklist Cohort',
    jaShortTitle: 'リバーベンド大学ピアチェックリスト研究',
    title: 'Structured Peer-Revision Checklists vs. Open Peer Feedback in Undergraduate Research Writing: A Nonrandomized Two-Section Cohort Comparison',
    jaTitle: '学部生リサーチライティングにおける構造化ピアチェックリスト対自由ピアフィードバック：非ランダム化2クラス比較研究',
    targetVenue: 'Simulated Target: Journal of Higher Education Writing & Applied Linguistics (STROBE / APA JARS-Quant)',
    reportingStandard: 'STROBE (22-item observational checklist) & APA JARS-Quant (nonrandomized designs)',
    studySummary: 'Expanded simulated Riverbend College study (N = 80 across 2 intact undergraduate writing sections, 40 vs. 40, nonrandomized, taught by different instructors). Preserves artico\'s classic Riverbend numbers (on-time submission 29/40 [72.5%] vs. 24/40 [60.0%], +12.5 percentage points, 95% CI: -8.0 to +33.0) while adding blinded argument-quality rubric scores (0-20 scale: 14.1 +/- 2.8 vs. 13.8 +/- 3.0; diff +0.3, 95% CI: -1.0 to +1.6) and baseline prior GPA imbalance (3.31 vs. 3.09).',
    jaStudySummary: '既存の2クラス計80名（各40名、非ランダム化・担当教員別）を対象としたリバーベンド大学ライティング比較研究（学習用架空事例）。期限内提出率は72.5%（29/40）対60.0%（24/40）で+12.5ポイント差（95% CI: -8.0〜+33.0）だが、盲検採点による論証の質スコア（0〜20点）は14.1±2.8対13.8±3.0（差+0.3, 95% CI: -1.0〜+1.6）とほぼ差がなく、事前GPAの不均衡も交絡している。',
    backgroundNotes: [
      'Continuity note: Expands artico\'s original fictional Riverbend teaching case (29/40 vs. 24/40 submission rates) into a full graduate-level quasi-experimental manuscript workshop.',
      'Structured peer-revision checklists are widely adopted in university writing courses to help novice writers verify thesis alignment, evidence, and citation mechanics before submission.',
      'Educational evaluations frequently rely on administrative compliance proxies (attendance, draft submission rates) without independently measuring blinded writing quality, risking construct conflation.',
      'Design reality (simulated): Intact course sections cannot be randomized at the student level, and each section was taught by a different instructor at a different time of day (09:00 vs. 14:00), creating classic observational confounding.',
    ],
    datasetTable: {
      caption: 'Table 1 (Expanded Simulated Riverbend Dataset). Baseline Covariates and Outcomes Across Two Intact Undergraduate Writing Sections (N = 80)',
      columns: ['Variable / Outcome', 'Structured Checklist (n = 40; Instructor A)', 'Open Feedback (n = 40; Instructor B)', 'Unadjusted Diff (95% CI)', 'Notes / Covariate Check'],
      rows: [
        ['Prior cumulative GPA, mean (SD)', '3.31 (0.41)', '3.09 (0.46)', '+0.22 (SMD = 0.50)', 'Notable baseline imbalance'],
        ['Prior writing-center visits, n (%)', '14 / 40 (35.0%)', '9 / 40 (22.5%)', '+12.5 pp', 'Potential selection bias'],
        ['On-time final submission (Compliance)', '29 / 40 (72.5%)', '24 / 40 (60.0%)', '+12.5 pp (-8.0 to +33.0)', 'Fisher p = 0.34; wide CI'],
        ['Total essays graded (incl. late)', '36 / 40 (90.0%)', '34 / 40 (85.0%)', '+5.0 pp', '4 vs. 6 non-submitters'],
        ['Blinded argument rubric (0-20), mean (SD)', '14.1 (2.8)', '13.8 (3.0)', '+0.3 (-1.0 to +1.6)', 'p = 0.65, d = 0.10; kappa 0.81'],
        ['GPA-adjusted rubric difference', 'Adjusted model', 'Reference', '-0.1 (-1.4 to +1.2)', 'Attenuates after GPA control'],
      ],
      footnote: 'Expanded fictional Riverbend instructional dataset; do not cite as published research. Blinded argument-quality rubric (0-20) scored independently by two anonymized raters blinded to section (weighted kappa = 0.81). SMD = standardized mean difference. pp = percentage points.',
    },
    chartData: {
      kind: 'dual-outcome',
      title: 'Simulated Figure 1. Compliance vs. Blinded Argument Quality in the Riverbend Cohort (N = 80)',
      subtitle: 'On-time submission was +12.5 pp higher in the checklist section (wide 95% CI crossing zero), whereas blinded argument quality showed virtually no difference (+0.3 pts).',
      caption: 'Points and whiskers show arm-level estimates with 95% CIs (Panel A: unadjusted on-time submission percentages with arm-level Wilson 95% CIs; Panel B: blinded 0-20 argument-quality means with arm-level 95% CIs). Between-group difference 95% CIs summarized below each panel (Newcombe difference CI in Panel A; Welch two-sample t difference CI in Panel B) both span zero, illustrating wide uncertainty and outcome divergence.',
      panels: [
        {
          id: 'submission',
          label: 'Panel A: On-Time Submission Rate (%)',
          unit: '%',
          min: 30,
          max: 100,
          ticks: [40, 60, 80, 100],
          annotation: 'Diff: +12.5 pp (95% CI: -8.0 to +33.0, p = 0.34)',
          bars: [
            { label: 'Checklist (29/40)', value: 72.5, ciLow: 57.2, ciHigh: 83.9, tone: 'primary' },
            { label: 'Open Feedback (24/40)', value: 60.0, ciLow: 44.6, ciHigh: 73.7, tone: 'neutral' },
          ],
        },
        {
          id: 'rubric',
          label: 'Panel B: Blinded Argument Quality (0-20)',
          unit: 'pts',
          min: 8,
          max: 20,
          ticks: [8, 12, 16, 20],
          annotation: 'Diff: +0.3 pts (95% CI: -1.0 to +1.6, p = 0.65)',
          bars: [
            { label: 'Checklist (n=36)', value: 14.1, ciLow: 13.2, ciHigh: 15.0, tone: 'primary' },
            { label: 'Open Feedback (n=34)', value: 13.8, ciLow: 12.8, ciHigh: 14.8, tone: 'neutral' },
          ],
        },
      ],
    },
    limitations: [
      'Nonrandomized intact sections with selection imbalance: Prior cumulative GPA was higher in the checklist section (3.31 vs. 3.09, SMD = 0.50), as was prior writing-center use (35.0% vs. 22.5%).',
      'Complete instructor confounding: Instructor A taught only the checklist section (09:00) and Instructor B taught only the comparison section (14:00), making instructor style inseparable from the checklist.',
      'Outcome-measure decoupling: On-time submission measures deadline compliance, not writing quality; blinded argument scores were nearly identical (14.1 vs. 13.8; GPA-adjusted -0.1).',
      'Low statistical power: N = 80 produces very wide compatibility intervals (-8.0 to +33.0 pp for submission), making this strictly an exploratory feasibility comparison rather than confirmatory evidence.',
    ],
    reviewerComments: [
      {
        id: 'R1.1',
        reviewer: 'Reviewer 1 (Quantitative Education Methodology)',
        severity: 'Major Causal Overclaiming Critique',
        quote: 'Throughout the manuscript, the authors write that "the checklist improved submission rates" and "demonstrated the impact of structured peer review." With zero randomization, a baseline GPA gap of 0.22 points (SMD = 0.50), and a 1-to-1 confound with instructor identity, causal verbs are scientifically indefensible. Replace all causal language with strict associational prose and report GPA-adjusted estimates prominently.',
        editorialHint: 'Follow Hernan (2018) and STROBE: eliminate causal verbs ("improved", "caused", "impact"), use precise observational verbs ("was associated with", "differed by"), disclose instructor confounding explicitly, and highlight the GPA-adjusted rubric estimate (-0.1, 95% CI: -1.4 to +1.2).',
      },
      {
        id: 'R2.1',
        reviewer: 'Reviewer 2 (Applied Linguistics & Writing Assessment)',
        severity: 'Major Construct Validity Warning',
        quote: 'Readers may mistake the +12.5 percentage-point submission difference for improved writing proficiency. The manuscript must explicitly distinguish procedural deadline compliance from blinded argument quality (14.1 vs. 13.8, diff +0.3) in the Title, Abstract, and Discussion.',
        editorialHint: 'Foreground the divergence between procedural compliance and blinded writing quality as a core methodological contribution of the paper, warning educators against using submission counts as proxies for writing skill.',
      },
      {
        id: 'R2.2',
        reviewer: 'Reviewer 2 (Applied Linguistics & Writing Assessment)',
        severity: 'Major Contribution & Sample-Size Challenge',
        quote: 'Given N = 80 and wide confidence intervals crossing zero on both outcomes, why should this study be published rather than treated as an inconclusive classroom audit?',
        editorialHint: 'Do not get defensive! Reframe the study transparently as an exploratory observational feasibility comparison whose real scholarly value lies in (a) establishing blinded rubric reliability (kappa = 0.81), (b) quantifying the compliance-vs-quality dissociation, and (c) supplying realistic variance and cluster parameters for a properly powered multi-instructor cluster-randomized trial (N >= 240).',
      },
    ],
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Research Argument, Question & Contribution',
        jaTitle: '観察研究の問い・交絡の整理・探索的貢献',
        targetWords: '110-180 words',
        goal: 'Formulate non-causal observational research questions that sharply separate deadline compliance from blinded writing quality and frame an honest exploratory contribution.',
        prompt: 'Draft a Stage 1 Research Brief for the expanded Riverbend cohort containing: (1) two non-causal Research Questions separating on-time submission from blinded argument quality (avoiding "Does X cause Y?"), and (2) a 2-sentence exploratory contribution statement acknowledging nonrandomization, prior GPA imbalance, and instructor confounding.',
        jaPrompt: '拡張版リバーベンド研究について、(1) 期限内提出率と盲検採点による論証の質を明確に分けた非因果的なリサーチクエスチョン2点、(2) 非ランダム化・事前GPA不均衡・教員交絡を踏まえた探索的貢献声明（2文）を作成してください。',
        sourceBrief: {
          heading: 'Stage 1 Riverbend Observational Reality Check',
          points: [
            'Design: Nonrandomized intact two-section cohort (N = 80; 40 Checklist [Instructor A] vs. 40 Open Feedback [Instructor B]).',
            'Compliance outcome: On-time submission 29/40 (72.5%) vs. 24/40 (60.0%), diff +12.5 pp (95% CI: -8.0 to +33.0).',
            'Quality outcome: Blinded 0-20 argument rubric 14.1 +/- 2.8 vs. 13.8 +/- 3.0, diff +0.3 (95% CI: -1.0 to +1.6); GPA-adjusted -0.1.',
            'Design-to-Verb rule (Level 1 Observational): Use "associated with / differed between", NEVER "caused / improved / boosted".',
          ],
        },
        criteria: [
          'Uses strict non-causal observational phrasing in both research questions.',
          'Explicitly distinguishes deadline compliance from blinded argument-quality assessment.',
          'Names both major confounders (prior GPA imbalance and instructor assignment).',
          'Positions the study candidly as an exploratory observational comparison rather than causal proof.',
        ],
        workedModel: {
          label: 'Worked Stage 1 Model (Non-Causal Observational Brief)',
          text: 'Research Questions:\nRQ1 (Behavioral Compliance): In two intact undergraduate research-writing sections (N = 80), how did on-time final submission rates differ between a section using structured peer-revision checklists and a comparison section using open peer feedback?\nRQ2 (Blinded Writing Quality): Did blinded argument-quality rubric scores (0-20 scale) differ between sections before and after adjusting for baseline cumulative GPA?\n\nExploratory Contribution Statement: Rather than estimating a causal classroom intervention effect, this exploratory two-section cohort comparison evaluates whether a procedural deadline-compliance gap (+12.5 percentage points, 95% CI: -8.0 to +33.0) corresponds to measurable gains in blinded argument quality (+0.3 points unadjusted; -0.1 GPA-adjusted). By documenting baseline GPA imbalance (SMD = 0.50), instructor confounding, and blinded rater reliability (kappa = 0.81), the study warns against equating submission compliance with writing quality and establishes pilot variance parameters for future multi-instructor cluster-randomized trials.',
          editorialNotes: [
            'Follows the Level 1 Observational Verb Ladder: zero causal verbs ("improved", "increased", "caused").',
            'Transforms an underpowered quasi-experiment into a coherent methodological lesson on construct validity and confounding.',
          ],
        },
      },
      {
        id: 's2',
        step: 2,
        title: 'Structured Manuscript Outline & Figure Arc',
        jaTitle: '観察研究の構成案と二評価軸ビジュアル設計',
        targetWords: '140-220 words',
        goal: 'Plan a STROBE / APA JARS-Quant manuscript skeleton and visual arc that foregrounds baseline imbalance alongside both outcomes.',
        prompt: 'Create a 4-section STROBE/JARS outline and a 2-visual evidence plan (Table 1 Baseline Imbalance + Covariates & Outcomes; Figure 1 Side-by-Side Compliance vs. Blinded Argument Quality with 95% CIs) explaining how your outline prevents readers from misinterpreting compliance as causal writing improvement.',
        jaPrompt: 'STROBE / APA JARS-Quantに準拠した4セクション構成案と、事前GPA不均衡・2指標の乖離を可視化する図表2点（Table 1・Figure 1）の役割説明を作成してください。',
        sourceBrief: {
          heading: 'Stage 2 STROBE / JARS-Quant Priorities',
          points: [
            'STROBE Item 14 requires transparent reporting of baseline participant characteristics and potential confounders (prior GPA 3.31 vs. 3.09; writing-center use 35.0% vs. 22.5%) BEFORE outcome claims.',
            'Figure 1 must juxtapose Panel A (On-Time Submission +12.5 pp, wide CI crossing zero) with Panel B (Blinded Rubric 14.1 vs. 13.8, CI -1.0 to +1.6).',
            'Discussion must lead with the divergence between compliance and quality plus confounding threats.',
          ],
        },
        criteria: [
          'Includes a baseline covariate table disclosing prior GPA and writing-center imbalance upfront.',
          'Uses Figure 1 to visually contrast deadline compliance against blinded argument quality.',
          'Aligns Methods and Results with STROBE / APA JARS-Quant requirements (rater blinding, kappa, GPA adjustment).',
          'Schedules a concrete future cluster-RCT power design in the Discussion.',
        ],
        workedModel: {
          label: 'Worked Stage 2 Model (STROBE / APA JARS-Quant Blueprint)',
          text: 'Planned Visual Arc:\n- Table 1 (Baseline Characteristics, Confounders, and Outcomes): Discloses baseline GPA imbalance (3.31 vs. 3.09, SMD = 0.50) and prior writing-center history (35.0% vs. 22.5%) immediately above unadjusted and GPA-adjusted outcomes so confounders cannot be overlooked.\n- Figure 1 (Dual-Outcome Comparison with 95% CIs): Pairs On-Time Submission (72.5% vs. 60.0%; diff +12.5 pp, 95% CI: -8.0 to +33.0) directly beside Blinded Argument Quality (14.1 vs. 13.8; diff +0.3, 95% CI: -1.0 to +1.6), showing wide uncertainty crossing zero on both metrics and decoupling compliance from quality.\n\nSection-by-Section Plan:\n- Introduction (CARS): Ubiquity of peer-revision checklists -> gap between administrative submission proxies and blinded writing-quality assessment -> exploratory two-section Riverbend comparison.\n- Methods (STROBE / JARS-Quant): Intact section setting, instructor-to-condition mapping, checklist vs. open-feedback protocols, anonymized dual-rater rubric (kappa = 0.81), and GPA-adjusted regression sensitivity.\n- Results: Baseline imbalance first -> On-time submission comparison -> Blinded argument-quality scores (unadjusted + GPA-adjusted).\n- Discussion: Direct non-causal synthesis -> why compliance and writing quality diverged -> explicit confounding audit (GPA + instructor) -> concrete multi-instructor cluster-RCT design (N >= 240).',
          editorialNotes: [
            'Leading Results with baseline imbalance (STROBE convention) signals methodological transparency immediately to quantitative reviewers.',
          ],
        },
      },
      {
        id: 's3',
        step: 3,
        title: 'Title, Abstract & CARS Introduction',
        jaTitle: 'タイトル・観察研究アブストラクト・CARS序論',
        targetWords: '210-300 words',
        goal: 'Draft a STROBE-compliant non-causal title, a calibrated abstract disclosing both outcomes and confounders, and a collegial CARS Introduction paragraph.',
        prompt: 'Write: (1) a STROBE-compliant descriptive title naming the nonrandomized two-section cohort design, (2) a concise Abstract (160-220 words) reporting exact numerators/denominators, 95% CIs for BOTH submission and blinded argument quality, GPA adjustment, and key confounders, and (3) a 1-paragraph CARS Introduction.',
        jaPrompt: '(1) 非ランダム化2クラス比較であることを明示したタイトル、(2) 提出率と盲検スコア双方の正確な数値・95%信頼区間・GPA調整・主要交絡を含む160〜220語のアブストラクト、(3) CARS 3ムーブを満たす序論段落を作成してください。',
        sourceBrief: {
          heading: 'Stage 3 Accuracy & Non-Causal Guardrails',
          points: [
            'Numerators & denominators mandatory when n < 100: 29/40 (72.5%) vs. 24/40 (60.0%).',
            'Never write "increased", "improved", or "effective" for nonrandomized Riverbend comparisons!',
            'Include blinded argument quality (14.1 +/- 2.8 vs. 13.8 +/- 3.0; diff +0.3, 95% CI: -1.0 to +1.6; GPA-adjusted -0.1) in the Abstract.',
          ],
        },
        criteria: [
          'Title explicitly identifies the nonrandomized two-section cohort design and avoids causal claims.',
          'Abstract reports numerators/denominators, exact 95% CIs, and BOTH outcomes (submission and blinded rubric).',
          'Abstract discloses baseline GPA imbalance and instructor confounding explicitly.',
          'CARS Introduction builds a collegial gap around construct validity (compliance proxies vs. blinded writing quality).',
        ],
        workedModel: {
          label: 'Worked Stage 3 Model (STROBE Title, Abstract & CARS Intro)',
          text: 'Title: Structured Peer-Revision Checklists Versus Open Peer Feedback in Undergraduate Research Writing: A Nonrandomized Two-Section Cohort Comparison of Deadline Compliance and Blinded Argument Quality\n\nAbstract:\nStructured peer-revision checklists are widely adopted in university writing courses, yet classroom evaluations often conflate timely submission with writing quality. In this exploratory nonrandomized cohort study, we compared two intact second-year undergraduate writing sections (N = 80) at a single college: one section (n = 40; Instructor A) used a structured peer-revision checklist, whereas a comparison section (n = 40; Instructor B) used open peer feedback. Baseline cumulative GPA was higher in the checklist section (3.31 vs. 3.09; SMD = 0.50). On-time final submission occurred in 29/40 (72.5%) checklist students versus 24/40 (60.0%) comparison students (unadjusted difference +12.5 percentage points, 95% CI: -8.0 to +33.0, p = 0.34). However, blinded argument-quality rubric scores (0-20 scale; dual-rater weighted kappa = 0.81; n = 70 graded essays) differed minimally between sections (14.1 +/- 2.8 vs. 13.8 +/- 3.0; unadjusted difference +0.3, 95% CI: -1.0 to +1.6, p = 0.65), attenuating to -0.1 (95% CI: -1.4 to +1.2) after adjusting for prior GPA. Because nonrandomization, instructor confounding, and small sample size preclude causal inference, these exploratory findings indicate that administrative submission rates should not be treated as proxies for writing quality.\n\nCARS Introduction Paragraph:\nPeer review is a foundational pedagogical practice in undergraduate research-writing courses, and instructors increasingly embed structured revision checklists to guide student feedback toward evidence and organization (Move 1: Territory). Prior classroom reports suggest that structured checklists can simplify peer-review routines; however, small-scale institutional audits frequently track procedural compliance indicators such as draft submission rates rather than independently blinded writing quality, and rarely quantify baseline student selection or instructor confounds (Move 2: Collegial Gap). To examine how procedural compliance aligns with writing quality under authentic intact-class constraints, we conducted an exploratory two-section cohort comparison assessing both on-time submission and blinded argument-quality scores alongside baseline academic covariates (Move 3: Present Study).',
          editorialNotes: [
            'Includes exact numerators and denominators (29/40 vs. 24/40) per SAMPL guidelines for samples under 100.',
            'Zero causal verbs anywhere; clearly contrasts submission compliance against blinded quality right in the title and abstract.',
          ],
        },
      },
      {
        id: 's4',
        step: 4,
        title: 'Reproducible Methods & Data Description',
        jaTitle: '観察研究の方法・盲検採点・交絡統制の記述',
        targetWords: '180-250 words',
        goal: 'Document intact-section assignment, instructor structure, anonymized dual-rater rubric scoring (kappa = 0.81), and GPA-adjusted sensitivity analysis transparently under STROBE / APA JARS-Quant.',
        prompt: 'Write a concise Methods section for the Riverbend cohort covering: (1) Setting, Nonrandomized Assignment & Instructor Structure, (2) Instructional Conditions (Structured Checklist vs. Open Feedback), (3) Dual Outcome Measurement (deadline compliance + anonymized dual-rater 0-20 rubric with weighted kappa = 0.81), and (4) Statistical Approach (exact CIs, Fisher\'s exact test, Welch t-test, and OLS covariate adjustment for prior GPA).',
        jaPrompt: '(1) 既存2クラスの非ランダム化構造と担当教員の割当、(2) 構造化チェックリスト対自由フィードバックの手順、(3) 期限内提出と匿名化二重採点ルーブリック（重み付きκ=0.81）の測定、(4) 信頼区間と事前GPA調整回帰の統計手順を記述してください。',
        sourceBrief: {
          heading: 'Stage 4 STROBE Methodological Facts (Simulated)',
          points: [
            'Two intact compulsory sections (n = 40 each) enrolled via routine registrar scheduling (09:00 Instructor A = Checklist; 14:00 Instructor B = Open Feedback). Simulated IRB exemption / informed opt-out consent.',
            'Checklist condition: 8-item structured peer rubric verifying thesis clarity, evidence citation, counterargument, and limitation statement during Week 7 workshop. Comparison: 45-min unstructured peer commentary.',
            'Blinded grading: Student names and section identifiers stripped prior to scoring; two independent writing specialists scored all 70 submitted final papers (36 Checklist, 34 Comparison, including late submissions) on a 0-20 argument-quality rubric (weighted kappa = 0.81; discrepancies > 2 pts adjudicated by consensus).',
            'Stats: Proportions compared with Newcombe 95% CI and Fisher\'s exact test; rubric scores compared via Welch two-sample t-test and multivariable linear regression adjusting for prior cumulative GPA.',
          ],
        },
        criteria: [
          'Transparently discloses intact-section registration and 1-to-1 instructor confounding rather than burying it.',
          'Operationalizes both the checklist intervention and the open-feedback comparator clearly.',
          'Documents rater anonymization, missing essays (10 non-submitters), and inter-rater reliability (weighted kappa = 0.81).',
          'Specifies exact statistical estimators and GPA covariate adjustment.',
        ],
        workedModel: {
          label: 'Worked Stage 4 Model (STROBE / APA JARS-Quant Methods)',
          text: 'Design, Setting, and Participants: This exploratory nonrandomized two-section cohort comparison examined 80 second-year undergraduates enrolled via routine college registration into two intact sections of a required research-writing course at simulated Riverbend College (Simulated IRB Exemption #SIM-ED-2026-04). One morning section (n = 40, 09:00, Instructor A) implemented a structured peer-revision checklist, while an afternoon section (n = 40, 14:00, Instructor B) used open peer feedback. No student-level randomization occurred, and instructor identity was fully confounded with section assignment.\n\nInstructional Conditions and Outcome Measurement: During a 45-minute Week-7 peer workshop, checklist-section students audited a partner\'s draft against eight explicit criteria covering thesis clarity, evidentiary support, counterargument, and limitations; comparison-section students wrote unstructured margin comments. Two outcomes were operationalized separately: (1) behavioral deadline compliance, defined as submitting the final manuscript before the Week-9 deadline, and (2) blinded argument quality. All 70 submitted essays (36 checklist, 34 comparison, including late submissions; 10 students submitted no final essay) were stripped of identifying metadata and scored independently by two raters blinded to section on a 0-20 analytical argument rubric (inter-rater weighted kappa = 0.81; scores differing by > 2 points resolved by consensus).\n\nStatistical Analysis: Baseline balance was quantified using standardized mean differences (SMD). Submission-rate differences were estimated with Newcombe 95% confidence intervals and Fisher\'s exact test. Blinded rubric scores were compared using Welch\'s two-sample t-test and an ordinary least squares (OLS) linear model adjusting for baseline cumulative GPA.',
          editorialNotes: [
            'Explicitly states "instructor identity was fully confounded with section assignment" in Methods, earning immediate methodological trust.',
            'Accounts transparently for the 10 students who never submitted a paper (70 graded vs. 80 enrolled), satisfying STROBE Item 13/14.',
          ],
        },
      },
      {
        id: 's5',
        step: 5,
        title: 'Storyline Results, Null Findings & Discussion',
        jaTitle: 'ベースライン不均衡・結果・交絡考察の記述',
        targetWords: '230-330 words',
        goal: 'Report baseline imbalance before outcomes, interpret wide compatibility intervals accurately, and write an inverted-funnel Discussion diagnosing confounding and specifying a cluster-RCT follow-up.',
        prompt: 'Write: (1) a Results narrative reporting baseline GPA/writing-center imbalance first, then on-time submission (+12.5 pp, 95% CI: -8.0 to +33.0) and blinded argument quality (14.1 vs. 13.8; GPA-adjusted -0.1) with parenthetical references to Table 1 and Figure 1, and (2) two Discussion paragraphs covering the compliance-vs-quality dissociation, confounding mechanisms, and a concrete powered next-step study design.',
        jaPrompt: '(1) ベースライン不均衡→期限内提出率→盲検論証スコア（未調整・GPA調整後）の順で図表を括弧参照して報告するResultsと、(2) 提出率と質の乖離・交絡要因・次段階のクラスターRCT設計を論じるDiscussion 2段落を作成してください。',
        sourceBrief: {
          heading: 'Stage 5 Interpretive Checklist',
          points: [
            'Compatibility interval of -8.0 to +33.0 pp means the submission data are compatible with anything from an 8-point deficit to a 33-point advantage.',
            'GPA adjustment shifts the rubric difference from +0.3 to -0.1 (95% CI: -1.4 to +1.2), showing the tiny raw edge is fully explainable by baseline academic preparation.',
            'Future research must NOT say "More research is needed"; specify a multi-instructor cluster-randomized design (e.g., >= 12 sections, N >= 240, instructors crossed or balanced across arms).',
          ],
        },
        criteria: [
          'Reports baseline GPA imbalance (3.31 vs. 3.09, SMD = 0.50) before reporting outcomes.',
          'Interprets BOTH 95% CIs transparently (both cross zero; submission CI is very wide).',
          'Uses strictly non-causal observational verbs throughout Results and Discussion.',
          'Replaces vague future-research filler with a concrete multi-instructor cluster-randomized trial proposal.',
        ],
        workedModel: {
          label: 'Worked Stage 5 Model (STROBE Results + Non-Causal Discussion)',
          text: 'Results:\nBaseline academic characteristics differed noticeably across the two intact sections (Table 1): checklist-section students entered with higher prior cumulative GPA (mean 3.31, SD 0.41 vs. 3.09, SD 0.46; SMD = 0.50) and more frequent prior writing-center attendance (14/40 [35.0%] vs. 9/40 [22.5%]). By the Week-9 deadline, 29/40 (72.5%) checklist students and 24/40 (60.0%) comparison students submitted on time, an unadjusted difference of +12.5 percentage points with a wide compatibility interval spanning both a modest deficit and a large advantage (95% CI: -8.0 to +33.0, p = 0.34; Figure 1A). Among the 70 graded essays, blinded argument-quality rubric scores were nearly identical between sections (14.1 +/- 2.8 vs. 13.8 +/- 3.0; unadjusted difference +0.3 points, 95% CI: -1.0 to +1.6, p = 0.65, d = 0.10; Figure 1B). Adjusting for baseline cumulative GPA attenuated the rubric difference to -0.1 points (95% CI: -1.4 to +1.2).\n\nDiscussion:\nIn this nonrandomized two-section comparison, higher on-time submission in the checklist section (+12.5 percentage points, with wide uncertainty crossing zero) was not accompanied by higher blinded argument quality (+0.3 points unadjusted; -0.1 GPA-adjusted). Two core takeaways emerge for writing-program evaluators. First, behavioral deadline compliance and analytical writing quality are distinct constructs; administrative submission counts alone can create a misleading impression of pedagogical benefit. Second, observational class comparisons are highly vulnerable to pre-existing student sorting and instructor effects.\n\nThree methodological constraints strictly preclude causal attribution: students were not randomized and entered with a 0.22-point GPA imbalance (SMD = 0.50); instructor identity and class time (09:00 vs. 14:00) were completely confounded with condition; and N = 80 yielded low precision for binary submission outcomes. Rather than claiming checklist efficacy or failure, these pilot estimates establish reliable blinded scoring (kappa = 0.81) and indicate that testing causal checklist effects requires a multi-instructor cluster-randomized study enrolling at least 12 sections (N >= 240) with instructors balanced across conditions and baseline writing samples collected prior to assignment.',
          editorialNotes: [
            'Interprets the wide -8.0 to +33.0 pp interval with crystal-clear compatibility language rather than binary "NS".',
            'Closes with an actionable, falsifiable cluster-RCT specification instead of empty "further studies are warranted" boilerplate.',
          ],
        },
      },
      {
        id: 's6',
        step: 6,
        title: 'First-Draft Assembly & 4-Pass Revision',
        jaTitle: '初稿統合と4パス推敲（因果表現と構成概念の修正）',
        targetWords: '140-200 words',
        goal: 'Apply the 4-Pass Revision Protocol to strip causal overclaiming, construct conflation, and AI excess vocabulary from a flawed Riverbend draft paragraph.',
        prompt: 'Revise the flawed Riverbend draft below across Passes 1-4: eliminate causal overclaiming ("boosted", "proves"), stop conflating submission with writing quality, remove AI excess words ("underscores", "pivotal", "landscape"), and restore exact numerators, 95% CIs, and GPA-adjusted rubric results.\n\nFlawed Draft to Revise:\n"Our findings conclusively prove that structured checklists boosted student writing performance by 12.5% (72.5% vs. 60%), which underscores their pivotal role in transforming the higher-education writing landscape despite minor non-significant differences on the secondary rubric."',
        jaPrompt: '下記の問題ある初稿（因果の誇張、提出率と文章の質の混同、%とppの誤用、過剰なAI語彙）に対し4パス推敲を適用し、正確な観察研究の記述に改訂してください。',
        sourceBrief: {
          heading: 'Stage 6 Riverbend Error Diagnosis',
          points: [
            'Pass 1 (Causal & Construct Integrity): Replace "boosted student writing performance" with separate reporting of on-time submission vs. blinded argument quality.',
            'Pass 2 (Cohesion): Use an explicit contrast ("however" / "by contrast") between submission rate and blinded rubric score.',
            'Pass 3 (Clarity): Cut "conclusively prove", "underscores", "pivotal role", "transforming the higher-education writing landscape".',
            'Pass 4 (Numbers): Restore 29/40 (72.5%) vs. 24/40 (60.0%), +12.5 percentage points (NOT 12.5%!), 95% CI -8.0 to +33.0, rubric 14.1 vs. 13.8 (GPA-adjusted -0.1).',
          ],
        },
        criteria: [
          'Eliminates all causal verbs and hype phrases ("conclusively prove", "boosted", "pivotal", "landscape").',
          'Corrects "12.5%" to "+12.5 percentage points" with exact numerators/denominators and 95% CI (-8.0 to +33.0).',
          'Reports blinded argument quality (14.1 vs. 13.8; GPA-adjusted -0.1) honestly instead of burying it as "minor non-significant".',
          'Explicitly notes confounding/nonrandomization limits.',
        ],
        workedModel: {
          label: 'Worked Stage 6 Model (Post-4-Pass Calibrated Riverbend Prose)',
          text: 'In these two intact sections (N = 80), on-time submission was 12.5 percentage points higher in the checklist section than in the open-feedback section (29/40 [72.5%] vs. 24/40 [60.0%]; 95% CI: -8.0 to +33.0, p = 0.34). By contrast, blinded argument-quality scores did not differ meaningfully (14.1 +/- 2.8 vs. 13.8 +/- 3.0; diff +0.3, 95% CI: -1.0 to +1.6) and attenuated to -0.1 after adjusting for baseline GPA. Because students were not randomized and instructors differed across sections, these exploratory observations cannot establish a causal effect on either compliance or writing quality.',
          editorialNotes: [
            'Fixes every mathematical, epistemic, and stylistic flaw in three clean, tightly chained sentences.',
          ],
        },
      },
      {
        id: 's7',
        step: 7,
        title: 'Submission Cover Letter & Reporting Checklist',
        jaTitle: '投稿カバーレターとSTROBE・JARS開示',
        targetWords: '170-240 words',
        goal: 'Write a 5-move cover letter pitching an honest, exploratory quasi-experimental paper to an education-research editor without overselling null/underpowered results.',
        prompt: 'Draft a 5-move submission cover letter to the Editor of the simulated Journal of Higher Education Writing & Applied Linguistics framing the expanded Riverbend study candidly as a methodological & exploratory contribution (compliance vs. blinded quality dissociation + STROBE/APA JARS-Quant compliance + anonymized rubric & code sharing + AI disclosure).',
        jaPrompt: '教育系学術誌の編集者宛てに、リバーベンド研究の探索的・方法論的価値（提出率と盲検スコアの乖離、STROBE/APA JARS-Quant準拠、匿名ルーブリック公開、AI開示）を誠実に伝える5ムーブのカバーレターを作成してください。',
        sourceBrief: {
          heading: 'Stage 7 Education-Publishing Compliance Inputs',
          points: [
            'Article Type: Exploratory Research Report / Brief Methodological Report (~2,800 words, 1 figure, 1 table).',
            'Reporting Checklists: Completed STROBE and APA JARS-Quant checklists attached.',
            'Open Materials: De-identified CSV dataset, R analysis code, and the full 0-20 analytical argument rubric archived on OSF under CC BY 4.0 (student essays withheld for FERPA privacy).',
          ],
        },
        criteria: [
          'Pitches the real scholarly contribution (construct validity + confounding audit) honestly rather than pretending N = 80 proves efficacy.',
          'Connects specifically to higher-education writing assessment readership.',
          'Includes originality, ethics/FERPA privacy, STROBE/APA JARS-Quant checklist, OSF open-materials plan, and AI disclosure.',
          'Proposes realistic, non-conflicted reviewer expertise areas.',
        ],
        workedModel: {
          label: 'Worked Stage 7 Model (Exploratory Education Cover Letter)',
          text: 'Dear Editor,\n\nPlease consider our Brief Research Report, "Structured Peer-Revision Checklists Versus Open Peer Feedback in Undergraduate Research Writing: A Nonrandomized Two-Section Cohort Comparison of Deadline Compliance and Blinded Argument Quality" (2,810 words; 1 figure; 1 table), for publication in the Journal of Higher Education Writing & Applied Linguistics.\n\nWriting programs frequently evaluate peer-review checklists using convenient administrative proxies such as draft submission rates. In this exploratory comparison of two intact undergraduate sections (N = 80), we observed a +12.5 percentage-point difference in on-time submission (72.5% vs. 60.0%; 95% CI: -8.0 to +33.0) alongside virtually identical blinded argument-quality scores (14.1 vs. 13.8; GPA-adjusted -0.1, 95% CI: -1.4 to +1.2). Rather than making unwarranted causal claims from an underpowered, instructor-confounded cohort, our report contributes empirical evidence against treating submission compliance as a proxy for writing quality and supplies validated dual-rater rubric reliability (kappa = 0.81) and power inputs for multi-instructor cluster trials.\n\nThis manuscript is original, unpublished, and not under review elsewhere. All authors meet authorship criteria and approve submission. Ethics exemption (Simulated Protocol #SIM-ED-2026-04) and completed STROBE and APA JARS-Quant checklists are included. The 0-20 scoring rubric, de-identified quantitative dataset, and R analysis code will be shared openly via OSF (CC BY 4.0), while raw student essays remain restricted under student-privacy protections. No generative AI tools were used to write manuscript prose or conduct analyses.\n\nWe recommend independent reviewers specializing in (1) postsecondary writing assessment and rubric validation, (2) peer-feedback pedagogy, and (3) quasi-experimental education methodology.\n\nSincerely,\n[Corresponding Author Name]',
          editorialNotes: [
            'Preempts desk rejection for "small N / null finding" by framing the article explicitly as a Brief Research Report targeting construct validity and future trial design.',
          ],
        },
      },
      {
        id: 's8',
        step: 8,
        title: 'Point-by-Point Reviewer Response & Final Revision',
        jaTitle: '査読コメントへの逐条回答と探索的リフレーミング',
        targetWords: '260-380 words',
        goal: 'Respond constructively to R1.1 (causal overclaiming), R2.1 (compliance vs. quality construct mismatch), and R2.2 (justifying publication value of an exploratory N = 80 study) using Noble (2017) discipline.',
        prompt: 'Review R1.1, R2.1, and R2.2 in the left dossier panel. Draft a complete Point-by-Point Response Letter with a brief revision summary plus 4-part structured responses (Direct Reply, Evidence/Action, Location, Verbatim Revised Text) to all three comments.',
        jaPrompt: '左パネルの査読コメント3点（R1.1: 因果表現の過剰、R2.1: 提出率と質の混同、R2.2: N=80研究の出版価値への疑問）に対し、4要素構造の逐条回答書を作成してください。',
        sourceBrief: {
          heading: 'Stage 8 Revision Assets for Your Rebuttal',
          points: [
            'R1.1: Audited entire manuscript to remove causal verbs; elevated prior GPA imbalance (SMD = 0.50), instructor confounding, and GPA-adjusted rubric estimate (-0.1, 95% CI: -1.4 to +1.2) to Abstract and Results.',
            'R2.1: Retitled paper to name both "Deadline Compliance and Blinded Argument Quality" and added a dedicated Discussion paragraph distinguishing procedural compliance from writing quality.',
            'R2.2: Reframed manuscript explicitly as an Exploratory Feasibility & Construct-Validity Report providing kappa = 0.81 rubric benchmarks and explicit sample-size calculation (12+ sections, N >= 240) for a cluster-randomized trial.',
          ],
        },
        criteria: [
          'Accepts R1.1 cleanly and quotes revised strictly non-causal prose with GPA-adjusted estimates.',
          'Directly answers R2.1 by separating deadline compliance from blinded argument quality in Title, Abstract, and Discussion.',
          'Responds to R2.2 calmly and substantively (never defensively), demonstrating concrete exploratory/pilot contribution.',
          'Uses Noble (2017) 4-part blocks with exact section/line locations and verbatim quoted edits.',
        ],
        workedModel: {
          label: 'Worked Stage 8 Model (Education / Social Science Rebuttal)',
          text: 'Dear Editor and Reviewers,\n\nWe thank both reviewers for their rigorous methodological and pedagogical feedback. In this revision, we eliminated all causal phrasing in favor of strict observational language, prominently foregrounded GPA-adjusted estimates and instructor confounding, explicitly separated deadline compliance from blinded writing quality in the Title and Abstract, and reframed the manuscript as an exploratory feasibility and construct-validity report. Line numbers below refer to the clean revised manuscript.\n\n[R1.1 - Elimination of Causal Language & Baseline Confounders]\nDirect Reply: We fully agree that nonrandomized intact classes with baseline GPA imbalance (SMD = 0.50) and 1-to-1 instructor confounding cannot support causal verbs. We conducted a line-by-line language audit replacing every causal verb ("improved", "impact") with strictly associational prose and moved the GPA-adjusted rubric estimate (-0.1 points, 95% CI: -1.4 to +1.2) directly into the Abstract and Results.\nLocation: Abstract (lines 14-24), Results (Section 3.2, lines 178-186), and Discussion (lines 222-234).\nVerbatim Revision: "On-time submission was 12.5 percentage points higher in the checklist section (95% CI: -8.0 to +33.0), whereas blinded argument-quality scores were similar across sections (+0.3 unadjusted; -0.1 [95% CI: -1.4 to +1.2] after adjusting for prior GPA). Nonrandomization and 1-to-1 instructor confounding preclude causal inference."\n\n[R2.1 - Separating Compliance from Writing Quality]\nDirect Reply: We appreciate this crucial construct-validity point. We revised the Title, Abstract, and Discussion to explicitly contrast procedural deadline compliance against blinded analytical argument quality so readers cannot mistake submission counts for writing improvement.\nLocation: Title, Abstract (lines 24-27), and Discussion (Section 4.1, lines 204-216).\nVerbatim Revision: "These diverging patterns confirm that timely submission measures procedural course compliance rather than analytical writing proficiency; institutional audits relying solely on completion metrics risk overestimating pedagogical gains."\n\n[R2.2 - Publication Value of an Exploratory N = 80 Cohort]\nDirect Reply: We agree that an underpowered two-section comparison cannot deliver confirmatory efficacy verdicts. We have therefore reframed the manuscript transparently as an exploratory feasibility and methodological report whose value rests on three concrete deliverables: (1) demonstrating reliable anonymized argument scoring (weighted kappa = 0.81), (2) documenting empirically how compliance proxies diverge from blinded quality under real registrar constraints, and (3) supplying variance and baseline-imbalance inputs showing that a confirmatory multi-instructor cluster-randomized trial requires at least 12 sections (N >= 240).\nLocation: Introduction (lines 58-65) and Discussion Future Directions (Section 4.3, lines 262-274).\nVerbatim Revision: "As an exploratory pilot cohort, this study provides validated dual-rater scoring benchmarks (kappa = 0.81) and variance estimates indicating that confirmatory evaluation requires a multi-instructor cluster-randomized trial across at least 12 intact sections (N >= 240)."',
          editorialNotes: [
            'Handles R2.2 (the toughest "so what / why publish?" critique) with calm scholarly precision instead of pleading or exaggerating.',
          ],
        },
      },
    ],
  },

  // =========================================================================
  // 4. SPECIALIZED GENRE WORKSHOP: LITERATURE REVIEW & CONCEPTUAL SYNTHESIS
  // =========================================================================
  {
    slug: 'lit-review-synthesis',
    kind: 'genre',
    simulatedBadge: 'Simulated Literature Dossier (Instructional Only)',
    jaSimulatedBadge: '学習用シミュレーション文献資料（架空事例）',
    discipline: 'Literature Review & Conceptual Synthesis',
    jaDiscipline: '文献レビュー・概念中心統合（非IMRaD）',
    shortTitle: 'Literature Synthesis Studio',
    jaShortTitle: '文献統合・概念マトリクス演習',
    title: 'Synthesizing Conflicting Evidence on Active-Recall Timing in Higher Education',
    jaTitle: '高等教育におけるアクティブリコールのタイミング研究：相反する知見の概念中心統合',
    targetVenue: 'Genre Framework: Concept-Centric Literature Review (Webster & Watson 2002; Torraco 2016)',
    reportingStandard: 'Webster & Watson (2002) Concept Matrix + Swales (2004) Collegial Research Gap',
    studySummary: 'Simulated 4-study literature dossier designed to break the "sequence of summaries" anti-pattern ("Author A found X. Author B found Y."). Synthesize four conflicting simulated studies on active-recall timing across lab vs. classroom settings, factual recall vs. conceptual transfer, sleep timing, and high-stakes vs. formative testing.',
    jaStudySummary: '「著者AはXを報告した。著者BはYを示した。」という要約の羅列から脱却し、相反する4件の模擬研究（実験室対教室、暗記対転移、睡眠タイミング、成績反映の有無）を概念マトリクスから統合段落・研究ギャップへと組み立てる4段階演習です。',
    backgroundNotes: [
      'Why sequence-of-summaries fails: Starting consecutive sentences with author names forces the reader to discover analytical patterns on their own.',
      'Concept-centric synthesis (Webster & Watson, 2002) organizes prose by analytical axes: Outcome Construct (factual vs. transfer), Ecological Setting (lab vs. live course), Temporal/Sleep Moderator, and Assessment Stakes.',
      'Disclaimer: Studies A, B, C, and D below are clearly labeled simulated instructional cases constructed to train conflict resolution and boundary-condition synthesis.',
    ],
    datasetTable: {
      caption: 'Simulated Literature Dossier: Four Conflicting Studies on Active-Recall Timing (Instructional Cases A-D)',
      columns: ['Simulated Case', 'Design & Sample', 'Timing / Stakes Condition', 'Primary Outcome & Magnitude', 'Boundary / Confounder'],
      rows: [
        ['Case A (Kagawa Lab, Sim. Yr 1)', 'Lab RCT (N = 96 biology undergrads)', 'Immediate vs. 1-day spaced low-stakes recall', '7-day factual recall d = 0.74 (95% CI: 0.32-1.16); conceptual transfer d = 0.11', 'Gain limited to factual recall; artificial 1-week lab task'],
        ['Case B (Okafor Field, Sim. Yr 2)', 'Intact classroom quasi-exp (N = 184 econ)', 'Weekly ungraded retrieval quizzes vs. massed review', 'Midterm exam +2.4 pp (95% CI: -0.5 to 5.3)', 'Optional attendance; total study time uncontrolled'],
        ['Case C (Lindholm Sleep, Sim. Yr 3)', 'Lab crossover RCT (N = 64 psych)', 'Evening pre-sleep vs. morning active recall on cases', '14-day conceptual transfer d = 0.58 (95% CI: 0.21-0.95)', 'Small sample; sleep verified by diary only (no actigraphy)'],
        ['Case D (Morales Audit, Sim. Yr 4)', 'Multi-term course cohort (N = 310 eng)', 'Graded high-stakes weekly quizzes vs. formative quizzes', 'Weekly quiz +9.1 pp; cumulative final -0.6 pp (95% CI: -3.2 to 2.0)', 'High-stakes quizzes elevated test anxiety; nonrandomized terms'],
      ],
      footnote: 'All four studies (Cases A-D) are simulated instructional cases created solely to practice concept-centric synthesis. Never cite them as real publications.',
    },
    limitations: [
      'Do not flatten conflicting results into "mixed evidence": explain WHY effect sizes diverge across constructs, settings, sleep proximity, and stakes.',
      'Do not begin every sentence with "Case A found... Case B found...": foreground the concept in the Topic Position and integrate citations synthetically.',
      'Preserve exact methodological caveats (uncontrolled study time in Case B, diary-only sleep in Case C, nonrandomization in Case D).',
    ],
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Concept-Centric Synthesis Matrix',
        jaTitle: '概念中心マトリクスの構築',
        targetWords: '120-190 words',
        goal: 'Extract 4 analytical axes across simulated Cases A-D (moving from author-by-author notes to concept-first comparison).',
        prompt: 'Construct a concise concept-centric matrix summary organized by FOUR analytical themes (NOT by study A, B, C, D): (1) Factual Recall vs. Conceptual Transfer, (2) Laboratory vs. Classroom Effect Attenuation, (3) Circadian/Sleep Consolidation Timing, and (4) Formative vs. High-Stakes Assessment Pressure. Under each theme, cite the relevant simulated cases and state the core tension in 1-2 sentences.',
        jaPrompt: '著者順ではなく4つの概念軸（(1)事実記憶対概念転移、(2)実験室から教室への効果減衰、(3)睡眠近接タイミング、(4)形成的対高負荷評価）で模擬研究A〜Dを整理する概念中心マトリクス要旨を作成してください。',
        sourceBrief: {
          heading: 'Stage 1 Synthesis Axis Guide (Webster & Watson 2002)',
          points: [
            'Contrast Case A (factual d = 0.74 vs. transfer d = 0.11) directly against Case C (pre-sleep recall boosted transfer d = 0.58).',
            'Contrast controlled lab gains (Cases A & C) against modest or null classroom outcomes (Case B +2.4 pp; Case D cumulative -0.6 pp).',
            'Spot how assessment stakes in Case D split short-term compliance (+9.1 pp weekly) from long-term cumulative retention (-0.6 pp).',
          ],
        },
        criteria: [
          'Organizes notes strictly by conceptual themes rather than four author-by-author paragraphs.',
          'Explicitly connects Case A and Case C to show why transfer succeeded in one lab paradigm but not the other.',
          'Contrasts lab effect sizes against classroom attenuation accurately.',
          'Preserves methodological caveats (time-on-task, sleep diary, anxiety/stakes).',
        ],
        workedModel: {
          label: 'Worked Stage 1 Model (Four-Axis Concept Matrix Notes)',
          text: 'Axis 1 - Factual Recall vs. Conceptual Transfer: Spaced retrieval strongly aids short-term factual retention in controlled tasks (Case A, d = 0.74), yet fails to generalize automatically to conceptual transfer (Case A, d = 0.11) unless paired with consolidation-sensitive timing such as evening pre-sleep practice (Case C, 14-day transfer d = 0.58).\n\nAxis 2 - Lab-to-Classroom Attenuation: Whereas randomized lab paradigms produce medium-to-large effects (Cases A and C), authentic university deployments show smaller, noisier exam shifts (Case B, +2.4 pp, 95% CI: -0.5 to 5.3) partly obscured by optional attendance and uncontrolled time-on-task.\n\nAxis 3 - Temporal & Sleep Moderators: Timing relative to overnight sleep may act as a critical moderator shifting retrieval from narrow rote recall to schema integration (Case C), though reliance on self-reported sleep diaries leaves physiological sleep duration unverified.\n\nAxis 4 - Assessment Stakes Trade-Off: Attaching course grades to weekly retrieval quizzes boosts immediate quiz scores (+9.1 pp in Case D) but increases test anxiety and yields no cumulative end-of-semester retention advantage (-0.6 pp, 95% CI: -3.2 to 2.0) compared with ungraded formative retrieval.',
          editorialNotes: [
            'Every heading names a conceptual variable rather than a researcher\'s name.',
            'Directly pairs conflicting cases inside the same sentence to surface mechanisms.',
          ],
        },
      },
      {
        id: 's2',
        step: 2,
        title: 'Thematic Argument Outline & Conflict Map',
        jaTitle: 'テーマ別アウトラインと論点対立マップ',
        targetWords: '120-180 words',
        goal: 'Turn the concept matrix into a claim-bearing 3-subsection literature review outline where every heading announces an analytical argument.',
        prompt: 'Write a 3-subsection thematic outline for a mini literature review on active-recall timing. Each subsection must include: (1) a claim-bearing conceptual heading (never "Studies on X"), (2) a 1-sentence controlling topic idea, and (3) which simulated cases (A-D) will be contrasted inside that subsection and why.',
        jaPrompt: '3つの小見出しからなるテーマ別文献レビューのアウトラインを作成してください。各節に(1)主張を含む見出し、(2)1文の中心主張、(3)対比させる模擬研究A〜Dとその理由を明記してください。',
        sourceBrief: {
          heading: 'Stage 2 Structural Rule',
          points: [
            'Weak heading: "3.1 Previous Studies on Retrieval Practice" (empty announcement).',
            'Strong heading: "3.1 Cognitive Gains Depend on Outcome Type and Sleep-Adjacent Timing" (analytical claim).',
            'Build logical progression from controlled mechanisms -> classroom moderators/stakes -> unresolved convergence gap.',
          ],
        },
        criteria: [
          'Uses claim-bearing conceptual subheadings instead of generic topic labels.',
          'Integrates multiple simulated cases inside each subsection rather than isolating one study per section.',
          'Builds a clear logical progression from lab mechanisms to ecological classroom moderators.',
        ],
        workedModel: {
          label: 'Worked Stage 2 Model (Claim-Bearing Thematic Outline)',
          text: '2.1 Retrieval-Timing Benefits Diverge Between Factual Recall and Sleep-Moderated Conceptual Transfer\n- Controlling idea: Spaced recall consistently strengthens factual retention, whereas higher-order conceptual transfer appears conditional on sleep-adjacent consolidation.\n- Studies synthesized: Contrasts Case A (strong factual d = 0.74 vs. flat transfer d = 0.11) with Case C (pre-sleep recall lifting 14-day transfer to d = 0.58), noting diary-only sleep verification limits.\n\n2.2 Ecological Classroom Transfers Attenuate Lab Gains and Expose Assessment-Stakes Trade-Offs\n- Controlling idea: Moving retrieval timing into live university courses shrinks raw score gains and reveals that summative grading pressure can undermine cumulative retention.\n- Studies synthesized: Connects Case B (+2.4 pp midterm gain with uncontrolled study time) and Case D (high-stakes +9.1 pp weekly surge vs. -0.6 pp cumulative retention and elevated anxiety) against lab benchmarks (Cases A & C).\n\n2.3 Methodological Confounds Prevent Isolating Timing from Study Exposure and Stakes\n- Controlling idea: Because existing classroom studies fail to randomize stakes, control time-on-task, or verify sleep objectively, the field lacks evidence on whether sleep-adjacent formative retrieval works at curriculum scale.\n- Studies synthesized: Integrates constraints across Cases B, C, and D to launch the research gap.',
          editorialNotes: [
            'Reading just the three subsection headings back-to-back yields a complete mini-argument before a single paragraph is written.',
          ],
        },
      },
      {
        id: 's3',
        step: 3,
        title: 'Concept-Centric Synthesized Body Paragraph',
        jaTitle: '概念中心の統合ボディ段落の執筆',
        targetWords: '140-210 words',
        goal: 'Write one cohesive, publication-grade synthesis paragraph integrating all four simulated cases (A-D) without falling into an author-first "summary parade".',
        prompt: 'Draft a single, tight concept-centric synthesis paragraph (140-210 words) integrating simulated Cases A, B, C, and D around ONE controlling claim: why active-recall timing effects attenuate and split when moving from factual lab paradigms into graded university classrooms. Rule: Do NOT begin consecutive sentences with study/author names!',
        jaPrompt: '模擬研究A〜Dすべてを統合し、「実験室の事実記憶から成績評価のある大学教室へ移ると、アクティブリコールのタイミング効果がなぜ減衰・分岐するのか」を論じる概念中心の単一段落（140〜210語）を執筆してください。文頭を著者名・研究名で連続させないことが条件です。',
        sourceBrief: {
          heading: 'Stage 3 Anti-Pattern Check',
          points: [
            'Anti-pattern: "Case A found d = 0.74. Case B found +2.4 pp. Case C found d = 0.58. Case D found -0.6 pp." (Rejected by reviewers).',
            'Target pattern: Concept in Topic Position -> non-integral or rhetorically contrasted citations -> exact magnitudes -> closing synthesis sentence.',
          ],
        },
        criteria: [
          'Opens with a strong conceptual topic sentence rather than an author summary.',
          'Integrates all four simulated cases (A, B, C, D) accurately with exact numbers and caveats.',
          'Uses explicit contrast/concession transitions ("whereas", "by contrast", "however") rather than "Furthermore / Additionally".',
          'Never starts consecutive sentences with author or case names.',
        ],
        workedModel: {
          label: 'Worked Stage 3 Model (Concept-Centric Synthesis Paragraph)',
          text: 'Although controlled experiments show sizable retention benefits from spaced active recall, translating timing interventions into university curricula exposes sharp divergence across cognitive outcome types, sleep schedules, and grading stakes. In laboratory settings, 1-day spacing substantially improved 7-day factual biology recall (d = 0.74) yet left conceptual transfer virtually unchanged (d = 0.11; Simulated Case A), whereas scheduling retrieval directly before overnight sleep produced moderate 14-day transfer gains on complex cases (d = 0.58; Simulated Case C), pointing to sleep-dependent consolidation despite self-reported sleep tracking. When tested in live coursework, however, these laboratory magnitudes narrow markedly and interact with institutional pressures. Weekly ungraded quizzes in an intact economics course yielded only a modest, imprecise midterm shift (+2.4 percentage points, 95% CI: -0.5 to 5.3) confounded by optional attendance and unmeasured study duration (Simulated Case B). Moreover, converting weekly retrieval into graded high-stakes assessments elevated short-term quiz scores (+9.1 percentage points) at the cost of heightened anxiety and null cumulative final retention (-0.6 percentage points, 95% CI: -3.2 to 2.0; Simulated Case D). Collectively, these patterns indicate that retrieval timing cannot be evaluated independently of consolidation windows, study-time controls, and assessment stakes.',
          editorialNotes: [
            'Zero sentences open with an author or study label; every sentence opens with a conceptual frame ("In laboratory settings", "When tested in live coursework", "Weekly ungraded quizzes", "Collectively").',
            'All four simulated cases weave into one unified explanatory arc.',
          ],
        },
      },
      {
        id: 's4',
        step: 4,
        title: 'Defensible Research Gap & Niche Statement',
        jaTitle: '擁護可能な研究ギャップとニッチの構築',
        targetWords: '100-160 words',
        goal: 'Convert the synthesized literature tension into a collegial Swales (2004) CARS Move 2 + Move 3 research niche that justifies a tightly specified future study.',
        prompt: 'Write a 2-part closing gap paragraph (100-160 words): (1) a collegial Concession + Scope-Limitation Pivot crediting what simulated Cases A-D established while pinpointing the exact joint gap none of them tested, and (2) a crisp research-objective sentence proposing a concrete study design that resolves that gap.',
        jaPrompt: '模擬研究A〜Dの貢献を公平に認めつつ、既存研究が同時に検証できていない核心的ギャップを指摘し、それを解決する具体的な研究目的へつなぐ2構成の段落（100〜160語）を執筆してください。',
        sourceBrief: {
          heading: 'Stage 4 Gap-Building Guardrails',
          points: [
            'Avoid hostile disparagement ("Previous researchers completely failed to notice...").',
            'Pinpoint the exact intersection missing across Cases A-D: no randomized ecological course study has jointly tested sleep-adjacent timing vs. morning timing under formative vs. summative stakes while controlling total study time and measuring conceptual transfer + objective sleep.',
          ],
        },
        criteria: [
          'Credits prior simulated findings fairly before pivoting to the unresolved gap.',
          'Articulates a specific mechanistic/methodological intersection rather than claiming "no one has studied active recall".',
          'Ends with a concrete, testable study objective specifying population, factors, controls, and transfer outcome.',
        ],
        workedModel: {
          label: 'Worked Stage 4 Model (Collegial CARS Move 2 -> Move 3 Gap)',
          text: 'Taken together, prior laboratory and classroom investigations establish that spaced retrieval strengthens factual retention (Simulated Case A) and suggest that pre-sleep practice may support complex transfer (Simulated Case C), while cautioning that high-stakes grading can erode cumulative retention (Simulated Case D). However, no randomized classroom study has jointly isolated pre-sleep versus daytime retrieval timing across formative and summative assessment stakes while equating total study exposure and objectively verifying sleep duration. Addressing this intersection is essential before universities mandate timed retrieval platforms across credit-bearing curricula. Accordingly, the proposed 2x2 factorial cluster-randomized study tests whether evening pre-sleep formative retrieval improves cumulative conceptual transfer over morning or graded-quiz schedules across intact STEM courses while controlling time-on-task and actigraphy-verified sleep.',
          editorialNotes: [
            'Uses the exact Concession + "However" Pivot pattern verified in Swales (2004) and real CC BY 4.0 papers.',
            'Every word of the proposed study directly resolves a concrete flaw identified in the synthesis matrix.',
          ],
        },
      },
    ],
  },

  // =========================================================================
  // 5. SPECIALIZED GENRE WORKSHOP: RESEARCH & GRANT PROPOSAL (SPECIFIC AIMS)
  // =========================================================================
  {
    slug: 'grant-specific-aims',
    kind: 'genre',
    simulatedBadge: 'Simulated Grant Dossier (Instructional Only)',
    jaSimulatedBadge: '学習用シミュレーション申請資料（架空事例）',
    discipline: 'Research & Grant Proposal (NIH / NSF)',
    jaDiscipline: '研究助成・グラント申請書（Specific Aims）',
    shortTitle: 'Grant Specific Aims Builder',
    jaShortTitle: 'グラントSpecific Aims構築',
    title: '1-Page Specific Aims Architecture: Point-of-Care Biosensor Screening for Early Antimicrobial Resistance',
    jaTitle: '1ページSpecific Aims設計：薬剤耐性菌の早期ポイントオブケア診断バイオセンサー',
    targetVenue: 'Genre Framework: NIH/NIAID 4-Paragraph Specific Aims + NSF Intellectual Merit / Broader Impacts',
    reportingStandard: 'NIH/NIAID Specific Aims (non-interdependent aims) & NSF PAPPG 24-1 Merit Criteria',
    studySummary: 'Simulated biomedical-engineering grant dossier training the 4-paragraph, 1-page Specific Aims architecture evaluated by generalist + specialist study sections: Opening Hook & Burden -> Critical Barrier -> Central Hypothesis & Preliminary Data -> Two Non-Domino Specific Aims + Pitfall Safeguards & Broader Impacts.',
    jaStudySummary: '医学・工学の学際審査パネルを想定した1ページSpecific Aims（4段落構成）の演習（架空事例）。臨床負担と障壁→中心仮説と予備データ→相互依存（ドミノ倒し）を避けた2つの研究目的と代替策→期待成果と社会的波及効果（Broader Impacts）を段階的に構築します。',
    backgroundNotes: [
      'Grant reviewers include 1-2 narrow experts and 8-20 adjacent-field generalists who often form funding rankings from page 1 alone.',
      'NIH/NIAID guidance explicitly warns against "domino-effect" aims: Aim 2 must still succeed and produce publishable value even if Aim 1 encounters an unexpected biological or hardware hurdle.',
      'NSF PAPPG 24-1 evaluates BOTH Intellectual Merit (advancing knowledge) and substantive, budgeted Broader Impacts (never generic two-sentence boilerplate like "we will publish papers").',
      'Disclaimer: All prototype numbers, costs, and clinical burden estimates below are simulated instructional inputs for grant-writing practice.',
    ],
    datasetTable: {
      caption: 'Simulated Grant Dossier: Prototype Performance, Clinical Need & Proposed Aim Architecture (Instructional Only)',
      columns: ['Grant Component', 'Simulated Concrete Evidence / Specification', 'Reviewer Concern Addressed'],
      rows: [
        ['Clinical Problem & Burden', 'Standard urine culture AST requires 48-72 h, driving empirical broad-spectrum prescribing in ~38% of suspected cases', 'Establishes urgent clinical/societal need for generalist panelists'],
        ['Critical Barrier to Progress', 'PCR panels detect fixed resistance genes only (missing efflux/novel mutations) and cost > $45,000 in lab capital', 'Pinpoints exact gap separating current tech from clinic reality'],
        ['Preliminary Data (Proof of Concept)', 'Microfluidic impedance chip tested on n = 48 banked E. coli isolates: 42-min readout, 93.8% sensitivity, 91.7% specificity, ~$4.20 cartridge', 'Proves technical feasibility without pretending work is already finished'],
        ['Aim 1 (Prospective Assay Validation)', 'Validate rapid phenotypic impedance across n = 240 prospective clinical urine samples spanning 4 uropathogens', 'Tests polymicrobial & low-inoculum realism; paired with pre-filter backup'],
        ['Aim 2 (Calibrated Open Scoring Model)', 'Build & externally audit calibrated resistance-probability algorithm across community vs. tertiary clinic strata', 'Independent of Aim 1 via banked + retrospective phenotypic libraries (non-domino!)'],
        ['Broader Impacts / Open Ecosystem', 'Open-source firmware/calibration datasets, rural clinic usability co-design, and paid undergraduate engineering traineeships', 'Substantive, concrete NSF-style Broader Impacts beyond publishing'],
      ],
      footnote: 'Simulated instructional grant scenario only. AST = antimicrobial susceptibility testing. Figures are invented for grant-architecture training.',
    },
    limitations: [
      'Avoid "domino-effect" aims: Aim 2 must NOT collapse if Aim 1 uncovers unexpected interference in polymicrobial samples.',
      'Use decisive prospective future tense ("We will validate...", "Aim 2 will establish...") rather than tentative hedging ("We hope to try...").',
      'Include concrete Potential Pitfalls & Alternative Approaches so reviewers see investigator maturity, not naivete.',
    ],
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Opening Hook, Clinical Burden & Critical Barrier',
        jaTitle: '導入フック・臨床的負担・進歩の決定的な障壁',
        targetWords: '100-150 words',
        goal: 'Write Paragraph 1 of a 1-page Specific Aims page so an adjacent-field panelist understands the stakes and the exact critical barrier in 30 seconds.',
        prompt: 'Draft Paragraph 1 (100-150 words) of the Specific Aims page moving cleanly across three steps: (1) high-stakes clinical burden (48-72 h culture turnaround driving ~38% empirical broad-spectrum prescribing), (2) what current rapid PCR panels accomplish, and (3) the exact critical barrier blocking decentralized phenotypic screening (gene-target blind spots + > $45,000 capital cost).',
        jaPrompt: 'Specific Aims第1段落（100〜150語）を作成してください。(1) 培養検査48〜72時間遅延による経験的広域抗菌薬処方（約38%）の課題、(2) 現行PCRパネルの到達点、(3) 遺伝子標的の死角と45,000ドル超の設備コストという「決定的な障壁」へ論理的に絞り込んでください。',
        sourceBrief: {
          heading: 'Stage 1 NIH Specific Aims Paragraph 1 Specs',
          points: [
            'Audience: Busy interdisciplinary study section; zero dense electrochemistry jargon in Paragraph 1.',
            'Signal the exact barrier clearly ("The critical barrier to decentralized resistance screening is...").',
            'Keep Paragraph 1 punchy and scannable (4-5 sentences max).',
          ],
        },
        criteria: [
          'Opens with concrete clinical urgency intelligible to non-specialist reviewers.',
          'Credits current PCR panels fairly before isolating their phenotypic and cost barrier.',
          'Names the exact critical barrier explicitly in the closing Stress Position.',
          'Avoids empty hype ("revolutionary", "paradigm-shifting").',
        ],
        workedModel: {
          label: 'Worked Stage 1 Model (Specific Aims Paragraph 1)',
          text: 'Antimicrobial resistance turns routine urinary tract infections into prolonged hospitalizations, yet standard hospital culture susceptibility testing still requires 48 to 72 hours to return actionable profiles. Facing this diagnostic delay, clinicians prescribe empirical broad-spectrum antibiotics in approximately 38% of suspected cases, accelerating resistance selection and exposing patients to avoidable treatment failure. Existing rapid molecular PCR platforms shorten turnaround times by detecting predefined resistance genes; however, they miss phenotypic resistance driven by efflux pumps or emerging mutations and require centralized laboratory analyzers exceeding $45,000 in capital cost. The critical barrier to equitable, point-of-care antimicrobial stewardship is the lack of an affordable, rapid assay that directly measures live bacterial phenotypic susceptibility in outpatient clinics.',
          editorialNotes: [
            'Clear, accessible prose with zero impenetrable acronyms; any biologist, clinician, or engineer on the panel understands the stakes immediately.',
            'Places the exact "critical barrier" in the final Stress Position to launch Paragraph 2 cleanly.',
          ],
        },
      },
      {
        id: 's2',
        step: 2,
        title: 'Long-Term Goal, Central Hypothesis & Preliminary Rationale',
        jaTitle: '長期目標・中心仮説・予備データに基づく論拠',
        targetWords: '110-165 words',
        goal: 'Write Paragraph 2 uniting the long-term goal, overall objective, falsifiable central hypothesis, preliminary proof of concept, and rationale.',
        prompt: 'Draft Paragraph 2 (110-165 words) incorporating four explicit NIH/NIAID rhetorical anchors (you may use concise lead-in phrases): (1) Long-term goal, (2) Overall objective of this application, (3) Central hypothesis grounded in the simulated preliminary data (n = 48 E. coli isolates, 42 min, 93.8% sensitivity, 91.7% specificity, $4.20 cartridge), and (4) Rationale explaining what new capability becomes possible once completed.',
        jaPrompt: 'NIH/NIAIDの4要素（長期目標・本申請の全体目的・予備データ［48株、42分、感度93.8%、特異度91.7%、4.20ドル］に基づく中心仮説・完了時の意義）を明示的に統合した第2段落（110〜165語）を執筆してください。',
        sourceBrief: {
          heading: 'Stage 2 Tense & Structural Discipline',
          points: [
            'Present tense for long-term goal and overall objective ("Our long-term goal is...", "The objective of this proposal is...").',
            'Past tense for preliminary data ("Our preliminary prototype detected...").',
            'Ensure the central hypothesis is mechanistic and falsifiable, NOT merely "We will build a device".',
          ],
        },
        criteria: [
          'Distinguishes the broad long-term goal from the bounded overall objective of this specific grant.',
          'States a testable central hypothesis backed by exact preliminary metrics (n = 48, 42 min, 93.8% / 91.7%, $4.20).',
          'Uses appropriate tense switching (present for goals/hypothesis, past for preliminary findings).',
          'Closes with a clear rationale explaining why solving this objective advances clinical practice.',
        ],
        workedModel: {
          label: 'Worked Stage 2 Model (Specific Aims Paragraph 2)',
          text: 'Our long-term goal is to enable evidence-guided, same-visit antibiotic prescribing across both tertiary hospitals and resource-limited community clinics. The overall objective of this application is to validate a low-cost microfluidic impedance biosensor and calibrated decision-scoring pipeline for rapid phenotypic susceptibility testing directly from clinical urine specimens. Our central hypothesis is that antibiotic-induced changes in live bacterial membrane impedance within 45 minutes accurately distinguish susceptible from resistant uropathogens across diverse clinical strains without requiring gene-specific primers. This hypothesis is supported by our preliminary data across 48 banked clinical E. coli isolates, in which our ~$4.20 prototype cartridge detected phenotypic beta-lactam resistance in 42 minutes with 93.8% sensitivity and 91.7% specificity. The rationale for this project is that validating phenotypic accuracy in real clinical samples and pairing it with an equity-audited probability model will remove both the diagnostic blind spot and cost barrier preventing point-of-care antimicrobial stewardship.',
          editorialNotes: [
            'Visual scan anchors ("Our long-term goal", "The overall objective", "Our central hypothesis", "The rationale") help time-pressed grant reviewers locate every NIH scoring criterion effortlessly.',
          ],
        },
      },
      {
        id: 's3',
        step: 3,
        title: 'Two Non-Interdependent Specific Aims & Pitfall Contingencies',
        jaTitle: '相互非依存な2つの研究目的とリスク代替策',
        targetWords: '150-220 words',
        goal: 'Write hypothesis-driven Specific Aims 1 and 2 engineered with explicit non-domino independence plus concrete Potential Pitfalls & Alternative Approaches.',
        prompt: 'Draft Paragraph 3 (Specific Aims 1 and 2, plus a concise 2-sentence Pitfalls & Independence safeguard): (1) Aim 1 validating phenotypic impedance accuracy across n = 240 prospective clinical urine samples spanning 4 uropathogens, (2) Aim 2 developing and externally auditing a calibrated open-source resistance-probability algorithm across community vs. tertiary clinics, explicitly showing why Aim 2 does NOT fail if Aim 1 hits polymicrobial edge cases, and (3) a concrete technical backup for Aim 1.',
        jaPrompt: '第3段落として、(1) Aim 1（240検体・4菌種での前向き検証）、(2) Aim 2（コミュニティ対三次病院での公正性監査付き確率モデル構築：Aim 1に依存しない設計を明示）、(3) 複数菌混在検体への具体的な代替策（Pitfalls & Alternatives）を執筆してください。',
        sourceBrief: {
          heading: 'Stage 3 Grant-Panel Survival Rules',
          points: [
            'Use decisive future tense ("We will test...", "Aim 2 will establish..."), never timid phrasing ("We hope to try...").',
            'Non-domino independence: Aim 2 trains and audits on existing banked + retrospective multi-site impedance libraries, so its algorithmic and equity deliverables succeed independently of Aim 1\'s prospective clinic cohort.',
            'Concrete Aim 1 pitfall backup: If polymicrobial urine samples confound raw impedance slopes, deploy a dual-stage inertial micro-filter pre-enrichment step already bench-tested in-house.',
          ],
        },
        criteria: [
          'Both aims are hypothesis- or test-driven rather than purely descriptive cataloging.',
          'Explicitly demonstrates non-domino independence between Aim 1 and Aim 2.',
          'Uses decisive, confident prospective verbs ("We will validate", "We will audit").',
          'Provides a specific, credible engineering alternative for polymicrobial/low-inoculum pitfalls.',
        ],
        workedModel: {
          label: 'Worked Stage 3 Model (Non-Interdependent Specific Aims + Safeguard)',
          text: 'Aim 1: Validate rapid phenotypic impedance accuracy across diverse prospective clinical urine specimens. Working Hypothesis: Under a 45-minute exposure protocol, impedance-slope thresholds will achieve >= 90% sensitivity and specificity against gold-standard broth microdilution across four primary uropathogens. We will evaluate n = 240 prospective urine samples spanning low-inoculum and polymicrobial infections, quantifying assay reproducibility and cartridge failure rates. Potential Pitfall & Alternative: If host leukocytes or polymicrobial debris distort impedance baselines, we will incorporate our bench-tested dual-stage inertial micro-filter cartridge prior to antibiotic exposure.\n\nAim 2: Develop and externally audit a calibrated, open-source resistance-probability scoring model for clinic workflow integration. Working Hypothesis: Probabilistic calibration incorporating baseline specimen conductivity will reduce false-susceptible errors compared with fixed single-threshold rules while maintaining uniform sensitivity across community and tertiary clinics. Crucially, Aim 2 is structurally independent of Aim 1: model development and subgroup fairness auditing will utilize our existing banked multi-site phenotypic impedance library alongside retrospective reference panels, integrating Aim 1 prospective cohorts as an external validation set once completed.',
          editorialNotes: [
            'Explicitly addresses the #1 NIH study-section kill switch ("What happens to Aim 2 if Aim 1 hits clinical sample noise?") before a reviewer can raise it.',
          ],
        },
      },
      {
        id: 's4',
        step: 4,
        title: 'Expected Outcomes, Payoff & Broader Impacts Synthesis',
        jaTitle: '期待される成果・学術的波及とBroader Impacts',
        targetWords: '100-160 words',
        goal: 'Write Paragraph 4 uniting tangible deliverables, vertical field advancement (Intellectual Merit), and concrete, verifiable NSF-style Broader Impacts.',
        prompt: 'Draft the closing Paragraph 4 (100-160 words) synthesizing: (1) concrete deliverables upon completion of Aims 1 and 2, (2) vertical impact on clinical antimicrobial stewardship (Intellectual Merit), and (3) a substantive, specific Broader Impacts plan (open-source firmware/calibration datasets, rural clinic usability co-design, and paid undergraduate bioengineering training - ZERO vague boilerplate!).',
        jaPrompt: 'Specific Aimsを締めくくる第4段落（100〜160語）として、(1) Aim 1・2完了時の具体的成果物、(2) 抗菌薬適正使用への学術・臨床的波及、(3) オープンファームウェア公開・地方診療所との共同設計・学部生研究訓練を含む具体的なBroader Impactsを執筆してください。',
        sourceBrief: {
          heading: 'Stage 4 Payoff & Broader Impacts Checklist',
          points: [
            'Avoid generic boilerplate ("We will publish in top journals and train students").',
            'Tie concrete outputs directly back to the critical barrier named in Paragraph 1 (creating a closed 1-page logical loop).',
          ],
        },
        criteria: [
          'Lists concrete, verifiable deliverables rather than vague aspirations.',
          'Closes the logical loop back to Paragraph 1\'s clinical delay and cost barrier.',
          'Details specific, actionable Broader Impacts (open datasets/firmware, rural clinic co-design, structured undergraduate training).',
        ],
        workedModel: {
          label: 'Worked Stage 4 Model (Expected Outcomes & Concrete Broader Impacts)',
          text: 'Expected Outcomes and Impact: Completing these two independent aims will deliver (1) a clinically validated, ~$4.20 phenotypic susceptibility cartridge tested across four major uropathogens and (2) an externally equity-audited, open-source resistance-probability scoring pipeline. Together, these advances will advance diagnostic bioengineering vertically by replacing 48-72 hour culture delays and $45,000 molecular capital costs with rapid, same-visit phenotypic guidance. Beyond direct clinical impact, this project embeds verifiable Broader Impacts: all impedance calibration datasets and embedded firmware will be released under permissive open-source licenses to accelerate low-resource diagnostic innovation; prototype workflows will be co-designed directly with two partner rural primary-care clinics; and six paid summer fellowships will train underrepresented undergraduate bioengineering students in translational diagnostics and equity auditing.',
          editorialNotes: [
            'Echoes the exact numbers from Paragraph 1 (48-72 h, $45,000, ~$4.20) to lock the 1-page Specific Aims into a crisp, memorable frame.',
            'Every Broader Impacts claim is concrete, countable, and verifiable.',
          ],
        },
      },
    ],
  },

  // =========================================================================
  // 6. SPECIALIZED GENRE WORKSHOP: THESIS ARCHITECTURE & RESEARCH STATEMENT
  // =========================================================================
  {
    slug: 'thesis-sop-craft',
    kind: 'genre',
    simulatedBadge: 'Simulated Career & Thesis Dossier (Instructional Only)',
    jaSimulatedBadge: '学習用シミュレーション博士論文・志望書資料（架空事例）',
    discipline: 'Thesis Chapter & Academic Research Statement / SOP',
    jaDiscipline: '博士論文構成と研究計画・志望理由書（SOP）',
    shortTitle: 'Thesis & Research Statement',
    jaShortTitle: '博士論文設計と研究ステートメント',
    title: 'Multi-Chapter Thesis Architecture & Evidence-Anchored Research Statement / Statement of Purpose',
    jaTitle: '複数章博士論文の一貫設計と証拠に基づく研究ステートメント／志望理由書（SOP）',
    targetVenue: 'Genre Framework: Paltridge (2002) Thesis Architecture + MIT CommLab / Cornell / Samraj & Monk (2008) Research Statement & SOP',
    reportingStandard: 'Paltridge (2002) Compilation/Complex Thesis + Bunton (2005) + Samraj & Monk (2008)',
    studySummary: 'Simulated PhD/postdoc dossier (Urban Climate & Flood-Resilience Spatial Modeling) guiding learners to connect 3 empirical studies into a unified multi-chapter thesis architecture and draft an evidence-anchored, cliché-free Research Statement / Statement of Purpose showing individual ownership ("I") and specific institutional fit.',
    jaStudySummary: '都市気候・洪水レジリエンス空間モデリングを題材とした架空の博士・ポスドク志願者プロフィールを用い、(1) 3研究を一本の赤い糸でつなぐ論文全体構成、(2) ありきたりな導入を排した研究アイデンティティ声明、(3) 個人の主体的貢献（「I」）と将来研究計画、(4) 具体的な受入機関・指導教員適合性を執筆する4段階演習です。',
    backgroundNotes: [
      'Paltridge (2002) identified four authentic thesis macro-structures (Traditional Simple, Traditional Complex, Topic-Based Monograph, and Compilation of Research Articles / "staple thesis"). The #1 failure of compilation theses is pasting three loose papers together without an intellectual red thread.',
      'Search and admissions committees reject two classic SOP/Research Statement traps: (1) childhood clichés ("Ever since I was a child watching rain...") and (2) the "prose CV" trap (listing awards/papers chronologically without naming an enduring scientific problem).',
      'MIT Communication Lab & Cornell guidance: use confident singular "I" to distinguish individual ownership inside team projects ("I built the assimilation pipeline" vs. "Our group published...").',
      'Disclaimer: The candidate profile, projects, and simulated Center for Urban Hydroinformatics below are fictional instructional materials.',
    ],
    datasetTable: {
      caption: 'Simulated Candidate & Thesis Dossier: Urban Climate & Flood-Resilience Spatial Modeling (Instructional Only)',
      columns: ['Career / Thesis Element', 'Concrete Simulated Evidence & Ownership', 'Strategic Rhetorical Role'],
      rows: [
        ['Study 1 (Completed MSc / Ch. 2)', 'High-res satellite + municipal drainage GIS model across 3 coastal cities; found curb-inlet blockage explained 31% of localized cloudburst flood variance', 'Establishes quantitative modeling rigor & empirical discovery'],
        ['Study 2 (In-Progress PhD / Ch. 3)', 'Field-validated 42 low-cost ultrasonic storm-drain sensors over 2 monsoon seasons; cut false-alarm lead times by 28% vs. rainfall-only alerts', 'Proves field deployment ownership & hardware-data integration'],
        ['Study 3 (Proposed Ch. 4 / Postdoc)', 'Couple live sensor assimilation with equity-weighted emergency dispatch models to test inundation recovery delays in low-income transit corridors', 'Demonstrates independent, fundable future research trajectory'],
        ['Target Institution (Simulated)', 'Simulated Center for Urban Hydroinformatics: Faculty A (hydrologic data assimilation), Faculty B (infrastructure equity), open municipal sensor testbed', 'Enables reciprocal, specific institutional fit without generic flattery'],
      ],
      footnote: 'Simulated candidate profile and target institution created solely for thesis-architecture and Research Statement / SOP practice.',
    },
    limitations: [
      'Never open with childhood stories or generic flattery ("Your prestigious university is world-famous").',
      'Do not recite CV entries as a chronological biography; group past projects around the overarching research question they advance.',
      'Explicitly clarify individual ownership ("I designed...", "I deployed...") and shift smoothly from past evidence to future independent inquiry.',
    ],
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Multi-Chapter Thesis Red-Thread Map (Paltridge Architecture)',
        jaTitle: '複数章博士論文の「赤い糸」構成設計',
        targetWords: '140-210 words',
        goal: 'Architect a cohesive Compilation or Traditional-Complex thesis spine linking Studies 1, 2, and 3 under one doctoral claim with explicit cross-chapter signposting (avoiding the "un-stapled staple thesis").',
        prompt: 'Draft a Multi-Chapter Thesis Architecture Brief specifying: (1) which Paltridge (2002) macro-structure fits these 3 studies best and why, (2) a single unifying doctoral thesis statement linking Studies 1-3, and (3) explicit macro-metadiscourse bridge sentences showing how Chapter 2 motivates Chapter 3 and how Chapter 3 motivates Chapter 4, plus what Chapter 5 (General Synthesis Discussion) will consolidate.',
        jaPrompt: '(1) 3研究に適したPaltridge (2002) の論文構造タイプとその理由、(2) 全章を貫く1文の博士論文の中心主張、(3) 第2章→第3章→第4章をつなぐ明示的なメタ談話（橋渡し文）と第5章総合考察の役割を設計してください。',
        sourceBrief: {
          heading: 'Stage 1 Thesis-Architecture Principles (Paltridge 2002; Bunton 2005)',
          points: [
            'Studies 1 (retrospective GIS diagnosis of 31% blockage variance), 2 (real-time n = 42 sensor monitoring, -28% false alarms), and 3 (equity-weighted dispatch assimilation) form a Diagnosis -> Sensing -> Equitable Action arc.',
            'Chapter bridges must specify the exact gap left open by the preceding chapter ("Having shown in Chapter 2 that..., Chapter 3 addresses...").',
          ],
        },
        criteria: [
          'Selects and justifies a specific Paltridge (2002) architecture (Traditional Complex or Compilation of Articles).',
          'Articulates one unifying dissertation-level claim spanning all three empirical studies.',
          'Writes explicit backward-and-forward chapter bridge sentences rather than disconnected summaries.',
          'Specifies a cross-chapter synthesis role for the General Conclusion (Bunton 2005) rather than repeating chapter abstracts.',
        ],
        workedModel: {
          label: 'Worked Stage 1 Model (Cohesive Multi-Chapter Thesis Spine)',
          text: 'Selected Macro-Structure: Compilation of Research Articles (Paltridge, 2002), framed by a General Introduction (Chapter 1) establishing the unifying urban-flood resilience problem and explicit CRediT ownership across multi-author chapters, and a General Synthesis Discussion (Chapter 5).\n\nUnifying Doctoral Thesis Claim: Urban pluvial flood resilience fails not merely from extreme rainfall intensity, but from an uncoupled sensing-to-governance gap; integrating micro-scale drainage blockage diagnostics, real-time ultrasonic monitoring, and equity-weighted dispatch transforms reactive alerts into targeted, equitable flood response.\n\nCross-Chapter Red Thread:\n- Chapter 2 (Diagnosis - Study 1) demonstrates across three coastal municipalities that micro-scale curb-inlet blockage explains 31% of localized cloudburst inundation variance missed by watershed rainfall models.\n- Bridge to Chapter 3 (Sensing - Study 2): Having established in Chapter 2 that static rainfall models cannot detect dynamic drain blockages, Chapter 3 tests whether 42 low-cost ultrasonic storm-drain sensors deployed across two monsoon seasons improve operational warning accuracy, reducing false-alarm lead times by 28%.\n- Bridge to Chapter 4 (Equitable Action - Study 3): While Chapter 3 verifies technical sensing gains, physical alerts alone do not guarantee fair recovery; Chapter 4 couples live ultrasonic assimilation with equity-weighted dispatch modeling to evaluate inundation recovery delays across low-income transit corridors.\n- Chapter 5 (General Synthesis - Bunton, 2005): Consolidates cross-study limitations (sensor maintenance attrition, municipal data governance) into a scalable urban hydroinformatics framework.',
          editorialNotes: [
            'Transforms three separate engineering/policy studies into one unmistakable Diagnosis -> Sensing -> Equitable Action doctoral progression.',
            'Uses crisp macro-metadiscourse ("Having established in Chapter 2...", "While Chapter 3 verifies...") so examiners never lose the red thread.',
          ],
        },
      },
      {
        id: 's2',
        step: 2,
        title: 'Executive Identity & Opening Intellectual Hook',
        jaTitle: '研究者アイデンティティ声明と知的な導入フック',
        targetWords: '90-140 words',
        goal: 'Craft an MIT CommLab-style opening paragraph / scholarly "branding statement" for a Research Statement or PhD/Postdoc SOP with zero childhood clichés.',
        prompt: 'Write the opening paragraph (90-140 words) of your Research Statement / SOP. It must: (1) open directly on the high-stakes urban pluvial flood problem (no childhood stories!), (2) state a memorable, well-scoped scholarly identity statement (neither too broad like "I study climate" nor too narrow like "I solder ultrasonic sensors"), and (3) preview your unified past-to-future research arc in 1-2 crisp sentences.',
        jaPrompt: '研究ステートメント／SOPの冒頭段落（90〜140語）を執筆してください。幼少期のエピソードを排し、都市型内水氾濫の学術課題から直截に書き始め、広すぎず狭すぎない研究者アイデンティティ声明と過去〜将来の研究軸を提示してください。',
        sourceBrief: {
          heading: 'Stage 2 MIT CommLab / Samraj & Monk (2008) Standards',
          points: [
            'Too broad: "I am passionate about solving climate change through engineering."',
            'Too narrow: "I calibrate ultrasonic rangefinders inside street storm drains."',
            'Calibrated niche: "I develop real-time urban hydroinformatics systems that link street-level infrastructure sensing with equitable disaster response."',
          ],
        },
        criteria: [
          'Hooks directly on a concrete disciplinary/societal puzzle with zero biographical clichés.',
          'Articulates a distinct, appropriately scoped scholarly identity ("I develop...").',
          'Uses confident first-person singular ("I") intelligible to adjacent-field committee members.',
          'Previews how completed modeling/sensing work feeds into the future research program.',
        ],
        workedModel: {
          label: 'Worked Stage 2 Model (Opening Intellectual Hook & Identity Statement)',
          text: 'Conventional urban flood forecasts treat cities as smooth topographic bowls, ignoring the street-level infrastructure failures that turn short cloudbursts into neighborhood emergencies. My research bridges spatial hydrology, low-cost environmental sensing, and infrastructure equity to build real-time urban hydroinformatics systems for equitable disaster response. Across my graduate work, I have demonstrated how street-level curb-inlet blockages drive localized flood variance and field-validated low-cost ultrasonic drain sensors across two monsoon seasons. Building on this empirical foundation, my independent research program couples live sensor assimilation with equity-weighted emergency dispatch models to close the gap between physical flood detection and fair community recovery.',
          editorialNotes: [
            'Establishes an immediate, memorable research niche in sentence 2 that faculty outside civil engineering can still grasp and value.',
            'Moves effortlessly across present identity -> past proof -> future program in just four sentences.',
          ],
        },
      },
      {
        id: 's3',
        step: 3,
        title: 'Evidence-Anchored Past Ownership & Future Research Program',
        jaTitle: '主体的貢献の証明と将来研究プログラム',
        targetWords: '170-250 words',
        goal: 'Synthesize Studies 1 and 2 into analytical ownership (avoiding a "prose CV") and launch a concrete, fundable future research thrust (Study 3) with realistic funding and collaboration framing.',
        prompt: 'Draft two tightly linked paragraphs (170-250 words total): Paragraph A translating Studies 1 and 2 into evidence of individual ownership using singular "I" (emphasizing the intellectual problems solved and quantified findings: 31% blockage variance; 42 sensors, -28% false-alarm lead time), and Paragraph B detailing your independent future thrust (Study 3: live assimilation + equity-weighted dispatch for low-income transit corridors) with clear success metrics and target grant mechanism (e.g., NSF CAREER / ERC / JSPS).',
        jaPrompt: '2つの連動した段落（計170〜250語）を作成してください。段落Aでは研究1・2を履歴書の焼き直しにせず単数一人称「I」で主体的貢献と数値成果（31%、42台、-28%）を示し、段落Bでは独立した将来研究計画（研究3）と評価指標・想定助成枠組みを提示してください。',
        sourceBrief: {
          heading: 'Stage 3 Voice & Tense Architecture',
          points: [
            'Past tense + singular "I" for individual ownership ("I engineered...", "I led field validation...").',
            'Decisive future tense for independent program ("My future work will integrate...", "We will test...").',
            'Avoid listing publication titles mechanically; focus on the intellectual insight each project unlocked.',
          ],
        },
        criteria: [
          'Avoids the "prose CV" trap by foregrounding intellectual problems and discoveries over chronological job/course lists.',
          'Uses clear singular "I" to delineate individual ownership within field and modeling projects.',
          'Incorporates exact verified simulated findings (31% blockage variance; 42 sensors; -28% false alarms).',
          'Articulates a concrete, fundable future research thrust with testable outcomes and realistic grant alignment.',
        ],
        workedModel: {
          label: 'Worked Stage 3 Model (Past Ownership + Future Research Thrust)',
          text: 'My completed empirical studies trace a deliberate shift from diagnosing urban flood blind spots to instrumenting them in real time. In my MSc work across three coastal municipalities, I built a high-resolution satellite and municipal drainage GIS model to isolate why watershed rainfall forecasts consistently missed micro-scale street flooding; my spatial decomposition revealed that localized curb-inlet blockage accounted for 31% of cloudburst inundation variance. Recognizing that static maps cannot capture dynamic debris accumulation during active storms, I led the doctoral field deployment of 42 low-cost ultrasonic storm-drain sensors over two monsoon seasons. By designing the streaming anomaly-detection pipeline and validating readings against municipal response logs, I reduced false-alarm lead times by 28% relative to rainfall-only alert thresholds.\n\nOver the next five years, my independent research program will move from physical detection to equitable operational response. Specifically, I will couple live ultrasonic sensor assimilation with equity-weighted emergency dispatch optimization to test whether routing crews using real-time blockage telemetry reduces inundation recovery delays across low-income transit corridors compared with complaint-driven dispatch. This interdisciplinary thrust directly aligns with NSF Smart & Connected Communities and CAREER funding priorities, combining open-source hydrologic assimilation benchmarks with measurable municipal transit-recovery metrics.',
          editorialNotes: [
            'Every transition explains WHY the candidate moved from Project 1 to Project 2 to Project 3, proving intellectual maturity rather than random project accumulation.',
            'Clear singular "I" clarifies personal leadership ("I built", "I led", "I reduced").',
          ],
        },
      },
      {
        id: 's4',
        step: 4,
        title: 'Specific Institutional & Advisor Fit Paragraph',
        jaTitle: '受入機関・指導教員との具体的な適合性',
        targetWords: '100-160 words',
        goal: 'Write a concrete, reciprocal institutional-fit paragraph linking specific gaps in your trajectory to simulated faculty expertise and shared testbed resources without generic praise.',
        prompt: 'Draft the institutional-fit closing paragraph (100-160 words) for the simulated Center for Urban Hydroinformatics. You must: (1) name simulated Faculty A (hydrologic data assimilation), simulated Faculty B (infrastructure equity), and the open municipal sensor testbed concretely, (2) show reciprocal value (both what you gain AND what your existing sensor/GIS datasets contribute to their group), and (3) eliminate all generic flattery.',
        jaPrompt: '架空の「Center for Urban Hydroinformatics」への具体的な適合性段落（100〜160語）を執筆してください。架空教員A（水文データ同化）・教員B（インフラ公平性）・自治体センサーテストベッドへの具体的な接続と、双方に利益のある貢献（相互性）を示し、定型的な称賛を排してください。',
        sourceBrief: {
          heading: 'Stage 4 Reciprocal Fit Checklist (Cornell / UCSF / Samraj & Monk)',
          points: [
            'Avoid: "Your prestigious center has outstanding professors and great facilities."',
            'Show two-way fit: What methodological capability you gain from Faculty A & B + what unique empirical asset (42-sensor monsoon telemetry + blockage GIS pipeline) you bring to the Center.',
          ],
        },
        criteria: [
          'Connects specific research questions to simulated Faculty A, Faculty B, and the municipal sensor testbed.',
          'Demonstrates reciprocal scholarly value rather than one-sided praise.',
          'Contains zero generic flattery ("prestigious", "world-class", "dream institution").',
          'Closes with a crisp, forward-looking synthesis sentence.',
        ],
        workedModel: {
          label: 'Worked Stage 4 Model (Reciprocal Institutional Fit)',
          text: 'The simulated Center for Urban Hydroinformatics provides the exact interdisciplinary infrastructure needed to execute this next phase. Collaborating with simulated Faculty A\'s research on sequential hydrologic data assimilation will allow me to replace my current threshold-based sensor filters with probabilistic state estimation during multi-hour storm peaks, while engaging with simulated Faculty B\'s framework on infrastructure equity will ground my dispatch optimization metrics in verifiable transit-access outcomes. In return, I bring a field-tested 42-sensor monsoon telemetry archive and open curb-inlet GIS pipeline that can immediately expand the Center\'s municipal sensor testbed into high-density coastal drainage regimes. Together, these complementary capabilities position my research to advance both real-time urban hydrology and measurable community flood resilience.',
          editorialNotes: [
            'Reads like a colleague proposing a concrete scientific partnership rather than an applicant begging for admission.',
            'Every named faculty/facility link ties directly to a technical need established in Stage 3.',
          ],
        },
      },
    ],
  },
]

export const MANUSCRIPT_WORKSHOPS = WORKSHOPS.filter((item) => item.kind === 'manuscript')
export const GENRE_WORKSHOPS = WORKSHOPS.filter((item) => item.kind === 'genre')

export function getWorkshopBySlug(slug) {
  return WORKSHOPS.find((item) => item.slug === slug) || WORKSHOPS[0]
}

export function getWorkshopDraftId(slug, stageId) {
  return `ws-${slug}-${stageId}`
}
