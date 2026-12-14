// Artico Academic & Research Writing Curriculum
// Parts IV, V, and VI (Lessons 11 through 21)
//
// Part IV (part-04): Reading, Literature & Source Integration (Lessons 11-13)
// Part V  (part-05): Academic Genres Beyond IMRaD (Lessons 14-16)
// Part VI (part-06): Writing a Research Paper - Full Manuscript Craft (Lessons 17-21)
//
// Every cited DOI, reporting standard, publishing framework, and verbatim CC BY 4.0
// excerpt is drawn from the verified Artico research dossiers. Any instructional
// teaching scenario or simulated dataset is explicitly labeled as simulated.

export const PARTS_4_TO_6_LESSONS = [
  // ===========================================================================
  // PART IV: READING, LITERATURE & SOURCE INTEGRATION
  // ===========================================================================
  {
    id: '11',
    partId: 'part-04',
    legacyIds: ['02.01', '02.02', '02.03'],
    title: 'Critical Reading & Extracting Claims from Scholarly Papers',
    jaTitle: '学術論文の批判的読解と主張・根拠の抽出',
    subtitle: 'Replace passive linear reading with multi-pass triage, seven-dimension evidence extraction, and rigorous source vetting.',
    jaSubtitle: '受動的な通読をやめ、3段階の精読法・7次元の根拠抽出・情報源の信頼性監査を習得する。',
    guidingQuestion: 'How do expert researchers separate what an article actually demonstrates from what its Abstract or Conclusion claims?',
    jaGuidingQuestion: '熟練した研究者は、論文が実際に実証したことと、要旨や結論が主張していることをどのように見分けているのか。',
    estMinutes: 30,
    labKind: 'manuscript-xray',
    pillars: {
      what: 'Critical scholarly reading is an active, non-linear interrogation of a paper: triaging relevance in passes, extracting structured epistemic fields (design, operationalization, effect size, bias), auditing author claims against underlying data, and verifying publication integrity before citing.',
      why: 'Reading dense papers linearly from page 1 induces premature cognitive overload, traps novices in surface-level highlighting, and causes uncritical repetition of overstated claims, observational-to-causal leaps, or even retracted or predatory sources.',
      how: 'Apply Keshav (2007) in three escalating passes adapted to your discipline; populate a seven-dimension extraction schema (anchored in CASP, Cochrane RoB 2, and ROBINS-I) comparing Conclusion prose directly against Results tables and Limitations; and vet venue status via DOAJ, Think. Check. Submit., Crossref/Retraction Watch, and PubPeer.',
      whenNot: 'Do not skip linear close reading when performing primary-text exegesis in humanities, auditing a formal mathematical proof line by line, or verifying every assumption of a central methodology paper in Pass 3. Non-linear triage is a filter, not a substitute for deep verification on core sources.',
    },
    jaSummary: '学術論文を最初から最後まで直線的に読むと、重要性の判断前に認知負荷が限界に達する。本課では、Keshav (2007) の3パス読解法を理系・社会科学・人文学に適用し、実在のCC BY 4.0論文（Donker et al., 2022）を使って「7次元の批判的抽出」を実演する。さらに、原著論文・系統的レビュー・学会要旨・プレプリント・ハゲタカ誌・撤回論文の証拠階層と検証インフラ（DOAJ, Retraction Watch, PubPeer）を整理する。',
    sections: [
      {
        heading: '1. Keshav (2007) Three-Pass Reading Adapted Across Disciplines',
        body: [
          'In his classic methodological note "How to Read a Paper" (ACM SIGCOMM Computer Communication Review, 37(3), 83-84; DOI: 10.1145/1273445.1273458), S. Keshav formalized a three-pass workflow designed to stop researchers from bogging down in low-level derivations before deciding whether an article merits an hour or five hours of attention.',
          'Pass 1 (5-10 minutes) is a bird\'s-eye triage: read the title, abstract, introduction, section headings, conclusions, and scan the bibliography to extract the Five C\'s: Category (type of contribution), Context (anchor frameworks or datasets), Correctness (prima facie validity of premises), Contributions (concrete claims or artifacts), and Clarity. Stop after Pass 1 if the paper falls outside your scope or duplicates known work.',
          'Pass 2 (up to 1 hour) focuses on content mastery and evidence audit: read carefully without wading through formal proofs, and interrogate every figure and table (axes, units, baselines, confidence intervals, and sample denominators) to verify whether plotted patterns match prose claims. Pass 3 (2-5 hours, reserved only for core methods, replication, or peer review) performs virtual re-implementation: reconstructing the paper from its stated assumptions to expose hidden confounds, tuning choices, or inferential leaps.',
          'Because Keshav wrote for computer systems, adapt the passes to your epistemic culture: in biomedicine, Pass 1 checks the PICO structure, study design label, primary endpoint, and funding/COI disclosures while Pass 2 audits Table 1 baseline balance and 95% confidence intervals; in empirical social sciences, Pass 1 checks the identification strategy (RCT, DiD, IV, ethnography) and Pass 2 audits construct validity and robustness tables; in humanities and theory, Pass 1 identifies the central thesis and historiographic intervention while Pass 2 audits close readings of primary texts and footnotes.',
        ],
        keyTakeaway: 'Most papers in your bibliography need only Pass 1 or Pass 2; reserve Pass 3 virtual re-implementation for studies that anchor your methods, core argument, or formal critique.',
      },
      {
        heading: '2. Seven-Dimension Critical Extraction: Claim vs. Data Support',
        body: [
          'Highlighting sentences in yellow produces passive familiarity rather than analytical control. Instead, extract seven invariant epistemic dimensions from every empirical paper, grounded in the Critical Appraisal Skills Programme (CASP), Cochrane Risk of Bias 2 (RoB 2; Sterne et al., 2019, BMJ 366:l4898), and ROBINS-I (Sterne et al., 2016, BMJ 355:i4919): (1) Research Question and exploratory vs. confirmatory status; (2) Population, system, or corpus plus exclusions and attrition; (3) Design and counterfactual/control condition; (4) Operationalized outcomes and measurement validity; (5) Effect sizes, dispersion, and uncertainty versus mere p-values; (6) Confounding, bias, and external-validity boundaries; and (7) Direct audit of Author Claims against Data Support.',
          'Consider a live-verified CC BY 4.0 article: Donker et al. (2022, BMC Medical Education, 22:65; DOI: 10.1186/s12909-021-03075-y; PMCID: PMC8793259), examining retrieval practice questions (RPQs) versus regular questions (RQs) across 14 spaced exams (3,734 exam questions) in a Dutch medical curriculum. Their Conclusion closes strongly: "These data highlight the potency of retrieval practice questions to prevent knowledge decrement, without altering exam quality."',
          'A seven-dimension audit immediately exposes three constraints buried inside the Results and Discussion: first, the study is a retrospective observational cohort with no non-RPQ control group, so curriculum-wide reactivation of earlier topics cannot be separated from testing effects; second, high item power (N = 3,734) made a tiny 2-percentage-point difference in percent correct (59 +/- 24% vs. 57 +/- 24%, P = 0.035; Cohen\'s d roughly 0.08) statistically significant; third, formula scoring penalized wrong guesses, and the 5-percentage-point drop in blank responses (%Open: 21% to 16%) split into +3 percentage points more wrong answers (%False: 22% to 25%, P < 0.001) and only +2 percentage points more correct answers, while item-total discrimination (RiT) edged downward (0.20 vs. 0.22, P < 0.001). Reading only the Abstract or Conclusion would have misreported an observational correlation with response-criterion shifts as causal proof.',
        ],
        keyTakeaway: 'Never extract a paper\'s verdict from its Abstract or Conclusion alone; audit sample size, control condition, effect magnitude, and measurement mechanics directly against the headline claim.',
      },
      {
        heading: '3. Evaluating Source Credibility & Publication Integrity',
        body: [
          'Sound citation requires evaluating both evidence architecture and editorial integrity. Systematic reviews and meta-analyses synthesize an entire evidence base (ideally pre-registered on PROSPERO/OSF under PRISMA 2020), yet suffer garbage-in/garbage-out distortion if primary trials carry high risk of bias. Original empirical articles supply primary data but still require methodological scrutiny because peer review is fallible. Scoping reviews map domain breadth without formal risk-of-bias pooling, while narrative reviews offer conceptual framing but risk selective curation unless transparent.',
          'Treat conference proceedings and preprints with strict disciplinary awareness. In computer science and HCI (e.g., NeurIPS, ICML, CHI, SIGCOMM), top conferences publish selectively peer-reviewed archival full papers; in biomedicine and humanities, conference proceedings are frequently brief 250-word abstracts with minimal vetting, roughly half of which never reach full publication or change primary outcomes. Preprints (arXiv, bioRxiv, medRxiv, SSRN, OSF) undergo basic screening rather than peer review: cite them explicitly as preprints and verify whether a peer-reviewed Version of Record has superseded them.',
          'Protect your bibliography against predatory venues and post-publication invalidation. Grudniewicz et al. (2019, Nature 576:210-212; DOI: 10.1038/d41586-019-03759-y) established the international consensus definition of predatory journals around deceptive claims, lack of transparency, deviation from editorial standards, and indiscriminate solicitation. Screen unfamiliar venues through DOAJ (doaj.org) and Think. Check. Submit. (thinkchecksubmit.org). Before finalizing references, check Crossref\'s open Retraction Watch integration (built automatically into Zotero) and PubPeer (pubpeer.com), recognizing COPE\'s distinction among Corrections (intact main conclusions), Expressions of Concern (unresolved integrity inquiry), and Retractions (invalidated record that must never be cited as valid empirical support).',
        ],
        keyTakeaway: 'Verify both epistemic weight (study design and disciplinary venue norms) and bibliographic hygiene (DOAJ, Think. Check. Submit., Retraction Watch, PubPeer) before letting any source anchor your argument.',
      },
    ],
    labData: {
      title: 'Claim-vs.-Data Audit: Donker et al. (2022) Conclusion & Extracted Evidence',
      venue: 'BMC Medical Education, 22, 65 (2022)',
      citation: 'Donker, S. C. M., Vorstenbosch, M. A. T. M., Gerhardus, M. J. T., & Thijssen, D. H. J. (2022). Retrieval practice and spaced learning: preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting. BMC Medical Education, 22, 65 (PMCID: PMC8793259).',
      doi: '10.1186/s12909-021-03075-y',
      license: 'CC BY 4.0',
      paragraphs: [
        {
          heading: '1. Verbatim Conclusion Excerpt (Donker et al., 2022, CC BY 4.0)',
          spans: [
            {
              text: 'Our data indicate preservation of knowledge, possibly related to retrieval practice and/or spaced learning. ',
              move: 'hedge',
              note: 'Sentence 1 is appropriately calibrated: "possibly related to" signals observational uncertainty rather than asserting direct causation.',
            },
            {
              text: 'Although the RiT-values of retrieval practice questions were slightly lower than those of regular questions, the discriminative capacity was well within acceptable range. ',
              move: 'limitation',
              note: 'Transparently acknowledges the downward shift in item-total correlation (RiT 0.20 vs. 0.22, P < 0.001) before judging practical acceptability.',
            },
            {
              text: 'These data highlight the potency of retrieval practice questions to prevent knowledge decrement, without altering exam quality.',
              move: 'claim',
              note: 'Overclaim Risk: Sentence 3 shifts to causal phrasing ("potency... to prevent") and minimizes both the lower RiT and higher wrong-answer rate (%False) without a non-RPQ control group.',
            },
          ],
        },
        {
          heading: '2. Extracted Study Design & Table 2 Audit (artico Verification Summary)',
          spans: [
            {
              text: 'Unit of analysis: 3,734 graded exam items (2,006 regular questions; 1,728 retrieval practice questions) across 14 spaced summative exams in one Dutch medical curriculum (Radboud UMC, 2015-2020), with no non-RPQ control cohort. ',
              move: 'method',
              note: 'High ecological validity over 4.5 years, but retrospective observational design at the question level cannot isolate retrieval practice from cumulative curriculum reinforcement.',
            },
            {
              text: 'Table 2 (M +/- SD): %Cor was 59 +/- 24% for RPQs versus 57 +/- 24% for RQs (P = 0.035), while %Open fell from 21 +/- 18% to 16 +/- 15% (P < 0.001) and %False rose from 22 +/- 15% to 25 +/- 17% (P < 0.001) under formula scoring that penalized guessing; longitudinal %Cor slope was flat (beta = 0.186, P = 0.73).',
              move: 'evidence',
              note: 'At N = 3,734 items, a tiny 2-pp gain (d approx. 0.08) reaches P = 0.035, and the 5-pp drop in skipped items produced more additional wrong answers (+3 pp) than correct answers (+2 pp).',
            },
          ],
        },
        {
          heading: '3. Calibrated Critical Reader Takeaway (artico Instructional Synthesis)',
          spans: [
            {
              text: 'Longitudinal exam records from a Dutch medical curriculum are consistent with knowledge maintenance across repeated testing, ',
              move: 'implication',
              note: 'Preserves the legitimate ecological signal using observational language ("consistent with") rather than causal verbs ("proved" or "prevented").',
            },
            {
              text: 'yet the modest 2-percentage-point advantage over new-topic questions (59% vs. 57%, P = 0.035) is entangled with reduced blank responses under formula scoring and lacks a non-retrieval control group.',
              move: 'limitation',
              note: 'Integrates exact effect size, measurement confound, and internal-validity boundary into a single reusable literature-review proposition.',
            },
          ],
        },
      ],
      alignmentChecklist: [
        {
          label: 'Audit Design vs. Causal Verb Strength',
          note: 'Retrospective observational cohort with zero non-RPQ control group -> cannot warrant causal "prevented forgetting" claims.',
        },
        {
          label: 'Separate Practical Effect Size from Large-N Significance',
          note: 'N = 3,734 items rendered a 2-pp raw gap (59% vs. 57%, SD = 24%, d approx. 0.08) statistically significant at P = 0.035.',
        },
        {
          label: 'Check Measurement Mechanics (Formula Scoring)',
          note: 'Blank answers (%Open) fell 5 pp (21% -> 16%), splitting into +3 pp wrong answers (%False) and only +2 pp correct (%Cor).',
        },
        {
          label: 'Verify Limitations Inside Discussion Before Citing',
          note: 'Donker et al. transparently disclose missing controls and curricular topic reactivation in the Discussion, contradicting a naive Conclusion-only reading.',
        },
      ],
    },
    paperIds: ['donker-2022'],
    languageFunctionIds: ['fn-02', 'fn-08'],
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Audit an Uncritical Student Extraction of Donker et al. (2022)',
        prompt: 'Read the simulated student literature-review sentence below summarizing Donker et al. (2022) and select the diagnosis that identifies its primary critical-reading error.',
        jaPrompt: 'Donker et al. (2022) を要約した学習者の模擬文を読み、批判的読解における最大の問題点を正確に指摘する診断を選びなさい。',
        passage: '[Simulated Student Draft] "Donker et al. (2022) proved through a 4.5-year Dutch medical study that retrieval practice questions substantially prevent knowledge loss in medical students (P = 0.035) without negatively affecting psychometric exam performance."',
        options: [
          {
            label: 'It uses an integral citation instead of a non-integral parenthetical citation.',
            flawType: 'Formatting distraction',
            rationale: 'Integral citations ("Donker et al. (2022)...") are grammatically and rhetorically acceptable; the fatal flaws here are epistemic and statistical, not syntactic.',
          },
          {
            label: 'It converts an uncontrolled observational 2-pp difference (d approx. 0.08) and formula-scoring shift into causal proof ("proved", "substantially prevent") while erasing the lower RiT and higher error rate.',
            flawType: 'Claim-vs.-Data Overstatement',
            rationale: 'Correct. Donker et al. (2022) had no non-RPQ control group, analyzed 3,734 items where a 2-pp difference reached P = 0.035, saw %False rise by 3 pp as %Open dropped 5 pp, and observed a statistically significant decline in RiT (0.20 vs. 0.22, P < 0.001).',
          },
          {
            label: 'It cites BMC Medical Education, which is a non-peer-reviewed preprint server.',
            flawType: 'Source-type misidentification',
            rationale: 'BMC Medical Education is a peer-reviewed, DOAJ-indexed open-access journal published under CC BY 4.0, not a preprint server.',
          },
          {
            label: 'It should have quoted the entire 57-word Conclusion verbatim instead of summarizing.',
            flawType: 'Quotation misconception',
            rationale: 'Quoting an uncalibrated Conclusion verbatim would merely import its strongest overstatement ("potency... to prevent") without auditing the underlying data.',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Write a Calibrated Seven-Dimension Extraction Note on Donker et al. (2022)',
        prompt: 'Using the verified study details below from Donker et al. (2022), write a concise 100-150 word critical extraction note for your literature matrix. State the setting/design, exact quantitative outcomes, key methodological/measurement confounds, and a calibrated takeaway that distinguishes what the data support from what the closing sentence claims.',
        jaPrompt: 'Donker et al. (2022) の検証済みデータに基づき、研究環境・設計・主要数値・交絡要因・控えめな評価を含む100-150語の批判的抽出メモを作成しなさい。',
        sourceMaterial: 'Article: Donker et al. (2022), BMC Medical Education, 22:65 (DOI: 10.1186/s12909-021-03075-y, CC BY 4.0). Setting: Radboud UMC Dutch medical/biomedical curriculum (Sept 2015-March 2020), 14 spaced 80-item summative exams. Unit: 3,734 graded items (2,006 regular questions [RQs]; 1,728 retrieval practice questions [RPQs]); retrospective observational cohort with NO non-RPQ control group; formula scoring subtracted 1/(k-1) per wrong answer. Table 2 (M +/- SD): %Cor 59 +/- 24% (RPQ) vs. 57 +/- 24% (RQ), P = 0.035; %False 25 +/- 17% vs. 22 +/- 15%, P < 0.001; %Open 16 +/- 15% vs. 21 +/- 18%, P < 0.001; RiT 0.20 +/- 0.09 vs. 0.22 +/- 0.10, P < 0.001. Longitudinal %Cor slope: beta = 0.186, P = 0.73. Conclusion claim: "These data highlight the potency of retrieval practice questions to prevent knowledge decrement, without altering exam quality."',
        targetWords: '100-150 words',
        criteria: [
          'Identifies the retrospective observational design, question-level unit (3,734 items), and absence of a non-RPQ control group.',
          'Reports exact effect magnitudes (%Cor 59% vs. 57%, %Open 16% vs. 21%, %False 25% vs. 22%, RiT 0.20 vs. 0.22) rather than relying solely on P = 0.035.',
          'Explains the formula-scoring guessing confound and cumulative curriculum reactivation as threats to causal inference.',
          'Replaces causal overclaiming ("proved" / "prevented") with calibrated observational phrasing.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Structured Appraisal Entry (Systematic Review / Literature Matrix Style)',
            text: 'Donker et al. (2022) conducted a retrospective observational audit of 3,734 summative exam items (1,728 retrieval practice questions [RPQs]; 2,006 regular questions [RQs]) across 14 spaced Dutch medical exams (2015-2020). Although RPQs showed slightly higher mean percent correct (59% vs. 57%, P = 0.035; flat longitudinal slope beta = 0.186, P = 0.73), high item power magnified a small 2-percentage-point difference (SD = 24%). Under formula scoring penalizing guesses, students left fewer RPQs blank (16% vs. 21%, P < 0.001) but answered more incorrectly (25% vs. 22%, P < 0.001), while item discrimination declined modestly (RiT 0.20 vs. 0.22, P < 0.001). Because the study lacked a non-RPQ control cohort and could not separate repeated testing from later curricular reactivation, these data support ecological feasibility rather than causal proof of prevented forgetting.',
            whyItWorks: 'Systematically pairs ecological strengths with internal-validity limits, unpacks how the 5-pp drop in blanks redistributed across wrong and right answers, and ends with an explicit claim-vs.-warrant boundary.',
          },
          {
            label: 'Approach B: Compact Prose Synthesis Note (Draft-Ready Literature Review Style)',
            text: 'Evidence from authentic medical curricula suggests narrower gains from spaced testing than laboratory trials predict. Analyzing 3,734 graded items across 14 cumulative exams at one Dutch medical school, Donker et al. (2022) found that repeated-topic questions yielded a 2-percentage-point higher correct rate than newly tested items (59% vs. 57%, P = 0.035) alongside a slight drop in item-total discrimination (RiT 0.20 vs. 0.22, P < 0.001). Two design features temper the authors\' conclusion that RPQs prevent knowledge decrement: first, formula scoring reduced blank answers by 5 percentage points (16% vs. 21%) while raising wrong answers by 3 points (25% vs. 22%), indicating shifted guessing thresholds; second, the absence of a non-retrieval control group leaves curricular reinforcement uncontrolled. The study therefore demonstrates practical exam integration, not isolated causal efficacy.',
            whyItWorks: 'Opens with an analytical theme rather than an author-first summary, integrates exact quantitative trade-offs smoothly, and frames the limitations constructively for later synthesis.',
          },
        ],
      },
    },
  },

  {
    id: '12',
    partId: 'part-04',
    legacyIds: ['02.04', '02.05', '03.05'],
    title: 'Summarizing, Paraphrasing, Quoting & True Synthesis',
    jaTitle: '要約・パラフレーズ・引用と概念中心の統合（シンセシス）',
    subtitle: 'Eliminate patchwriting and author-by-author summary parades by reconstructing mechanisms conceptually and synthesizing across studies.',
    jaSubtitle: 'パッチライティングと著者別要約の羅列を脱却し、概念中心の統合的レビューを書く技術を習得する。',
    guidingQuestion: 'Why does synonym-swapping remain unacceptable even with a citation, and how does a concept matrix turn isolated summaries into scholarly synthesis?',
    jaGuidingQuestion: '出典を示しても類義語置換（パッチライティング）が不可とされる理由と、概念マトリックスが単なる要約の羅列を真の統合へ変える仕組みは何か。',
    estMinutes: 35,
    labKind: 'synthesis-lab',
    pillars: {
      what: 'Responsible source integration selects purposefully among four modes - analytical summary, conceptual paraphrase, strategic short quotation, and multi-source concept-centric synthesis - while eliminating patchwriting and author-by-author summary chains.',
      why: 'Empirical Citation Project analyses (Howard, Serviss, & Rodrigue, 2010) show that students overwhelmingly mine isolated sentences and produce patchwriting rather than grasping whole arguments; meanwhile, journal reviewers routinely reject literature reviews structured as "Author A found X; Author B found Y" laundry lists lacking an organizing intellectual claim.',
      how: 'Paraphrase source-free (read, hide the source, sketch causal variables, draft in fresh syntax, then reopen strictly to verify accuracy); quote verbatim only when exact phrasing carries evidentiary weight; and build a Webster & Watson (2002) Concept Matrix organizing sources by mechanism, effect size, boundary condition, and methodological constraint before drafting a single prose sentence.',
      whenNot: 'Do not paraphrase formal regulatory or taxonomy definitions (such as TRRP\'s definition of text recycling), primary literary, legal, or qualitative interview data under close textual analysis, or a contentious theoretical coinage you are about to critique word-for-word. In those cases, short framed quotation preserves evidentiary precision.',
    },
    jaSummary: 'Rebecca Moore Howard (1995) が定義したパッチライティング（原文の統語構造を保ったまま単語だけ置換する行為）は、引用を付けても学術的に不適切である。本課では、Liu & Ranganath (2021, CC BY 4.0) の実在要旨を用いた5段階変換ラボで「パッチライティング・概念的パラフレーズ・分析的要約・戦略的直接引用・複数文献統合」を比較する。さらに、5本の検証済みCC BY 4.0論文を素材に、Webster & Watson (2002) の概念マトリックスから真の統合段落を生成する手順を学ぶ。',
    sections: [
      {
        heading: '1. Diagnosing Patchwriting vs. Conceptual Paraphrase (Howard 1995; Citation Project)',
        body: [
          'Writing-studies research demonstrates that source misuse frequently stems from sentence-level reading habits rather than deliberate fraud. Rebecca Moore Howard (1995, College English 57(7):788-806; DOI: 10.58680/ce19959094; 1999, Standing in the Shadow of Giants) coined "patchwriting" for copying a source text and then deleting selected words, tweaking grammar, or plugging in one-for-one synonyms. In the multi-institutional Citation Project (Howard, Serviss, & Rodrigue, 2010, Writing & Pedagogy 2(2):177-192; DOI: 10.1558/wap.v2i2.177), sentence-by-sentence coding of student research papers revealed pervasive sentence mining and patchwriting paired with almost zero true whole-source summaries.',
          'Even when accompanied by a parenthetical citation, patchwriting fails publication standards because it appropriates the original author\'s syntactic skeleton and signals unassimilated comprehension. Look at the live-verified Abstract excerpt of Liu & Ranganath (2021, Psychonomic Bulletin & Review, 28(6):2035-2044; DOI: 10.3758/s13423-021-01953-6; CC BY 4.0): swapping "experiments" to "studies", "facilitated retention" to "helped memory", and "impaired retention" to "harmed memory" while preserving the identical clause order remains patchwriting.',
          'To write a true conceptual paraphrase, enforce a source-free workflow: (1) read the passage until you can explain the underlying mechanism in plain speech; (2) close or hide the original text; (3) jot down only the core variables and directional relations (e.g., temporal distance x semantic overlap x sleep consolidation -> competition flips to facilitation); (4) draft a sentence whose logical hierarchy serves your paragraph\'s argument; and (5) reopen the source solely to confirm numerical precision and eliminate accidental phrase carryover.',
        ],
        keyTakeaway: 'A valid paraphrase changes logical architecture and sentence syntax from conceptual understanding, never by running a thesaurus over an open source sentence.',
      },
      {
        heading: '2. Decision Rules: When to Summarize, Paraphrase, or Quote',
        body: [
          'Summarizing, paraphrasing, and quoting are not stylistic synonyms; each serves a distinct epistemic workload. Analytical summary should carry 60-75% of literature review prose in STEM and social sciences, compressing an entire article or multi-experiment study (scale, method, central takeaway) into one or two high-density sentences.',
          'Use conceptual paraphrase when you need the granular mechanism, specific boundary condition, or statistical nuance of a brief passage without letting the source\'s voice hijack your paragraph. Use direct quotation sparingly and strategically, restricted to three justified contexts: (a) formal consensus definitions, regulatory standards, or statutory wording; (b) primary historical, literary, legal, or qualitative interview data serving as objects of direct analysis; or (c) a concise, analytically distinctive phrase or contentious claim you intend to evaluate closely.',
          'Never drop an unframed block quotation of routine experimental procedures or standard empirical results into a scientific manuscript. Every short direct quote must be grammatically integrated into your own clause, paired with an exact page or section locator where applicable, and immediately followed by your interpretive warrant.',
        ],
        keyTakeaway: 'Default to analytical summary for whole studies, conceptual paraphrase for granular mechanisms, and concise framed quotation strictly when exact wording is itself evidence.',
      },
      {
        heading: '3. Concept-Centric Synthesis vs. Sequence of Summaries (Webster & Watson 2002)',
        body: [
          'The most frequent structural weakness in graduate literature reviews and manuscript Introductions is the "sequence of summaries" anti-pattern: consecutive sentences opening with author names ("Ye et al. found A. Wiklund-Hornqvist et al. found B. Liu and Ranganath found C. Donker et al. found D."). As Jane Webster and Richard T. Watson (2002, MIS Quarterly 26(2):xiii-xxiii; DOI: 10.2307/4132319) codified - reinforced by Feak & Swales (2009) and Torraco (2005, 2016) - publishable reviews shift from author-centric catalogs to concept-centric synthesis built from a Concept Matrix.',
          'True synthesis organizes sources along four analytical axes: (1) thematic or mechanistic convergence across independent paradigms; (2) methodological divergence explaining why magnitudes vary across designs; (3) boundary conditions and moderators that shift or invert an effect; and (4) theoretical tensions that carve out the unresolved research gap.',
          'Across five verified CC BY 4.0 retrieval-practice studies - Ye et al. (2020, eLife), Wiklund-Hornqvist et al. (2021, Brain & Behavior), Liu & Ranganath (2021, Psychonomic Bulletin & Review), Donker et al. (2022, BMC Medical Education), and Trumble et al. (2024, Advances in Health Sciences Education) - a Concept Matrix immediately exposes two scholarly tensions invisible in an author parade: (a) why two fMRI studies highlight different neural loci (MPFC differentiation during memory updating vs. dose-threshold hippocampal activation during vocabulary learning), and (b) why huge laboratory effects (d = 1.22-1.30) narrow sharply into a confounded 2-percentage-point classroom delta and non-poolable curricular heterogeneity.',
        ],
        keyTakeaway: 'Let analytical claims and cross-study tensions occupy your topic sentences; subordinate individual citations inside those claims as supporting or contrasting evidence.',
      },
    ],
    labData: {
      title: 'Patchwriting Audit (Liu & Ranganath 2021) & Five-Study Retrieval Practice Synthesis',
      patchwritingLab: {
        sourceCitation: 'Liu, X. L., & Ranganath, C. (2021). Psychonomic Bulletin & Review, 28(6), 2035-2044. DOI: 10.3758/s13423-021-01953-6 (CC BY 4.0)',
        sourceText: 'In three experiments, retrieval practice of scene-word associations facilitated retention of unpracticed, temporally close pairmates and impaired retention of temporally far, semantically unrelated pairmates. Critically, retrieval practice impaired retention of temporally far, semantically related pairmates if participants were unable to sleep during the retention interval, but it facilitated retention of these items if participants were able to sleep. Our findings suggest that sleep extends the benefits of testing to related information learned in temporally separate episodes.',
        patchwritten: 'Across three studies, practicing retrieval of scene-word pairs helped memory for unpracticed, temporally adjacent pairmates and harmed memory for temporally distant, semantically unrelated pairmates. Importantly, retrieval practice harmed memory for temporally distant, semantically related pairmates when subjects could not sleep during the delay, whereas it helped memory for those items when subjects could sleep (Liu & Ranganath, 2021).',
        patchExplanation: 'UNACCEPTABLE (even with citation): Copies the original clause sequence, binary contrast architecture, and sentence cadence verbatim while making surface synonym swaps ("experiments" -> "studies", "facilitated retention" -> "helped memory", "impaired" -> "harmed", "participants" -> "subjects"). Under Howard (1995), this remains patchwriting.',
        paraphrase: 'Whether testing spills over to help or hinder unpracticed associative memories depends on the joint interaction of temporal proximity, conceptual overlap, and overnight consolidation: whereas unpracticed items encoded nearby benefit regardless of meaning and distant unrelated items suffer competitive forgetting, distant items sharing semantic content flip from interference during wakefulness to facilitation once sleep intervenes (Liu & Ranganath, 2021).',
        why: 'VALID CONCEPTUAL PARAPHRASE: Reconstructs the three-way variable interaction from conceptual notes in fresh syntax, reorders the logical hierarchy (foregrounding the overarching interaction first), preserves scientific accuracy without distortion, and attributes credit accurately.',
      },
      matrix: {
        columns: [
          'Verified Study (CC BY 4.0)',
          'Setting & Design',
          'Mechanism / Neural Locus',
          'Magnitude & Precision',
          'Boundary Condition / Moderator',
          'Critical Methodological Constraint',
        ],
        rows: [
          [
            'Ye et al. (2020), eLife (10.7554/eLife.57023)',
            'Lab A-B/A-C memory updating; Exp. 1 fMRI (n = 19), Exp. 2 (n = 46), Exp. 3 (n = 28)',
            'MPFC representation differentiation; chance-level decoding in hippocampus',
            'Large target recall gain (d = 1.30, p < .001); fewer intrusions (d = 1.04)',
            'Competition during retroactive updating recruits MPFC integration',
            'Small fMRI sample (n = 19); artificial 3-day word-picture pairs',
          ],
          [
            'Wiklund-Hornqvist et al. (2021), Brain Behav. (10.1002/brb3.1909)',
            'Classroom encoding -> 1-wk fMRI scan (N = 50 adolescents; n = 46 parametric)',
            'Dual hippocampal action: pHC linear (1-6 retrievals); aHC threshold (4-6)',
            'Large 1-wk testing effect (d = 1.22, p < .0001; 0.53 vs. 0.36)',
            'Dose threshold of >= 4 successful initial retrievals for aHC engagement',
            'Simple paired-associate Swahili-Swedish vocabulary; 1-week horizon',
          ],
          [
            'Liu & Ranganath (2021), Psychon. Bull. Rev. (10.3758/s13423-021-01953-6)',
            '3 lab RCTs (N = 78, 96, 200) testing unpracticed pairmates',
            'Retrieval competition vs. sleep-dependent memory consolidation',
            'Adjacent gain (Exp. 3 partial eta-sq = .44); far related flips from wake loss (eta-sq = .076) to sleep gain',
            'Sleep x temporal distance x semantic overlap flips effect sign',
            'Self-reported sleep compliance (no polysomnography); ~20% wake attrition in Exp. 2',
          ],
          [
            'Donker et al. (2022), BMC Med. Educ. (10.1186/s12909-021-03075-y)',
            '2-yr Dutch medical curriculum retrospective cohort (14 exams; 3,734 items)',
            'Ecological spaced testing across cumulative summative exams',
            'Tiny raw delta: 59% vs. 57% correct (P = .035), flat slope across repetitions (P = .73)',
            'Formula guessing penalty shifted %Open -5 pp and %False +3 pp',
            'No non-RPQ control group; curriculum-wide topic reactivation confound',
          ],
          [
            'Trumble et al. (2024), Adv. Health Sci. Educ. (10.1007/s10459-023-10274-3)',
            'PRISMA systematic review (7 databases; 56 studies / 63 experiments)',
            'Distributed and retrieval practice on health professions grades',
            '43/63 experiments (68.3%) statistically positive; heterogeneity precluded pooling',
            'Assessment stakes (24 summative vs. 14 formative), recall format, spacing',
            'Time-on-task rarely controlled; single-reviewer MERSQI/NOS-E; no pre-registration',
          ],
        ],
      },
      summaryParade: [
        'Ye et al. (2020) conducted an fMRI study on memory updating using an A-B/A-C paradigm and found that retrieval practice improved Day 3 target recall and engaged the medial prefrontal cortex. Wiklund-Hornqvist et al. (2021) scanned 50 Swedish students learning Swahili-Swedish word pairs and found that retrieval practice increased activation in both the anterior and posterior hippocampus after one week. Liu and Ranganath (2021) ran three experiments with scene-word associations and showed that sleep helped retrieval practice facilitate temporally far related pairmates. Donker et al. (2022) analyzed 3,734 medical exam questions in the Netherlands and found that retrieval practice questions had slightly higher correct percentages than regular questions. Finally, Trumble et al. (2024) performed a systematic review of 56 studies in health professions education and reported that 43 of 63 experiments showed significant grade improvements.',
        'Why reviewers reject this sequence of summaries: every sentence opens with an author name; no unifying analytical claim controls the paragraph; dramatic effect attenuation from lab (d = 1.22-1.30) to clinic (+2 pp) goes unexplained; and the neural divergence between MPFC and hippocampus is completely ignored.',
      ],
      trueSynthesis: [
        'Although laboratory experiments consistently demonstrate large long-term retention advantages from retrieval practice, translating these gains to authentic higher-education curricula reveals substantial effect attenuation and unresolved mechanistic boundary conditions. In controlled paired-associate and memory-updating paradigms, repeated testing produces robust behavioral gains (d = 1.22-1.30) linked to distinct neurocognitive pathways: Wiklund-Hornqvist et al. (2021) traced 1-week retention to a "dual action" across posterior and anterior hippocampal subregions that required four to six successful retrievals to engage anterior hippocampal integration, whereas Ye et al. (2020) observed chance-level hippocampal decoding during retroactive memory updating and attributed reduced interference instead to medial prefrontal cortex differentiation. Moreover, testing benefits do not transfer uniformly to unpracticed material: Liu and Ranganath (2021) demonstrated across three randomized experiments that retrieval initially impairs temporally distant but semantically related memories over waking intervals, reversing into facilitation only after overnight sleep.',
        'When moved into real medical curricula, these laboratory effect sizes narrow sharply and become entangled with institutional confounds. In a two-year retrospective analysis of 3,734 summative exam items, Donker et al. (2022) observed only a 2-percentage-point advantage for spaced retrieval questions (59% vs. 57% correct, P = 0.035) alongside increased incorrect guessing under formula scoring and no non-retrieval control cohort. Synthesizing 63 health-professions experiments, Trumble et al. (2024) confirmed positive grade effects in roughly two-thirds of trials (43/63), yet noted that pervasive failure to control time-on-task and heterogeneous outcome instruments precluded quantitative meta-analysis. Collectively, these studies indicate that establishing the practical efficacy of curricular retrieval practice requires controlled multi-institution trials that jointly track dose thresholds, assessment stakes, and collateral transfer across spaced intervals.',
      ],
    },
    paperIds: ['liu-2021', 'donker-2022'],
    languageFunctionIds: ['fn-02', 'fn-06'],
    practice: {
      diagnostic: {
        kind: 'choice',
        title: 'Identify the True Conceptual Paraphrase (vs. Patchwriting & Distortion)',
        prompt: 'Original excerpt (Liu & Ranganath, 2021, CC BY 4.0): "Critically, retrieval practice impaired retention of temporally far, semantically related pairmates if participants were unable to sleep during the retention interval, but it facilitated retention of these items if participants were able to sleep." Which candidate below is a valid conceptual paraphrase?',
        jaPrompt: 'Liu & Ranganath (2021) の原文に対する4つの候補から、パッチライティングでも意味の歪曲でもない「適切な概念的パラフレーズ」を1つ選びなさい。',
        options: [
          {
            label: 'Crucially, retrieval practice harmed recall of temporally distant, semantically linked pairmates when subjects could not sleep during the delay interval, yet it helped recall of those items when subjects could sleep (Liu & Ranganath, 2021).',
            rationale: 'Patchwriting: mirrors the exact clause sequence, conditional structure ("if/when... unable/could not... but/yet..."), and syntax of the original while merely substituting synonyms.',
          },
          {
            label: 'Liu and Ranganath (2021) proved that sleep deprivation destroys all memory benefits of retrieval practice across both practiced and unpracticed material.',
            rationale: 'Factual distortion: the original found facilitation for temporally close unpracticed items and focused specifically on temporally far, semantically related unpracticed pairmates - not "all memory benefits".',
          },
          {
            label: 'For unpracticed items that share conceptual meaning with tested material but were learned in a separate episode, overnight consolidation reverses the direction of retrieval effects - turning waking competitive interference into delayed retention gains (Liu & Ranganath, 2021).',
            rationale: 'Correct! Restructures the syntax completely around the causal moderator (overnight consolidation flipping effect direction), retains exact scope (unpracticed, semantically linked, temporally separated items), and credits the source cleanly.',
          },
          {
            label: 'As Liu and Ranganath (2021) explain, "Critically, retrieval practice impaired retention of temporally far, semantically related pairmates if participants were unable to sleep during the retention interval, but it facilitated retention of these items if participants were able to sleep."',
            rationale: 'This is a 37-word direct quotation of a routine empirical result, not a conceptual paraphrase, and lacks both page locator and analytical framing.',
          },
        ],
        correctIndex: 2,
      },
      writingTask: {
        title: 'Transform an Author Parade into a Concept-Centric Synthesis Paragraph',
        prompt: 'Rewrite the author-by-author notes below (based on four verified CC BY 4.0 papers) into a single 120-180 word concept-centric synthesis paragraph. Do NOT start consecutive sentences with author names; organize around at least two analytical axes (e.g., neural/mechanistic divergence, collateral transfer moderators, or lab-to-classroom effect attenuation) and end with a concise synthesis implication.',
        jaPrompt: '4本の検証済みCC BY 4.0論文に関する著者別メモを、120-180語の「概念中心の統合段落」に書き換えなさい。著者名を連続して文頭に置かず、少なくとも2つの分析軸（神経機序の相違・転移の境界条件・実験室から教室への効果減衰など）で統合すること。',
        sourceMaterial: '1. Ye et al. (2020, eLife): Lab A-B/A-C memory updating (n = 19 fMRI; n = 46, 28 behavioral); large target gain (d = 1.30, p < .001); linked to medial prefrontal cortex (MPFC) differentiation; chance-level decoding in hippocampus.\n2. Wiklund-Hornqvist et al. (2021, Brain & Behavior): Classroom encoding + 1-week fMRI (N = 50 adolescents); Swahili-Swedish word pairs; large 1-week testing gain (d = 1.22, p < .0001); dual anterior/posterior hippocampal activation requiring 4-6 successful retrievals for anterior engagement.\n3. Liu & Ranganath (2021, Psychonomic Bulletin & Review): 3 lab RCTs (N = 374); unpracticed temporally distant, semantically related items suffered forgetting over waking delays but improved after overnight sleep.\n4. Donker et al. (2022, BMC Medical Education): 2-year retrospective audit of 3,734 Dutch medical exam items; small 2-pp gain (59% vs. 57%, P = 0.035); no non-RPQ control group; formula guessing penalty reduced blanks (-5 pp) while raising wrong answers (+3 pp).',
        targetWords: '120-180 words',
        criteria: [
          'Opens with a concept-first topic sentence asserting an analytical relationship rather than naming a single author.',
          'Integrates at least two explicit analytical contrasts (e.g., MPFC vs. hippocampal pathways, waking vs. sleep transfer, or lab d = 1.22-1.30 vs. classroom +2 pp).',
          'Uses predominantly non-integral or purposefully contrasted citations with accurate verified figures.',
          'Concludes with an analytical synthesis sentence pointing toward what future controlled research must resolve.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Lab-to-Classroom Attenuation Spine',
            text: 'Controlled cognitive experiments document large retention gains from retrieval practice, yet both neurocognitive mechanisms and classroom effect sizes vary sharply across learning conditions. In paired-associate and memory-updating tasks, repeated testing yields substantial 3- to 7-day gains (d = 1.22-1.30) while recruiting distinct brain systems depending on task demands: vocabulary retention after four to six successful retrievals engages dual anterior-posterior hippocampal pathways (Wiklund-Hornqvist et al., 2021), whereas retroactive memory updating relies on medial prefrontal cortex differentiation rather than hippocampal decoding (Ye et al., 2020). Transfer to unpracticed material is likewise conditional, shifting from waking interference to facilitation for temporally separated, semantically related items only when overnight sleep intervenes (Liu & Ranganath, 2021). By contrast, ecological medical-school exam data reveal only a 2-percentage-point advantage (59% vs. 57%, P = 0.035) entangled with formula-scoring guessing shifts and lacking a non-retrieval control group (Donker et al., 2022). Bridging laboratory efficacy and curricular impact therefore demands controlled field studies that isolate retrieval dose and transfer conditions.',
            whyItWorks: 'Every sentence advances a clear analytical thread (magnitude -> neural divergence -> transfer moderator -> ecological attenuation -> gap), using crisp non-integral citations and verified numbers.',
          },
          {
            label: 'Approach B: Mechanistic & Boundary-Condition Tension Spine',
            text: 'Although retrieval practice reliably strengthens directly tested targets in laboratory studies (d = 1.22-1.30; Ye et al., 2020; Wiklund-Hornqvist et al., 2021), its cognitive and educational mechanisms remain sensitive to task structure, consolidation delays, and assessment rules. Neuroimaging findings diverge by paradigm: whereas Wiklund-Hornqvist et al. (2021) identified a dose-dependent hippocampal threshold requiring four to six successful recalls of foreign vocabulary, Ye et al. (2020) linked reduced interference during memory updating to medial prefrontal cortex differentiation with chance-level hippocampal decoding. Beyond target items, retrieval benefits are non-uniform across unpracticed associations, impairing temporally distant related pairmates during wakefulness unless overnight sleep consolidates cross-episode links (Liu & Ranganath, 2021). Such boundary conditions help explain why authentic cumulative medical exams show far smaller observed differences (59% vs. 57% across 3,734 items, P = 0.035), further complicated by formula-scoring response shifts and the absence of a control cohort (Donker et al., 2022). Clarifying curricular effectiveness will require experimental designs that account jointly for neural dose thresholds, sleep-dependent transfer, and exam scoring incentives.',
            whyItWorks: 'Clusters Ye et al. and Wiklund-Hornqvist et al. in sentence 1 for shared magnitude before contrasting them integrally in sentence 2 on neural mechanism, then bridges cleanly to sleep transfer and classroom confounds.',
          },
        ],
      },
    },
  },

  {
    id: '13',
    partId: 'part-04',
    legacyIds: [],
    title: 'Research Gaps, Citation Conventions & Attribution Integrity',
    jaTitle: '研究ギャップの特定・引用規則と研究公正（帰属の誠実性）',
    subtitle: 'Master integral vs. non-integral citation grammar, five international citation styles, Zotero/BibLaTeX hygiene, and the TRRP text-recycling taxonomy.',
    jaSubtitle: '文中統合型・非統合型の引用文法、主要5大引用スタイル、文献管理ツールの衛生管理、TRRPテキスト再利用分類を体系化する。',
    guidingQuestion: 'How do citation syntax, reporting-verb stance, formatting systems, and text-recycling rules protect both scholarly credibility and research integrity?',
    jaGuidingQuestion: '引用構文・報告動詞の立場表明・引用スタイル規則・テキスト再利用の基準は、いかにして学術的信頼性と研究公正を守るのか。',
    estMinutes: 30,
    labKind: 'citation-lab',
    pillars: {
      what: 'Citation is both a bibliographic accountability ledger (connecting every borrowed fact or method to a verifiable record across APA 7, IEEE, Vancouver, Chicago 18, or MLA 9) and a rhetorical stance system signaling how strongly you endorse, qualify, or challenge prior scholarship, bounded by ORI plagiarism rules and the Text Recycling Research Project (TRRP) taxonomy.',
      why: 'Mechanical citation mistakes waste revision cycles, uncalibrated reporting verbs ("proved" for an observational cohort; "claimed" when you mean neutral reporting) distort epistemic stance, and misunderstanding "self-plagiarism" either triggers ethics violations (duplicate publication) or induces awkward, error-prone rewording of standard Methods protocols.',
      how: 'Choose integral citations when foregrounding author agency or contrasting named positions, and non-integral citations when foregrounding empirical consensus; select reporting verbs deliberately across Process Type (research/cognition/discourse) and Stance (factive/non-factive/counter-factive); decouple metadata from styling using Zotero + CSL or BibLaTeX/Biber resolved via DOI; and apply the four TRRP categories (Developmental, Generative, Adaptive, Duplicate) transparently.',
      whenNot: 'Do not default to numbered non-integral citations when critiquing a specific philosopher\'s or historian\'s named argument in humanities prose; conversely, do not pack STEM Results or Introductions with author-initial integral sentences ("Smith found... Jones found...") that fragment thematic flow. Never rely blindly on raw Google Scholar BibTeX exports without DOI metadata verification.',
    },
    jaSummary: '引用は単なる出典表記ではなく、Swales (1990) の文中統合型（integral）／非統合型（non-integral）と、Hyland (1999) の報告動詞スペクトル（事実承認・中立・距離化）を通じて著者の立場を精密に表現する修辞技術である。本課では、同一の実在論文（Donker et al., 2022）をAPA 7・IEEE・Vancouver・Chicago 18・MLA 9で並列比較し、Zotero/CSL/BibLaTeXのメタデータ衛生管理、ORIのFFP定義、さらに「自己盗用」を一括りにせず4分類するTRRP（Text Recycling Research Project）基準を実践的に学ぶ。',
    sections: [
      {
        heading: '1. Research Gaps & Rhetorical Citation Grammar (Swales 1990; Hyland 1999)',
        body: [
          'Research gaps emerge most convincingly from disciplined cross-study comparison: identifying where empirical magnitudes diverge (lab vs. field), where measurement designs leave confounders open, or where two theoretical accounts predict opposite outcomes. Framing those gaps requires exact control over citation syntax and reporting verbs so you signal scholarly rigor without sliding into personal attacks.',
          'John Swales (1990, Genre Analysis) distinguished two grammatical citation forms. In an integral citation, the cited author occupies a syntactic slot inside the clause ("Donker et al. (2022) observed..."), foregrounding researcher agency, originality, or an individual viewpoint under critique. In a non-integral citation, the reference sits outside the clause in parentheses, brackets, or superscript ("...under formula scoring (Donker et al., 2022)" or "...[1]"), foregrounding the proposition itself and supporting compact multi-source synthesis. Ken Hyland (1999, Applied Linguistics 20(3):341-367; DOI: 10.1093/applin/20.3.341) demonstrated across eight disciplines that engineering, physics, and biology heavily favor non-integral citations paired with research-act verbs (found, observed, measured), whereas philosophy, sociology, and applied linguistics rely far more on integral citations paired with discourse and cognition verbs (argued, suggested, conceptualized).',
          'Building on Thompson & Ye (1991; DOI: 10.1093/applin/12.4.365), audit every reporting verb along two orthogonal axes: Process Type (research acts: observed, measured, replicated; cognition acts: hypothesized, assumed, viewed; discourse acts: argued, stated, contended) and Evaluative Stance: factive verbs endorse the claim as established (demonstrated, confirmed, established), non-factive verbs stay neutral (reported, observed, proposed, examined), and counter-factive verbs signal skepticism or distance (claimed, alleged, assumed, overlooked). Calling an uncontrolled observational finding "proved" overcommits; writing "Donker et al. claimed" when you merely intend neutral reporting accidentally signals hostility.',
        ],
        keyTakeaway: 'Every citation makes two simultaneous choices: grammatical focus (author via integral vs. claim via non-integral) and epistemic commitment (factive, non-factive, or counter-factive reporting verb).',
      },
      {
        heading: '2. Five Major Citation Systems & Reference Metadata Hygiene',
        body: [
          'Academic disciplines standardize around five dominant bibliographic ecosystems: APA 7th ed. (2020; psychology, education, social sciences: author-date, sentence-case titles, active https://doi.org URLs, et al. from first in-text citation for 3+ authors, up to 20 authors in reference list); IEEE (electrical engineering, CS: bracketed numbers ordered by first appearance, initials-first authors, quoted article titles, abbreviated journal names, up to 6 authors before et al.); Vancouver / ICMJE / NLM (medicine and biomedicine: numbered by appearance, surname + unpunctuated initials, NLM abbreviations without periods, compact Year;Vol:Page syntax); Chicago 18th ed. (Sept 2024; both Notes & Bibliography for humanities and Author-Date for sciences: drops publication cities for books, uses et al. in notes for 3+ authors, lists up to 6 authors in bibliographies, and adds generative AI citation rules); and MLA 9th ed. (2021; literature and cultural studies: author-page in-text with no year or comma, container-based Works Cited).',
          'Never format 80-reference bibliographies manually. Modern workflows decouple structured bibliographic metadata from visual presentation using Zotero (zotero.org, open-source with native Retraction Watch warnings), the Citation Style Language (CSL; citationstyles.org, over 10,000 journal styles), and biblatex with the biber backend (preferred over 1980s BibTeX for full Unicode diacritics such as Wiklund-Hornqvist, paired with Zotero\'s Better BibTeX plugin).',
          'Enforce strict metadata hygiene upon ingestion: raw Google Scholar BibTeX exports routinely corrupt title casing, drop DOIs, truncate initials, or mislabel arXiv preprints as peer-reviewed journal articles. Always ingest via DOI/Crossref resolution and audit diacritics, casing, and journal status once inside your library.',
        ],
        keyTakeaway: 'Know the structural logic of your field\'s citation system, automate formatting via DOI-verified Zotero/CSL or BibLaTeX/Biber records, and audit metadata once at ingestion.',
      },
      {
        heading: '3. Plagiarism, Text Recycling (TRRP), and Attribution Ethics',
        body: [
          'Under U.S. Office of Research Integrity (ORI) standards, research misconduct comprises Fabrication, Falsification, and Plagiarism (FFP), where plagiarism means appropriating another person\'s ideas, processes, results, or words without appropriate credit. Plagiarism spans five distinct failure modes: unquoted verbatim copying, mosaic patchwriting, uncited paraphrasing of distinctive arguments, translation plagiarism (translating a non-English paper without attribution), and figure or code appropriation. Similarity detectors (such as iThenticate) measure raw string overlap, not ethical culpability: a 4% similarity score containing one unattributed Discussion paragraph is misconduct, whereas an 18% score driven by reference lists, quoted transcripts, and standardized chemical assays may be spotless.',
          'Traditional rules blurred ethical reuse of one\'s own prose under the blanket term "self-plagiarism." The NSF-funded Text Recycling Research Project (TRRP; textrecycling.org; Hall, Moskovitz, & Pemberton, 2018; Moskovitz, 2021; Moskovitz et al., 2022, 2023) replaced stigma with four operational categories: (1) Developmental Recycling (reusing prose from unpublished working documents such as grants, IRB protocols, preprints, or thesis drafts in a later published paper - generally appropriate); (2) Generative Recycling (reusing concise factual Methods or cohort descriptions from an earlier published paper in a new paper reporting new primary data - conditionally appropriate when cited transparently and consistent with copyright, but inappropriate in Results or core Discussion claims); (3) Adaptive Recycling (repackaging published work for a different audience, genre, or language - requires prominent disclosure and copyright permission unless CC BY); and (4) Duplicate Publication (republishing the same primary data/content for the same audience, including undisclosed "salami slicing" - unethical and grounds for COPE retraction).',
          'Finally, attribution integrity extends to authorship itself: ICMJE requires all four criteria simultaneously (substantial intellectual contribution, critical drafting/revision, final approval, and accountability) to prevent gift or ghost authorship; ANSI/NISO CRediT standardizes 14 contributor roles; and global consensus across COPE, ICMJE, Nature, Science, IEEE, APA, and Chicago 18th prohibits listing generative AI tools as authors while requiring transparent disclosure of substantive AI use.',
        ],
        keyTakeaway: 'Separate unethical plagiarism and duplicate publication from legitimate developmental or transparently cited generative text recycling in standardized Methods.',
      },
    ],
    labData: {
      sourceMeta: {
        authors: 'Stijn C. M. Donker, Marc A. T. M. Vorstenbosch, Martin J. T. Gerhardus, Dick H. J. Thijssen',
        year: 2022,
        title: 'Retrieval practice and spaced learning: preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting',
        journal: 'BMC Medical Education',
        volume: '22',
        articleNumber: '65',
        doi: '10.1186/s12909-021-03075-y',
        url: 'https://doi.org/10.1186/s12909-021-03075-y',
        license: 'CC BY 4.0',
      },
      styles: [
        {
          id: 'apa7',
          name: 'APA 7th ed. (2020)',
          disciplines: 'Psychology, Education, Nursing, Social Sciences',
          inText: 'Non-integral: ...under formula scoring (Donker et al., 2022).',
          narrative: 'Integral: Donker et al. (2022) observed...',
          reference: 'Donker, S. C. M., Vorstenbosch, M. A. T. M., Gerhardus, M. J. T., & Thijssen, D. H. J. (2022). Retrieval practice and spaced learning: Preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting. BMC Medical Education, 22, Article 65. https://doi.org/10.1186/s12909-021-03075-y',
          notes: 'Psychology, Education, Social Sciences. 3+ authors use et al. from the very first in-text citation. Reference list includes up to 20 authors, uses sentence case for article titles (capitalizing after a colon), italicizes journal title and volume, and formats DOIs as active https://doi.org URLs.',
        },
        {
          id: 'ieee',
          name: 'IEEE Reference Guide',
          disciplines: 'Electrical Engineering, Computer Science, Robotics, Telecom',
          inText: 'Non-integral: ...knowledge retention [1].',
          narrative: 'Integral: Donker et al. [1] observed...',
          reference: '[1] S. C. M. Donker, M. A. T. M. Vorstenbosch, M. J. T. Gerhardus, and D. H. J. Thijssen, "Retrieval practice and spaced learning: Preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting," BMC Med. Educ., vol. 22, art. no. 65, 2022, doi: 10.1186/s12909-021-03075-y.',
          notes: 'Electrical Engineering, CS, Robotics. Numbered strictly by order of first appearance in text. Reference list places initials before surnames, lists up to 6 authors (7+ uses first author + et al.), puts article titles in quotation marks, and abbreviates journal names.',
        },
        {
          id: 'vancouver',
          name: 'Vancouver / ICMJE',
          disciplines: 'Medicine, Biomedical Sciences, Public Health',
          inText: 'Non-integral: ...knowledge retention (1).',
          narrative: 'Integral: Donker et al. (1) observed...',
          reference: '1. Donker SCM, Vorstenbosch MATM, Gerhardus MJT, Thijssen DHJ. Retrieval practice and spaced learning: preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting. BMC Med Educ. 2022;22:65. doi:10.1186/s12909-021-03075-y.',
          notes: 'Medicine, Biomedical Sciences, Public Health. Numbered by first appearance. Lists up to 6 authors (7+ lists first 6 + et al.) with surname followed by unpunctuated initials, NLM journal abbreviations without periods, and compact Year;Vol:Page syntax.',
        },
        {
          id: 'chicago18-nb',
          name: 'Chicago 18th (Notes & Bib)',
          disciplines: 'History, Humanities, Philosophy, Law, Arts',
          inText: 'Footnote 1: Stijn C. M. Donker et al., "Retrieval Practice and Spaced Learning...", BMC Medical Education 22 (2022): 65.',
          narrative: 'Text marker: ...knowledge retention.^1',
          reference: 'Donker, Stijn C. M., Marc A. T. M. Vorstenbosch, Martin J. T. Gerhardus, and Dick H. J. Thijssen. "Retrieval Practice and Spaced Learning: Preventing Loss of Knowledge in Dutch Medical Sciences Students in an Ecologically Valid Setting." BMC Medical Education 22 (2022): 65. https://doi.org/10.1186/s12909-021-03075-y.',
          notes: 'History, Humanities, Philosophy, Law. Chicago 18th ed. (Sept 2024) uses et al. in notes for 3+ authors, lists up to 6 authors in bibliographies (7+ uses first 3 + et al.), uses headline capitalization for article titles, drops publisher cities for books, and adds generative AI citation rules.',
        },
        {
          id: 'chicago18-ad',
          name: 'Chicago 18th (Author-Date)',
          disciplines: 'Physical, Natural, and Social Sciences',
          inText: 'Non-integral: ...(Donker et al. 2022). [No comma before year]',
          narrative: 'Integral: Donker et al. (2022) observed...',
          reference: 'Donker, Stijn C. M., Marc A. T. M. Vorstenbosch, Martin J. T. Gerhardus, and Dick H. J. Thijssen. 2022. "Retrieval Practice and Spaced Learning: Preventing Loss of Knowledge in Dutch Medical Sciences Students in an Ecologically Valid Setting." BMC Medical Education 22: 65. https://doi.org/10.1186/s12909-021-03075-y.',
          notes: 'Physical, Natural, and Social Sciences. Hallmark punctuation rule: NO comma between author name and publication year inside parentheses: (Donker et al. 2022). Reference list places the year directly after full author names.',
        },
        {
          id: 'mla9',
          name: 'MLA 9th ed. (2021)',
          disciplines: 'Literature, Cultural Studies, Modern Languages',
          inText: 'Non-integral: ...(Donker et al. 65). [Author-page; no year]',
          narrative: 'Integral: Donker et al. observed... (65).',
          reference: 'Donker, Stijn C. M., et al. "Retrieval Practice and Spaced Learning: Preventing Loss of Knowledge in Dutch Medical Sciences Students in an Ecologically Valid Setting." BMC Medical Education, vol. 22, 2022, art. 65, https://doi.org/10.1186/s12909-021-03075-y.',
          notes: 'Literature, Cultural Studies, Modern Languages. Author-page in-text system with no publication year and no comma. Uses first author + et al. for 3+ authors in BOTH in-text citations and Works Cited, structured around MLA container elements.',
        },
      ],
      integralPairs: [
        {
          id: 'pair-neutral',
          label: 'Research-Act Non-Factive (Neutral)',
          integral: 'Donker et al. (2022) observed a 2-percentage-point difference between retrieval practice questions and regular exam items (59% vs. 57%, P = 0.035).',
          nonIntegral: 'Repeated-topic exam questions showed a 2-percentage-point higher correct rate than newly tested items across 14 cumulative medical exams (Donker et al., 2022).',
          stance: 'Neutral empirical report (verb: observed)',
          why: 'Research-act non-factive stance ("observed"): Integral syntax foregrounds the research team (useful right before critiquing their retrospective design); non-integral syntax foregrounds the empirical pattern (ideal for multi-study synthesis).',
        },
        {
          id: 'pair-factive',
          label: 'Research-Act Factive (Endorsed)',
          integral: 'Liu and Ranganath (2021) demonstrated across three randomized experiments that overnight sleep reverses retrieval-induced forgetting for semantically linked items.',
          nonIntegral: 'Overnight sleep consolidation reverses waking retrieval competition for semantically related, temporally distant pairmates (Liu & Ranganath, 2021).',
          stance: 'Factive endorsement (verb: demonstrated)',
          why: 'Factive "demonstrated" signals author endorsement and is warranted here because Liu & Ranganath (2021) executed three randomized experiments; avoid factive verbs for uncontrolled observational cohorts.',
        },
        {
          id: 'pair-counter',
          label: 'Discourse-Act Distancing (Qualification)',
          integral: 'Although Donker et al. (2022) contended that retrieval questions preserve knowledge without altering exam quality, item-total correlations edged lower and blank-response shifts complicated interpretation.',
          nonIntegral: 'Claims that cumulative exam items prevent forgetting without altering psychometric quality remain difficult to isolate in observational designs lacking a non-retrieval control cohort (Donker et al., 2022).',
          stance: 'Collegial critical distance (verb: contended)',
          why: 'Discourse-act distancing ("contended" + concession + empirical warrant) signals reasoned methodological disagreement without personal hostility.',
        },
      ],
    },
    paperIds: ['donker-2022'],
    languageFunctionIds: ['fn-03', 'fn-13'],
    practice: {
      diagnostic: {
        kind: 'choice',
        title: 'Classify Text Recycling Under the TRRP Four-Category Taxonomy',
        prompt: 'A biomedical research team publishes Paper A describing baseline cohort recruitment and blood-assay protocols from a 5-year longitudinal study. Two years later, they submit Paper B analyzing newly collected 36-month follow-up biomarker data from the same cohort, reusing two concise paragraphs of the standardized laboratory assay protocol while explicitly citing Paper A ("As described previously in [Paper A]..."). Under the Text Recycling Research Project (TRRP) framework, how is this practice classified?',
        jaPrompt: '5年間の縦断研究で、論文Aで発表した標準的な測定プロトコルの簡潔な2段落を、新たな36か月追跡データを報告する論文Bの方法（Methods）欄に明示的な引用付きで再利用した場合、TRRPの4分類ではどれに該当するか。',
        options: [
          {
            label: 'Duplicate Publication (unethical self-plagiarism requiring COPE retraction).',
            rationale: 'Incorrect. Duplicate publication occurs when an author republishes the same primary data or findings for the same audience. Paper B reports new 36-month primary data.',
          },
          {
            label: 'Developmental Recycling (reusing prose from an unpublished working document).',
            rationale: 'Incorrect. Developmental recycling applies specifically to unpublished precursors such as grant applications, IRB protocols, preprints, or thesis drafts; here Paper A is already published.',
          },
          {
            label: 'Generative Recycling (conditionally appropriate reuse of concise standardized Methods prose in a new study with new primary data, transparently cited).',
            rationale: 'Correct! Under TRRP (Moskovitz et al., 2021-2023), reusing exact standardized protocol descriptions in Methods preserves methodological reproducibility across multi-paper cohorts when transparently cited and compliant with publisher licensing.',
          },
          {
            label: 'Adaptive Recycling (repackaging published work for a different audience or language).',
            rationale: 'Incorrect. Adaptive recycling targets a fundamentally different genre, readership, or language (such as adapting a journal article into a policy brief or clinical newsletter).',
          },
        ],
        correctIndex: 2,
      },
      writingTask: {
        title: 'Calibrate Citation Syntax, Reporting Verbs & Reference Formatting',
        prompt: 'Revise the three flawed simulated sentences below into a coherent 90-130 word scholarly paragraph that (1) switches appropriately between integral and non-integral citations, (2) replaces miscalibrated reporting verbs and hostile gap phrasing with collegial stance calibration, and (3) appends one accurately formatted APA 7 OR IEEE reference entry for Donker et al. (2022).',
        jaPrompt: '以下の3つの問題のある模擬文を修正し、文中統合型・非統合型引用の使い分け、適切な報告動詞と礼節あるギャップ提示を備えた90-130語の段落を作成し、末尾にDonker et al. (2022) の正確なAPA 7またはIEEE文献表記を1件付記しなさい。',
        sourceMaterial: '[Simulated Flawed Draft Sentences]\n1. "Donker et al. (2022) proved that spaced exam questions permanently stop medical students from forgetting material without changing exam reliability."\n2. "However, Donker et al. completely ignored the fact that they forgot to include a control group and failed to realize formula scoring ruins their numbers."\n3. "Liu and Ranganath (2021) said that sleep might sort of help unpracticed memories in three experiments (N = 374), which completely contradicts classroom researchers."\n[Verified Metadata for Reference Entry]\nAuthors: Stijn C. M. Donker, Marc A. T. M. Vorstenbosch, Martin J. T. Gerhardus, Dick H. J. Thijssen | Year: 2022 | Title: Retrieval practice and spaced learning: preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting | Journal: BMC Medical Education | Volume: 22 | Article: 65 | DOI: 10.1186/s12909-021-03075-y',
        targetWords: '90-130 words (plus 1 reference entry)',
        criteria: [
          'Replaces factive overstatement ("proved") with a calibrated non-factive reporting verb ("observed", "reported") for the observational cohort.',
          'Replaces hostile personal criticism ("completely ignored", "failed to realize") with collegial Concession + methodological boundary framing.',
          'Uses at least one non-integral citation to foreground an empirical proposition and at least one integral citation purposefully.',
          'Appends a spotless APA 7 or IEEE reference entry matching exact casing, punctuation, author rules, and DOI format.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Social Sciences / Education Register (APA 7th ed.)',
            text: 'Observational exam records across cumulative medical curricula are consistent with sustained knowledge retention under spaced testing (Donker et al., 2022). Although Donker et al. (2022) noted that retrieval practice items maintained acceptable psychometric discrimination alongside a 2-percentage-point advantage in correct answers, causal attribution remains constrained by the absence of a non-retrieval control cohort and by formula-scoring shifts in blank and incorrect responses. Complementing these field observations, randomized laboratory experiments demonstrate that sleep-dependent consolidation moderates whether testing helps or impairs unpracticed related material (Liu & Ranganath, 2021). Together, these lines of work highlight the need for controlled curricular trials that separate scoring incentives from memory consolidation.\n\nReference (APA 7):\nDonker, S. C. M., Vorstenbosch, M. A. T. M., Gerhardus, M. J. T., & Thijssen, D. H. J. (2022). Retrieval practice and spaced learning: Preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting. BMC Medical Education, 22, Article 65. https://doi.org/10.1186/s12909-021-03075-y',
            whyItWorks: 'Balances non-integral proposition-focused citations with one purposeful integral concession ("Although Donker et al. (2022) noted..."), calibrates causal verbs to study design, and nails every APA 7 typographic rule.',
          },
          {
            label: 'Approach B: Biomedical / Engineering Register (IEEE Numbered Style)',
            text: 'Longitudinal audit data from cumulative medical exams suggest that repeated-topic items preserve scoring rates relative to newly tested material [1]. While [1] documented an acceptable item-total correlation range across 3,734 graded questions, the lack of a non-retrieval comparator and reduced non-response under formula scoring limit direct causal inference regarding forgetting prevention. In contrast, controlled experimental evidence indicates that overnight sleep determines whether retrieval practice impairs or facilitates temporally separated, semantically related memories [2]. Bridging these laboratory and curricular observations requires controlled field evaluations that account for both consolidation intervals and exam-scoring rules.\n\nReference (IEEE):\n[1] S. C. M. Donker, M. A. T. M. Vorstenbosch, M. J. T. Gerhardus, and D. H. J. Thijssen, "Retrieval practice and spaced learning: Preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting," BMC Med. Educ., vol. 22, art. no. 65, 2022, doi: 10.1186/s12909-021-03075-y.',
            whyItWorks: 'Adopts crisp non-integral proposition-first STEM style with IEEE bracketed numbering, collegial limitation framing, and an exact IEEE Reference Guide entry (initials first, quoted title, abbreviated journal, art. no., lowercase doi:).',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // PART V: ACADEMIC GENRES BEYOND IMRaD
  // ===========================================================================
  {
    id: '14',
    partId: 'part-05',
    legacyIds: ['04.02', '04.03'],
    title: 'Academic Essays, Critical Reviews, Annotated Bibliographies & Literature Reviews',
    jaTitle: '学術エッセイ・書評／批判的レビュー・注釈付き文献目録・文献レビュー',
    subtitle: 'Recognize why academic genres do not share a single IMRaD mold by mastering the distinct rhetorical moves of Genres 1 through 4.',
    jaSubtitle: 'あらゆる学術文書がIMRaDに従うわけではない理由を理解し、ジャンル1〜4（エッセイ・批判的レビュー・注釈付き文献目録・文献レビュー）固有の修辞構造を習得する。',
    guidingQuestion: 'How do communicative purpose and reader expectations reshape macro-structure across essays, critical reviews, annotated bibliographies, and narrative vs. scoping literature reviews?',
    jaGuidingQuestion: '伝達目的と想定読者の違いは、エッセイ・書評・注釈付き文献目録・ナラティブ／スコーピングレビューの全体構造をどのように規定するのか。',
    estMinutes: 35,
    labKind: 'genre-blueprint',
    pillars: {
      what: 'In Swalesian genre theory (1990, 2004) and the British Academic Written English (BAWE) corpus (Nesi & Gardner, 2012, 2018), an academic genre is defined by its shared communicative purpose within a discourse community - not by a universal IMRaD template. Genres 1-4 (Academic Essays, Critical Reviews, Annotated Bibliographies, and Narrative/Scoping Literature Reviews) organize evidence, evaluation, and voice in fundamentally non-IMRaD ways.',
      why: 'Novice scholars fail genre tasks not mainly because of sentence grammar, but because of genre transfer errors: turning a Critical Review into a chapter-by-chapter book report, pasting abstracts into an Annotated Bibliography, forcing a Humanities essay into five-paragraph formulas, or making clinical efficacy claims inside a Scoping Review that omitted risk-of-bias appraisal.',
      how: 'Diagnose primary reader and communicative purpose before outlining: use Toulmin claim-ground-warrant-rebuttal architecture for Essays; Motta-Roth (1998) four moves plus Hyland (2000) praise-criticism pairs for Critical Reviews; Purdue OWL Summarize-Assess-Reflect (SAR) entries for Annotated Bibliographies; SANRA six-item transparency for Narrative Reviews; and Arksey & O\'Malley (2005) plus PRISMA-ScR (Tricco et al., 2018) for Scoping Reviews.',
      whenNot: 'Do not force IMRaD headings (Methods, Results) into an analytical humanities essay, book review, or annotated bibliography where evidence and interpretation must operate integrally or atomically. Conversely, do not write a casual unsystematic Narrative Review when a policy or clinical audience requires a reproducible Scoping or Systematic Review.',
    },
    jaSummary: 'Swales (1990, 2004) やNesi & GardnerのBAWEコーパス研究 (2012, 2018) が示す通り、学術ジャンルは単一のIMRaD雛形ではなく、専門共同体における伝達目的と読者の期待によって形作られる。本課ではジャンル1〜4を徹底比較する。(1) トゥールミン論証と反論処理で組む学術エッセイ（Flores & Woodard 2023, Begus 2024）、(2) Motta-Rothの4ムーブとHylandの称賛・批判ペアを用いる書評／批判的レビュー、(3) 要約・評価・反映（SAR）で構成する注釈付き文献目録、(4) SANRA準拠のナラティブレビューとPRISMA-ScR準拠のスコーピングレビューの違いを明確にする。',
    sections: [
      {
        heading: '1. Why One Universal IMRaD Template Fails Across Academic Genres',
        body: [
          'As Sollaci and Pereira (2004, JMLA 92(3):364-367; PMCID: PMC442179) documented, IMRaD became dominant in biomedical research articles between 1940 and 1985 because it cleanly encodes an empirical deductive sequence: question, test, observation, interpretation. Yet IMRaD governs only one corner of scholarly communication. Hilary Nesi and Sheena Gardner\'s landmark BAWE corpus study (2012, Genres across the Disciplines; DOI: 10.1017/9781009030199; 2018, Assessing Writing 38:51-55) mapped 13 distinct assessed university genre families, showing that disciplinary writing varies radically in structure, evidence rules, and interpersonal stance.',
          'Before writing a single paragraph of any academic document, answer four diagnostic questions: (1) Who is the primary gatekeeping reader? (2) What decision is that reader trying to make? (3) Does this genre generate new primary data, evaluate a single artifact, catalog discrete sources, or synthesize an existing corpus? (4) How does its macro-architecture diverge from standard IMRaD?',
        ],
        keyTakeaway: 'Treat IMRaD as one reference baseline among many scholarly architectures, never as a default template for essays, reviews, or bibliographies.',
      },
      {
        heading: '2. Genres 1 & 2: Academic Essays & Critical Book/Article Reviews',
        body: [
          'Academic essays (expository, analytical, argumentative) dispense with IMRaD\'s Methods/Results split entirely: evidence and interpretation intertwine inside thematic body paragraphs built on Toulmin\'s reasoning elements (Claim, Grounds, Warrant, Backing, Qualifier) plus an explicit Counter-Argument and Rebuttal move. Notice how authentic humanities and philosophy scholarship models direct authorial stance without IMRaD headings: Flores & Woodard (2023, Philosophical Studies, CC BY 4.0) open their Abstract with "In this paper, we argue that..." and devote Section 4 to steel-manning three rival objections before replying to each, while Nina Begus (2024, Humanities & Social Sciences Communications, CC BY 4.0) uses solo first-person "I analyze..." anchored in a literary baseline rather than a laboratory protocol.',
          'Critical reviews (book reviews and single-article critiques) serve specialist readers deciding whether to read, teach, or cite a published work. Desiree Motta-Roth (1998) codified their four moves: Move 1 introduces the book/article, author, and scholarly debate; Move 2 outlines its chapter architecture, thesis, and method; Move 3 (the analytical core) selectively highlights specific chapters or claims for granular evaluation; Move 4 delivers a balanced closing recommendation qualifying who benefits most.',
          'Crucially, Ken Hyland (2000/2004, Disciplinary Discourses; DOI: 10.3998/mpub.6719) found that published reviewers balance rigor with collegiality via praise-criticism pairs ("While the author\'s archival command is impressive, Chapter 4 under-theorizes economic incentives"). Avoid the two fatal traps: spending 80% of the review on passive chapter-by-chapter plot summary ("book report syndrome"), or attacking the author for not writing the different book the reviewer wished existed.',
        ],
        keyTakeaway: 'Essays argue a debatable thesis through claim-evidence-warrant-rebuttal paragraphs; critical reviews move swiftly past outline to focused chapter-level evaluation framed with balanced praise-criticism pairs.',
      },
      {
        heading: '3. Genres 3 & 4: Annotated Bibliographies & Narrative vs. Scoping Literature Reviews',
        body: [
          'An Annotated Bibliography is an atomized, pre-synthesis research database (not a continuous essay) verifying that a researcher has surveyed and critically appraised key sources. Following Purdue OWL\'s SAR framework, each 100-250 word evaluative entry pairs a strict target-style bibliographic citation with three crisp moves: Summarize (RQ, method, findings in fresh prose - never pasted or patchwritten from the abstract), Assess (methodological rigor, sample limits, bias, comparison to peers), and Reflect (concrete role in the writer\'s specific project, banning generic filler like "this source is useful because it discusses my topic").',
          'When moving from atomized entries to full Literature Reviews, Grant and Booth\'s (2009, Health Information & Libraries Journal 26(2):91-108; DOI: 10.1111/j.1471-1842.2009.00848.x) typology draws a sharp line between Narrative Reviews and Scoping Reviews. Narrative Reviews offer author-curated conceptual synthesis or historical evolution; modern quality is benchmarked by the 6-item SANRA scale (Baethge, Goldbeck-Wood, & Mertens, 2019; DOI: 10.1186/s41073-019-0064-8), which expects explicit search transparency alongside conceptual synthesis rather than opaque cherry-picking.',
          'Scoping Reviews systematically map the breadth, key definitions, and evidence gaps of an emerging or heterogeneous domain using the five-stage Arksey & O\'Malley (2005; DOI: 10.1080/1364557032000119616) / Levac et al. (2010) framework and the 22-item PRISMA-ScR checklist (Tricco et al., 2018; DOI: 10.7326/m18-0850). Scoping reviews frame eligibility via PCC (Population, Concept, Context) and produce evidence-gap maps or charting tables, yet typically omit formal risk-of-bias appraisal and quantitative effect pooling - making it a serious genre error to declare clinical efficacy from a scoping review.',
        ],
        keyTakeaway: 'Annotated bibliographies catalog sources atomically via SAR; narrative reviews synthesize concepts transparently under SANRA; scoping reviews map evidence breadth under PRISMA-ScR without claiming pooled efficacy.',
      },
    ],
    labData: {
      genres: [
        {
          id: 'academic-essay',
          name: 'Genre 1: Academic Essay (Argumentative / Analytical / Expository)',
          reader: 'Course instructor, seminar grader, or humanities/social-science disciplinary peers evaluating thesis originality and warrant rigor.',
          purpose: 'Formulate and defend an intellectually non-trivial interpretive, analytical, or argumentative thesis using textual, theoretical, or secondary evidence.',
          moves: [
            { name: 'Introduction & Thesis', role: 'Contextualize the intellectual problem, define terms, and close with a debatable claim + analytical roadmap.' },
            { name: 'Toulmin Body Units', role: 'Advance Claim (topic sentence), Grounds (evidence), Warrant (analytical reasoning), Backing, and Qualifier per thematic block.' },
            { name: 'Counter-Argument & Rebuttal', role: 'Steel-man the strongest rival interpretation ("naysayer" move), concede limited validity, and refute or circumscribe it.' },
            { name: 'Synthesizing Conclusion', role: 'Consolidate the logical arc and articulate wider disciplinary stakes without repeating the thesis verbatim.' },
          ],
          linguistics: 'Analytical present tense for texts and theories ("Foucault contends..."), simple past for historical events or prior studies; explicit contrastive signposts; solo "I argue" widely accepted in humanities and philosophy.',
          failureMode: 'Stating a factual topic instead of a debatable thesis, rigid 5-paragraph school templates, unanalyzed "drop-in" quotes lacking warrants, or omitting counter-arguments.',
          deltaFromImrad: 'Eliminates separate Methods and Results sections entirely; weaves evidence and analysis iteratively inside continuous thematic prose, often without subheadings in shorter humanities essays.',
        },
        {
          id: 'critical-review',
          name: 'Genre 2: Critical Review / Book & Article Critique',
          reader: 'Journal subscribers and seminar scholars deciding whether a published monograph or article merits reading, adoption, or citation.',
          purpose: 'Provide an informed summary and a substantiated, fair-minded evaluative judgment of a single published scholarly work.',
          moves: [
            { name: 'Move 1: Introduce the Work', role: 'Establish topic, author context, target audience, and placement in ongoing disciplinary debates (Motta-Roth, 1998).' },
            { name: 'Move 2: Outline Scope & Structure', role: 'Concisely map chapter organization, central thesis, methodology, and primary sources.' },
            { name: 'Move 3: Focused Evaluation', role: 'Select specific chapters, arguments, or methods for evidence-backed praise and critique (the intellectual core).' },
            { name: 'Move 4: Closing Verdict', role: 'Render a balanced overall recommendation qualifying which readership will benefit most.' },
          ],
          linguistics: 'Present tense describing the work ("Chapter 3 traces..."); Hyland (2000) praise-criticism mitigation pairs ("While X is lucid, Y remains under-theorized"); calibrated evaluative adjectives and hedging modals.',
          failureMode: 'Spending 80% of space on chapter-by-chapter plot summary ("book report trap"), reviewing the book the critic wished the author wrote, or launching ad hominem polemic without page citations.',
          deltaFromImrad: 'Generates zero original primary data and omits Methods/Results; moves recursively between descriptive representation of one target text and evaluative appraisal.',
        },
        {
          id: 'annotated-bibliography',
          name: 'Genre 4: Annotated Bibliography (Descriptive vs. Evaluative)',
          reader: 'Advisor, course instructor, or collaborative project team auditing systematic source coverage and critical vetting before drafting.',
          purpose: 'Catalog, summarize, critically appraise, and map the specific project utility of discrete sources prior to synthesis.',
          moves: [
            { name: 'Optional Framing Headnote', role: 'State overarching RQ, database search boundaries, and alphabetical or thematic entry ordering.' },
            { name: 'Strict Style Citation', role: 'Format complete metadata cleanly in APA 7, Chicago 18, MLA 9, IEEE, or Vancouver.' },
            { name: 'Summarize (SAR Move 1)', role: 'Distill RQ, methodology, and principal argument in fresh prose (2-4 sentences).' },
            { name: 'Assess & Reflect (SAR Moves 2-3)', role: 'Evaluate rigor, limits, and peer comparison, then specify exactly how the source functions in your project.' },
          ],
          linguistics: 'Ultra-dense, zero-fluff prose; simple present for source arguments, future/modals for planned project role ("will anchor my methods discussion"); direct quotations avoided.',
          failureMode: 'Copying or patchwriting published abstracts, stopping at pure summary when critique is required, or writing generic reflection filler ("very useful for my topic").',
          deltaFromImrad: 'Completely modular and non-narrative: atomized source-by-source entries with no overarching empirical narrative, serving as an upstream pre-synthesis database.',
        },
        {
          id: 'literature-review',
          name: 'Genre 3: Literature Review (Narrative vs. Scoping)',
          reader: 'Researchers, thesis committees, and policy stakeholders seeking conceptual consolidation (narrative) or domain breadth mapping (scoping).',
          purpose: 'Synthesize conceptual evolution and tensions (narrative; SANRA) or transparently chart domain extent, definitions, and evidence gaps (scoping; PRISMA-ScR).',
          moves: [
            { name: 'Rationale & Scope / PCC', role: 'Justify importance, define thematic lens (narrative) or Population-Concept-Context question (scoping).' },
            { name: 'Search & Selection Logic', role: 'Disclose databases, dates, and screening transparency (SANRA item 3) or full PRISMA-ScR flow diagram.' },
            { name: 'Thematic Synthesis / Charting', role: 'Organize by concepts, mechanisms, or debates (narrative) or chart evidence distributions and gap maps (scoping).' },
            { name: 'Gaps & Future Agenda', role: 'Pinpoint unresolved tensions and priorities while respecting review-type inferential limits.' },
          ],
          linguistics: 'Present perfect for cumulative field trends ("Research has increasingly..."), simple present for established frameworks, simple past for individual studies; dense contrastive markers and clustered non-integral citations.',
          failureMode: 'Author-by-author summary chains, opaque cherry-picking without search disclosure, or declaring clinical efficacy inside a scoping review that skipped risk-of-bias appraisal.',
          deltaFromImrad: 'Narrative reviews replace empirical Methods/Results with conceptual headings; scoping reviews adopt an IMRaD shell where published studies are the subjects and outputs are evidence maps rather than pooled hypothesis tests.',
        },
      ],
    },
    paperIds: ['flores-2023', 'begus-2024'],
    languageFunctionIds: ['fn-02', 'fn-06', 'fn-13'],
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Diagnose a High-Stakes Genre Mismatch in a Scoping Review Conclusion',
        prompt: 'Inspect the simulated Scoping Review abstract conclusion below and identify the exact genre-integrity violation.',
        jaPrompt: '以下の模擬スコーピングレビュー要旨の結論部分を読み、ジャンル規範上の致命的な誤りを指摘する選択肢を選びなさい。',
        passage: '[Simulated Scoping Review Draft] "Following Arksey and O\'Malley (2005) and PRISMA-ScR, we charted 48 heterogeneous papers on AI tutoring tools across K-12 and university classrooms without conducting formal risk-of-bias appraisal or quantitative meta-analysis. Because 36 of 48 papers reported positive student feedback, we conclude that AI tutoring definitively improves exam scores and should replace standard peer-tutoring programs immediately."',
        options: [
          {
            label: 'It cites Arksey and O\'Malley (2005) instead of Motta-Roth (1998).',
            flawType: 'Framework confusion',
            rationale: 'Arksey & O\'Malley (2005) and PRISMA-ScR are the correct frameworks for a scoping review; Motta-Roth (1998) governs academic book reviews.',
          },
          {
            label: 'It commits a scoping-to-systematic genre violation: issuing definitive efficacy and policy replacement recommendations from unappraised vote-counting (36/48) without risk-of-bias assessment or effect-size pooling.',
            flawType: 'Genre Epistemic Overreach',
            rationale: 'Correct! Per Grant & Booth (2009) and PRISMA-ScR (Tricco et al., 2018), scoping reviews map domain breadth, definitions, and research gaps; without formal RoB appraisal and quantitative synthesis, they cannot warrant clinical/educational efficacy mandates.',
          },
          {
            label: 'Scoping reviews are required to omit search counts like "48 papers".',
            flawType: 'Methodological misconception',
            rationale: 'PRISMA-ScR explicitly requires transparent study counts and a flow diagram.',
          },
          {
            label: 'It should have used first-person singular "I" instead of "we".',
            flawType: 'Pronoun distraction',
            rationale: 'Multi-author scoping reviews appropriately use "we"; pronoun choice is unrelated to the epistemic overclaim.',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Draft a Precision Genre Artifact: Evaluative SAR Entry OR Critical Review Move 3',
        prompt: 'Write ONE of the following (110-145 words): (Option A) an evaluative Purdue OWL SAR (Summarize-Assess-Reflect) annotated bibliography entry for Donker et al. (2022) framed for a graduate project on medical exam design; OR (Option B) a Motta-Roth Move 3 critical-review paragraph evaluating Flores & Woodard (2023) using Hyland\'s praise-criticism pairing.',
        jaPrompt: '次のいずれか1つを110-145語で執筆しなさい。(A) 医学試験設計に関する研究プロジェクト向けのDonker et al. (2022) の評価的SAR注釈付き文献目録エントリ、または (B) Hylandの称賛・批判ペアを用いたFlores & Woodard (2023) の書評ムーブ3評価段落。',
        sourceMaterial: 'Source Option A (Verified CC BY 4.0): Donker et al. (2022), BMC Medical Education, 22:65 (DOI: 10.1186/s12909-021-03075-y). Retrospective cohort of 3,734 Dutch medical exam items (14 exams, 2015-2020); RPQs 59% vs. RQs 57% correct (P = 0.035), %Open 16% vs. 21%, %False 25% vs. 22%, RiT 0.20 vs. 0.22; no non-RPQ control group; formula guessing penalty.\nSource Option B (Verified CC BY 4.0): Flores, C., & Woodard, E. (2023). Epistemic norms on evidence-gathering. Philosophical Studies, 180(9), 2547-2571 (DOI: 10.1007/s11098-023-01978-8). Argues against evidentialist orthodoxy that epistemic norms govern evidence-gathering itself, not merely responding to existing evidence; dedicates Section 4 to steel-manning and refuting three rival objections (response-norm reduction, practical/moral reduction, and overgeneration worry).',
        targetWords: '110-145 words',
        criteria: [
          'Honors the exact rhetorical moves of the chosen genre (SAR for Option A; Motta-Roth Move 3 + praise-criticism pair for Option B).',
          'Uses zero copied/patchwritten abstract sentences and zero generic boilerplate ("this article is very useful").',
          'Matches target genre tense and voice conventions cleanly (analytical present + prospective project reflection for SAR; present + hedged evaluative stance for Critical Review).',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Evaluative SAR Annotated Bibliography Entry (Donker et al., 2022)',
            text: 'Donker, S. C. M., Vorstenbosch, M. A. T. M., Gerhardus, M. J. T., & Thijssen, D. H. J. (2022). Retrieval practice and spaced learning: Preventing loss of knowledge in Dutch medical sciences students in an ecologically valid setting. BMC Medical Education, 22, Article 65. https://doi.org/10.1186/s12909-021-03075-y\n\nThis retrospective observational cohort study examines whether embedding cumulative retrieval practice questions (RPQs) into 14 spaced Dutch medical exams (3,734 graded items) sustains prior knowledge without degrading psychometric discrimination. RPQs yielded a modest 2-percentage-point advantage in correct scores (59% vs. 57%, P = 0.035) alongside slightly lower item-total correlations (RiT 0.20 vs. 0.22). While its 4.5-year authentic exam corpus strengthens ecological validity, the lack of a non-RPQ control group and formula-scoring shifts in blank and incorrect responses prevent isolating pure retrieval gains from curricular reactivation. In my thesis proposal on cumulative assessment, this study will anchor my methodological rationale for pairing number-right scoring with a matched non-cumulative control cohort.',
            whyItWorks: 'Executes all three Purdue OWL SAR moves cleanly in tight prose (Summarize -> Assess -> Concrete Project Reflect), avoids pasting the abstract, and specifies exactly how the paper shapes the writer\'s own design.',
          },
          {
            label: 'Approach B: Critical Review Move 3 Paragraph (Flores & Woodard, 2023)',
            text: 'The centerpiece of Flores and Woodard\'s (2023) intervention lies in Section 4, where they confront three formidable rival explanations of why we hold inquirers accountable for careless evidence-gathering. Their methodological rigor shines in how charitably they reconstruct evidentialist and moral-reductionist objections before arguing that neither explains our distinctively epistemic criticism of biased or lazy inquiry. While this conceptual precision convincingly unsettles the orthodoxy that epistemic norms govern only responses to evidence already possessed, the discussion leaves institutional and algorithmic inquiry environments relatively under-examined. Readers working in social epistemology or scientific methodology may wish the authors had specified more concrete threshold criteria separating culpable epistemic negligence from reasonable resource triage. Even so, their clear taxonomy establishes an indispensable baseline for debates linking zetetic norms to everyday investigative practice.',
            whyItWorks: 'Skips generic plot summary to focus squarely on Section 4 (Motta-Roth Move 3), balances explicit admiration with constructive scope critique via Hyland praise-criticism pairs, and maintains collegial analytical present tense.',
          },
        ],
      },
    },
  },

  {
    id: '15',
    partId: 'part-05',
    legacyIds: ['04.04'],
    title: 'Lab Reports, Technical Reports, Research Proposals & Conference Abstracts',
    jaTitle: '実験レポート・技術仕様書・研究計画書・学会要旨（アブストラクト）',
    subtitle: 'Master applied, specification, prospective, and ultra-compressed genres: Genres 5, 6, 7, and 11 across engineering, STEM, and humanities.',
    jaSubtitle: '実験レポート・技術報告書／仕様書・研究計画書・学会要旨（ジャンル5・6・7・11）の固有の規律と時制・法助動詞のルールを習得する。',
    guidingQuestion: 'How do executive-first technical reports, binding ISO specifications, prospective proposals, and 200-word conference abstracts invert or compress standard IMRaD?',
    jaGuidingQuestion: '結論先出しの技術報告書、拘束力のあるISO仕様書、未来志向の研究計画書、200語の学会要旨は、標準IMRaDをどのように反転または圧縮するのか。',
    estMinutes: 35,
    labKind: 'genre-blueprint',
    pillars: {
      what: 'Genres 5, 6, 7, and 11 govern operational, planning, and gatekeeping communication in STEM and academia: Laboratory Reports (pedagogical verification + error propagation), Technical Reports & Engineering Specifications (ANSI/NISO Z39.18 + ISO/IEC/IEEE 29148 binding normative grammar), Research Proposals (prospective feasibility plans), and Conference Abstracts (1:25 fractal compression across divergent disciplinary norms).',
      why: 'Importing the wrong conventions causes immediate rejection or operational risk: copying imperative lab-manual steps into a Lab Report signals mechanical compliance; using vague adjectives ("fast, reliable") or inconsistent modals ("will" instead of "shall") breaks legal/QA traceability in Engineering Specifications; omitting contingency plans sinks Research Proposals; and writing "results will be discussed" promissory notes triggers desk rejection at STEM conferences.',
      how: 'Apply Parkinson (2016/2017) quantitative random/systematic error analysis in Lab Reports; front-load an Executive Summary (ANSI/NISO Z39.18) and enforce strict ISO/IEC/IEEE 29148 normative modals (shall/should/may/will) in Technical Specs; pivot decisively from present gap to future methods/power/contingency in Research Proposals; and compress into Hyland\'s (2000) 5-move abstract tailored to biomedical CONSORT, CS benchmark, or humanities proposal expectations.',
      whenNot: 'Do not write binding "shall" contract clauses inside an exploratory academic research article, and do not submit a prospective "will examine" conference abstract to an empirical biomedical or CS conference where completed quantitative results are mandatory (prospective abstracts remain acceptable primarily in designated work-in-progress tracks or humanities conferences).',
    },
    jaSummary: '実務・計画・選抜を担う4ジャンル（5・6・7・11）はIMRaDとは異なる力学で動く。(5) 実験レポートは先行研究のギャップではなく理論検証と系統・偶然誤差の定量評価が核となる。(6) 技術報告書・仕様書はANSI/NISO Z39.18の結論先出し構造と、ISO/IEC/IEEE 29148の規範的法助動詞（shall＝必須要件、should＝推奨、may＝許容、will＝事実記述）を厳守する。(7) 研究計画書は現在（課題）・過去（予備データ）・未来（実施計画と代替案）の時制転換で実行可能性を証明する。(11) 学会要旨はHylandの5ムーブで150-300語に極限圧縮し、理系学会での「結果は当日発表」という空手形を根絶する。',
    sections: [
      {
        heading: '1. Genre 5 (Lab Reports) & Genre 6 (Technical Reports / Engineering Specs)',
        body: [
          'Laboratory reports appear superficially identical to IMRaD, yet Jean Parkinson (2016/2017, English for Specific Purposes 45:1-13; DOI: 10.1016/j.esp.2016.08.001) and Veerappan et al. (2022, F1000Research 11:163) showed three decisive structural shifts: the Introduction presents governing physical or chemical theory rather than carving an original CARS Move 2 research niche; Methods report executed actions in past tense rather than copying imperative lab-manual commands ("Measure 50 mL..."); and Discussion replaces literature debate with quantitative comparison against reference constants and explicit partitioning of random versus systematic error sources (banning lazy "human error" excuses).',
          'Technical reports and engineering specifications invert IMRaD\'s suspenseful "answer-at-the-end" progression into an executive-first modular reference system. Under ANSI/NISO Z39.18-2005 (R2010), technical reports place a standalone Executive Summary in Front Matter so managers and regulators grasp conclusions and prioritized recommendations before page 3, relegating schematics, BOMs, and test logs to Back Matter appendices.',
          'Engineering requirements specifications follow ISO/IEC/IEEE 29148:2018, enforcing atomic, unique-ID, verifiable requirements governed by strict normative modal verbs: "shall" designates a legally or technically binding mandatory requirement ("The bridge-monitoring gateway shall log triaxial acceleration at >= 100 Hz with latency <= 250 ms"); "should" signals a non-binding recommendation; "may" indicates a permissible option; and "will" states an external fact or expected behavior rather than a binding requirement on the system. Fuzzy marketing modifiers ("quickly", "user-friendly", "robust") without numeric tolerances fail verification audits immediately.',
        ],
        keyTakeaway: 'Lab reports validate known theory through quantitative error propagation; technical reports lead with executive decisions; engineering specs encode atomic, numeric, verifiable "shall" contracts.',
      },
      {
        heading: '2. Genre 7: Research Proposals (Thesis & Project Prospectuses)',
        body: [
          'Submitted to thesis committees or ethics/IRB boards, a research proposal is a prospective feasibility contract structured as "Introduction + Focused Literature -> Planned Methods -> Expected Outcomes, Contingency & Timeline." Because primary data have not yet been collected, IMRaD\'s retrospective Results and Discussion are replaced by a defensible execution plan.',
          'Strong proposals execute a crisp tense pivot: present and present perfect establish the disciplinary gap; simple past reports any completed pilot or feasibility tests; decisive future forms ("Mixed-effects models will estimate...", "We will recruit...") govern planned sampling, a priori statistical power (or purposive qualitative saturation), operationalized variables, ethics/data governance, and a realistic Gantt milestone timeline. Outcomes remain carefully hedged ("will test whether", "is expected to clarify") - never pre-claiming uncollected findings.',
          'The fastest way to fail a proposal defense is "black-box methodology" ("appropriate statistical tests will be conducted") or zero contingency planning. Always articulate concrete Plan B fallbacks for recruitment shortfalls, instrument noise, or falsified primary hypotheses.',
        ],
        keyTakeaway: 'Prove methodological realism, not rhetorical ambition: match every Research Question directly to an exact design, power/sampling plan, analytic model, timeline, and Plan B contingency.',
      },
      {
        heading: '3. Genre 11: Conference Abstracts Across Three Disciplinary Cultures',
        body: [
          'A conference abstract is a 1:25 fractal compression evaluated by overloaded reviewers scoring dozens of submissions in an evening. Ken Hyland (2000/2004) mapped five core moves: Introduction (1-2 sentences situating the problem), Purpose (explicit aim/RQ), Method (population/system and design), Product (concrete quantitative or analytical findings - the decisive persuasive move), and Conclusion (what changes).',
          'Disciplinary conventions diverge sharply. Biomedical and clinical meetings mandate structured headings (Background, Methods, Results, Conclusions, Trial Registration) benchmarked by CONSORT for Abstracts (Hopewell et al., 2008, PLOS Medicine 5(1):e20; DOI: 10.1371/journal.pmed.0050020), requiring primary effect sizes, 95% CIs, analyzed sample sizes, and harms. Computer science and engineering abstracts run 150-250 unstructured words front-loading the practical bottleneck, named artifact, and quantitative gains over baselines (compare Matarazzo et al., 2022 and Touvron et al., 2023). Humanities and applied-linguistics conference proposals run 250-500 words and devote far more room to theoretical framing and argumentative stakes (Halleck & Connor, 2006, JEAP 5(1):70-86; DOI: 10.1016/j.jeap.2005.08.001).',
          'Across empirical STEM and medical conferences, avoid the two classic desk-rejection triggers: spending 60% of the word budget on textbook background, or submitting a "promissory note" ("Data are being analyzed and results will be discussed at the meeting").',
        ],
        keyTakeaway: 'Allocate at least half of an empirical conference abstract to concrete Methods and quantitative Product/Results; never waste scarce words on generic background or empty promissory notes.',
      },
    ],
    labData: {
      genres: [
        {
          id: 'lab-report',
          name: 'Genre 5: Laboratory Report',
          reader: 'Lab instructor, teaching assistant, or STEM course assessor auditing experimental execution and uncertainty reasoning.',
          purpose: 'Demonstrate accurate protocol execution, data reduction, comparison against governing theory, and quantitative error propagation.',
          moves: [
            { name: 'Title & Quantitative Abstract', role: 'Identify system, technique, measured numerical value with uncertainty/SI units, and agreement with theory.' },
            { name: 'Introduction / Governing Theory', role: 'Present the physical/chemical law, equations, and experimental objectives (without an original CARS literature gap).' },
            { name: 'Apparatus & Executed Procedure', role: 'Document exact instruments, tolerances, and steps actually performed in past tense.' },
            { name: 'Results, Data Reduction & Error Analysis', role: 'Present properly scaled plots/error bars, compare against reference constants, and quantify random vs. systematic error.' },
          ],
          linguistics: 'Past tense (passive or active "we" per rubric) for executed actions; present tense for invariant physical laws and figure pointers; strict SI units, significant figures, and uncertainty intervals (+/-).',
          failureMode: 'Copying lab-manual instructions in imperative mood, blaming discrepancies on vague "human error", or omitting error bars and units.',
          deltaFromImrad: 'Mimics IMRaD externally but swaps original CARS literature gaps for textbook theory, centers Discussion on theoretical agreement and error propagation, and appends raw calculations.',
        },
        {
          id: 'technical-spec',
          name: 'Genre 6: Technical Report & Engineering Specification',
          reader: 'Engineering leads, product architects, QA verification teams, clients, and regulatory auditors making build or compliance decisions.',
          purpose: 'Document actionable engineering trade-offs/test outcomes (ANSI/NISO Z39.18) or define binding, verifiable system criteria (ISO/IEC/IEEE 29148).',
          moves: [
            { name: 'Front Matter & Executive Summary', role: 'Deliver document control, version history, and a standalone 1-2 page decision digest upfront.' },
            { name: 'Scope, Context & Architecture', role: 'Define operational boundaries, applicable standards, and system interfaces.' },
            { name: 'Atomic Numbered Requirements / Findings', role: 'State unique-ID, quantifiable, verifiable criteria ("shall") or structured trade-off evaluations.' },
            { name: 'Verification & Compliance Matrix', role: 'Map each Requirement ID to Inspection, Analysis, Demonstration, or Test plus appendices.' },
          ],
          linguistics: 'Strict ISO/IEC/IEEE 29148 normative modals: shall (mandatory), should (recommended), may (permissible), will (fact/external future). Decimal headings (3.2.1); zero vague adjectives without numeric tolerances.',
          failureMode: 'Burying conclusions at page 45, writing unverifiable marketing adjectives ("fast and reliable"), cramming multiple behaviors into one requirement ID, or mixing shall/must/will randomly.',
          deltaFromImrad: 'Inverts IMRaD into an executive-first modular reference manual; specifications eliminate literature reviews, hypotheses, and Discussion in favor of verifiable design contracts.',
        },
        {
          id: 'research-proposal',
          name: 'Genre 7: Research Proposal (Thesis / Project Prospectus)',
          reader: 'Thesis/dissertation committee, faculty supervisors, and IRB/ethics review boards certifying originality and feasibility.',
          purpose: 'Persuade gatekeepers that a planned study addresses a tractable gap and can be executed rigorously within time and resource limits.',
          moves: [
            { name: 'Problem Statement & RQs / Hypotheses', role: 'Execute CARS Moves 1-3 culminating in specific, testable RQs or hypotheses.' },
            { name: 'Focused Literature & Conceptual Lens', role: 'Synthesize only the scholarship needed to justify constructs, variables, and design.' },
            { name: 'Prospective Methodology & Power', role: 'Detail sampling, a priori power/saturation, instruments, analytic models, ethics/IRB, and pilot data.' },
            { name: 'Expected Outcomes, Contingency & Timeline', role: 'Specify Plan B fallbacks for null or recruitment risks plus quarter-by-quarter Gantt milestones.' },
          ],
          linguistics: 'Clean tense pivot: present/present perfect for gaps, past for pilot studies, decisive future ("will recruit", "will fit") for planned methods, and hedged prospective phrasing for anticipated findings.',
          failureMode: 'Over-scoped "boil-the-ocean" aims, "black-box" statistical placeholders, missing contingency plans, or bloated unfocused literature summaries.',
          deltaFromImrad: 'Truncated prospective "IM + Planned Execution" architecture replacing retrospective Results and Discussion with feasibility proof, risk mitigation, and timeline.',
        },
        {
          id: 'conference-abstract',
          name: 'Genre 11: Conference Abstract (Biomedical / CS / Humanities)',
          reader: 'Time-pressed program committee reviewers screening 30-100 submissions plus attendees choosing parallel talks or posters.',
          purpose: 'Demonstrate novelty, methodological credibility, and concrete findings within an unforgiving 150-300 word limit (up to 500 in humanities).',
          moves: [
            { name: 'Introduction (1-2 sentences)', role: 'Establish urgency or practical bottleneck immediately without textbook background.' },
            { name: 'Purpose', role: 'State the exact objective, system contribution, or thesis.' },
            { name: 'Method', role: 'Specify study design, sample/dataset, or analytical framework concisely.' },
            { name: 'Product (Findings) & Conclusion', role: 'Deliver concrete quantitative magnitudes/baselines (or core thesis payoff) and disciplinary takeaway.' },
          ],
          linguistics: 'Maximum lexical density; present tense for framing/contributions, simple past for completed empirical results; future tense restricted to designated humanities/WIP tracks; citations omitted.',
          failureMode: '"Promissory note" abstracts ("results will be presented"), oversized background, missing baseline numbers or sample sizes, or exceeding strict character caps.',
          deltaFromImrad: 'Fractal 1:25 compression of IMRaD (or standalone argument miniature in humanities) stripping away literature citations, tables, and secondary caveats so Product carries maximum weight.',
        },
      ],
    },
    paperIds: ['matarazzo-2022', 'touvron-2023'],
    languageFunctionIds: ['fn-04', 'fn-05', 'fn-07'],
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Audit a Defective Engineering Requirement Against ISO/IEC/IEEE 29148',
        prompt: 'Inspect the simulated bridge-monitoring software requirement below and identify the diagnosis that captures all of its specification defects.',
        jaPrompt: '以下の模擬ソフトウェア要件定義文をISO/IEC/IEEE 29148の基準で監査し、すべての欠陥を正確に捉えた診断を選びなさい。',
        passage: '[Simulated Specification Draft] "REQ-04: The crowdsourced bridge-monitoring pipeline will quickly and reliably clean noisy smartphone accelerometer trips and should automatically alert municipal engineers whenever modal frequencies look abnormal."',
        options: [
          {
            label: 'It uses active voice instead of past passive voice.',
            flawType: 'Voice misconception',
            rationale: 'ISO/IEC/IEEE 29148 actively encourages crisp active subject-verb-object statements in present/normative form; past passive is wrong for binding requirements.',
          },
          {
            label: 'It violates atomic structure (two distinct functions combined), misuses normative modals ("will" and "should" instead of binding "shall"), and relies on unverifiable fuzzy terms ("quickly", "reliably", "look abnormal") lacking numeric tolerances.',
            flawType: 'Non-Verifiable Compound Requirement',
            rationale: 'Correct! Under ISO/IEC/IEEE 29148, each requirement must be atomic (split data processing and alerting into separate IDs), use "shall" for mandatory compliance, and specify numeric, testable thresholds (e.g., latency <= X s, uptime >= 99.5%, frequency drift >= 5%).',
          },
          {
            label: 'It fails to include a literature review citation for bridge monitoring.',
            flawType: 'Genre confusion',
            rationale: 'Engineering requirements specifications do not include literature review citations inside functional requirement clauses.',
          },
          {
            label: 'It omits a qualitative Discussion paragraph interpreting why vibrations occurred.',
            flawType: 'IMRaD transfer error',
            rationale: 'Specifications define verifiable design criteria and verification matrices, not IMRaD Discussions.',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Compress Verified Field Data into a Publication-Grade Conference Abstract',
        prompt: 'Using the verified study details from Matarazzo et al. (2022) and the clearly labeled simulated engineering conference parameters below, draft a crisp 150-185 word conference abstract following Hyland\'s 5-move architecture (Introduction -> Purpose -> Method -> Product -> Conclusion) with zero promissory notes and concrete operational precision.',
        jaPrompt: 'Matarazzo et al. (2022) の検証済み情報と下記の模擬学会用パラメータを用い、Hylandの5ムーブ（導入・目的・方法・成果・結論）に従う150-185語の学会要旨を作成しなさい。空手形表現は厳禁。',
        sourceMaterial: '[Verified Context & Definitions from Matarazzo et al., 2022, Communications Engineering 1(1):29, DOI: 10.1038/s44172-022-00025-4, CC BY 4.0]\n- Practical problem: Monitoring bridge structural health traditionally relies on expensive specialized sensor networks; prior optimism about ubiquitous mobile sensors struggled to achieve sufficient field precision.\n- Objective: Determine critical bridge physical properties (modal frequencies) accurately using everyday smartphone vehicle trip data.\n- Data taxonomy: Controlled data (analysts control all 7 controllability dimensions), Uncontrolled data (0 of 7 dimensions, e.g., rideshare Uber trips / highway vehicles), Partially controlled data.\n- Real bridges tested: Two real bridges (including Golden Gate Bridge field trips and an Italian highway bridge).\n[Clearly Labeled Simulated Instructional Conference Metrics for Drill Only]\n- Simulated accuracy summary for writing practice: Estimated first-mode fundamental frequency within 1.2% of fixed-sensor reference benchmarks across 102 controlled trips and within 2.4% using 72 uncontrolled rideshare trips, reducing per-bridge instrumentation cost by an estimated 90% relative to wired arrays.',
        targetWords: '150-185 words',
        criteria: [
          'Executes all 5 Hyland moves cleanly (Problem/Bottleneck -> Purpose -> Method -> Concrete Product -> Practical Takeaway).',
          'Devotes at least half of the word count to Method and quantitative Product rather than generic background.',
          'Uses simple past for completed evaluations and present tense for enduring claims/contributions, with zero "will be discussed" promissory phrasing.',
          'Accurately reflects the Controlled vs. Uncontrolled operational taxonomy without fabricating claims beyond the supplied source notes.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Unstructured Engineering / CS Conference Abstract (Single Dense Paragraph)',
            text: 'Continuous structural health monitoring of aging bridges remains constrained by the installation and maintenance costs of dedicated wired sensor networks. Although ubiquitous smartphone accelerometers have long been proposed as low-cost alternatives, extracting reliable modal properties from noisy real-world traffic has remained an open field challenge. Here we evaluate whether everyday vehicle-mounted smartphone trips can accurately identify fundamental modal frequencies across two operating bridges. Following a seven-dimension controllability taxonomy separating controlled researcher drives from uncontrolled rideshare and highway traffic, we aggregated crowdsourced triaxial vibration signals to recover spectral peaks without bridge-mounted hardware. In this instructional benchmark dataset, frequency estimates matched fixed-sensor references within 1.2% across 102 controlled trips and within 2.4% across 72 uncontrolled rideshare trips, lowering per-bridge monitoring cost by an estimated 90% compared with permanent sensor arrays. These results indicate that scalable, crowdsourced mobile sensing can extend routine structural frequency tracking to bridge inventories currently left unmonitored.',
            whyItWorks: 'Front-loads the engineering cost/precision bottleneck in 2 sentences, specifies the operational taxonomy cleanly, anchors the Product move in explicit baseline-compared tolerances, and closes on practical impact.',
          },
          {
            label: 'Approach B: Structured Applied-Science Conference Abstract (4 Explicit Headings)',
            text: 'Background: Conventional bridge health monitoring depends on costly specialized sensor arrays, limiting network-wide deployment. While mobile crowdsensing offers ubiquitous spatial coverage, noisy uncontrolled driving conditions have historically prevented field-grade modal frequency estimation.\nObjective: To determine whether smartphone accelerometer data collected during routine vehicle crossings accurately recover fundamental modal frequencies of operating bridges.\nMethods: Vibration records from two real bridges were partitioned along seven controllability dimensions into controlled drives (n = 102 in this simulated benchmark) and uncontrolled rideshare trips (n = 72), then spectrally aggregated and benchmarked against fixed-sensor reference frequencies.\nResults: Smartphone-derived first-mode frequencies agreed with fixed-sensor benchmarks within 1.2% for controlled drives and within 2.4% for uncontrolled rideshare crossings, at an estimated 90% lower per-bridge instrumentation cost than wired installations.\nConclusions: Crowdsourced smartphone telemetry achieves field-relevant modal frequency accuracy even under uncontrolled traffic, supporting scalable screening across uninstrumented infrastructure.',
            whyItWorks: 'Demonstrates how identical technical evidence adapts cleanly into a scannable structured format for civil-infrastructure or applied-epidemiology meetings, preserving crisp tense shifts across every heading.',
          },
        ],
      },
    },
  },

  {
    id: '16',
    partId: 'part-05',
    legacyIds: ['04.05'],
    title: 'Review Articles, Systematic Reviews, Theses, Grants & Research Statements',
    jaTitle: '総説・系統的レビュー・学位論文・研究費申請書・リサーチステートメント',
    subtitle: 'Navigate capstone and career-defining genres (Genres 8-10 and 12-14): integrative reviews, PRISMA 2020 syntheses, theses, competitive grants, and faculty statements.',
    jaSubtitle: '総説・PRISMA 2020系統的レビュー・学位論文（モノグラフ／論文集型）・競争的資金申請書（NIH/NSF/ERC/JSPS）・リサーチステートメントの構造を攻略する。',
    guidingQuestion: 'How do major review articles, PRISMA 2020 systematic syntheses, doctoral theses, funding proposals, and research statements transform scholarship into theoretical leadership and investment cases?',
    jaGuidingQuestion: '総説・系統的レビュー・博士論文・研究費申請書・リサーチステートメントは、研究成果をいかに理論的リーダーシップや投資判断の説得材料へと昇華させるのか。',
    estMinutes: 40,
    labKind: 'genre-blueprint',
    pillars: {
      what: 'Capstone research genres extend far beyond a single empirical paper: Empirical Variants (Lin & Evans, 2012), Conceptual/Integrative/State-of-the-Art Reviews (Torraco; Barry et al.; Jaakkola), Meta-IMRaD Systematic Reviews (PRISMA 2020; RoB 2; GRADE), Master\'s/Doctoral Theses (Paltridge 2002 four architectures), Competitive Grants (NIH, NSF, ERC, JSPS KAKENHI), and Career Statements (Graduate SOPs and Faculty Research Statements).',
      why: 'Career transitions - publishing high-impact reviews, defending a dissertation, winning R01/NSF/ERC/KAKENHI grants, or securing a PhD/faculty position - hinge on recognizing each genre\'s exact gatekeeping rubric. Treating a conceptual review like an encyclopedia, writing interdependent "domino" grant aims, or submitting a prose CV as a Faculty Research Statement leads straight to rejection.',
      how: 'Select the right review engine (Jaakkola\'s four conceptual designs vs. PRISMA 2020 27-item protocol); unify manuscript-based theses with an explicit General Introduction and cross-paper Synthesis Discussion; front-load persuasive grant architecture tailored to each funder (NIH 1-page Specific Aims with non-interdependent aims; NSF Intellectual Merit + budgeted Broader Impacts; ERC 5p Part I / 7p Part II; JSPS schematic clarity); and build Research Statements around a 5-10 year independent identity rather than past job lists.',
      whenNot: 'Do not write a broad narrative/conceptual review when a clinical guideline panel needs an exhaustive, pre-registered PRISMA 2020 systematic review; conversely, do not force PICO meta-analysis onto nascent interdisciplinary concepts better served by a typology or scoping map. Never copy one agency\'s grant framing verbatim into another (e.g., ERC evaluates Scientific Excellence exclusively without an NSF Broader Impacts score box).',
    },
    jaSummary: '研究者キャリアの節目となる上位ジャンル群（8〜10、12〜14）を横断整理する。Lin & Evans (2012) の実証論文変種に続き、Jaakkola (2020) の4つの概念論文設計と、PRISMA 2020（27項目・PICO・RoB 2・GRADE）に基づく系統的レビューを対比する。さらにPaltridge (2002) の学位論文4構造（特に論文集型「ステープル論文」での統合と一人称切替）、4大助成機関（NIH Specific Aims・NSF知的価値と社会的波及効果・ERC Part I/II・JSPS科研費）の審査基準、大学院SOPと教員公募リサーチステートメントの決定的な違いを解説する。',
    sections: [
      {
        heading: '1. Genres 8, 9 & 10: Empirical Variants, Conceptual Reviews & PRISMA 2020 Syntheses',
        body: [
          'Even empirical research manuscripts (Genre 8) are not monolithic: Ling Lin and Stephen Evans (2012, English for Specific Purposes 31(3):150-160; DOI: 10.1016/j.esp.2011.10.002) analyzed 433 articles across 39 disciplines and proved that strict four-section IMRD is outnumbered by disciplined structural variants including ILM[RD]C (dedicated Literature Review chapter in social sciences/management), IM[RD]C (merged Results and Discussion in chemistry/CS/qualitative work), and IRDaM (Methods placed at the end in Nature, PLOS Biology, and Nature Human Behaviour, as in Penner et al., 2023).',
          'High-impact Review Articles (Genre 9) deliver theoretical leadership rather than encyclopedic summaries. State-of-the-Art (SotA) reviews chart historical turning points and paradigm shifts (Barry, Merkebu, & Varpio, 2022; DOI: 10.4300/jgme-d-22-00705.1); Integrative Reviews bridge fragmented domains to create new frameworks (Torraco, 2005, 2016; Snyder, 2019); and Conceptual Papers follow one of four formal archetypes defined by Elina Jaakkola (2020, AMS Review 10:18-26; DOI: 10.1007/s13162-020-00161-0): Theory Synthesis, Theory Adaptation, Typology, or Model with testable propositions.',
          'Systematic Reviews and Meta-Analyses (Genre 10) represent "Meta-IMRaD" where published empirical studies replace individual participants as the unit of observation. Governed globally by PRISMA 2020 (Page et al., 2021, BMJ 372:n71; DOI: 10.1136/bmj.n71; PMCID: PMC8005924, CC BY 4.0 - "The PRISMA 2020 statement replaces the 2009 statement and includes new reporting guidance that reflects advances in methods to identify, select, appraise, and synthesise studies..."), rigorous syntheses combine prospective PROSPERO/OSF registration, PICO/PECO/SPIDER eligibility, full reproducible Boolean database queries, independent dual screening, RoB 2 or ROBINS-I bias appraisal, heterogeneity quantification (I-squared) or SWiM synthesis when pooling is invalid, and GRADE certainty language ("moderate-certainty evidence indicates...").',
        ],
        keyTakeaway: 'Integrative and conceptual reviews earn publication through novel taxonomies or models (Jaakkola, 2020); systematic reviews earn clinical authority through exhaustive PRISMA 2020 reproducibility, bias appraisal, and GRADE calibration.',
      },
      {
        heading: '2. Genre 12: Master\'s Theses & Doctoral Dissertations (Paltridge 2002)',
        body: [
          'Brian Paltridge (2002, English for Specific Purposes 21(2):125-143; DOI: 10.1016/s0889-4906(00)00025-9) refuted the myth of one universal thesis structure by documenting four distinct empirical architectures: (1) Traditional Simple (expanded single-study IMRaD), (2) Traditional Complex (multi-study volume with dedicated Study 1-3 IMRaD chapters), (3) Topic-Based Monograph (standard in humanities, history, philosophy, and law), and (4) Compilation of Research Articles ("manuscript-based" or "staple thesis" / Nordic kappa model) binding 3-5 published or publishable journal papers between an overarching General Introduction and a cross-paper General Synthesis Discussion.',
          'Because theses run 15,000-100,000+ words and are examined by external specialists probing independent mastery, they require explicit macro-metadiscourse linking chapters ("Having established X in Chapter 3, Chapter 4 tests...") and Bunton\'s (2005; DOI: 10.1016/j.jeap.2005.03.004) four-move thesis Conclusion (overarching purpose -> consolidated multi-chapter contribution -> global limitations -> future research program).',
          'In compilation theses, avoid the "un-stapled staple thesis" defect: never glue three loosely related manuscripts together with a thin five-page wrapper. Use the framing umbrella chapters to articulate the unifying doctoral red thread, declare your exact CRediT roles across co-authored papers, shift smoothly from collaborative "we" (inside paper chapters) to singular "I" (in framing chapters), and verify publisher repository permissions before depositing.',
        ],
        keyTakeaway: 'Choose your thesis topology early with your committee; in a manuscript-compilation thesis, the General Introduction and Synthesis Discussion carry the burden of proving a unified doctoral contribution.',
      },
      {
        heading: '3. Genres 13 & 14: Competitive Grant Proposals & Career Research Statements',
        body: [
          'Grant proposals (Genre 13) are forward-looking investment pitches read by multidisciplinary panels where 1-2 narrow specialists sit alongside 8-20 busy adjacent-field generalists (Connor & Mauranen, 1999; DOI: 10.1016/s0889-4906(97)00026-4). Master each global funder\'s architecture: NIH R01/R21 centers on the 1-page Specific Aims (Paragraph 1 hook + critical barrier; Paragraph 2 long-term goal, objective, central hypothesis, rationale; Paragraph 3 typically 3 hypothesis-driven, non-interdependent aims avoiding "domino-effect" failure where Aim 2 collapses if Aim 1 goes null; Paragraph 4 impact payoff), followed by Significance, Innovation, Approach, and Potential Pitfalls & Alternative Approaches. NSF (PAPPG NSF 24-1) requires a 1-page Project Summary with separate Overview, Intellectual Merit, and substantive, budgeted Broader Impacts sections. ERC (2026/2027 Work Programme) evaluates Scientific Excellence exclusively across a 5-page Step-1 Part I vision and a 7-page Step-2 Part II execution plan (10 pages for Synergy). JSPS KAKENHI prizes immediate visual-verbal scannability: a crisp 1-glance conceptual schematic tying scientific originality to concrete milestones and PI readiness.',
          'Research Statements and Academic Statements of Purpose (Genre 14) construct a biographical-strategic trajectory rather than reporting one experiment. Graduate SOPs (1-2 pages; Samraj & Monk, 2008; Ding, 2007) skip childhood cliches to open with a sharp disciplinary question, analyze 1-3 research projects emphasizing personal intellectual ownership (not a prose CV), outline graduate questions, and justify substantive alignment with 2-3 named faculty members.',
          'Faculty Research Statements (2-5 pages; MIT Communication Lab, Cornell Graduate School, UCSF OCPD) open with a 0.5-page executive "branding vision" scoped neither too broadly ("I study AI") nor too narrowly ("I tuned package X"), summarize past breakthroughs in 30-40% of space to prove independence from PhD/postdoc advisors, and dedicate 50-60% to a fundable 5-10 year independent lab program naming target mechanisms (NIH R01/R35, NSF CAREER, ERC Starting, JSPS KAKENHI) and institutional synergies.',
        ],
        keyTakeaway: 'Grants win on clear gaps, compelling preliminary proof, non-interdependent aims, and explicit pitfalls/alternatives; faculty research statements win by projecting an independent 5-10 year fundable program.',
      },
    ],
    labData: {
      genres: [
        {
          id: 'empirical-variants',
          name: 'Genre 8: Empirical Research Manuscript (IMRaD & Lin-Evans Variants)',
          reader: 'Journal editors, peer reviewers, and specialist citing researchers auditing novelty and reproducibility.',
          purpose: 'Report novel empirical evidence that resolves a clearly defined disciplinary gap with bounded, reproducible conclusions.',
          moves: [
            { name: 'Introduction (CARS Moves 1-3)', role: 'Establish territory, carve a collegial niche, and announce study aims/design.' },
            { name: 'Methods (Reproducible Pipeline)', role: 'Specify population/materials, operational definitions, controls, ethics, and exact analytic tools.' },
            { name: 'Results (Storyline Evidence)', role: 'Present primary and secondary outcomes with effect sizes, CIs, exact p-values, and anomalies.' },
            { name: 'Discussion & Conclusion', role: 'Answer RQ immediately, synthesize literature, dissect limitations, and bound implications.' },
          ],
          linguistics: 'Functional tense shifting: present for consensus and figure pointers, present perfect for field trends, simple past for completed methods/results, hedged modals in Discussion; active "we" widely standard.',
          failureMode: 'Disconnect between Intro promises and Discussion answers, HARKing, narrating raw table cells, or overclaiming causation from observational data.',
          deltaFromImrad: 'Serves as the baseline, yet Lin & Evans (2012) show discipline-specific topologies (ILM[RD]C, IM[RD]C, IRDaM) often outnumber rigid four-section IMRD.',
        },
        {
          id: 'conceptual-review',
          name: 'Genre 9: Review Articles (State-of-the-Art / Integrative / Conceptual)',
          reader: 'Broad disciplinary researchers, PhD students, and theorists seeking conceptual synthesis and paradigm direction.',
          purpose: 'Reconceptualize fragmented literatures into a unifying taxonomy, historical turning-point map, or formal theoretical model (Torraco; Jaakkola 2020).',
          moves: [
            { name: 'Problemization & Lens Declaration', role: 'Justify why reconceptualization is urgently needed and specify SotA, Integrative, or Conceptual design.' },
            { name: 'Scope & Selection Transparency', role: 'Explain corpus boundaries, historical era cutoffs, or domain vs. method theories.' },
            { name: 'Analytical Synthesis & Visual Artifact', role: 'Organize by conceptual dimensions culminating in a typology, process model, or testable propositions (P1, P2).' },
            { name: 'Agenda-Setting Conclusion', role: 'Translate the new conceptual architecture into falsifiable empirical priorities.' },
          ],
          linguistics: 'Macro-analytical present tense for proposed frameworks and constructs, balanced with past/present perfect for intellectual genealogy; clear conceptual nouns anchored by tables/diagrams.',
          failureMode: 'Descriptive "encyclopedia syndrome" compiling 200 summaries without value-added reconceptualization, or vague boxes-and-arrows diagrams lacking testable propositions.',
          deltaFromImrad: 'Replaces empirical Methods and Results with conceptual design architecture: logical explanatory power over prior contradictions substitutes for new laboratory data.',
        },
        {
          id: 'systematic-review',
          name: 'Genre 10: Systematic Review & Meta-Analysis (PRISMA 2020)',
          reader: 'Clinical guideline panels, policymakers, clinicians, and researchers demanding bias-minimized evidence synthesis.',
          purpose: 'Exhaustively retrieve, critically appraise, and quantitatively or structurally synthesize all eligible empirical studies answering a tightly bounded question.',
          moves: [
            { name: 'PICO / PECO / SPIDER Framing', role: 'Define unambiguous eligibility criteria aligned with a pre-registered PROSPERO/OSF protocol.' },
            { name: 'Reproducible Search & Bias Appraisal', role: 'Report full Boolean strings, dual independent screening, RoB 2 / ROBINS-I scoring, and pooling/SWiM models.' },
            { name: 'PRISMA Flow & Quantitative Results', role: 'Present PRISMA 2020 attrition diagram, RoB plots, forest/funnel plots (I-squared, 95% CIs), and GRADE tables.' },
            { name: 'Certainty-Weighted Discussion', role: 'Interpret pooled findings weighted explicitly by risk of bias, heterogeneity, and review limitations.' },
          ],
          linguistics: 'Checklist-traceable technical past tense for protocol execution; exact study ratios ("43/63 experiments") replacing vague quantifiers ("many studies"); strict GRADE certainty phrasing.',
          failureMode: 'Single-database searches, single-reviewer screening/appraisal, pooling incompatible outcomes with extreme I-squared, vote-counting by p < 0.05, or skipping pre-registration.',
          deltaFromImrad: '"Meta-IMRaD": retains all four IMRaD headings strictly, yet published primary studies replace human/lab specimens as the unit of observation.',
        },
        {
          id: 'thesis-dissertation',
          name: 'Genre 12: Master\'s Thesis & Doctoral Dissertation',
          reader: 'Examining committee, external examiners, and permanent institutional repository assessing independent research mastery.',
          purpose: 'Certify methodological rigor and an original, substantial contribution to disciplinary knowledge (15,000-100,000+ words).',
          moves: [
            { name: 'Macro-Architecture Selection', role: 'Follow Paltridge (2002): Traditional Simple, Traditional Complex, Topic-Based Monograph, or Compilation/Staple Thesis.' },
            { name: 'Umbrella Framing & Red Thread', role: 'Establish overarching research program, exhaustive literature positioning, and explicit CRediT roles.' },
            { name: 'Analytical / Empirical Chapters', role: 'Deliver deeply documented studies, methodological justifications, and appendices journals cut for space.' },
            { name: 'Synthesis Conclusion (Bunton 2005)', role: 'Integrate cross-chapter contributions, global limitations, and long-term research trajectories.' },
          ],
          linguistics: 'Rich macro-metadiscourse signposting across chapters; intentional voice transition from collaborative "we" (co-authored chapters) to singular "I" (umbrella framing chapters).',
          failureMode: '"Un-stapled staple thesis" pasting unrelated articles without synthesis, bloated 80-page uncritical literature reviews, or neglecting publisher repository rights.',
          deltaFromImrad: 'Expands IMRaD via pedagogical exhaustiveness, recursive multi-study chapters inside an umbrella shell, and proactive defense against anticipated examiner objections.',
        },
        {
          id: 'grant-proposal',
          name: 'Genre 13: Grant Proposal (NIH / NSF / ERC / JSPS KAKENHI)',
          reader: 'Interdisciplinary review panels combining 1-2 close sub-specialists with 8-20 busy adjacent-field generalists and program officers.',
          purpose: 'Persuade funding agencies to invest capital in high-impact, original, and demonstrably feasible future research.',
          moves: [
            { name: 'Front-Loaded Pitch (1-5 Pages)', role: 'NIH 1-page Specific Aims, NSF Overview/Merit/Impacts, ERC Part I (5p), or JSPS visual schematic.' },
            { name: 'Preliminary Proof of Concept', role: 'Provide compelling pilot data proving technical capability and hypothesis plausibility.' },
            { name: 'Independent Aims & Rigorous Approach', role: 'Design non-interdependent aims ("B or non-B" branching) with power, rigor, and milestones.' },
            { name: 'Pitfalls, Alternatives & Budget', role: 'Preempt reviewer skepticism with explicit contingency plans and aligned resource justification.' },
          ],
          linguistics: 'High visual scannability (bold lead-ins, schematic figures, white space); present for urgent gaps, past for preliminary proof, decisive future ("We will determine...") for proposed aims; zero jargon walls.',
          failureMode: 'Interdependent "domino-effect" aims, descriptive fishing expeditions lacking mechanistic hypotheses, omitting pitfalls/alternatives, or treating NSF Broader Impacts as generic boilerplate.',
          deltaFromImrad: 'Inverts IMRaD from retrospective proof into a forward-looking investment prospectus swapping final Results/Discussion for Preliminary Data, Prospective Aims, Contingencies, and Budget.',
        },
        {
          id: 'research-statement',
          name: 'Genre 14: Research Statement & Academic Statement of Purpose',
          reader: 'Graduate admissions committees (SOP) or cross-specialty faculty search committees, chairs, and deans (Faculty Research Statement).',
          purpose: 'Articulate a cohesive scholarly identity, independent intellectual trajectory, and specific institutional synergy.',
          moves: [
            { name: 'Focused Vision / Branding Statement', role: 'Open with a sharp disciplinary question (SOP) or appropriately scoped 0.5-page scholarly identity (Faculty RS).' },
            { name: 'Past Ownership & Independence (30-40%)', role: 'Synthesize thematic significance of key projects, distinguishing individual intellectual contributions from advisors.' },
            { name: 'Future Independent Program (50-60%)', role: 'Map graduate inquiry (SOP) or 2-3 fundable 5-10 year research thrusts with target grants (Faculty RS).' },
            { name: 'Institutional Fit & Lab Vision', role: 'Connect concretely to named faculty, core facilities, collaborators, and mentoring philosophy.' },
          ],
          linguistics: 'Confident first-person singular ("I designed...", "My group will pioneer..."); deliberate past -> present -> future tense spine accessible to adjacent-subfield committee members.',
          failureMode: '"Prose CV" listing jobs chronologically without an intellectual arc, childhood-inspiration cliches, sounding like an advisor\'s postdoc extension, or generic institutional flattery.',
          deltaFromImrad: 'A biographical-strategic career narrative uniting multiple past works and future grant-scale visions rather than reporting one empirical investigation.',
        },
      ],
    },
    paperIds: ['martinson-2023', 'penner-2023'],
    languageFunctionIds: ['fn-01', 'fn-03', 'fn-14'],
    practice: {
      diagnostic: {
        kind: 'choice',
        title: 'Diagnose a Fatal Architectural Defect in an NIH-Style Specific Aims Draft',
        prompt: 'A postdoctoral researcher drafts three Specific Aims for an NIH R01 grant proposal: "Aim 1: Identify whether Enzyme X drives drug resistance in lung tumor cells. Aim 2: Develop a small-molecule inhibitor targeting Enzyme X identified in Aim 1. Aim 3: Test our Aim 2 inhibitor in mouse survival trials." Why will study-section reviewers immediately score this structure poorly?',
        jaPrompt: 'NIH R01研究費申請書のSpecific Aims案「Aim 1: 酵素Xが薬剤耐性を引き起こすか検証する。Aim 2: Aim 1で特定した酵素Xの阻害剤を開発する。Aim 3: Aim 2の阻害剤をマウス生存試験で検証する」が審査パネルで低評価を受ける構造的理由は何か。',
        options: [
          {
            label: 'It uses future-oriented action verbs instead of past-tense reporting.',
            rationale: 'Incorrect. Grant aims are prospective and appropriately frame planned actions in infinitive or future forms.',
          },
          {
            label: 'It commits the "domino-effect" (interdependent aims) error: if Aim 1 falsifies the role of Enzyme X or Aim 2 fails to yield a potent inhibitor, the entire remaining 5-year project collapses with no branching contingency.',
            rationale: 'Correct! Per NIAID Specific Aims guidance, aims must be conceptually unified yet operationally independent ("B or non-B" branching logic) and backed by preliminary proof plus Potential Pitfalls & Alternative Approaches.',
          },
          {
            label: 'NIH R01 grants prohibit having three Specific Aims.',
            rationale: 'Incorrect. Two to four Specific Aims (most commonly three) is standard for NIH R01 applications.',
          },
          {
            label: 'It omits an NSF Broader Impacts section inside the Specific Aims page.',
            rationale: 'Incorrect. Broader Impacts is a statutory NSF criterion, not an NIH Specific Aims requirement.',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Draft a High-Impact Grant Opening Pitch (NIH Specific Aims OR NSF Project Summary)',
        prompt: 'Using the clearly labeled simulated instructional research scenario below, draft a persuasive 130-170 word opening pitch styled EITHER as (Option A) Paragraphs 1-2 of an NIH Specific Aims page (Hook -> Critical Barrier -> Long-Term Goal -> Objective -> Central Hypothesis -> Rationale) OR (Option B) an NSF Project Summary Overview + Intellectual Merit / Broader Impacts bridge.',
        jaPrompt: '下記の模擬研究シナリオを用い、130-170語で (A) NIH Specific Aimsの第1-2段落（課題・障壁・長期目標・目的・中心仮説・意義）、または (B) NSF Project SummaryのOverviewと知的価値・社会的波及効果の架橋部のいずれかを執筆しなさい。',
        sourceMaterial: '[Simulated Instructional Research Scenario for Grant-Writing Practice]\n- Domain: Urban heat-island respiratory health in older adults.\n- Existing knowledge: Satellite land-surface temperature maps predict citywide heat waves, yet emergency-room respiratory spikes vary threefold across neighboring low-income blocks with similar satellite temperatures.\n- Critical barrier: Current heat-warning alerts ignore indoor building thermal retention and fine-scale PM2.5 infiltration inside uncooled public housing.\n- Preliminary pilot data (already completed by PI): A 90-day pilot in 45 apartments across two neighborhoods showed indoor nighttime heat index exceeded outdoor readings by 4.6 C (SD = 1.3 C) during stagnant air events and correlated with inhaler rescue use (r = 0.54).\n- Proposed objective & hypothesis: Deploy paired indoor-outdoor micro-sensors across 300 apartments over 3 summers to build and validate a block-level thermal-particulate risk model; central hypothesis is that nighttime indoor thermal retention amplifies PM2.5 respiratory triggers nonlinearly above 28 C.\n- Broader utility: Open-source alerting API co-designed with municipal housing authorities plus paid summer data-science internships for local community-college students.',
        targetWords: '130-170 words',
        criteria: [
          'Opens directly with the urgent societal/scientific problem accessible to adjacent-field panel generalists.',
          'Names the exact critical barrier to progress without attacking prior researchers.',
          'Integrates the completed preliminary pilot evidence (4.6 C indoor excess; r = 0.54) to establish feasibility before stating the prospective objective.',
          'Matches target agency architecture cleanly (NIH Long-Term Goal / Objective / Central Hypothesis / Rationale OR NSF Intellectual Merit + concrete Broader Impacts).',
        ],
        workedSolutions: [
          {
            label: 'Approach A: NIH-Style Specific Aims Opening (Paragraphs 1-2)',
            text: 'Extreme urban heat waves disproportionately drive acute respiratory hospitalizations among older adults, yet emergency-department surges vary threefold across adjacent low-income blocks sharing identical satellite surface temperatures. Existing municipal heat-warning systems rely almost exclusively on outdoor meteorological stations, overlooking indoor building thermal retention and fine-particulate (PM2.5) infiltration inside uncooled public housing. Bridging this exposure-measurement gap is a critical barrier to preventing heat-related respiratory morbidity.\n\nOur long-term goal is to enable precision indoor-environmental alerting for high-risk urban housing. The overall objective of this project is to quantify how nighttime building heat retention interacts with indoor PM2.5 to trigger acute respiratory events across 300 monitored apartments over three summers. Guided by our 90-day pilot showing indoor nighttime heat indices exceeding outdoor readings by 4.6 C (SD = 1.3 C) alongside elevated rescue-inhaler use (r = 0.54), our central hypothesis is that sustained indoor temperatures above 28 C nonlinearly amplify PM2.5-induced airway exacerbations. Validating this mechanism will supply housing authorities with actionable indoor exposure thresholds.',
            whyItWorks: 'Hits every canonical NIH Specific Aims beat in clean, scannable bold-ready prose, uses past tense for pilot proof and present/future purposefully, and remains intelligible to non-specialist study-section panelists.',
          },
          {
            label: 'Approach B: NSF-Style Project Summary Pitch (Overview + Merit & Broader Impacts)',
            text: 'Overview: Although satellite thermal imagery captures neighborhood-scale urban heat islands, emergency respiratory admissions among older residents differ threefold across nearby low-income blocks with comparable outdoor temperatures. This project addresses a foundational sensing and modeling gap: municipal alert frameworks omit indoor thermal lag and fine-particulate infiltration in uncooled multifamily housing. Building on a 90-day pilot across 45 apartments demonstrating 4.6 C higher nighttime indoor heat indices than outdoor stations (r = 0.54 with rescue-inhaler use), we will deploy paired indoor-outdoor sensor networks in 300 residences over three summers to test whether indoor heat above 28 C nonlinearly amplifies particulate respiratory risk.\n\nIntellectual Merit & Broader Impacts: Scientifically, this work establishes a coupled thermodynamic-epidemiological model linking building envelopes to micro-scale exposure heterogeneity. Societally, the team will co-develop an open-source early-warning API with municipal housing agencies and fund paid summer sensor-analytics internships for local community-college students, directly broadening STEM participation while protecting vulnerable residents.',
            whyItWorks: 'Maps transparently onto NSF\'s two statutory review criteria with concrete, budgeted Broader Impacts (open API co-design + paid community-college internships) rather than hollow boilerplate.',
          },
        ],
      },
    },
  },

  // ===========================================================================
  // PART VI: WRITING A RESEARCH PAPER (FULL MANUSCRIPT CRAFT)
  // ===========================================================================
  {
    id: '17',
    partId: 'part-06',
    legacyIds: ['05.01'],
    title: 'Contribution, Research Question, Story Arc & Manuscript Architecture',
    jaTitle: '核心的貢献・リサーチクエスチョン・ストーリー構造と論文アーキテクチャ',
    subtitle: 'Anchor every paper on one transferable idea, craft an OCAR/CCC narrative spine, and select the authentic manuscript architecture of your discipline.',
    jaSubtitle: '論文を1つの明確な核心的貢献に絞り込み、OCAR/CCCの論理的ストーリー構造と分野固有の論文アーキテクチャ（IMRaD以外を含む6類型）を設計する。',
    guidingQuestion: 'Why does drafting around a single transferable contribution and choosing the right disciplinary macro-architecture matter before writing prose?',
    jaGuidingQuestion: '本文を書き始める前に「1つの明確な貢献」を定め、分野固有の全体構造（IMRaD／IRDaM／CS型／数学型／人文学型／経済学型）を選択することがなぜ決定的なのか。',
    estMinutes: 35,
    labKind: 'manuscript-xray',
    pillars: {
      what: 'Manuscript architecture is the macro-level rhetorical contract uniting a single transferable scholarly contribution, a falsifiable Research Question (RQ), an evidence-driven story arc (Joshua Schimel\'s OCAR/ABDC; Mensh & Kording\'s CCC), and a disciplinary section topology (IMRaD, IRDaM, CS Architecture-Evaluation, Math Definition-Theorem-Proof, Humanities Thesis-Objection-Reply, or Economics Theoretical-Empirical-Policy).',
      why: 'Many technically sound projects fail peer review because authors wait until 95% completion to start writing (exposing logical gaps too late), pack three unfocused ideas into one paper, narrate chronological lab diaries instead of cognitive causality, or force a Mathematics, CS, or Philosophy argument into a biomedical IMRaD shell.',
      how: 'Follow Simon Peyton Jones\'s rule ("don\'t wait, write early" around one central idea you want readers to remember a year later); map your paper onto Schimel\'s Opening -> Challenge -> Action -> Resolution (OCAR) and Mensh & Kording\'s Context -> Content -> Conclusion (CCC) at paper, section, and paragraph scales; and match section order and signposting mechanics to your target journal or conference family.',
      whenNot: 'Do not confuse "telling a scientific story" with dramatizing data, smoothing away inconvenient null results, or hiding contradictory outliers to make a cleaner plot. In scholarship, story structure means cognitive clarity of question and evidence, never fictionalization or spin.',
    },
    jaSummary: '優れた研究論文は、読者が1年後も記憶できる「1つの伝達可能な核心的貢献」を中心に設計される。Simon Peyton Jonesが説く早期執筆の効用と、Joshua SchimelのOCAR（Opening-Challenge-Action-Resolution）／Mensh & Kording (2017) のCCC構造を踏まえ、本課ではIMRaDを絶対視する誤解を解体する。Jumper et al. (2021) のNature型IRDaM、Cavalletti & Milman (2021) の数学「定義・定理・証明」構造、Touvron et al. (2023) のCS/AI「設計・評価・関連研究後置」構造、Flores & Woodard (2023) の哲学「テーゼ・反論・応答」構造、Penner et al. (2023) の理論・実証・政策構造を実在CC BY 4.0論文で対比する。',
    sections: [
      {
        heading: '1. One Transferable Contribution, Early Drafting & Venue Fit',
        body: [
          'As Simon Peyton Jones argues in his widely cited Microsoft Research lecture "How to Write a Great Research Paper," novice researchers routinely commit two linked mistakes: waiting until every experiment or proof feels complete before writing a single page, and stuffing every tangent they tried into one bloated manuscript. Drafting early functions as a diagnostic instrument (echoing Flower & Hayes\'s cognitive writing model): articulating your Research Question and central claim while the project is still underway immediately exposes missing baselines, hidden assumptions, or unmeasured controls while there is still time to run them.',
          'Before outlining sections, compress your paper into a Single-Contribution Specification: (1) What is the one reusable, transferable idea, mechanism, theorem, or artifact you want a specialist to carry into their own work a year from now? (2) What exact Research Question (for exploratory, comparative, or interpretive inquiry) or falsifiable Hypothesis (where prior theory predicts a directional outcome) tests that contribution? (3) Which specific journal or conference readership cares enough about this unresolved problem to read past page 1?',
        ],
        keyTakeaway: 'Write early to test the logic of your contribution, and focus every section on proving one sharp, transferable scholarly claim tailored to an actual target venue.',
      },
      {
        heading: '2. Scientific Story Arc Without Fiction: OCAR/ABDC & CCC',
        body: [
          'In Writing Science and his Bolin Centre lecture, Joshua Schimel demystifies why "story" in research writing does not mean exaggeration or fiction. Human working memory processes unfamiliar technical data through causal tension and resolution. Schimel maps this cognitive architecture onto OCAR: Opening (who/what is at stake and what larger problem anchors the field), Challenge (the specific knowledge gap, paradox, or bottleneck), Action (the experimental, computational, or analytical work performed), and Resolution (what the field now understands differently once the evidence lands).',
          'Brett Mensh and Konrad Kording (2017, "Ten simple rules for structuring papers," PLOS Computational Biology 13(9):e1005619; DOI: 10.1371/journal.pcbi.1005619) unify this narrative arc fractally across three scales via Context-Content-Conclusion (CCC): at the macro scale, Introduction supplies Context, Methods/Results supply Content, and Discussion supplies Conclusion; at the section scale, each Results subsection opens with a brief question (Context), delivers data (Content), and states the immediate takeaway (Conclusion); and at the paragraph scale, the topic sentence orients, middle sentences provide evidence, and the closing sentence crystallizes significance.',
        ],
        keyTakeaway: 'Structure papers fractally with OCAR and CCC so readers never ask "why am I reading this paragraph?" at the paper, section, or paragraph level.',
      },
      {
        heading: '3. Six Authentic Manuscript Architectures Beyond Universal IMRaD',
        body: [
          'While Sollaci and Pereira (2004) showed IMRaD becoming standard in clinical medicine by the 1980s, pretending IMRaD governs all research misleads scholars outside clinical trials. Six distinct macro-architectures operate across contemporary peer-reviewed venues:',
          '(1) Classic IMRaD (Clinical Medicine, Ecology, Experimental Psychology): Introduction -> Methods -> Results -> Discussion (e.g., Martinson et al., 2023, PLOS Medicine). (2) IRDaM / Methods-Last (Nature, Science, Cell, PLOS Biology, Nature Communications, Communications Chemistry): Summary -> Intro -> Results -> Discussion -> Methods. Because readers encounter Results before Methods, each Results paragraph must embed 1-2 sentences of micro-methodological signposting (e.g., Jumper et al., 2021, Nature). (3) CS / AI Problem-Architecture-Evaluation (NeurIPS, ICML, ACL, IEEE/ACM): Intro with bulleted Contributions -> Architecture -> Benchmarks & Ablations -> Bias/Compute/Ethics -> Related Work (often placed near the end after readers understand the new model, as in Touvron et al., 2023) -> Conclusion.',
          '(4) Mathematics Definition-Theorem-Proof-Counterexample (Inventiones mathematicae, Discrete & Computational Geometry): following Halmos (1970) and Higham (2020; DOI: 10.1137/1.9781611976106), motivate before formalizing, state the Main Theorem upfront in Section 1 before dozens of lemmas, open sections with crisp roadmaps (Cavalletti & Milman, 2021), and use counterexamples to prove bound sharpness (Bakke Bjerkevik, 2021). (5) Humanities & Philosophy Thesis-Evidence-Objection-Reply (Philosophical Studies, PMLA): explicit first-person thesis upfront, conceptual distinctions or close readings, dedicated steel-manned Objections and Replies (Flores & Woodard, 2023). (6) Economics & Quantitative Social Science Theoretical-Empirical-Policy (AER, QJE, Nature Human Behaviour): extended 3-5 page Intro previewing identification strategy and magnitudes, institutional framework, reduced-form results, robustness/placebo checks, and bounded policy implications (Penner et al., 2023).',
        ],
        keyTakeaway: 'Select your macro-architecture from your target discipline\'s living literature - IMRaD, IRDaM, CS Architecture-Evaluation, Math Theorem-Proof, Humanities Objection-Reply, or Theoretical-Empirical-Policy - and master the signposting rules unique to that structure.',
      },
    ],
    labData: {
      title: 'Four Live-Verified Disciplinary Architectures & Story Arcs (All CC BY 4.0)',
      venue: 'Nature | Inventiones mathematicae | arXiv CS/AI | Philosophical Studies',
      citation: 'Verbatim CC BY 4.0 excerpts from Jumper et al. (2021, DOI: 10.1038/s41586-021-03819-2), Cavalletti & Milman (2021, DOI: 10.1007/s00222-021-01040-6), Touvron et al. (2023, DOI: 10.48550/arXiv.2302.13971), and Flores & Woodard (2023, DOI: 10.1007/s11098-023-01978-8).',
      license: 'CC BY 4.0',
      paragraphs: [
        {
          heading: '1. IRDaM + Nature Summary Arc (Jumper et al., 2021, Nature - AlphaFold)',
          spans: [
            {
              text: 'Here we provide the first computational method that can regularly predict protein structures with atomic accuracy even in cases in which no similar structure is known. ',
              move: 'claim',
              note: 'Canonical Nature Turn & Central Transferable Idea: declares one unmistakable contribution in plain active voice immediately after the 50-year protein-folding challenge.',
            },
            {
              text: 'We validated an entirely redesigned version of our neural network-based model, AlphaFold, in the challenging 14th Critical Assessment of protein Structure Prediction (CASP14), demonstrating accuracy competitive with experimental structures in a majority of cases and greatly outperforming other methods.',
              move: 'result',
              note: 'OCAR Action + Resolution: anchors the bold claim in external blind-benchmark validation (CASP14) while calibrating scope responsibly ("in a majority of cases").',
            },
          ],
        },
        {
          heading: '2. Definition-Theorem-Proof Architecture (Cavalletti & Milman, 2021, Inventiones mathematicae)',
          spans: [
            {
              text: 'Being a differential and Hilbertian condition, it was for many years unclear how to extend the Bakry-Emery definition beyond the smooth Riemannian setting, as interest in (measured) Gromov-Hausdorff limits of Riemannian manifolds and other non-Hilbertian singular spaces steadily grew. ',
              move: 'gap',
              note: 'Pure Mathematics Niche (Sec. 1): frames the research gap as a structural mathematical obstruction rather than a missing empirical dataset.',
            },
            {
              text: 'In this final section, we combine the results obtained in Parts I, II and the previous section, establishing at last the Main Theorem 1.1 and the globalization theorem for the CD(K,N) condition. We also treat the case of an infinitesimally Hilbertian space.',
              move: 'implication',
              note: 'Halmos Macro-Signpost (Sec. 13, ~p. 120): reconnects 100+ pages of technical machinery cleanly back to Main Theorem 1.1 stated upfront in Section 1.',
            },
          ],
        },
        {
          heading: '3. CS / AI Architecture-Evaluation Pivot (Touvron et al., 2023, LLaMA)',
          spans: [
            {
              text: 'The objective of the scaling laws from Hoffmann et al. (2022) is to determine how to best scale the dataset and model sizes for a particular training compute budget. ',
              move: 'territory',
              note: 'Accurate Prior-Work Anchor: credits the existing scaling-law framework precisely on its own optimization objective before reframing.',
            },
            {
              text: 'However, this objective disregards the inference budget, which becomes critical when serving a language model at scale.',
              move: 'gap',
              note: 'CS/AI Deployment Bottleneck (Challenge): identifies the single practical constraint (inference compute) motivating the entire paper\'s architecture and end-placed Related Work comparison.',
            },
          ],
        },
        {
          heading: '4. Humanities Thesis-Objection-Reply Architecture (Flores & Woodard, 2023, Philosophical Studies)',
          spans: [
            {
              text: 'In this paper, we argue that there are epistemic norms on evidence-gathering and consider consequences for how to understand epistemic normativity. ',
              move: 'claim',
              note: 'Upfront Analytic Philosophy Thesis: states the exact debatable claim in sentence 1 with zero mystery-novel suspense.',
            },
            {
              text: 'In this section, we consider three objections to our argument for epistemic norms on evidence-gathering. The first objection grants that we criticize agents for their evidence-gathering but claims that we can understand such criticism by appealing to violations of norms on responding to evidence. ... We argue that each objection fails.',
              move: 'limitation',
              note: 'Objections & Replies Structural Engine (Sec. 4): steel-mans the strongest rival views charitably before previewing the verdict - completely outside IMRaD.',
            },
          ],
        },
      ],
      alignmentChecklist: [
        {
          label: 'Single Transferable Idea Test (Peyton Jones)',
          note: 'Can a peer summarize your paper\'s central contribution in one sentence a year after reading it?',
        },
        {
          label: 'OCAR Narrative Continuity (Schimel)',
          note: 'Does your Opening lead seamlessly into one Challenge, answered directly by Action and Resolution?',
        },
        {
          label: 'Disciplinary Topology Fit',
          note: 'Do your section order, Methods placement (IMRaD vs. IRDaM), and Related Work placement match your actual target venue?',
        },
      ],
    },
    videoIds: ['vid-peytonjones-02', 'vid-schimel-03'],
    paperIds: ['jumper-2021', 'cavalletti-2021'],
    languageFunctionIds: ['fn-04', 'fn-14'],
    practice: {
      diagnostic: {
        kind: 'order',
        title: 'Assemble Joshua Schimel\'s OCAR Scientific Story Arc',
        prompt: 'Reorder the four scrambled sentences from a simulated instructional energy-storage abstract into a tight Opening -> Challenge -> Action -> Resolution (OCAR) arc.',
        jaPrompt: '以下の模擬エネルギー貯蔵研究アブストラクトの4文を、Joshua SchimelのOCAR（Opening -> Challenge -> Action -> Resolution）構造の正しい順序に並べ替えなさい。',
        items: [
          'Using operando X-ray imaging across 400 fast-charge cycles, we tested a dual-layer ceramic-polymer separator engineered to homogenize lithium-ion flux at the anode interface.',
          'Solid-state lithium-metal batteries offer far higher theoretical energy density than conventional graphite-anode cells for grid and aviation electrification.',
          'These measurements demonstrate that interfacial ion-flux homogenization delays dendrite short-circuiting by 3.4-fold at 4 C charging, establishing a quantitative design target for fast-charging solid-state cells.',
          'However, rapid charging triggers uneven lithium-dendrite penetration through brittle ceramic electrolytes, causing abrupt cell failure within fewer than 100 cycles.',
        ],
        correctOrder: [1, 3, 0, 2],
        rationale: 'Index 1 opens with the broad stakes and object (Opening: solid-state lithium-metal batteries). Index 3 introduces the specific technical bottleneck via "However" (Challenge: dendrite penetration under rapid charging). Index 0 delivers the concrete experimental test (Action: operando X-ray imaging of a dual-layer separator across 400 cycles). Index 2 states what the field now understands differently (Resolution: 3.4-fold delay and a quantitative design target).',
      },
      writingTask: {
        title: 'Design a Single-Contribution Specification & Architecture Plan',
        prompt: 'Using the clearly labeled simulated instructional research scenario below, write a crisp 110-150 word manuscript architecture brief containing: (1) One central transferable contribution (1 sentence), (2) Target venue architecture choice (choose CS Architecture-Evaluation OR Interdisciplinary IRDaM and justify why in 1-2 sentences), and (3) A 4-sentence OCAR story skeleton (Opening, Challenge, Action, Resolution).',
        jaPrompt: '下記の模擬研究プロジェクトメモをもとに、110-150語で (1) 1文の核心的貢献、(2) 選択した論文アーキテクチャ（CS型またはIRDaM型）とその根拠、(3) 4文のOCARストーリー骨格を作成しなさい。',
        sourceMaterial: '[Simulated Instructional Project Notes for Architecture Design]\n- Topic: Adaptive low-power urban microclimate sensor networks.\n- Background: Dense street-level temperature and humidity networks are needed to map urban heat stress, yet battery-powered wireless nodes typically require replacement every 4 months when sampling continuously at 1-minute intervals.\n- Problem: Fixed duty-cycling saves battery life by 60% but misses rapid convective cooling gusts and short afternoon peak spikes (> 1.8 C error).\n- Team\'s idea: An event-triggered adaptive sampling firmware ("GustSense") that sleeps at 15-minute intervals during steady thermal regimes and wakes to 30-second sampling when local pressure-gradient variance exceeds a learned threshold.\n- Empirical evaluation: 6-month field deployment across 48 street poles in two coastal cities (Osaka and Lisbon) + ablation comparing fixed 1-min, fixed 15-min, and GustSense.\n- Outcomes: Extended projected battery life from 4.1 to 14.8 months (3.6x) while keeping peak-temperature RMSE at 0.29 C (vs. 1.84 C for fixed 15-min); failed to trigger early during slow radiative nocturnal inversions (noted as failure mode).',
        targetWords: '110-150 words',
        criteria: [
          'Distills one sharp, transferable contribution rather than listing every implementation detail.',
          'Selects a specific non-IMRaD architecture (CS Architecture-Evaluation or IRDaM) and explains its exact structural rules (e.g., ablations + end-placed Related Work, or micro-method signposting in Results).',
          'Maps Opening, Challenge, Action, and Resolution cleanly without burying the bottleneck or fabricating outcomes.',
          'Acknowledges the observed nocturnal-inversion failure boundary accurately.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: CS / Embedded Systems Architecture-Evaluation Blueprint',
            text: 'Central Contribution: Event-triggered pressure-gradient sampling extends urban microclimate sensor lifetimes 3.6-fold while preserving sub-0.3 C peak-heat accuracy.\n\nArchitecture Choice: CS Systems Architecture-Evaluation (Intro with bulleted contributions -> Firmware Architecture -> 6-Month Field Evaluation & Ablations -> Failure Analysis -> Related Work -> Conclusion), placing Related Work after evaluation so baselines compare directly against our adaptive protocol.\n\nOCAR Story Arc: Dense urban microclimate networks enable block-scale heat-stress mapping, yet continuous 1-minute sensing drains node batteries within four months (Opening). Conventional fixed duty-cycling extends battery life but misses rapid thermal spikes with errors exceeding 1.8 C (Challenge). We designed GustSense, an event-triggered firmware woken by local pressure-gradient variance, and evaluated it across 48 street poles over six months in Osaka and Lisbon with duty-cycle ablations (Action). GustSense extended projected lifetime to 14.8 months at 0.29 C peak RMSE, though slow nocturnal radiative inversions remain an explicit detection boundary (Resolution).',
            whyItWorks: 'Nails Peyton Jones\'s single transferable idea, justifies CS Architecture-Evaluation mechanics (ablations + end-placed Related Work), and compresses the entire project into a balanced 4-sentence OCAR spine.',
          },
          {
            label: 'Approach B: Interdisciplinary Environmental Sensing IRDaM Blueprint',
            text: 'Central Contribution: Adaptive pressure-guided sampling resolves the battery-accuracy trade-off for street-level urban heat monitoring across coastal cities.\n\nArchitecture Choice: IRDaM (Nature/Communications Engineering format: Summary -> Intro -> Field Results -> Discussion -> Methods), embedding 1-2 sentences of micro-method signposting inside Results so environmental readers grasp deployment fidelity before inspecting hardware firmware details at the end.\n\nOCAR Story Arc: Mapping street-level heat exposure requires dense sensor arrays whose continuous operation severely limits field longevity (Opening). Fixed sleep schedules conserve power at the cost of missing abrupt afternoon thermal peaks by more than 1.8 C (Challenge). Across a 6-month, 48-node deployment in Osaka and Lisbon, we tested adaptive firmware that switches from 15-minute sleep to 30-second sampling when pressure-gradient variance rises (Action). The protocol increased projected node lifespan 3.6-fold (to 14.8 months) while holding peak RMSE to 0.29 C, while delineating slow nocturnal inversions as a boundary condition for future multi-sensor triggers (Resolution).',
            whyItWorks: 'Demonstrates how the exact same data reorganize cleanly for an interdisciplinary IRDaM journal, highlighting the IRDaM micro-method signposting requirement and honest boundary-condition framing.',
          },
        ],
      },
    },
  },

  {
    id: '18',
    partId: 'part-06',
    legacyIds: ['05.02', '05.07'],
    title: 'Titles, Abstracts, Keywords & CARS Introductions',
    jaTitle: 'タイトル・アブストラクト・キーワードとCARS序論構造',
    subtitle: 'Engineer searchable non-hype titles, master Structured, Unstructured, and Nature 7-slot abstracts, and build collegial Swales CARS Introductions.',
    jaSubtitle: '誇張を排した検索性の高いタイトル設計、構造化／非構造化／Nature 7スロット要旨、そして礼節あるSwales CARS序論（譲歩＋転換のギャップ提示）を習得する。',
    guidingQuestion: 'How do high-performing titles, abstracts, keywords, and Swales CARS Introductions convert a busy reader\'s skepticism into immediate engagement without hype or hostility?',
    jaGuidingQuestion: '優れたタイトル・アブストラクト・キーワード・CARS序論は、誇張や先行研究への攻撃に陥ることなく、多忙な査読者の懐疑をいかにして関心へと変えるのか。',
    estMinutes: 35,
    labKind: 'manuscript-xray',
    pillars: {
      what: 'The front matter of a research paper (Title, Abstract, Keywords, and Introduction) acts as an escalating filtration funnel: titles maximize search indexing and design transparency (Soler, 2007; Jamali & Nikzad, 2011), abstracts compress five rhetorical moves into Structured, Unstructured, or Nature 7-slot formats, and Introductions build a research space via Swales\'s revised CARS model (1990/2004).',
      why: 'Over 90% of potential readers never pass the Title and Abstract, and desk-reject decisions frequently occur during Introduction paragraph 2 when authors bury search terms behind deadwood ("A study of..."), mismatch abstract numbers against Results, omit a clear Move 2 gap, or disparage prior scholars rudely.',
      how: 'Front-load domain terms within 50-65 characters and append study design where CONSORT/STROBE/PRISMA require; audit Abstract-Text parity across every metric; choose non-redundant MeSH/ACM CCS/JEL keywords; and execute Swales (2004) CARS Moves 1-3 using the collegial Concession + Scope-Limitation Pivot formula.',
      whenNot: 'Do not write declarative full-sentence claim titles ("Drug X cures Y") for observational studies, preliminary benchmarks, or clinical RCTs where CONSORT discourages verdict titles in favor of descriptive or compound design-disclosing titles. Do not force a directional Hypothesis into an exploratory or humanistic Introduction where a Research Question prevents post-hoc HARKing.',
    },
    jaSummary: '論文の冒頭要素は段階的な選抜フィルターとして機能する。本課では(1) Soler (2007)・Jamali & Nikzad (2011) の4つのタイトル類型（記述型・宣言型・コロン複合型・疑問型）と先頭50-65文字への主要語配置・MeSH/CCSキーワード選定、(2) 構造化要旨（CONSORT 2025/ICMJE）・非構造化5ムーブ要旨・引用番号付きのNature 7スロット要旨および要旨-本文整合監査、(3) Swales (1990→2004改訂) のCARSモデル（Move 1〜3・循環ループ・PISF項目）と、先行研究を攻撃せず境界条件で転換する「譲歩＋転換（Concession + Pivot）」技法を、Figueroa (2023)・Somhorst (2023)・Touvron (2023)・Jumper (2021) の実在原文で解剖する。',
    sections: [
      {
        heading: '1. Title Taxonomy, Search Indexing & Controlled Keywords',
        body: [
          'Corpus studies by Soler (2007, ESP 26(1):90-102; DOI: 10.1016/j.esp.2006.08.001) and Jamali & Nikzad (2011, Scientometrics 88(2):653-661; DOI: 10.1007/s11192-011-0412-z) classify research titles into four syntactic types: (1) Descriptive / Nominal noun phrases naming topic and scope without declaring the verdict (dominant in chemistry, math, engineering, physics; e.g., Kamat et al., 2022); (2) Declarative full-sentence titles stating the main finding (common in molecular biology like PLOS Biology and eLife, but risky for observational studies and discouraged in clinical RCTs); (3) Compound colon titles pairing a conceptual hook with exact study design or acronym (ideal in medicine where CONSORT 2025, STROBE, and PRISMA 2020 require design disclosure, e.g., Martinson et al., 2023: "...: A cluster-randomized trial (The TUTT Trial)"); and (4) Interrogative question titles signaling epistemic openness (effective for null replications, e.g., Dudschig, 2022, though Jamali & Nikzad observed slightly lower citations than descriptive titles in PLOS).',
          'Apply three strict indexing rules: front-load high-value domain terms inside the first 50-65 characters before search-engine truncation; delete deadwood openers ("A study of...", "An investigation into...") and empty hype ("Novel", "Groundbreaking"); and select Keywords that complement rather than duplicate title words verbatim - mapping to controlled Medical Subject Headings (MeSH) in biomedicine, ACM Computing Classification System (CCS) concepts in CS, or JEL codes in economics.',
        ],
        keyTakeaway: 'Match title syntax to your field\'s epistemic standards, front-load core search terms inside 65 characters, disclose study design when reporting standards require it, and expand indexing reach with non-redundant controlled keywords.',
      },
      {
        heading: '2. Three Abstract Architectures & Abstract-Text Parity',
        body: [
          'Swales and Feak (2012) distilled five core abstract moves: Background (1-2 sentences), Purpose/Gap (1 sentence), Methods (1-2 sentences), Principal Results (2-3 sentences), and Conclusions/Implications (1 sentence). Across global journals, these moves crystallize into three distinct publication formats:',
          '(1) Structured Abstracts (biomedicine and health policy; ICMJE, CONSORT 2025, PRISMA 2020): explicit headings (Background, Methods and Findings, Conclusions, Trial Registration) requiring point estimates, 95% confidence intervals, exact p-values, and primary limitations inside the abstract itself. (2) Unstructured Single-Paragraph Abstracts (150-250 words across physical sciences, engineering, CS, social sciences, and humanities): seamlessly executes all five moves without subheadings (in math and philosophy, Methods contracts into a brief proof or argument-strategy clause).',
          '(3) The Nature Bold-First-Sentence Summary Paragraph (nature.com/documents/nature-summary-paragraph.pdf; ~150-200 words, up to ~300 with broad perspective, including numbered references): follows seven strict funnel slots: Slot 1 broad intro intelligible to any scientist -> Slot 2 discipline-specific background -> Slot 3 clearly stated problem/gap -> Slot 4 main result opened by "Here we show..." or "Here we provide..." (see Jumper et al., 2021) -> Slot 5 direct comparison/advance over prior knowledge -> Slot 6 wider disciplinary context -> Slot 7 optional general perspective. Across all three formats, always run an Abstract-Text Parity Audit verifying that every sample size, effect estimate, and causal hedge matches the main Results verbatim (preventing Boutron abstract spin).',
        ],
        keyTakeaway: 'Engineer your abstract to the exact architecture of your target venue (Structured, Unstructured 5-Move, or Nature 7-Slot) and audit every single number and hedge against the Results section.',
      },
      {
        heading: '3. Swales CARS Introductions (2004 Revision) & Collegial Niche-Building',
        body: [
          'John Swales introduced the Create a Research Space (CARS) model in 1990 and revised it substantially in Research Genres (2004; DOI: 10.1017/CBO9781139524827) to capture cross-disciplinary flexibility and non-adversarial gaps. Move 1 (Establishing a Territory) builds topic generalizations of increasing specificity with synthetic citations. Move 2 (Establishing a Niche) executes Step 1A (Indicating a gap) OR Step 1B (Adding to what is known), optionally supported by Step 2 (Presenting positive justification - new dataset, timely practical need, or cultural imperative, as in Begus, 2024). Long introductions rarely execute M1 -> M2 -> M3 only once; they cycle (M1 -> M2 -> M1 -> M2 -> M3) across theoretical and empirical sub-gaps.',
          'Move 3 (Presenting the Present Work) requires obligatory Step 1 (announcing present work descriptively/purposively), optional Steps 2-4 (RQs/hypotheses, definitions, method summary), and field-dependent Steps 5-7 marked PISF ("Probable in Some Fields, Unlikely in Others"): announcing principal outcomes (standard in Nature/Biology/CS/Physics), stating value, and giving a section-by-section roadmap paragraph (obligatory in Mathematics, Economics, Engineering, and Philosophy, yet rare in clinical Medicine). State directional Hypotheses only where prior theory justifies falsifiable prediction; otherwise pose neutral Research Questions to avoid HARKing.',
          'Never attack prior authors personally in Move 2 ("Hoffmann et al. made a serious mistake..."). Apply the collegial Concession + Scope-Limitation Pivot modeled verbatim by Touvron et al. (2023): first credit the prior study accurately on its own stated objective, then pivot via "However" / "Yet" / "While" to the unmet boundary condition.',
        ],
        keyTakeaway: 'Use Swales (2004) CARS loops to narrow smoothly from territory to niche, build Move 2 via collegial Concession + Pivot rather than hostility, and include Move 3 PISF roadmaps or result previews according to disciplinary convention.',
      },
    ],
    labData: {
      title: 'Authentic CARS Funnel, Paradox Framing, Collegial Pivot & Nature Turn (CC BY 4.0)',
      venue: 'PLOS Biology | Nature Communications | arXiv CS/AI | Nature',
      citation: 'Verbatim CC BY 4.0 excerpts from Figueroa et al. (2023, DOI: 10.1371/journal.pbio.3002072), Somhorst et al. (2023, DOI: 10.1038/s41467-023-38413-9), Touvron et al. (2023, DOI: 10.48550/arXiv.2302.13971), and Jumper et al. (2021, DOI: 10.1038/s41586-021-03819-2).',
      license: 'CC BY 4.0',
      paragraphs: [
        {
          heading: '1. Textbook 4-Sentence CARS Funnel (Figueroa et al., 2023, PLOS Biology Abstract)',
          spans: [
            {
              text: 'Anti-clustered regularly interspaced short palindromic repeats (CRISPRs) are proteins capable of blocking CRISPR-Cas systems and typically their genes are located on mobile genetic elements. Since their discovery, numerous anti-CRISPR families have been identified. ',
              move: 'territory',
              note: 'Move 1 (Establishing a Territory): Sentence 1 defines the biological object; Sentence 2 synthesizes cumulative progress via present perfect ("have been identified").',
            },
            {
              text: 'However, little is known about the distribution and sequence diversity of members within a family, nor how these traits influence the anti-CRISPR\'s function and evolution. ',
              move: 'gap',
              note: 'Move 2, Step 1A (Indicating a Gap): crisp "However, little is known about..." turn pinpointing a dual conceptual gap without disparaging prior work.',
            },
            {
              text: 'Here, we use AcrIF7 to explore the dissemination and molecular evolution of an anti-CRISPR family.',
              move: 'claim',
              note: 'Move 3, Step 1 (Presenting Present Work): high-agency active "Here, we use..." locks directly onto the dual gap raised in the previous sentence.',
            },
          ],
        },
        {
          heading: '2. Physics Paradox-Resolution Framing (Somhorst et al., 2023, Nature Communications Abstract)',
          spans: [
            {
              text: 'One of the core questions of quantum physics is how to reconcile the unitary evolution of quantum states, which is information-preserving and time-reversible, with evolution following the second law of thermodynamics, which, in general, is neither. ',
              move: 'gap',
              note: 'Conceptual Paradox as Territory + Niche: opens directly on a deep physical tension clarified through parallel relative clauses rather than a generic literature count.',
            },
            {
              text: 'The resolution to this paradox is to recognize that global unitary evolution of a multi-partite quantum state causes the state of local subsystems to evolve towards maximum-entropy states.',
              move: 'implication',
              note: 'Theoretical Resolution Bridge: immediately supplies the governing physical principle anchoring the subsequent experimental demonstration.',
            },
          ],
        },
        {
          heading: '3. Collegial Concession + Pivot Niche (Touvron et al., 2023, LLaMA Sec. 1)',
          spans: [
            {
              text: 'The objective of the scaling laws from Hoffmann et al. (2022) is to determine how to best scale the dataset and model sizes for a particular training compute budget. ',
              move: 'territory',
              note: 'Concession (Collegial Grounding): faithfully states what Hoffmann et al. (2022) set out to optimize without straw-manning or dismissing their contribution.',
            },
            {
              text: 'However, this objective disregards the inference budget, which becomes critical when serving a language model at scale.',
              move: 'gap',
              note: 'Scope-Limitation Pivot: turns on a single operational constraint ("inference budget") to open a constructive, non-hostile research niche.',
            },
          ],
        },
        {
          heading: '4. Nature Summary Paragraph Slots 4-5 (Jumper et al., 2021, Nature)',
          spans: [
            {
              text: 'Here we provide the first computational method that can regularly predict protein structures with atomic accuracy even in cases in which no similar structure is known. ',
              move: 'claim',
              note: 'Nature Slot 4 ("Here we provide..."): announces the main result unambiguously after Slots 1-3 established the 50-year protein-folding challenge.',
            },
            {
              text: 'We validated an entirely redesigned version of our neural network-based model, AlphaFold, in the challenging 14th Critical Assessment of protein Structure Prediction (CASP14), demonstrating accuracy competitive with experimental structures in a majority of cases and greatly outperforming other methods.',
              move: 'result',
              note: 'Nature Slot 5 (Comparison & Advance): substantiates the breakthrough against a rigorous independent blind benchmark (CASP14) with disciplined qualification.',
            },
          ],
        },
      ],
    },
    paperIds: ['figueroa-2023', 'somhorst-2023'],
    languageFunctionIds: ['fn-01', 'fn-03', 'fn-04'],
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Diagnose Combined Title & CARS Move 2 Defects',
        prompt: 'Read the simulated Title and Introduction Move 2 draft below for a hospital diagnostic-algorithm validation study, and pick the diagnosis that captures its structural failures.',
        jaPrompt: '以下の病院診断アルゴリズム検証研究の模擬タイトルとCARS Move 2ドラフトを読み、構造上の欠陥を最も正確に指摘する選択肢を選びなさい。',
        passage: '[Simulated Draft]\nTitle: "A Groundbreaking Novel Study of Deep Learning for Hospital ECGs"\nIntro Move 2: "Chen et al. (2021) completely failed to build a usable ECG classifier because they carelessly ignored rural hospitals and only used clean urban datasets."',
        options: [
          {
            label: 'The Title uses a descriptive phrase instead of an interrogative question mark.',
            flawType: 'Title-type myth',
            rationale: 'Descriptive or compound titles are standard for clinical validation studies; question titles are unnecessary here.',
          },
          {
            label: 'The Title wastes front-loaded characters on deadwood and hype ("A Groundbreaking Novel Study of") while omitting study design and clinical condition, and Move 2 uses hostile ad hominem attack ("completely failed", "carelessly ignored") instead of a collegial Concession + Scope-Limitation Pivot.',
            flawType: 'Title Hype & Hostile Niche Framing',
            rationale: 'Correct! Cut deadwood/hype, front-load clinical condition + algorithm + study design (aligned with STROBE/TRIPOD+AI), and reframe Chen et al. collegially by crediting their urban benchmark accuracy before pivoting to rural generalizability.',
          },
          {
            label: 'Intro Move 2 should never cite any prior author by name.',
            flawType: 'Citation misconception',
            rationale: 'Citing specific benchmark studies in Move 2 is normal and helpful; the defect is the hostile evaluative tone, not naming Chen et al.',
          },
          {
            label: 'The Title is too short and needs at least 25 words to index properly.',
            flawType: 'Length myth',
            rationale: 'Concise titles front-loading core terms within 50-65 characters index far better than bloated 25-word titles.',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Craft a Search-Ready Title, Non-Redundant Keywords & Collegial CARS Opening',
        prompt: 'Using the clearly labeled simulated instructional clinical-AI dataset below, produce: (1) One publication-grade Compound Title disclosing study design, (2) 4 non-redundant indexing keywords/MeSH-style terms not repeating title words verbatim, and (3) A 100-140 word CARS Introduction opening (Move 1 -> Collegial Concession + Pivot Move 2 -> Move 3 Present Work).',
        jaPrompt: '下記の模擬臨床AIデータを用い、(1) 研究設計を明示したコロン複合型タイトル、(2) タイトルと重複しない4つの索引キーワード、(3) 礼節ある譲歩＋転換（Move 2）を含む100-140語のCARS序論冒頭を作成しなさい。',
        sourceMaterial: '[Simulated Instructional Clinical-AI Study for Title/Intro Practice]\n- Clinical problem: Paroxysmal atrial fibrillation (AF) frequently goes undiagnosed in rural primary-care clinics lacking onsite cardiologists, raising stroke risk.\n- Prior benchmark (Simulated reference: Chen et al., 2021): Demonstrated 96% sensitivity for deep-learning 12-lead ECG AF detection using tertiary urban hospital archives.\n- Unmet boundary condition: Rural clinics rely on portable single-lead ECG patches with higher motion noise and older multimorbid patients (including bundle-branch block), where urban-trained models have rarely been validated prospectively.\n- Present study: Prospective multi-center diagnostic validation across 4 rural primary-care clinics (N = 1,420 consecutive adults >= 65 years) evaluating a lightweight quantized convolutional neural network ("EdgeAF") against blinded cardiologist 12-lead adjudication.\n- Headline outcome (for optional Move 3 Step 5 PISF preview if using Nature/interdisciplinary style): 91.4% sensitivity (95% CI: 88.2%-94.0%) and 84.1% specificity (95% CI: 81.9%-86.1%), with specificity dropping to 71.2% among patients with baseline bundle-branch block.',
        targetWords: '100-140 words (plus Title and 4 Keywords)',
        criteria: [
          'Front-loads core clinical/technical terms inside the title, omits deadwood/hype ("A novel study of..."), and explicitly discloses study design ("prospective multi-center validation study").',
          'Provides 4 indexing keywords that expand search discoverability instead of repeating title words verbatim.',
          'Executes CARS Move 1 -> Move 2 -> Move 3 cleanly, crediting Chen et al. (2021) fairly before pivoting via "However" / "Yet" to the rural single-lead boundary condition.',
          'Matches Move 3 PISF choices (previewing vs. withholding results) coherently to the chosen journal register.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Clinical Medicine IMRaD Framing (CONSORT/TRIPOD-Aligned)',
            text: 'Title: Portable Single-Lead Electrocardiography Deep-Learning Screening for Atrial Fibrillation in Rural Primary Care: A Prospective Multi-Center Validation Study\nKeywords: Arrhythmia detection; Point-of-care diagnostics; External validation; Bundle-branch block\n\nUndetected paroxysmal atrial fibrillation (AF) contributes substantially to preventable ischemic stroke, particularly in rural primary-care settings lacking onsite cardiology interpretation. Recent deep-learning classifiers have achieved high diagnostic accuracy on archived 12-lead electrocardiograms from tertiary urban centers; for example, Chen et al. (2021) reported 96% sensitivity under controlled hospital recording conditions. However, translating these architectures to rural clinics introduces distinct operational constraints, including motion-prone portable single-lead patches and older multimorbid populations with conduction abnormalities that remain underrepresented in urban training benchmarks. To evaluate real-world diagnostic generalizability, we conducted a prospective multi-center validation study across four rural clinics (N = 1,420 adults aged >= 65 years), assessing a lightweight quantized neural network (EdgeAF) against blinded cardiologist 12-lead adjudication.',
            whyItWorks: 'Discloses prospective multi-center design in a Compound Title, expands discoverability via 4 fresh clinical MeSH-style keywords, executes a textbook collegial Concession + Pivot on Chen et al., and appropriately holds numerical outcomes for Results in clinical IMRaD style.',
          },
          {
            label: 'Approach B: Interdisciplinary Computational Medicine Funnel (Nature/IRDaM Style)',
            text: 'Title: External Validation of a Lightweight Neural Network for Single-Lead Atrial Fibrillation Screening Across Rural Clinics: A Prospective Diagnostic Study\nKeywords: Edge artificial intelligence; Ambulatory ECG; Health equity; Diagnostic specificity\n\nEarly identification of paroxysmal atrial fibrillation (AF) reduces stroke morbidity, yet rural primary-care clinics rarely have rapid access to specialist electrocardiography review. Deep-learning models trained on tertiary-hospital 12-lead archives have established strong benchmark sensitivity (96%; Chen et al., 2021). Yet these urban benchmarks do not capture noisy portable single-lead acquisition or baseline conduction disorders common in older rural cohorts. Here we prospectively validate EdgeAF, a quantized convolutional classifier, across 1,420 consecutive adults aged >= 65 years at four rural clinics against blinded cardiologist adjudication. We show that EdgeAF preserves high sensitivity (91.4%, 95% CI 88.2%-94.0%) and 84.1% overall specificity (81.9%-86.1%), while pinpointing baseline bundle-branch block (71.2% specificity) as a key false-positive boundary.',
            whyItWorks: 'Demonstrates Move 3 Step 5 (PISF) outcome previewing typical of Nature/computational medicine journals while maintaining calibrated 95% CIs and candidly flagging the bundle-branch-block specificity limit.',
          },
        ],
      },
    },
  },

  {
    id: '19',
    partId: 'part-06',
    legacyIds: ['05.03', '05.04', '05.05'],
    title: 'Reproducible Methods, Storyline Results & Stand-Alone Visuals',
    jaTitle: '再現可能な方法（Methods）・論理構成の結果（Results）と独立した図表',
    subtitle: 'Write reproducible Methods with deliberate voice control, organize Results by claim storyline rather than lab chronology, and build stand-alone legends.',
    jaSubtitle: '能動態と受動態を意図的に使い分ける再現可能なMethods、実験日誌順を排した論理構成のResults、そして本文なしで完結する図表キャプションの設計法を学ぶ。',
    guidingQuestion: 'What separates a reproducible Methods section, a claim-driven Results section, and a self-contained Figure Legend from a cluttered lab diary?',
    jaGuidingQuestion: '再現可能なMethods・論理主導のResults・単独で理解できる図表キャプションは、雑然とした実験日誌と何が決定的に異なるのか。',
    estMinutes: 35,
    labKind: 'manuscript-xray',
    pillars: {
      what: 'Methods pass a single epistemic test - independent reproducibility without emailing the authors; Results present evidence in logical storyline order via Swales & Feak\'s (2012) three elements (Locating, Highlighting, Noting Exceptions); and Figure Legends / Table Captions enforce Rougier, Droettboom, & Bourne\'s (2014) Stand-Alone Rule across four mandatory components.',
      why: 'Peer reviewers reject manuscripts whose Methods omit operational definitions, reagent purities, software versions, or EQUATOR disclosures; whose Results narrate chronological failed trials or read every table cell aloud; or whose Figures display undefined error bars ("error bars = variation") and ambiguous sample units ("n = 3").',
      how: 'Order Methods functionally (or chronologically for single experiments), shift deliberately between passive voice for routine specimen handling and active "we" for analytical decisions (modeled on Dethlefsen et al., 2008), anchor Results claims with parenthetical pointers "(Fig. 2a)" and exact CIs/p-values plus failure modes (Martinson et al., 2023; Junge et al., 2023), and check all four Stand-Alone Legend elements (title, context, visual/error-bar/n key, statistical test).',
      whenNot: 'Do not force chronological order onto a complex multi-method clinical or computational paper (use functional subheadings instead), do not repeat full Methods paragraphs inside a Figure Legend, and do not hide essential methodological choices or contradictory anomalies inside Supplementary Information to polish the main text.',
    },
    jaSummary: 'Methodsの唯一の到達基準は「著者にメールで問い合わせずに他研究室が手順・除外基準・統計推定を完全再現できるか」である。Dethlefsen et al. (2008) の実在原文が示す通り、標準的な検体処理には受動態、研究者の分析判断には能動態「we chose」と意図的に切り替えるのが現代トップ誌の基準であり、Kamat (2022) の試薬純度やMatarazzo (2022) の操作的定義、EQUATOR指針（CONSORT 2025/STROBE/PRISMA 2020/ARRIVE 2.0）が再現性を支える。Resultsは実験日誌の時系列を捨て、Swales & Feakの3要素（図表への括弧付き参照・主要パターンの定量要約・例外や失敗モードの明示）で論理展開し、図表キャプションはRougier et al. (2014) の4要素（タイトル・実験条件・誤差棒とnの定義・統計検定）で単独完結させる。',
    sections: [
      {
        heading: '1. Reproducible Methods: Operationalization, Voice Shifting & EQUATOR Standards',
        body: [
          'Every Methods section faces one uncompromising peer-review test: could an independent researcher reproduce your sampling, operational definitions, apparatus tolerances, exclusions, and statistical outputs without contacting you? Use chronological ordering for simple single-experiment protocols and functional modular subheadings (Ethics, Study Design, Eligibility, Operational Definitions, Sample Size/Power, Statistical Analysis, Sensitivity Checks) for complex multi-method studies.',
          'Retire the 1970s myth forbidding first-person pronouns in Methods. Top journals (Nature, PLOS, Communications Chemistry, Communications Engineering) blend passive voice and active "we" with surgical precision. Look at the live-verified CC BY 4.0 Methods paragraph of Dethlefsen et al. (2008, PLOS Biology 6(11):e280; DOI: 10.1371/journal.pbio.0060280): sentences 1-2 use past passive ("were recruited", "were collected") while participants and stool samples remain the grammatical topic undergoing standard clinical handling; sentence 3 pivots instantly to active "we chose" the moment a consequential analytical selection decision occurs. Combine simple past for executed procedures with simple present for enduring definitions ("Controlled data is defined as..." - Matarazzo et al., 2022) and exact reagent purities/vendors ("99.999% trace metals basis" - Kamat et al., 2022).',
          'Anchor transparency in EQUATOR Network standards (equator-network.org): CONSORT 2025 (randomized trials), STROBE (observational cohorts), PRISMA 2020 (systematic reviews), and ARRIVE 2.0 (animal studies). Disclose exact software/package versions, random seeds, missing-data rules, IRB protocol numbers, prospective registration IDs, and persistent FAIR data/code repository DOIs.',
        ],
        keyTakeaway: 'Use passive voice when the specimen or instrument is the grammatical theme, active "we" for analytical judgment calls, explicit operational definitions, and exact versions/tolerances/ethics IDs for full reproducibility.',
      },
      {
        heading: '2. Storyline Results & Swales-Feak Three-Element Architecture',
        body: [
          'Never organize Results by lab-notebook chronology ("First in March we tried assay 1, which broke..."). Organize by logical storyline: open with the primary hypothesis or central benchmark, advance through mechanistic decomposition and robustness/sensitivity checks, and conclude with boundary conditions and failure modes. Use declarative full-sentence claim subheadings in experimental biology (e.g., Figueroa et al., 2023: "Protein G2 of phage H70 is an active anti-CRISPR of the family AcrIF7") versus descriptive topic subheadings in clinical medicine, economics, and math (e.g., Martinson et al., 2023: "Primary comparison: Contemporaneous TUTT versus control clinics").',
          'Construct Results paragraphs around Swales and Feak\'s (2012) three-element sequence: (1) Locating - attach concise parenthetical pointers to substantive scientific claims ("Platinum ORR activity was fourfold higher in HNO3 than in H2SO4 at 0.9 V_RHE (Fig. 3a)") instead of hollow meta-openers ("Figure 3a shows the results of our experiment"); (2) Highlighting - synthesize patterns alongside absolute and relative magnitudes, 95% CIs, and exact p-values without mechanically reciting every cell of a table (see Martinson et al., 2023 reporting unadjusted ITT difference before adjusted IRR); and (3) Noting Exceptions - explicitly document outliers, null subsets, and failure modes, tracing failures directly back to simplifying assumptions as Junge et al. (2023) do for their robotic raspberry physical twin.',
          'Maintain strict tense discipline: simple past for observed measurements and completed analyses; simple present for what a visual figure or table structurally displays ("Figure 1 depicts...").',
        ],
        keyTakeaway: 'Let prose state the claim-driven pattern, key effect sizes, and candid exceptions; let figures and tables store the complete lookup data.',
      },
      {
        heading: '3. Stand-Alone Figure Legends, Table Captions & Supplementary Discipline',
        body: [
          'Grounded in Rougier, Droettboom, and Bourne (2014, "Ten Simple Rules for Better Figures," PLOS Computational Biology 10(9):e1003833; DOI: 10.1371/journal.pcbi.1003833), every figure legend must satisfy the Stand-Alone Rule: a specialist scanning only the figure and caption - without flipping back to Methods or Results prose - must grasp what was tested, what each mark encodes, and how uncertainty was computed.',
          'Verify four mandatory legend components before submission: (1) Concise bold title phrase summarizing the full multi-panel figure ("Accuracy of AlphaFold on recent PDB structures." - Jumper et al., 2021, Fig. 2); (2) Essential experimental/analytic context (molarity, temperature, filter cutoff) without pasting whole Methods paragraphs; (3) Complete visual encoding key defining every panel (a, b, c), color, symbol, scale bar, exact sample size n AND unit of analysis (e.g., "n = 3,144 protein chains", never bare "n = 3"), and exact error-bar meaning (SD, SEM, IQR, or 95% CI); and (4) Statistical test name, sidedness, multiplicity adjustment, and interval method ("Points correspond to the mean accuracy; error bars are 95% confidence intervals (Student t-test) of the mean on a per-residue basis." - Jumper et al., 2021, Fig. 2b).',
          'Place Table titles ABOVE the table and explanatory footnotes BELOW defining every abbreviation, unit, missing-data code (NA), and superscript. Use Supplementary Information strictly for auxiliary sensitivity tables, extended spectra, and raw verification proofs - never to conceal key limitations or core evidence needed to evaluate the paper\'s primary claim.',
        ],
        keyTakeaway: 'Every Figure Legend requires four non-negotiable parts: bold title, minimal context, complete visual/error-bar/n key, and exact statistical test specification.',
      },
    ],
    labData: {
      title: 'Authentic Methods Voice-Shifting, Operational Specs & Storyline Results (CC BY 4.0)',
      venue: 'PLOS Biology | Communications Chemistry | Communications Engineering | PLOS Medicine',
      citation: 'Verbatim CC BY 4.0 excerpts from Dethlefsen et al. (2008, DOI: 10.1371/journal.pbio.0060280), Kamat et al. (2022, DOI: 10.1038/s42004-022-00635-1), Matarazzo et al. (2022, DOI: 10.1038/s44172-022-00025-4), Martinson et al. (2023, DOI: 10.1371/journal.pmed.1004237), and Junge et al. (2023, DOI: 10.1038/s44172-023-00089-w).',
      license: 'CC BY 4.0',
      paragraphs: [
        {
          heading: '1. Methods Passive-to-Active Voice Shift (Dethlefsen et al., 2008, PLOS Biology)',
          spans: [
            {
              text: 'Healthy adults who had not taken any antibiotics within the previous year were recruited to donate stool samples before, during, and after a short course of ciprofloxacin (Cp) (500 mg twice a day for 5 d), typical of the treatment prescribed, e.g., for an uncomplicated urinary tract infection. Samples of approximately 5 g were collected in sterile plastic containers by the participants themselves and immediately stored in home freezers until brought to the laboratory (within several days) for storage at -80 C. ',
              move: 'method',
              note: 'Legitimate Past Passive: participants and stool samples are the grammatical characters undergoing standardized clinical recruitment and storage (-80 C, 500 mg twice daily for 5 d).',
            },
            {
              text: 'From a larger number of samples collected, we chose five time points spanning an 8-mo interval from each of three participants for analyses...',
              move: 'claim',
              note: 'Deliberate Active "We" Shift: switches immediately to active agency ("we chose") the instant an analytical subset-selection judgment enters the workflow.',
            },
          ],
        },
        {
          heading: '2. Reproducible Reagent Purity & Operational Definitions (Kamat 2022 & Matarazzo 2022)',
          spans: [
            {
              text: 'We prepared 0.1 M (pH 1) electrolyte solutions for three strong acids using new stock solutions of the highest purity commercially available: perchloric (99.999% trace metals basis, GFS Chemicals - Veritas Double Distilled), nitric (99.999% trace metals basis, Sigma-Aldrich), and sulfuric (99.999% trace metals basis, Alfa Aesar). ',
              move: 'method',
              note: 'Chemistry Reproducibility Gold Standard (Kamat et al., 2022): active "We prepared", exact concentration/pH, 99.999% purity grade, and commercial vendors because trace impurities alter Pt catalysis drastically.',
            },
            {
              text: 'Controlled data is defined as a dataset for which analysts had complete control over all seven controllability dimensions. Uncontrolled data is defined as a dataset in which analysts had no control over any of the seven controllability dimensions. Partially controlled data are data that are neither controlled nor uncontrolled. Table 6 provides details on the controllability of each dataset.',
              move: 'evidence',
              note: 'Present-Tense Operational Taxonomy (Matarazzo et al., 2022): clean parallel definitions mapping abstract concepts to mutually exclusive empirical categories with a table pointer.',
            },
          ],
        },
        {
          heading: '3. Quantitative Primary Results (Martinson et al., 2023, PLOS Medicine)',
          spans: [
            {
              text: 'The unadjusted intention to treat between-arm difference in TB diagnoses by either or both Ultra and liquid culture per month was -1.96 (95% CI -7.22, 3.30). ',
              move: 'result',
              note: 'Absolute Unadjusted ITT Estimate First: pairs exact point estimate with full 95% confidence interval and explicit diagnostic assay definition.',
            },
            {
              text: 'The incidence rate ratio (IRR), comparing the 2 arms, using Pearson regression to adjust for province and stratification by the number of TB patients diagnosed, was 1.14 (95% CI 0.94, 1.38, p = 0.46).',
              move: 'result',
              note: 'Adjusted Relative Measure + Exact p-Value: names exact regression covariates and reports exact p = 0.46 (never "p = NS").',
            },
          ],
        },
        {
          heading: '4. Results Element 3: Failure-Mode Analysis (Junge et al., 2023, Communications Engineering)',
          spans: [
            {
              text: 'In one case, the raspberry is out of reach of the range of the robot arm. In another case, the raspberry is cluttered by other raspberries which are un-ripe. ',
              move: 'limitation',
              note: 'Noting Exceptions Candor: dissects the exact field failure cases rather than reporting only headline harvesting success.',
            },
            {
              text: 'Both of the two example cases are not captured by the physical twin, as the physical twin was a single raspberry hanging vertically in an uncluttered space in range of the arm.',
              move: 'implication',
              note: 'Causal Link to Simulator Assumption: traces real-world failures directly back to the simplifying boundary condition built into the laboratory model.',
            },
          ],
        },
      ],
    },
    paperIds: ['martinson-2023', 'dethlefsen-2008'],
    languageFunctionIds: ['fn-07', 'fn-08'],
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Audit a Defective Results Sentence & Figure Legend',
        prompt: 'Inspect the simulated Results sentence and Figure Legend below and select the diagnosis identifying its core reproducibility and stand-alone visual defects.',
        jaPrompt: '以下の模擬Results文と図キャプションを監査し、再現性および図表の独立性に関する核心的欠陥を正確に指摘する選択肢を選びなさい。',
        passage: '[Simulated Draft]\nResults: "Figure 2 shows the results of our scaffold compression test. Hydrogel B performed significantly better than Hydrogel A (p < 0.05)."\nFigure 2 Legend: "Compression test results. Error bars show variation across experiments (n = 3). Asterisk indicates significance."',
        options: [
          {
            label: 'The Results sentence uses past tense ("performed") instead of future tense.',
            flawType: 'Tense confusion',
            rationale: 'Past tense is correct for completed measurements in Results; the defects lie in information density, statistical precision, and legend completeness.',
          },
          {
            label: 'Results opens with a low-information meta-opener ("Figure 2 shows...") and omits effect sizes, units, CIs, and exact p-value; meanwhile the Legend fails the Stand-Alone Rule by omitting test conditions, exact error-bar definition (SD vs. SEM vs. 95% CI), unit of n = 3 (technical vs. biological replicates), and the statistical test name/alpha.',
            flawType: 'Non-Stand-Alone Legend & Empty Statistical Prose',
            rationale: 'Correct! Attach "(Fig. 2)" to a quantitative pattern sentence, report exact means/differences + 95% CIs + exact p-value, and make the legend explicitly define experimental context, n unit, error-bar type, and statistical test.',
          },
          {
            label: 'Figure legends must always sit ABOVE the figure while table titles sit BELOW.',
            flawType: 'Layout reversal',
            rationale: 'Backwards: standard scholarly layout places Table titles ABOVE tables (with footnotes below) and Figure legends BELOW figures.',
          },
          {
            label: 'Results sections are prohibited from mentioning exceptions or delaminated samples.',
            flawType: 'Reporting misconception',
            rationale: 'Swales & Feak Element 3 explicitly requires noting exceptions, outliers, and failure modes inside Results.',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Draft a Storyline Results Paragraph & Stand-Alone Figure Legend',
        prompt: 'Using the clearly labeled simulated instructional hydrogel bench-test dataset below, write BOTH: (1) a concise 75-100 word Results paragraph applying Swales & Feak\'s Locating -> Highlighting -> Noting Exceptions (attaching "(Fig. 2)" to the claim, never opening with "Figure 2 shows..."), AND (2) a complete 55-80 word 4-component Stand-Alone Figure 2 Legend.',
        jaPrompt: '下記の模擬ハイドロゲル圧縮試験データを用い、(1) Locating->Highlighting->Noting Exceptionsに従う75-100語のResults段落（"Figure 2 shows..."で始めないこと）と、(2) 4要素を備えた55-80語の単独完結型Figure 2キャプションを作成しなさい。',
        sourceMaterial: '[Simulated Instructional Biomaterials Dataset for Results & Legend Practice]\n- System: Three injectable biocompatible hydrogel formulations (Formulation A: unmodified alginate; Formulation B: dual-crosslinked alginate-chitosan; Formulation C: silica-reinforced alginate) incubated for 14 days in simulated body fluid (SBF, pH 7.4, 37 C).\n- Sample size & unit: n = 12 independently fabricated hydrogel cylinders per formulation (total N = 36).\n- Primary endpoint: 14-day retention of initial uniaxial compressive modulus (% of Day 0 baseline), mean +/- SD (95% CI):\n  * Formulation A: 54.2 +/- 6.8% (95% CI: 49.9%-58.5%)\n  * Formulation B: 86.4 +/- 5.1% (95% CI: 83.2%-89.6%)\n  * Formulation C: 79.1 +/- 11.4% (95% CI: 71.9%-86.3%)\n- Statistical test: Two-sided Welch one-way ANOVA (F(2, 20.4) = 58.6, p < 0.001) followed by Games-Howell pairwise comparisons: B vs. A mean difference +32.2 percentage points (95% CI: +26.0 to +38.4 pp, p < 0.001); B vs. C mean difference +7.3 pp (95% CI: -1.8 to +16.4 pp, p = 0.13).\n- Exception / failure mode: Two of 12 cylinders in Formulation C developed visible surface delamination by Day 14 (retaining only 56% and 59% modulus), explaining Formulation C\'s wider dispersion (SD = 11.4%).',
        targetWords: '130-180 words total (Results paragraph + Figure 2 Legend)',
        criteria: [
          'Opens the Results paragraph with the substantive scientific finding and a parenthetical "(Fig. 2)" pointer rather than "Figure 2 shows...".',
          'Reports exact magnitudes, units, 95% CIs, percentage-point differences, and exact p-values (including p = 0.13 for B vs. C without spin).',
          'Explicitly reports the Formulation C delamination exception (2/12 cylinders) and links it to higher variance.',
          'Includes all four Stand-Alone Figure Legend components: bold title, SBF incubation context, complete visual/error-bar/n-unit key, and exact statistical test (two-sided Welch ANOVA + Games-Howell).',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Bioengineering IMRaD Style (Descriptive Subheading)',
            text: 'Results - 14-day compressive modulus retention:\nDual-crosslinked alginate-chitosan scaffolds (Formulation B) retained substantially more mechanical stiffness after 14 days in simulated body fluid than unmodified alginate controls (Formulation A), whereas mean retention differed modestly from silica-reinforced scaffolds (Formulation C) (Fig. 2). Formulation B preserved 86.4 +/- 5.1% of baseline compressive modulus (95% CI: 83.2%-89.6%) versus 54.2 +/- 6.8% for Formulation A (mean difference +32.2 percentage points [pp], 95% CI: +26.0 to +38.4 pp, Games-Howell p < 0.001). Formulation C averaged 79.1 +/- 11.4% (95% CI: 71.9%-86.3%; B vs. C difference +7.3 pp, 95% CI: -1.8 to +16.4 pp, p = 0.13), but exhibited wide variance because 2 of 12 cylinders developed surface delamination by Day 14 (56% and 59% retention).\n\nFigure 2. Fourteen-day compressive modulus retention across three hydrogel formulations. Scaffolds were incubated in simulated body fluid (pH 7.4, 37 C) for 14 days. Bars display mean percentage of Day 0 uniaxial compressive modulus; dots show individual independently fabricated hydrogel cylinders (n = 12 per group); error bars denote 95% confidence intervals. Group comparisons used two-sided Welch ANOVA (F(2, 20.4) = 58.6, p < 0.001) with Games-Howell post-hoc tests (B vs. A, p < 0.001; B vs. C, p = 0.13).',
            whyItWorks: 'Attaches "(Fig. 2)" cleanly to the headline comparison, distinguishes percentage points accurately, candidly diagnoses the 2/12 Formulation C delaminations, and satisfies every Rougier et al. (2014) stand-alone legend criterion.',
          },
          {
            label: 'Approach B: Materials Science IRDaM Style (Declarative Subheading + Micro-Method Signpost)',
            text: 'Dual crosslinking stabilizes hydrogel stiffness while avoiding silica-associated delamination.\nTo test hydrolytic durability before mechanical loading, we incubated n = 12 independently cast cylinders per formulation in pH 7.4 simulated body fluid at 37 C for 14 days (Fig. 2). Formulation B maintained 86.4% of initial compressive modulus (SD 5.1%, 95% CI 83.2%-89.6%), exceeding unmodified Formulation A (54.2 +/- 6.8%) by 32.2 percentage points (95% CI +26.0 to +38.4 pp, p < 0.001). Although silica-reinforced Formulation C achieved a comparable group mean (79.1 +/- 11.4%; difference vs. B: +7.3 pp, 95% CI -1.8 to +16.4 pp, p = 0.13), two cylinders delaminated at the surface (56% and 59% retention), doubling group dispersion.\n\nFigure 2. Dual-crosslinked hydrogels retain higher and more uniform 14-day compressive stiffness. Percentage of Day 0 uniaxial modulus after 14-day incubation in simulated body fluid (pH 7.4, 37 C). Circles denote individual independent hydrogel cylinders (n = 12/formulation; open symbols mark two delaminated Formulation C specimens); horizontal lines and whiskers show group means and 95% CIs. Two-sided Welch ANOVA (p < 0.001) with Games-Howell pairwise tests.',
            whyItWorks: 'Adds a crisp 1-sentence micro-method signpost for IRDaM readers who have not seen Methods yet, uses a declarative claim subheading, and explicitly encodes the two delaminated specimens inside the figure legend visual key.',
          },
        ],
      },
    },
  },

  {
    id: '20',
    partId: 'part-06',
    legacyIds: ['05.06'],
    title: 'Discussions, Limitations, Alternative Explanations & Conclusions',
    jaTitle: '考察（Discussion）・限界・代替説明と結論（Conclusion）の構築',
    subtitle: 'Master the five-stage inverted-funnel Discussion, write honest limitations that reshape conclusions without self-sabotage, and replace vacuous future directions.',
    jaSubtitle: '逆漏斗型の5段階Discussion構成、結論の信頼性を高める誠実な限界記述、そして「さらなる研究が必要」を排した反証可能な今後の課題の書き方を習得する。',
    guidingQuestion: 'How does an authoritative Discussion answer the Research Question first, confront rival explanations and limitations honestly, and end without repeating the Abstract?',
    jaGuidingQuestion: '説得力のある考察（Discussion）は、いかにして第1文で研究課題に直接答え、代替説明と研究限界を誠実に検討し、要旨の焼き直しではない結論へと着地させるのか。',
    estMinutes: 35,
    labKind: 'manuscript-xray',
    pillars: {
      what: 'A publication-grade Discussion reverses the Introduction\'s funnel (moving outward from study-specific answer to field-level significance) across five disciplined stages distilled from Hopkins & Dudley-Evans (1988), Yang & Allison (2003), and Swales & Feak (2012), followed by a synthesizing Conclusion that avoids Abstract copy-paste and empty "more research is needed" endings.',
      why: 'Peer reviewers flag three chronic Discussion defects: burying the main answer under recycled Introduction background, writing ritualized "apology-list" Limitations that either dismiss flaws defensively or collapse the entire paper, and tacking on copy-pasted Conclusions or vague future-work cliches.',
      how: 'Lead Discussion Sentence 1 with a direct, spin-free verdict on the primary Research Question (even when null, as in Martinson et al., 2023); explain convergence and divergence with prior studies via design/sample differences; separate demonstrated mechanisms from testable hypotheses; treat Limitations analytically (naming exact confounders, robustness checks, and bounded inferences, as in Penner et al., 2023); and close with concrete, falsifiable next-step questions.',
      whenNot: 'Do not create a redundant standalone Conclusions section when your target biomedical or Nature-family journal expects the closing synthesis inside the final Discussion paragraph. Never introduce new statistics, unanalyzed subgroups, or surprise citations in the Conclusion.',
    },
    jaSummary: 'Discussionは序論と逆の「逆漏斗（狭い自社結果→広い学術的含意）」を描く。Hopkins & Dudley-Evans (1988) とYang & Allison (2003) の知見を統合し、本課では5段階のDiscussion設計図を提示する：(1) 第1文でRQへの直接回答（目標未達でもMartinson et al. 2023のように率直に述べる）、(2) 先行研究との一致・乖離の設計論的比較、(3) 実証済み知見と検証仮説を峻別した機序・代替説明（Dudschig 2022, Figueroa 2023）、(4) 防衛的否定も自滅も避け頑健性検証へ繋ぐ誠実な限界（Penner et al. 2023）、(5) 外的妥当性の範囲内に収めた含意と反証可能な次段階の問い。さらに要旨の丸写し・新データ奇襲・空虚な結びを排除するConclusion設計を実践する。',
    sections: [
      {
        heading: '1. The Five-Stage Inverted-Funnel Discussion Blueprint',
        body: [
          'Hopkins and Dudley-Evans (1988, English for Specific Purposes 7(2):113-121; DOI: 10.1016/0889-4906(88)90029-4) mapped 11 cyclical rhetorical moves across Discussion sections, discovering that Statement of Results is the sole obligatory move. Yang and Allison (2003, ESP 22(4):365-385; DOI: 10.1016/s0889-4906(02)00026-1) traced how expert writers cycle outward from concrete findings to disciplinary significance. For practical authoring, distill those findings into a five-stage inverted funnel:',
          'Stage 1 (Direct Answer to the RQ): Open paragraph 1 immediately with your central verdict in plain prose - zero recycled background! If your primary target was missed, state it candidly in sentence 1 as Martinson et al. (2023, PLOS Medicine) do: "We did not meet our stated goal of diagnosing an additional 25% more adults..." Stage 2 (Literature Synthesis - Convergence & Divergence): Do not merely list papers that agree with you; explain mechanistically or methodologically why your magnitudes agree with or depart from landmark prior studies (differences in sampling frame, follow-up window, control condition, or outcome coding).',
          'Stage 3 (Mechanistic Interpretation & Alternative Explanations): Distinguish cleanly between what your data actually demonstrated and what remains a testable hypothesis (Kamat et al., 2022: "One such possibility... Rigorous operando studies... would help probe this hypothesis"), and actively neutralize tempting false leads - as Dudschig (2022) does when testing whether an isolated Experiment 2 error-rate subset effect survives pooling across Experiments 1 and 2.',
        ],
        keyTakeaway: 'Start Discussion Sentence 1 with an unmistakable, spin-free answer to your primary question, then move systematically through literature divergence and alternative explanations.',
      },
      {
        heading: '2. Honest Limitations That Reshape Conclusions (Without Self-Sabotage)',
        body: [
          'Stage 4 (Honest Limitations) separates trustworthy scientists from defensive advocates. Novice manuscripts typically fall into one of two twin traps: defensive dismissal ("Although our sample was small and cross-sectional, this did not affect our conclusions") or ritual self-sabotage (ending the manuscript on a demoralizing laundry list of weaknesses that leaves reviewers asking why the study should be published at all).',
          'Instead, write analytical limitations with three moving parts: (1) Name the exact methodological constraint, unmeasured confounder, or external-validity boundary specifically (never generic "our sample was limited"); (2) Explain the direction and mechanism of potential bias (e.g., would confounding likely inflate or attenuate the observed estimate?); and (3) State transparently what sensitivity checks were performed and which core conclusions still hold robustly inside bounded scope.',
          'Look at how Penner et al. (2023, Nature Human Behaviour, CC BY 4.0) model Stage 4 in their dedicated Limitations subsection: they name exact cross-national institutional confounders ("parental leave policies, the availability and prevalence of part-time work, and the relevance of occupations and firms differ across our 15 countries"), immediately direct readers to Supplementary sensitivity checks testing alternative model and variable definitions, and bound their observational decomposition strictly to non-causal language.',
        ],
        keyTakeaway: 'Effective limitations specify exact confounders, evaluate bias direction, report sensitivity checks, and clarify what inferences remain defensible within clear boundaries.',
      },
      {
        heading: '3. Calibrated Significance, Non-Copy-Paste Conclusions & Falsifiable Next Steps',
        body: [
          'Stage 5 (Broader Significance) and standalone Conclusions (where journal structure includes one) execute three moves codified by Yang and Allison (2003): summarizing the study at a higher conceptual altitude than Results, evaluating its bounded contribution, and drawing concrete theoretical, methodological, or practical deductions.',
          'Eliminate three pervasive Conclusion anti-patterns: (1) Abstract Copy-Paste - an Abstract previews a study the reader has not seen yet, whereas a Conclusion synthesizes what the reader now understands after witnessing the methods, data, and limitations; (2) New Data Ambush - never introduce new numbers, subgroup p-values, or surprise citations in the closing paragraph; and (3) Vacuous Future Directions ("More research is needed to confirm these findings").',
          'Replace empty filler with falsifiable next-step questions that name the exact missing variable, mechanism, or transfer setting - exemplified verbatim by Martinson et al. (2023): "The key questions that remain are whether this approach provides a morbidity, mortality, and transmission benefit, and whether it is possible for TUTT to be implemented in a sustainable way, especially in settings with fewer resources or lower HIV prevalence than South Africa."',
        ],
        keyTakeaway: 'Close by synthesizing what the evidence and limitations jointly establish, and specify falsifiable next-step questions rather than repeating your Abstract or declaring "more research is needed."',
      },
    ],
    labData: {
      title: 'Five-Stage Authentic Discussion & Conclusion Architecture (All CC BY 4.0)',
      venue: 'PLOS Medicine | Royal Society Open Science | PLOS Biology | Nature Human Behaviour',
      citation: 'Verbatim CC BY 4.0 excerpts from Martinson et al. (2023, DOI: 10.1371/journal.pmed.1004237), Dudschig (2022, DOI: 10.1098/rsos.210550), Figueroa et al. (2023, DOI: 10.1371/journal.pbio.3002072), and Penner et al. (2023, DOI: 10.1038/s41562-022-01470-z).',
      license: 'CC BY 4.0',
      paragraphs: [
        {
          heading: 'Stage 1: Direct Anti-Spin Verdict First (Martinson et al., 2023, PLOS Medicine Discussion Opening)',
          spans: [
            {
              text: 'We did not meet our stated goal of diagnosing an additional 25% more adults with laboratory-confirmed pulmonary TB by augmenting symptom-directed TB testing in clinics with systematic universal TB testing of individuals at high risk of TB disease. ',
              move: 'claim',
              note: 'Stage 1 Direct Answer: states the missed prespecified primary goal bluntly in Sentence 1 instead of burying it beneath a favorable secondary analysis.',
            },
            {
              text: 'The primary contemporaneous between-arm comparison was a nonsignificant 14% increase in TB diagnoses in intervention clinics.',
              move: 'result',
              note: 'Primary Estimate Anchor: pairs the honest verdict immediately with the exact primary ITT relative magnitude before turning to secondary analyses.',
            },
          ],
        },
        {
          heading: 'Stages 2-3: Neutralizing Alternative/Subgroup Explanations (Dudschig 2022 & Figueroa 2023)',
          spans: [
            {
              text: 'Across all these analyses, no converging evidence in favour of the cross-domain CSE could be found in the RT data and the ER data, except for an effect in the ER data for the subset analyses within Experiment 2 only. It must be noted that the ER effect was not evident in the combined analysis of Experiments 1 and 2. ',
              move: 'evidence',
              note: 'Subgroup Convergence Audit (Dudschig, 2022): reports an isolated Experiment 2 subset finding transparently while showing why pooled evidence refutes over-interpretation.',
            },
            {
              text: 'The fact that proteins in sc5 share 62% similarity with those of the subcluster 1 (Table A in S2 Data), and can therefore be easily detected as potential homologs through BLAST searches, prompts us to be cautious about how we infer anti-CRISPR functions from sequence homology information.',
              move: 'hedge',
              note: 'Mechanistic Caution Anchored to Data (Figueroa et al., 2023): ties a specific quantitative homology finding (62%) directly to an interpretive boundary against functional overclaiming.',
            },
          ],
        },
        {
          heading: 'Stage 4: Analytical Limitations Without Self-Sabotage (Penner et al., 2023, Nature Human Behaviour)',
          spans: [
            {
              text: 'Large-scale comparative analyses contain numerous challenges around data harmonization and ensuring that analytic decisions that are appropriate in some contexts are not problematic in others. ',
              move: 'limitation',
              note: 'Structural Methodological Constraint: identifies harmonization across heterogeneous administrative datasets explicitly.',
            },
            {
              text: 'Although we sought to ensure that the analyses conducted in each country are comparable, factors like parental leave policies, the availability and prevalence of part-time work, and the relevance of occupations and firms differ across our 15 countries.',
              move: 'limitation',
              note: 'Concrete Confounders Named: avoids vague filler by enumerating three exact institutional mechanisms that vary cross-nationally (followed in the paper by supplementary robustness pointers).',
            },
          ],
        },
        {
          heading: 'Stage 5 & Conclusion: Falsifiable Next-Step Questions (Martinson et al., 2023, PLOS Medicine)',
          spans: [
            {
              text: 'The key questions that remain are whether this approach provides a morbidity, mortality, and transmission benefit, and whether it is possible for TUTT to be implemented in a sustainable way, especially in settings with fewer resources or lower HIV prevalence than South Africa.',
              move: 'implication',
              note: 'Anti-Cliche Future Directions: replaces "more research is needed" with concrete downstream clinical endpoints (morbidity, mortality, transmission) and explicit external-validity test settings.',
            },
          ],
        },
      ],
      alignmentChecklist: [
        {
          label: 'Sentence 1 Answers the Primary RQ Directly',
          note: 'Zero recycled Intro background; primary outcome stated first regardless of whether positive or null.',
        },
        {
          label: 'Limitations Specify Confounders & Bounded Robustness',
          note: 'Avoids both defensive dismissal ("this did not affect our results") and demoralizing self-sabotage.',
        },
        {
          label: 'Conclusion Synthesizes Without Abstract Copy-Paste or New Data',
          note: 'Closes with concrete, falsifiable next-step questions specifying exact variables, populations, or designs.',
        },
      ],
    },
    paperIds: ['penner-2023', 'dudschig-2022'],
    languageFunctionIds: ['fn-09', 'fn-11', 'fn-14'],
    practice: {
      diagnostic: {
        kind: 'order',
        title: 'Sequence the Five-Stage Inverted-Funnel Discussion',
        prompt: 'Reorder the five scrambled Discussion sentences from a simulated instructional urban-transit sleep study into the canonical 5-stage inverted funnel (Direct Verdict -> Literature Comparison -> Mechanistic/Alternative Account -> Honest Limitation -> Falsifiable Future Direction).',
        jaPrompt: '以下の模擬研究（夜間騒音と睡眠効率）のDiscussion 5文を、逆漏斗型5段階（直接回答→先行研究比較→機序・代替説明→誠実な限界→反証可能な今後の課題）の正しい順序に並べ替えなさい。',
        items: [
          'Two methodological constraints bound these inferences: bedroom sound meters were placed at exterior windows rather than bedside, and we did not measure caffeine intake or shift-work schedules, both of which could independently fragment sleep.',
          'Our cross-sectional findings align with European airport-noise cohorts showing elevated awakenings above 45 dBA, though our effect estimate is smaller than lab sleep-chamber trials that eliminate home habituation.',
          'Prospective crossover studies pairing indoor bedside dosimeters with acoustic window-retrofit interventions are needed to test whether reducing indoor night peaks below 40 dBA causally restores deep-sleep duration.',
          'Living within 150 meters of an elevated rail corridor was associated with an 18-minute shorter nightly actigraphy-measured sleep duration (95% CI: -27 to -9 min), though causality cannot be established from this cross-sectional survey.',
          'One plausible pathway is autonomic micro-arousal triggered by intermittent 55-68 dBA train pass-bys rather than steady ambient traffic noise, though residential self-selection into lower-rent transit corridors remains a viable alternative explanation.',
        ],
        correctOrder: [3, 1, 4, 0, 2],
        rationale: 'Index 3 delivers Stage 1 (Direct Answer to the RQ with exact effect size, CI, and observational calibration). Index 1 executes Stage 2 (Literature Comparison accounting for why field vs. lab magnitudes differ). Index 4 executes Stage 3 (Mechanistic Pathway paired candidly with an Alternative Explanation: residential self-selection). Index 0 executes Stage 4 (Concrete Limitations naming exact measurement and unmeasured confounders). Index 2 lands Stage 5 (Falsifiable Future Direction specifying a concrete prospective retrofit design).',
      },
      writingTask: {
        title: 'Write Analytical Limitations & a Falsifiable Conclusion (Zero Self-Sabotage)',
        prompt: 'Using the clearly labeled simulated instructional observational dataset below, write a cohesive 120-160 word Discussion closing block (Limitations + Calibrated Implications/Next Step). You must: (1) name the specific confounders and explain how they constrain causal inference without defensively dismissing them, (2) clarify what practical inference still holds robustly, and (3) end with a falsifiable next-step study design instead of "more research is needed."',
        jaPrompt: '下記の模擬観察研究データをもとに、120-160語でDiscussion終盤の「限界記述＋較正された結論・反証可能な次段階の問い」を執筆しなさい。防衛的否定も自滅も避け、具体的な交絡要因・維持される推論範囲・検証可能な次の研究設計を明示すること。',
        sourceMaterial: '[Simulated Instructional Observational Dataset for Limitations & Conclusion Practice]\n- Study design: Cross-sectional ecological analysis across 38 urban school districts over one academic year (N = 41,200 elementary students).\n- Key finding: Each 5 ug/m^3 higher annual district-level outdoor PM2.5 concentration was associated with an 18% higher rate of pediatric asthma emergency-department (ED) visits (adjusted IRR = 1.18, 95% CI: 1.07-1.30, p = 0.001) after controlling for district median household income and baseline clinic density.\n- Sensitivity check already run: Excluding the 3 industrial-port districts with extreme PM2.5 values attenuated the IRR modestly to 1.14 (95% CI: 1.03-1.26), keeping direction consistent.\n- Key unmeasured limitations & alternative explanations:\n  1. Outdoor district-level air monitors do not measure indoor classroom/home allergens (mold, dust mites, gas-stove NO2), which may cluster in older housing stock.\n  2. Cross-sectional records lacked individual residential mobility histories (families moving in/out during the year) and inhaler controller-medication adherence.\n- What still holds: District outdoor PM2.5 reliably flags high-burden pediatric asthma zones even after income adjustment and outlier exclusion.',
        targetWords: '120-160 words',
        criteria: [
          'Names both exact limitations (district-level outdoor vs. indoor allergen/NO2 exposure; missing residential mobility and medication adherence) rather than vague caveats.',
          'Avoids defensive dismissal ("these limitations did not affect our findings") AND avoids self-sabotage by noting that excluding extreme industrial-port districts preserved the positive association (IRR 1.14, 95% CI 1.03-1.26).',
          'Keeps observational verb discipline ("associated with", "flags") without smuggling unsupported causal claims.',
          'Closes with a concrete, falsifiable next-step research design rather than empty "more research is needed" phrasing.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Public Health Epidemiology Integrated Limitations & Closing Paragraph',
            text: 'Several methodological constraints limit causal interpretation of these cross-sectional estimates. First, district-level outdoor PM2.5 monitors do not capture indoor classroom or household exposures - such as mold, dust mites, or gas-stove nitrogen dioxide - that frequently co-occur in older urban housing and may partially account for elevated emergency-department rates. Second, administrative district records lacked individual residential mobility histories and daily controller-inhaler adherence, introducing potential exposure misclassification and residual confounding. Nevertheless, excluding the three highest-pollution industrial-port districts attenuated the estimate only modestly (adjusted IRR 1.14, 95% CI 1.03-1.26), indicating that the spatial association is not driven solely by extreme outliers. While these ecological data cannot isolate ambient PM2.5 as a standalone causal driver, they identify persistent neighborhood-level asthma disparities. Prospective longitudinal cohorts combining personal indoor-outdoor particulate sensors with pharmacy-refill tracking and school HEPA-filtration trials are now required to test whether targeted indoor air remediation reduces acute pediatric visits.',
            whyItWorks: 'Names exact confounders and bias mechanics (co-occurring indoor triggers, exposure misclassification), uses the sensitivity check (IRR 1.14) to stabilize what remains robust, honors observational verbs, and finishes with a sharp falsifiable cohort/HEPA intervention design.',
          },
          {
            label: 'Approach B: Environmental Policy Separate Limitations + Standalone Conclusion',
            text: 'Limitations: Our ecological design cannot separate outdoor ambient PM2.5 from correlated indoor environmental triggers (mold, dust mites, and indoor NO2) common in aging buildings. Furthermore, because district records did not track family residential moves or preventive inhaler adherence, individual-level exposure duration and baseline disease management remain unmeasured. Still, the consistency of the association after income adjustment and exclusion of three industrial-port outlier districts (IRR 1.14, 95% CI 1.03-1.26) supports the stability of district-level risk stratification.\n\nConclusion: Across 38 school districts, elevated ambient PM2.5 consistently co-occurs with heightened pediatric asthma emergency visits even after socioeconomic adjustment. Although cross-sectional monitoring cannot prove single-pollutant causation, it offers health departments an actionable screening map for prioritizing clinical outreach. Evaluating whether air-quality interventions directly lower emergency admissions will require longitudinal multi-year follow-up linking household allergen audits and school air-filtration rollouts to individual patient records.',
            whyItWorks: 'Demonstrates crisp separation between Limitations and a non-copy-paste standalone Conclusion, pivoting smoothly from ecological screening utility to a concrete longitudinal policy-evaluation test.',
          },
        ],
      },
    },
  },

  {
    id: '21',
    partId: 'part-06',
    legacyIds: ['05.08'],
    title: 'Full Authentic Research Manuscript Walkthrough',
    jaTitle: '実在オープンアクセス原著論文の通読・垂直的一貫性ウォークスルー',
    subtitle: 'Read an unbroken multi-section manuscript surface end-to-end and audit vertical coherence from Title and Gap through Methods, Results, and Limitations.',
    jaSubtitle: '断片化されていない連続した原著論文サーフェスを通読し、タイトル・序論の約束・方法・結果・考察・限界を貫く「垂直的一貫性」を総点検する。',
    guidingQuestion: 'How do you verify vertical coherence across an entire research manuscript so that every promise made in the Title and Introduction is faithfully honored in Methods, Results, and Discussion?',
    jaGuidingQuestion: 'タイトルと序論で立てた約束が、方法・結果・考察・結論のすべてにおいてズレなく履行されているか（垂直的一貫性）を、論文全体でどう監査するか。',
    estMinutes: 40,
    labKind: 'manuscript-reader',
    pillars: {
      what: 'Vertical coherence is the end-to-end logical contract binding every section of a manuscript into one auditable argument: the Title\'s scope matches the Introduction\'s gap and hypothesis, Methods operationalize the exact primary endpoint promised, Results report that exact primary estimate first, Discussion answers it directly without spin, and Conclusions bound future questions to the verified limitations.',
      why: 'Many manuscripts read fluently sentence-by-sentence yet fail peer review because sections drift apart during months of drafting: an Introduction promises causal evaluation in adults, Methods quietly substitute a short student convenience sample, Results lead with an unplanned subgroup, and Discussion claims policy impact unsupported by either.',
      how: 'Read the full manuscript continuously on an unfragmented paper surface (toggling rhetorical-move overlays on and off to preserve natural reading flow) and execute a 6-Point Vertical Coherence Audit tracing (1) Title <-> Intro RQ, (2) Intro Hypothesis <-> Methods Primary Endpoint, (3) Methods Model <-> Results Primary Estimate, (4) Results Primary Outcome <-> Discussion Sentence 1, (5) Results/Methods Anomalies <-> Limitations, and (6) Limitations <-> Future Questions.',
      whenNot: 'Do not read or revise a complete manuscript exclusively in fragmented isolated cards or single-paragraph snippets; micro-edits made in isolation frequently break cross-section parity (creating abstract-text mismatches or orphaned Introduction questions). Always perform a continuous whole-paper pass before submission.',
    },
    jaSummary: 'Part VIの総仕上げとして、2本の検証済みCC BY 4.0原著論文の連続通読ウォークスルーを行う。(1) 臨床医学IMRaDの模範であるMartinson et al. (2023, PLOS Medicine, TUTT試験) について、コロン複合型タイトル→序論仮説→無作為化手法→主解析の絶対差・調整IRR→目標未達を第1文で率直に認めるDiscussion→反証可能な持続可能性・感染伝播の課題へと至る「6点の垂直的一貫性」を検証する。(2) 対比軸として、分子生物学IRDaMの模範であるFigueroa et al. (2023, PLOS Biology) が、CARS圧縮要旨・宣言型Results小見出し・配列相同性62%に基づく慎重な考察で一貫性を保つ仕組みを対照観察する。',
    sections: [
      {
        heading: '1. The Six-Point Vertical Coherence Audit Across a Full Manuscript',
        body: [
          'Individual sections can look polished in isolation while the manuscript as a whole fractures across section boundaries. Before submitting any paper, audit six vertical alignment checkpoints continuously from Title to final sentence:',
          '(1) Title <-> Abstract <-> Introduction RQ: Do study design, population/system, and causal tier match identically across all three? (2) Introduction Hypothesis <-> Methods Primary Endpoint: Does Methods operationalize the exact comparator, sample, and primary outcome promised in the Introduction without silent outcome switching? (3) Methods Statistical Model <-> Results Numbers: Does every reported primary estimate, covariate adjustment, and interval in Results correspond transparently to the analytical model specified in Methods?',
          '(4) Results Primary Outcome <-> Discussion Sentence 1: Does Discussion open directly with the primary outcome - especially if null or mixed - rather than elevating an exploratory secondary result? (5) Methods/Results Anomalies <-> Limitations: Are outliers, attrition, missing controls, or subgroup discrepancies confronted directly in Limitations? (6) Limitations <-> Conclusions & Future Directions: Do the closing implications stay strictly inside the study\'s external-validity boundary while translating the unresolved limitations into falsifiable next-step questions?',
        ],
        keyTakeaway: 'A publishable paper is a vertically locked contract: changing a single claim in Discussion requires re-auditing Title, Abstract, Intro RQ, Methods, and Results for parity.',
      },
      {
        heading: '2. Walkthrough 1: Clinical IMRaD Vertical Coherence (Martinson et al., 2023, PLOS Medicine)',
        body: [
          'Martinson et al. (2023, PLOS Medicine 20(5):e1004237; DOI: 10.1371/journal.pmed.1004237; PMCID: PMC10263318; CC BY 4.0) illustrates unbroken vertical coherence in classic clinical IMRaD. Its Compound Title ("Evaluating systematic targeted universal testing for tuberculosis in primary care clinics of South Africa: A cluster-randomized trial (The TUTT Trial)") discloses intervention, setting, and randomized cluster design upfront. Its Introduction states a clear, directional hypothesis ("We hypothesized that targeting high-risk groups for universal TB testing, irrespective of whether they report symptoms or not, would identify additional patients with TB").',
          'Its CONSORT Methods randomize 62 clinics stratified by province and baseline TB volume and pre-specify monthly laboratory-confirmed pulmonary TB diagnoses (Ultra and/or liquid culture) as the primary intention-to-treat endpoint. Results deliver that exact primary comparison first: unadjusted ITT between-arm difference -1.96 per clinic month (95% CI -7.22, 3.30) and adjusted Poisson regression (printed verbatim as "Pearson regression" in the published Results sentence) IRR 1.14 (95% CI 0.94, 1.38, p = 0.46) - refusing to hide behind the more favorable secondary difference-in-differences result.',
          'Discussion Sentence 1 locks straight onto that primary verdict ("We did not meet our stated goal of diagnosing an additional 25% more adults... The primary contemporaneous between-arm comparison was a nonsignificant 14% increase..."), and the closing future-directions sentence translates trial scope boundaries into concrete falsifiable questions about morbidity, mortality, transmission, and sustainability in lower-resource or lower-HIV-prevalence settings.',
        ],
        keyTakeaway: 'Martinson et al. (2023) proves that a null primary trial becomes a flagship high-impact publication when vertical coherence, CONSORT transparency, and spin-free Discussion openings stay locked from title to conclusion.',
      },
      {
        heading: '3. Walkthrough 2: Molecular Biology IRDaM Contrast (Figueroa et al., 2023, PLOS Biology)',
        body: [
          'Contrasting Martinson et al. (2023) against Figueroa et al. (2023, PLOS Biology 21(4):e3002072; DOI: 10.1371/journal.pbio.3002072; PMCID: PMC10155984; CC BY 4.0) highlights how vertical coherence operates identically in spirit yet differently in surface layout inside an IRDaM biology article.',
          'Figueroa et al. use a crisp Descriptive Title ("Distribution and molecular evolution of the anti-CRISPR family AcrIF7") and compress Swales CARS Moves 1-3 cleanly into four Abstract sentences ("However, little is known about the distribution and sequence diversity of members within a family, nor how these traits influence the anti-CRISPR\'s function and evolution. Here, we use AcrIF7 to explore..."). Because PLOS Biology places Methods after Discussion (IRDaM), Results use declarative claim-stating subheadings ("Protein G2 of phage H70 is an active anti-CRISPR of the family AcrIF7") that carry the evolutionary narrative smoothly.',
          'Finally, the closing Discussion paragraph ties back cleanly to the Abstract\'s function-and-evolution question by anchoring quantitative evidence ("proteins in sc5 share 62% similarity with those of the subcluster 1 (Table A in S2 Data)") directly to disciplined methodological caution against inferring function from sequence homology alone.',
        ],
        keyTakeaway: 'Whether a manuscript uses clinical IMRaD or biological IRDaM, toggle overlays off to read continuously and verify that opening questions, primary evidence, and closing cautions lock together seamlessly.',
      },
    ],
    labData: {
      title: 'Full Multi-Section Walkthrough: Clinical IMRaD (Martinson 2023) & Biology IRDaM (Figueroa 2023)',
      venue: 'PLOS Medicine (2023) & PLOS Biology (2023)',
      citation: 'Verified CC BY 4.0 verbatim passages from Martinson et al. (2023, DOI: 10.1371/journal.pmed.1004237, PMCID: PMC10263318) and Figueroa et al. (2023, DOI: 10.1371/journal.pbio.3002072, PMCID: PMC10155984). Brief verified Methods bridge in Section 2 is explicitly bracketed.',
      doi: '10.1371/journal.pmed.1004237',
      license: 'CC BY 4.0',
      paragraphs: [
        {
          heading: '1. Title & Introduction Hypothesis (Martinson et al., 2023, PLOS Medicine - IMRaD)',
          spans: [
            {
              text: 'Evaluating systematic targeted universal testing for tuberculosis in primary care clinics of South Africa: A cluster-randomized trial (The TUTT Trial). ',
              move: 'territory',
              note: 'CONSORT Compound Title: front-loads intervention, disease, setting, and exact study design ("cluster-randomized trial") so scope and causal tier are transparent immediately.',
            },
            {
              text: 'We hypothesized that targeting high-risk groups for universal TB testing, irrespective of whether they report symptoms or not, would identify additional patients with TB.',
              move: 'claim',
              note: 'Introduction Directional Hypothesis (Move 3, Step 2): sets a falsifiable, pre-specified clinical promise that Methods, Results, and Discussion must answer directly.',
            },
          ],
        },
        {
          heading: '2. Methods Design Anchor (Verified Study Summary - Martinson et al., 2023)',
          spans: [
            {
              text: '[Verified CONSORT design summary from Martinson et al., 2023: Sixty-two primary care clinics in South Africa were randomized into targeted universal testing versus standard symptom-directed care, stratified by province and baseline TB diagnosis volume, with monthly laboratory-confirmed pulmonary TB diagnoses by Ultra and/or liquid culture analyzed by intention-to-treat Poisson regression with Pearson overdispersion scaling.]',
              move: 'method',
              note: 'Vertical Link #2 (Intro <-> Methods): directly operationalizes the exact population, comparator, and primary diagnostic outcome promised by the Title and Introduction hypothesis.',
            },
          ],
        },
        {
          heading: '3. Primary Results (Verbatim - Martinson et al., 2023, PLOS Medicine)',
          spans: [
            {
              text: 'The unadjusted intention to treat between-arm difference in TB diagnoses by either or both Ultra and liquid culture per month was -1.96 (95% CI -7.22, 3.30). ',
              move: 'result',
              note: 'Vertical Link #3 (Methods <-> Results): reports the exact unadjusted ITT primary endpoint first with absolute magnitude and 95% confidence interval.',
            },
            {
              text: 'The incidence rate ratio (IRR), comparing the 2 arms, using Pearson [sic: Poisson] regression to adjust for province and stratification by the number of TB patients diagnosed, was 1.14 (95% CI 0.94, 1.38, p = 0.46).',
              move: 'result',
              note: 'Adjusted Primary Estimate: mirrors the exact province and baseline-volume stratification stated in Methods, pairing IRR with full 95% CI and exact p = 0.46. Note the published text prints "Pearson regression" where Methods specify Poisson regression with Pearson overdispersion scaling - a helpful reminder to proofread statistical terms during Pass 4!',
            },
          ],
        },
        {
          heading: '4. Discussion Opening & Falsifiable Future Questions (Verbatim - Martinson et al., 2023)',
          spans: [
            {
              text: 'We did not meet our stated goal of diagnosing an additional 25% more adults with laboratory-confirmed pulmonary TB by augmenting symptom-directed TB testing in clinics with systematic universal TB testing of individuals at high risk of TB disease. The primary contemporaneous between-arm comparison was a nonsignificant 14% increase in TB diagnoses in intervention clinics. ',
              move: 'limitation',
              note: 'Vertical Link #4 (Results <-> Discussion Sentence 1): refuses Boutron spin by confronting the missed +25% target and +14% primary ITT estimate bluntly before discussing secondary analyses.',
            },
            {
              text: 'The key questions that remain are whether this approach provides a morbidity, mortality, and transmission benefit, and whether it is possible for TUTT to be implemented in a sustainable way, especially in settings with fewer resources or lower HIV prevalence than South Africa.',
              move: 'implication',
              note: 'Vertical Link #6 (Limitations <-> Future Directions): translates trial scope into concrete downstream endpoints and external-validity test settings.',
            },
          ],
        },
        {
          heading: '5. IRDaM Contrast Spine (Verbatim - Figueroa et al., 2023, PLOS Biology)',
          spans: [
            {
              text: 'Anti-clustered regularly interspaced short palindromic repeats (CRISPRs) are proteins capable of blocking CRISPR-Cas systems and typically their genes are located on mobile genetic elements. Since their discovery, numerous anti-CRISPR families have been identified. ',
              move: 'territory',
              note: 'IRDaM CARS Move 1 (Abstract): anchors biological context swiftly in two sentences.',
            },
            {
              text: 'However, little is known about the distribution and sequence diversity of members within a family, nor how these traits influence the anti-CRISPR\'s function and evolution. ',
              move: 'gap',
              note: 'IRDaM CARS Move 2: poses the exact sequence-diversity-to-function gap that frames every subsequent declarative Results subheading (e.g., "Protein G2 of phage H70 is an active anti-CRISPR of the family AcrIF7").',
            },
            {
              text: 'Here, we use AcrIF7 to explore the dissemination and molecular evolution of an anti-CRISPR family. ',
              move: 'claim',
              note: 'IRDaM CARS Move 3: announces the model system (AcrIF7) actively.',
            },
            {
              text: 'The fact that proteins in sc5 share 62% similarity with those of the subcluster 1 (Table A in S2 Data), and can therefore be easily detected as potential homologs through BLAST searches, prompts us to be cautious about how we infer anti-CRISPR functions from sequence homology information.',
              move: 'hedge',
              note: 'IRDaM Closing Vertical Lock (Discussion final paragraph): circles back directly to the Abstract\'s "function and evolution" question with a quantitative homology caveat (62%, Table A in S2 Data).',
            },
          ],
        },
      ],
      alignmentChecklist: [
        {
          label: '1. Title <-> Abstract <-> Intro RQ Parity',
          note: 'Design ("cluster-randomized trial"), setting (South African primary care), and intervention match word-for-concept across Martinson et al. (2023).',
        },
        {
          label: '2. Intro Hypothesis <-> Methods Primary Endpoint',
          note: 'Universal testing of high-risk adults regardless of symptoms maps directly onto monthly lab-confirmed TB diagnoses (Ultra/liquid culture) across 62 randomized clinics.',
        },
        {
          label: '3. Methods Model <-> Results Numbers',
          note: 'Poisson regression (printed as "Pearson regression" in the Results sentence) adjusted for province and baseline TB volume maps directly onto the reported primary estimate (IRR 1.14, 95% CI 0.94-1.38, p = 0.46).',
        },
        {
          label: '4. Results Primary Outcome <-> Discussion Sentence 1',
          note: 'Discussion opens directly with the missed +25% primary target and nonsignificant +14% primary ITT estimate (zero spin).',
        },
        {
          label: '5. Limitations & Boundary Conditions <-> Closing Questions',
          note: 'Both Martinson (2023) and Figueroa (2023) anchor closing cautions and future questions directly to their verified quantitative evidence and design scope.',
        },
      ],
    },
    paperIds: ['figueroa-2023', 'martinson-2023'],
    languageFunctionIds: ['fn-04', 'fn-08', 'fn-11'],
    practice: {
      diagnostic: {
        kind: 'spot-flaw',
        title: 'Spot a Multi-Section Vertical Coherence Rupture',
        prompt: 'Audit the simulated 4-part manuscript summary below and identify the diagnosis that captures its exact vertical coherence breaks across sections.',
        jaPrompt: '以下の模擬4部構成論文サマリーを監査し、セクション間で発生している垂直的一貫性の破綻を最も正確に指摘する診断を選びなさい。',
        passage: '[Simulated Broken Manuscript Spine]\nTitle: "A Smartphone Mindfulness App Permanently Eliminates Insomnia in Full-Time Shift Workers"\nIntro RQ: "We tested whether a 12-week mindfulness app causally reduces clinical insomnia severity among hospital nurses."\nMethods: "We administered a one-time 10-minute online cross-sectional survey to 112 undergraduate psychology students asking how often they used mindfulness apps and how well they slept last week."\nResults: "Self-reported app frequency correlated weakly with sleep-quality scores (r = 0.21, p = 0.03), while total sleep duration did not differ (p = 0.61)."\nDiscussion: "Our trial confirms that mindfulness apps cure chronic insomnia in shift-working clinicians and should replace cognitive behavioral therapy."',
        options: [
          {
            label: 'It fails because it uses IMRaD instead of IRDaM section ordering.',
            flawType: 'Architecture distraction',
            rationale: 'Reordering Methods to the end would not fix a single one of the severe mismatches among Title, Intro, Methods, Results, and Discussion.',
          },
          {
            label: 'Four simultaneous vertical coherence ruptures occur: population drift (shift-working nurses -> undergraduates), design/causal drift (12-week causal trial -> one-time cross-sectional survey), outcome drift (clinical insomnia severity -> weak correlation r = 0.21 with null duration p = 0.61), and extreme Discussion/Title spin ("permanently eliminates", "cure", "replace CBT").',
            flawType: 'Full-Manuscript Vertical Coherence Collapse',
            rationale: 'Correct! Every single vertical link fails: Title, Intro, Methods, Results, and Discussion describe incompatible populations, designs, outcomes, and epistemic certainty tiers.',
          },
          {
            label: 'It fails strictly because r = 0.21 has p = 0.03 rather than p < 0.001.',
            flawType: 'Threshold fixation',
            rationale: 'The error is not the p-value size, but misrepresenting a weak cross-sectional student correlation as a causal clinical trial curing insomnia in shift workers.',
          },
          {
            label: 'It should have deleted the null sleep-duration finding (p = 0.61) to improve narrative flow.',
            flawType: 'Outcome-reporting bias (spin)',
            rationale: 'Deleting an unfavorable null outcome is classic reporting bias / spin; vertical coherence requires reporting all planned outcomes honestly and calibrating claims downward to match.',
          },
        ],
        correctIndex: 1,
      },
      writingTask: {
        title: 'Repair a Vertically Fractured Four-Section Manuscript Spine',
        prompt: 'Take the verified underlying facts of the broken simulated study from the diagnostic above (one-time cross-sectional survey of N = 112 undergraduates; self-reported mindfulness-app frequency vs. past-week sleep quality r = 0.21, 95% CI 0.03-0.38, p = 0.03; self-reported total sleep duration r = 0.05, 95% CI -0.14 to 0.23, p = 0.61) and rewrite a vertically locked 130-170 word mini-manuscript spine containing: (1) Title, (2) 1-2 sentence Intro RQ, (3) 1-2 sentence Methods, (4) 1-2 sentence Results, and (5) 2-sentence Discussion verdict + falsifiable next step.',
        jaPrompt: '上記の破綻した模擬研究の実際のデータ（大学生112名への横断調査、アプリ使用頻度と睡眠の質の相関 r = 0.21 [95% CI 0.03-0.38], p = 0.03、総睡眠時間 r = 0.05 [95% CI -0.14 to 0.23], p = 0.61）に基づき、タイトル・序論RQ・方法・結果・考察と今後の課題が完全に一致した130-170語の論文骨格を作成しなさい。',
        sourceMaterial: '[Actual Underlying Data of Simulated Instructional Study]\n- Sample: N = 112 undergraduate psychology students at one university (convenience sample).\n- Design: Single-timepoint cross-sectional online survey (10 minutes).\n- Predictor: Self-reported frequency of mindfulness-app use during the past month.\n- Outcomes: (a) Self-reported past-week subjective sleep quality (r = 0.21, 95% CI: 0.03-0.38, p = 0.03); (b) Self-reported average nightly sleep duration (r = 0.05, 95% CI: -0.14 to 0.23, p = 0.61).\n- Key constraints: Cross-sectional design (cannot rule out reverse causality or health-consciousness confounding), subjective self-report only (no actigraphy or clinical insomnia diagnosis), non-clinical student sample.',
        targetWords: '130-170 words',
        criteria: [
          'Aligns population ("undergraduate students") and design ("cross-sectional survey") identically across Title, Intro, Methods, Results, and Discussion.',
          'Reports BOTH outcomes faithfully (subjective sleep quality r = 0.21 [95% CI 0.03-0.38], p = 0.03 AND null sleep duration r = 0.05 [95% CI -0.14 to 0.23], p = 0.61) without spin.',
          'Eliminates every causal/clinical overclaim ("cure", "permanently eliminates", "shift workers") in favor of calibrated associational prose.',
          'Closes with a falsifiable longitudinal or randomized next-step design addressing the exact cross-sectional and self-report limitations.',
        ],
        workedSolutions: [
          {
            label: 'Approach A: Tightened Observational IMRaD Spine (STROBE-Aligned)',
            text: 'Title: Mindfulness-App Usage Frequency, Subjective Sleep Quality, and Sleep Duration Among University Undergraduates: A Cross-Sectional Survey\n\nIntroduction: Although digital mindfulness tools are widely marketed for sleep improvement, little evidence distinguishes whether routine app use correlates with perceived sleep quality versus actual sleep duration in non-clinical student samples. We examined cross-sectional associations between past-month mindfulness-app frequency and both sleep outcomes among university undergraduates.\n\nMethods: A convenience sample of 112 undergraduate psychology students completed a single-timepoint online survey assessing past-month app frequency, past-week subjective sleep quality, and self-reported nightly sleep duration.\n\nResults: Higher app-use frequency showed a modest positive correlation with subjective sleep quality (r = 0.21, 95% CI 0.03-0.38, p = 0.03), whereas no clear association emerged for total sleep duration (r = 0.05, 95% CI -0.14 to 0.23, p = 0.61).\n\nDiscussion: Frequent mindfulness-app use was weakly associated with better perceived sleep quality but not longer sleep duration among surveyed undergraduates. Because single-timepoint self-reports cannot separate reverse causality or baseline health habits, randomized trials pairing actigraphy with validated clinical insomnia scales are required to test causal efficacy.',
            whyItWorks: 'Every single vertical checkpoint locks seamlessly: STROBE compound title matches the student sample and cross-sectional survey, both outcomes appear transparently with 95% CIs, and Discussion bounds inference honestly before proposing a concrete actigraphy RCT.',
          },
          {
            label: 'Approach B: Compact Exploratory Psychology IRDaM / Summary Spine',
            text: 'Title: Weak Association Between Self-Reported Mindfulness-App Frequency and Perceived Sleep Quality Without Longer Sleep Duration in Undergraduates\n\nObjective: To assess whether routine mindfulness-app use correlates differentially with perceived sleep quality and nightly sleep duration in a non-clinical undergraduate cohort.\n\nFindings: Across 112 university psychology students surveyed online at one timepoint, self-reported past-month app frequency correlated modestly with past-week sleep quality (r = 0.21, 95% CI 0.03-0.38, p = 0.03) but showed negligible association with self-reported sleep duration (r = 0.05, 95% CI -0.14 to 0.23, p = 0.61).\n\nInterpretation & Methods Scope: These cross-sectional convenience data indicate that routine app engagement relates weakly to subjective sleep appraisal rather than total hours slept. Relying exclusively on single-timepoint self-report precludes causal inference or generalization to clinical insomnia populations; prospective longitudinal tracking with objective wearable sleep monitoring is needed to separate selection effects from behavioral change.',
            whyItWorks: 'Demonstrates an alternative descriptive-verdict exploratory framing where Findings precede Methods Scope cleanly while maintaining 100% numeric, population, and epistemic alignment across every line.',
          },
        ],
      },
    },
  },
];
