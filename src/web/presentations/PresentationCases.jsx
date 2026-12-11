import { useCallback, useEffect, useState } from 'react'
import { useLanguage } from '../Language'
import { SlideComparisonDeck, EquationAndTableStudio } from './VisualSlideStudio.jsx'

export const PRESENTATION_CASE_STUDIES = [
  {
    id: 'crispr-conference',
    discipline: 'Molecular Biology',
    jaDiscipline: '分子生物学',
    format: '12-Minute Conference Talk',
    jaFormat: '12分・学会口頭発表',
    title: 'eSpCas9-v3 Cuts PCSK9 Off-Target Edits 14-Fold',
    jaTitle: 'eSpCas9-v3 による PCSK9 オフターゲット切断の 14 分の 1 低減',
    visualType: 'slide',
    slideId: 'crispr-ae',
    blueprintContext: 'science',
    structureTag: 'ABT + Assertion-Evidence',
    dataDisclosure:
      'Illustrative synthetic teaching data: PCSK9 editing in primary human hepatocytes (n = 6 biological donor replicates, RNP nucleofection); not an unpublished clinical claim.',
    jaDataDisclosure:
      '教育用の模擬データ: ヒト初代肝細胞 PCSK9 遺伝子座の RNP 編集比較 (n = 6 ドナー反復) です。未公開の臨床結果を主張するものではありません。',
    rawMaterial: {
      artifact:
        'A 38-page draft manuscript, amplicon deep-sequencing read tables at PCSK9 exon 1 and top homologous off-target locus OT-1 across n = 6 primary human hepatocyte donors (Cas9 RNP at 1:1.2 molar ratio), and comparison panels for Wild-Type SpCas9, SpCas9-HF1, and eSpCas9-v3.',
      jaArtifact:
        '38ページの論文草稿、ヒト初代肝細胞6ドナー(Cas9 RNP 1:1.2モル比導入)におけるPCSK9エクソン1および最有力相同オフターゲット部位OT-1のアンプリコン深層シーケンス表、ならびにWild-Type SpCas9・SpCas9-HF1・eSpCas9-v3の比較データ。',
      roomAndAudience:
        '300-seat ballroom at an interdisciplinary genome-engineering symposium: roughly 40% CRISPR specialists, 35% broader molecular and computational biologists, and 25% translational hepatology clinicians.',
      jaRoomAndAudience:
        '300席規模の学際的ゲノム編集シンポジウム会場。CRISPR専門家40%、広義の分子・計算生物学者35%、肝疾患臨床応用研究者25%の混成聴衆。',
      constraints:
        'Strict 12:00 slot (10:00 spoken presentation + 2:00 live Q&A; warning chime at 09:00, microphone cut at 12:00). Dual projection screens in a brightly lit ballroom requiring high contrast and colorblind-safe visual encoding.',
      jaConstraints:
        '厳格な12分枠(発表10分＋質疑2分、9分で予鈴、12分で強制終了)。照明の明るい大会場でのデュアルスクリーン投影のため、高コントラストと色覚配慮配色が必須。',
      mentalModels:
        'Adjacent biologists understand CRISPR-Cas9 as programmable DNA scissors, and remember earlier high-fidelity variants like SpCas9-HF1 slashing off-target risk only by sacrificing on-target potency (dropping from 82% down to 61%).',
      jaMentalModels:
        '隣接分野の研究者はCas9の基本機構は知っているが、従来の高忠実度改変体SpCas9-HF1がオフターゲットを減らす代償にオンターゲット効率を82%から61%へ大きく落とした経緯を強く意識している。',
    },
    audienceAndMessage: {
      topicOnly: 'CRISPR-Cas9 editing results across SpCas9 variants.',
      goal:
        'Enable peer biologists and translational leads to verify whether eSpCas9-v3 cuts off-target cleavage at PCSK9 OT-1 14-fold without paying the potency penalty of SpCas9-HF1, while clarifying which genome-wide and in vivo validations remain next.',
      jaGoal:
        'eSpCas9-v3がSpCas9-HF1のような大幅な活性低下を招かずにPCSK9 OT-1のオフターゲット切断を14分の1へ抑えられるかを検証してもらい、次に必要な全ゲノム・生体内検証を共有する。',
      coreMessage:
        'In primary human hepatocytes (n = 6 biological donor replicates), eSpCas9-v3 cuts off-target cleavage at PCSK9 OT-1 14-fold (4.2% down to 0.3%) while retaining 78% on-target editing (vs. 82% wild-type and 61% SpCas9-HF1), though unbiased genome-wide profiling and in vivo LNP delivery remain to be tested.',
      jaCoreMessage:
        'ヒト初代肝細胞(n = 6ドナー反復)のPCSK9遺伝子座において、eSpCas9-v3はオンターゲット編集効率78%(野生型82%、SpCas9-HF1 61%)を保ちつつオフターゲット切断を14分の1(4.2%から0.3%)に削減したが、全ゲノム非バイアス解析と生体内LNP送達は次段階の検証課題である。',
      soWhat:
        'Therapeutic liver editing stalls whenever safety gains cripple on-target yield, as seen with SpCas9-HF1 at 61%. Plotting on-target potency (0-100%) and off-target safety (0-5%) on aligned zero-baseline panels with all 6 donor replicates lets peers judge both dimensions honestly.',
      jaSoWhat:
        'SpCas9-HF1(効率61%)のように安全性と引き換えに切断効率が大きく落ちる改変体は前臨床で実用化できない。0基線を保った整列2パネルでn=6全ドナーの効率と安全性を並べてこそ、実質的進歩を誠実に判断できる。',
      cutToBackup: [
        'Full 1:1.2 Cas9 RNP nucleofection optimization curves and primary hepatocyte viability gating',
        'Per-library amplicon sequencing depth QC across all 18 donor-variant samples (6 donors x 3 variants)',
        'Site-directed mutagenesis primer tables and recombinant protein purification gels',
        'Individual indel size spectrum histograms for all 6 donors at PCSK9 exon 1',
      ],
    },
    narrativeArc: {
      framework: 'And-But-Therefore (ABT) with Explicit Verbal Punctuation',
      steps: [
        {
          time: '0:00 - 1:30',
          beat: 'Context, Trade-Off Tension & Empowerment Promise',
          detail:
            'Anchor on Wild-Type SpCas9 hitting 82% on-target editing at PCSK9 (AND), show how its 4.2% off-target cutting blocks translation while legacy SpCas9-HF1 cuts off-target to 0.6% only by dropping potency to 61% (BUT), and preview eSpCas9-v3 across n = 6 hepatocyte donors (THEREFORE).',
          signpost:
            '"By the end of these ten minutes, you will see how eSpCas9-v3 cuts off-target edits 14-fold while holding 78% on-target efficiency across six human donors, and which genome-wide gates still sit ahead."',
        },
        {
          time: '1:30 - 3:30',
          beat: 'Mechanism Focus & Primary Hepatocyte RNP Assay',
          detail:
            'Show one clean structural zoom of the eSpCas9-v3 contact substitutions, then explain the 1:1.2 Cas9 RNP nucleofection in n = 6 primary human hepatocyte donors and amplicon deep sequencing at PCSK9 exon 1 and homologous site OT-1.',
          signpost:
            '"That is the structural design. Next, let us confirm how we measured on-target and off-target cutting in primary human hepatocytes."',
        },
        {
          time: '3:30 - 6:45',
          beat: 'Decisive Evidence: Dual Aligned Dot/Strip Plot (PCSK9 & OT-1)',
          detail:
            'Walk through the Assertion-Evidence slide: orient left 0-100% on-target and right 0-5% off-target zero-baseline panels first, review muted gray open-circle baselines (Wild-Type SpCas9 82% / 4.2%; SpCas9-HF1 61% / 0.6%), then highlight eSpCas9-v3 in Okabe-Ito Blue triangles (78%, 95% CI 73-83%) and Teal diamonds (0.3%, 14x lower).',
          signpost:
            '"Now, let us put on-target efficiency and off-target safety side by side on separate zero-baseline scales so small percentages stay optically honest."',
        },
        {
          time: '6:45 - 8:30',
          beat: 'Scope Boundary: Single Locus (PCSK9 / OT-1) & Ex Vivo RNP',
          detail:
            'State plainly that these n = 6 donor measurements quantify targeted amplicon cleavage at PCSK9 exon 1 and top homologous site OT-1 under ex vivo RNP nucleofection, NOT unbiased genome-wide translocation profiling or in vivo lipid nanoparticle (LNP) delivery.',
          signpost:
            '"Before we wrap up, two clear assay boundaries define what these six-donor data prove today and what still needs testing."',
        },
        {
          time: '8:30 - 10:00',
          beat: 'Contributions Closing Anchor (Stays Visible for Q&A)',
          detail:
            'Acknowledge hepatocyte donor core and collaborators before the final slide, then stop cleanly on a 3-point Contributions + Next Validation slide so Q&A focuses on substantive molecular biology.',
          signpost:
            '"To leave you with the core takeaway: across six primary human hepatocyte donors, eSpCas9-v3 cuts PCSK9 off-target edits 14-fold down to 0.3% while keeping 78% on-target efficiency, and unbiased genome-wide profiling plus in vivo LNP testing are our next gates."',
        },
      ],
    },
    visualGuidance: {
      en: 'Toggle between Before and After below (and test the Deuteranopia simulator). Notice how replacing the topic label ("CRISPR-CAS9 EDITING RESULTS"), 5 dense prose bullets, and a crushed 0-100% 3D red-green bar chart with an assertion headline and dual aligned zero-baseline dot/strip panels (0-100% on-target vs. 0-5% off-target, n = 6 donor points, 95% CI whiskers, Okabe-Ito Blue/Teal + distinct shapes) makes the 14-fold drop immediately honest and legible.',
      ja: '下のBefore / Afterと2型色覚シミュレーションを切り替えて確認しましょう。トピック見出し・5段の箇条書き・オフターゲット差が潰れる0〜100%の3D赤緑棒グラフを、主張見出しと整列2パネル(0〜100% オンターゲット vs 0〜5% オフターゲット、n=6 ドナー反復点、95% CI、Okabe-Ito 青/青緑＋形状)へ変えることで、14分の1の削減が誰の目にも誠実に伝わります。',
    },
    spokenEnglish: {
      opening:
        'Wild-type SpCas9 edits the PCSK9 locus in human hepatocytes with *82 percent* on-target efficiency, / *but* it leaves a *4.2 percent* off-target cleavage risk that threatens clinical translation. ↘ [1.5s pause] Earlier high-fidelity SpCas9-HF1 pushed off-target cutting down to *0.6 percent*, / *but* it sacrificed on-target potency all the way down to *61 percent*. ↘ [1.0s pause] Today, I will show you how our engineered *eSpCas9-v3* cuts off-target edits *14-fold* down to *0.3 percent* / while keeping *78 percent* on-target efficiency across six primary human hepatocyte donors ↘ / and I will state plainly which *genome-wide* and in vivo delivery tests still sit ahead. ↘',
      walkthrough:
        '[2.0s pause] Let me orient you to these two aligned panels before we compare variants. ↘ On the *left* is desired on-target editing at PCSK9 exon one on a zero-to-100 percent scale, / where higher is better. ↘ On the *right* is unwanted off-target cleavage at homologous site OT-1 on a dedicated zero-to-five percent scale, / where *lower* is safer. ↘ Every row shows the donor mean bar, / a *95 percent* confidence whisker, / and all *six* individual donor replicates. ↘ [1.0s pause] Start with the muted gray rows and open circles: / wild-type SpCas9 hits *82 percent* on-target, / *but* leaves *4.2 percent* off-target cleavage. ↘ SpCas9-HF1 drops off-target cuts to *0.6 percent*, / yet loses potency down to *61 percent*. ↘ [1.0s pause] Now drop your eye to *eSpCas9-v3* on the highlighted bottom row: / in Okabe-Ito *blue* triangles, on-target efficiency stays high at *78 percent* / while in *teal* diamonds on the right, off-target cleavage falls *14-fold* from 4.2 percent down to *0.3 percent* across all six donors. ↘',
      hedging:
        'These results *demonstrate* a consistent 14-fold off-target reduction with retained on-target potency / under ex vivo RNP nucleofection at PCSK9 across six primary human hepatocyte donors. ↘ [1.0s pause] However, targeted amplicon sequencing at PCSK9 and OT-1 does *not* yet establish genome-wide clearance of unpredicted off-target sites or large chromosomal translocations, / nor does it test *in vivo* lipid nanoparticle delivery in whole liver. ↘ Unbiased genome-wide profiling and in vivo LNP validation are our immediate next preclinical gates. ↘',
      jaDeliveryNote:
        '英語発話のコツ: 左パネル(0〜100% オンターゲット)と右パネル(0〜5% オフターゲット)のスケール差を最初に言葉で宣言し、「82 percent」「4.2 percent」「78 percent」「0.3 percent」「14-fold」の核となる数値の直前で軽く区切って下降調(↘)で着地させましょう。',
    },
    qaAndRevision: {
      questions: [
        {
          tag: 'Methodological Challenge',
          question:
            '"Your main plot quantifies PCSK9 exon 1 and top predicted off-target site OT-1 by amplicon sequencing. Could eSpCas9-v3 still be creating unpredicted off-target cuts or chromosomal translocations elsewhere in the genome?"',
          response:
            '"That is an essential sensitivity boundary of targeted amplicon sequencing, and you are right that measuring PCSK9 and OT-1 alone cannot rule out unpredicted genome-wide sites or structural translocations. To cross-check our top bioinformatically nominated mismatch sites, we ran amplicon deep sequencing down to a 0.1% allele-frequency floor across 12 additional candidate sites, shown on Backup Slide 4, which matched the same reduction pattern. Unbiased genome-wide profiling via CHANGE-seq and translocation mapping via CAST-seq are still pending before making any clinical safety claim."',
          whyItWorks:
            'Validates the exact single-locus assay limit immediately, cites an orthogonal backup check, and clearly names the unbiased genome-wide assays still required.',
        },
        {
          tag: 'Honest Boundary / Unmeasured Scope',
          question:
            '"You delivered pre-assembled Cas9 RNP by ex vivo nucleofection in 6 hepatocyte donors. Will that 78% on-target efficiency and 0.3% off-target profile hold when you switch to in vivo lipid nanoparticle (LNP) mRNA delivery?"',
          response:
            '"We have not tested in vivo LNP mRNA delivery yet, so I cannot claim 78% editing and 0.3% off-target cleavage will transfer one-to-one in whole liver. Ex vivo RNP gives a brief, tightly controlled protein pulse, whereas LNP-delivered mRNA can express Cas9 longer inside hepatocytes, potentially shifting both on-target yield and off-target exposure. Measuring both metrics in an in vivo LNP humanized-liver study is our next preclinical gate."',
          whyItWorks:
            'Refuses to extrapolate across delivery kinetics; explains the exact biophysical reason RNP nucleofection differs from LNP mRNA and names the discriminating experiment.',
        },
      ],
      beforeWeak:
        'Topic title "CRISPR-CAS9 EDITING RESULTS," 5 dense prose bullets with false two-decimal precision (82.14%, 4.21%, 61.08%, 78.31%), and a single 0-100% 3D red-green bar chart that crushes 4.2% vs. 0.3% off-target bars into unreadable slivers and fails colorblindness.',
      afterStrong:
        'Assertion headline "eSpCas9-v3 cuts off-target edits 14-fold while keeping 78% on-target efficiency," dual aligned zero-baseline panels (0-100% and 0-5%) displaying all n = 6 donor replicates, 95% CI whiskers, Okabe-Ito Blue/Teal + triangle/diamond shapes, and honest single-locus / ex vivo RNP scope boundaries.',
    },
  },
  {
    id: 'clinical-trial',
    discipline: 'Clinical Medicine',
    jaDiscipline: '臨床医学',
    format: '20-Minute Oncology Trial Briefing',
    jaFormat: '20分・腫瘍臨床試験ブリーフィング',
    title: 'Phase II Overall Survival Gain & Toxicity Trade-Offs',
    jaTitle: '第II相試験における全生存期間延長と毒性のトレードオフ',
    visualType: 'slide',
    slideId: 'kaplan-meier',
    blueprintContext: 'lab',
    structureTag: 'BLUF Decision Frame + Dual Benefit/Harm Pairing',
    dataDisclosure:
      'Illustrative synthetic teaching data: Phase II randomized oncology cohort (N = 180; 90 Targeted Combo vs. 90 Standard Chemo, 36-month follow-up); does not represent a real licensed drug.',
    jaDataDisclosure:
      '教育用の模擬データ: 第II相無作為化腫瘍試験モデル (N = 180、併用群 90 例 vs 標準化学療法群 90 例、36 か月追跡) です。実在の薬剤や患者コホートを示すものではありません。',
    rawMaterial: {
      artifact:
        'A 68-page Statistical Analysis Plan (SAP), 14 Kaplan-Meier subgroup curves (including 6 overlapping biomarker, age, and ECOG strata), 36-month survival follow-up records for N = 180 randomized patients (90 per arm), and CTCAE v5.0 adverse-event spreadsheets.',
      jaArtifact:
        '68ページの統計解析計画書(SAP)、6系統のサブグループ曲線を含む14枚のKaplan-Meier図、N = 180(各群90例)の36か月全生存追跡記録、およびCTCAE v5.0有害事象一覧。',
      roomAndAudience:
        'Joint Oncology Trial Steering Committee & Hospital Tumor Board (18 attendees: medical oncologists, trial biostatisticians, clinical pharmacologists, and the institutional patient-safety lead).',
      jaRoomAndAudience:
        '腫瘍臨床試験運営委員会およびキャンサーボード合同会議(18名: 腫瘍内科医、生物統計家、臨床薬理学者、医療安全責任者)。',
      constraints:
        '20 minutes total (14 minutes structured briefing + 6 minutes sharp interrogation). Decision required at meeting close: advance Targeted Combo to a blinded Phase III confirmatory trial with mandatory prophylactic G-CSF, advance unmodified, or hold for broader safety review.',
      jaConstraints:
        '合計20分(14分の報告＋6分の集中質疑)。会議終了時に「予防的G-CSF併用を組み込んで盲検化第III相へ移行 / 現行案のまま移行 / 追加安全性精査まで保留」の意思決定が必要。',
      mentalModels:
        'Biostatisticians immediately scan the Patients-at-Risk strip (0, 12, 24, 36 mo) and translucent 95% CI ribbons; bedside oncologists immediately ask whether the +7.4-month survival benefit brings unmanageable Grade 3/4 neutropenia in older community patients.',
      jaMentalModels:
        '統計家は0・12・24・36か月のリスク人数表と95%信頼区間帯を最初に確認し、臨床医は7.4か月の生存延長の裏でGrade 3/4好中球減少症が高齢患者の入院増につながらないかを直ちに懸念する。',
    },
    audienceAndMessage: {
      topicOnly: 'Kaplan-Meier analysis for Targeted Combo versus Standard Chemo.',
      goal:
        'Equip the steering committee to approve a blinded multicenter Phase III protocol incorporating mandatory prophylactic G-CSF and electronic weekly quality-of-life tracking based on the 36-month Phase II overall survival gain.',
      jaGoal:
        '36か月全生存期間の延長効果と血液毒性・後期症例数減少の両面を過不足なく提示し、予防的G-CSF併用と週次QoL収集を組み込んだ盲検化第III相プロトコルの承認判断を支える。',
      coreMessage:
        'Across 180 randomized patients (90 per arm) followed for 36 months, adding the targeted inhibitor extends median overall survival by 7.4 months (18.6 vs. 11.2 mo; HR 0.62, 95% CI 0.45 to 0.86, log-rank p = 0.004), while raising Grade 3/4 neutropenia from 11% to 28%, supporting Phase III advancement only with mandatory G-CSF prophylaxis.',
      jaCoreMessage:
        '180例(各群90例)を36か月追跡した第II相試験において、分子標的薬併用群は全生存期間中央値を7.4か月延長した(18.6対11.2か月、HR 0.62、95% CI 0.45-0.86、log-rank p = 0.004)一方、Grade 3/4好中球減少症が11%から28%へ上昇したため、予防的G-CSF併用を条件とした第III相移行を推奨する。',
      soWhat:
        'Advancing a survival-extending regimen without mitigating hematologic toxicity leads to avoidable dose interruptions and febrile neutropenia in community clinics. Pairing the 7.4-month survival gain with toxicity and 36-month at-risk counts enables a defensible go/no-go vote.',
      jaSoWhat:
        '血液毒性の対策なしに生存延長効果だけで第III相へ進むと実臨床で休薬や発熱性好中球減少症が多発する。7.4か月の有効性と毒性・追跡人数を並列提示してこそ妥当な意思決定ができる。',
      cutToBackup: [
        'All 6 overlapping subgroup Kaplan-Meier curves (Biomarker+, Age > 65, ECOG 0/1, Stage IIIB) and exploratory forest plots',
        '24-row baseline demographic balance table (summarized verbally as balanced across arms)',
        'Detailed 6-month censoring tick tables and pharmacokinetic trough curves across cycles 1 through 6',
        'Complete Grade 1/2 low-severity adverse event catalog',
      ],
    },
    narrativeArc: {
      framework: 'Executive Clinical BLUF → Efficacy → Harm Trade-Off → Statistical Limits → Decision Gate',
      steps: [
        {
          time: '0:00 - 2:00',
          beat: 'Decision Question & Dual-Outcome BLUF',
          detail:
            'State the exact Phase III protocol decision needed today and pair the +7.4-month median overall survival gain (18.6 vs. 11.2 mo, HR 0.62) with the 28% vs. 11% Grade 3/4 neutropenia rate in the first minute.',
          signpost:
            '"Today we need one decision: whether to advance Targeted Combo into a blinded Phase III trial with mandatory G-CSF support. Here is both the survival gain and the toxicity cost upfront."',
        },
        {
          time: '2:00 - 5:30',
          beat: 'Primary Endpoint Walkthrough (36-Month Kaplan-Meier OS + Patients at Risk)',
          detail:
            'Orient axes (Overall Survival % vs. 0-36 mo) and the 4-timepoint Patients-at-Risk strip (90/64/42/26 vs. 90/44/23/12), trace dashed gray Standard Chemo (11.2 mo median, 20% at 36 mo) against solid Okabe-Ito Blue Targeted Combo (18.6 mo median, 41% at 36 mo) with translucent 95% CI ribbons, 50% drop-lines, and HR 0.62 (p = 0.004).',
          signpost:
            '"Let us inspect the 36-month overall survival curves first, keeping a close eye on the 95% confidence ribbons and the Patients-at-Risk table below the axis."',
        },
        {
          time: '5:30 - 9:30',
          beat: 'Toxicity Profile & Onset Timing',
          detail:
            'Present Grade 3/4 adverse events in natural frequencies (28 out of 100 vs. 11 out of 100 patients), showing that 80% of severe neutropenia episodes occurred in cycles 1 and 2 and resolved promptly with G-CSF.',
          signpost:
            '"That is the survival signal. Now let us examine the exact toxicity cost that drives our G-CSF prophylaxis rule."',
        },
        {
          time: '9:30 - 12:00',
          beat: 'Tail Attrition, Open-Label Limits & Missing QoL Data',
          detail:
            'Flag plainly that only 26 Targeted Combo and 12 Standard Chemo patients remain at risk at month 36 (widening late confidence ribbons), that Phase II enrollment was open-label at academic centers, and that month-6 QoL follow-up had 42% missingness.',
          signpost:
            '"Before we vote on Phase III design, three methodological boundaries limit how far we should push these Phase II numbers."',
        },
        {
          time: '12:00 - 14:00',
          beat: 'Concrete Protocol Recommendation & Stopping Rule',
          detail:
            'Leave a crisp 3-line Decision Criteria slide visible for Q&A: double-blind multicenter Phase III design, mandatory cycle 1-2 G-CSF prophylaxis, weekly electronic PRO capture, and an early safety stopping boundary.',
          signpost:
            '"In short, the 7.4-month median survival gain justifies moving forward only if we build blinded confirmation, mandatory G-CSF prophylaxis, and weekly QoL capture into the Phase III protocol."',
        },
      ],
    },
    visualGuidance: {
      en: 'Inspect the Kaplan-Meier slide makeover below. Notice how replacing 6 overlapping rainbow subgroup curves, a blocking legend box, and an illegible 7 pt risk table with two dual-encoded arms (dashed gray Standard Chemo vs. solid Okabe-Ito Blue Targeted Combo), translucent 95% CI ribbons, 50% median drop-lines (11.2 → 18.6 mo), direct endpoint labels, and a clean 4-timepoint Patients-at-Risk strip (0, 12, 24, 36 mo) lets clinicians judge clinical and statistical validity in seconds.',
      ja: '下のKaplan-Meierスライド改善例を比較してください。6本の虹色スパゲッティ曲線・凡例往復・極小7pt表を整理し、破線グレー対照群と実線ブルー併用群、半透明95%信頼区間帯、50%中央値垂線(11.2→18.6か月)、右端直接ラベル、4時点リスク人数表(0・12・24・36か月)へ再設計することで、臨床的意義と統計的厳密さが瞬時に検証できます。',
    },
    spokenEnglish: {
      opening:
        'We are here to make *one* protocol decision today: / whether Targeted Combo earns a confirmatory Phase Three trial, / and under what *safety* conditions. ↘ [1.5s pause] The short answer is a *conditional* yes. ↘ Across 180 randomized patients followed for *36 months*, / adding the targeted inhibitor extended median overall survival by *7.4 months* / from 11.2 months up to *18.6 months*, ↘ / *but* it also raised Grade Three or Four neutropenia from 11 percent to *28 percent*. ↘ [1.0s pause] Over the next twelve minutes, / we will walk through the 36-month survival curves, / the early-cycle timing of those neutropenia events, / and the late-stage sample limits that shape our Phase Three design. ↘',
      walkthrough:
        '[2.0s pause] Let us orient ourselves to the Kaplan-Meier plot before looking at the separation. ↘ The vertical axis tracks *overall survival* from zero to 100 percent; / the horizontal axis spans *36 months* of follow-up, / with our four-timepoint *Patients at Risk* strip aligned directly underneath / starting at *90* patients per arm. ↘ [1.0s pause] Follow the dashed gray curve for Standard Chemo: / median survival crosses 50 percent at *11.2 months*, / with *20 percent* alive at 36 months. ↘ Now follow the solid *blue* curve for Targeted Combo: / median survival shifts out to *18.6 months* / a *7.4-month* gain / with *41 percent* surviving at 36 months, / non-overlapping *95 percent* confidence ribbons, / and a hazard ratio of *0.62* / log-rank p equals *0.004*. ↘ [1.5s pause] Notice on the bottom strip, however, that by month 36 / only *26* combination patients and *12* control patients remain at risk, / so our confidence rests primarily on the well-powered 12-to-24-month separation, / not just the 36-month tail. ↘',
      hedging:
        'These Phase Two data *indicate* a clinically meaningful 7.4-month extension in median overall survival, / *provided* hematologic toxicity is actively managed with prophylactic G-CSF. ↘ [1.0s pause] Because this 180-patient trial was open-label at academic centers / and only 26 versus 12 patients remained at risk at month 36, / a larger double-blind multicenter Phase Three trial is essential before changing standard of care. ↘',
      jaDeliveryNote:
        '英語発話のコツ: 効果量(+7.4 months: 11.2 to 18.6 months)と統計値(HR 0.62, 95% CI 0.45 to 0.86, log-rank p = 0.004)は速度を15%ほど落として明瞭に区切ります。さらに36か月時点のリスク人数(26 vs 12)を自分から指摘することで、生物統計家からの信頼が一気に高まります。',
    },
    qaAndRevision: {
      questions: [
        {
          tag: 'Biostatistical Interrogation',
          question:
            '"Look at your Patients-at-Risk strip at month 36: only 26 Targeted Combo patients and 12 Standard Chemo patients remain at risk. Are you leaning on an unstable late tail (41% vs. 20%) to justify a costly Phase III trial?"',
          response:
            '"No, we agree completely that the 36-month point estimate carries wider uncertainty with 26 versus 12 patients remaining at risk. Our Phase III power calculation does not assume that 41% versus 20% tail gap; it is anchored on the overall hazard ratio across months 0 through 24, where 42 versus 23 patients remain at risk, and uses a conservative design target of HR 0.78 rather than our 0.62 point estimate (95% CI 0.45 to 0.86)."',
          whyItWorks:
            'Concedes late-tail attrition transparently using the exact numbers on the slide and anchors Phase III statistical power on conservative bounds.',
        },
        {
          tag: 'Honest Boundary / Unmeasured Scope',
          question:
            '"Living 7.4 months longer matters, but patients also care how they feel every day. Did patients on Targeted Combo experience worse fatigue and lower quality of life than Standard Chemo?"',
          response:
            '"We cannot answer that reliably from these Phase II data. Quality-of-life questionnaires were collected only at baseline and month 6, and 42% of month-6 forms were missing in the combination arm, which creates high risk of non-random drop-out bias. That is a real blind spot of this trial, and we have built electronic weekly patient-reported outcome capture directly into the Phase III draft."',
          whyItWorks:
            'Names the exact missingness rate (42%) and drop-out bias plainly rather than cherry-picking completed surveys.',
        },
      ],
      beforeWeak:
        'Topic title "KAPLAN-MEIER ANALYSIS," 6 tangled rainbow subgroup curves with a boxed legend covering the right side, an illegible 7 pt risk table, buried HR=0.62 text, and hiding the 28% neutropenia cost in a footnote.',
      afterStrong:
        'Assertion headline "Adding the targeted inhibitor extends median overall survival by 7.4 months," 2 dual-encoded curves (dashed gray vs. solid Okabe-Ito Blue) with translucent 95% CI ribbons, 50% drop-lines (11.2 → 18.6 mo), direct endpoint labels (41% vs. 20% at 36 mo), legible 4-timepoint Patients-at-Risk strip (90/64/42/26 vs. 90/44/23/12), and upfront toxicity and QoL disclosures.',
    },
  },
  {
    id: 'tail-latency',
    discipline: 'Computer Science / Distributed Systems',
    jaDiscipline: '計算機科学・分散システム',
    format: '15-Minute Architecture Review',
    jaFormat: '15分・アーキテクチャレビュー',
    title: 'Checkout p99 Tail Latency Cliff & 65% CPU Autoscale Rule',
    jaTitle: '決済 API の p99 テールレイテンシ急増と CPU 65% オートスケール基準',
    visualType: 'slide',
    slideId: 'tail-latency',
    blueprintContext: 'product',
    structureTag: 'BLUF Engineering Diagnosis + Queueing Inflection Proof',
    dataDisclosure:
      'Illustrative synthetic teaching data: Checkout microservice load test spanning 1,000 to 9,000 req/s (20% to 95% CPU utilization).',
    jaDataDisclosure:
      '教育用の模擬データ: 決済マイクロサービス負荷試験 (1,000〜9,000 req/s、CPU 使用率 20〜95%) の計測モデルです。',
    rawMaterial: {
      artifact:
        '18 Grafana observability dashboards, raw 3-decimal Prometheus quantile exports (p10 through p99.9 across 20%, 60%, 75%, and 90% CPU), an incident postmortem, JVM garbage-collection logs, and k6 staging load-test sweeps from 1,000 to 9,000 req/s.',
      jaArtifact:
        '18枚のGrafana監視ダッシュボード、小数第3位までの生Prometheus分位表(20%・60%・75%・90% CPU時のp10〜p99.9)、障害ポストモーテム、JVM GCログ、および1,000〜9,000 req/sの負荷試験データ。',
      roomAndAudience:
        'Weekly Platform Architecture Review (12 participants: Principal Engineers, Site Reliability Engineering leads, Checkout Tech Lead, and VP of Infrastructure) in a hybrid Zoom + boardroom setup.',
      jaRoomAndAudience:
        '週次プラットフォーム・アーキテクチャレビュー(12名: プリンシパルエンジニア、SREリード、決済テックリード、インフラ担当VP、会議室＋Zoomハイブリッド)。',
      constraints:
        '15 minutes strictly enforced (10 min walkthrough + 5 min engineering stress-testing). Several remote attendees join on 13-inch laptops, making raw 8-row 3-decimal Prometheus tables and multi-panel Grafana screenshots unreadable.',
      jaConstraints:
        '厳守15分(説明10分＋技術精査5分)。リモート参加者の多くが13インチノートPCで閲覧するため、8行3桁小数の生Prometheus表や多パネルGrafanaスクショは判読不能。',
      mentalModels:
        'Leadership currently looks at the weekly KPI bar showing a green 19 ms average latency (and flat ~14 ms median p50) and assumes checkout nodes can run safely up to 85-90% CPU to save cloud compute spend.',
      jaMentalModels:
        '上位層は週次KPIの「平均19 ms (グリーン)」や「中央値約14 ms」を見て余裕があると誤認し、クラウド費用削減のためCPU使用率85〜90%まで高密度運用できると考えている。',
    },
    audienceAndMessage: {
      topicOnly: 'API latency performance and raw Prometheus quantile tables.',
      goal:
        'Secure engineering sign-off to lower the checkout microservice autoscale trigger to 65% CPU, maintaining a 10-percentage-point safety buffer ahead of the >75% CPU queueing cliff so p99 stays safely beneath our 100 ms checkout timeout SLA.',
      jaGoal:
        '飽和崖(>75% CPU)の手前に10ポイントの安全余裕を確保し、p99遅延を100 ms決済タイムアウトSLA以下に保つため、オートスケール発動基準をCPU 65%へ引き下げる承認を得る。',
      coreMessage:
        'Median checkout latency stays flat at 14-18 ms all the way to 90% CPU, while p99 spikes 30-fold to 420 ms past the 75% CPU queueing saturation cliff (over 4x our 100 ms SLA), which is why we must set our autoscale target at 65% CPU.',
      jaCoreMessage:
        '決済APIの中央値(p50)はCPU 90%でも14〜18 msと平坦だが、p99遅延はCPU 75%超の飽和崖で待ち行列が急増し100 ms SLAを大きく超える420 ms(中央値の30倍)へ跳ね上がるため、オートスケール基準をCPU 65%に設定すべきである。',
      soWhat:
        'A green 19 ms mean hides exponential queueing congestion (Little\'s Law / M/M/1 saturation). Because each checkout fans out across multiple downstream calls, letting p99 breach 100 ms up to 420 ms translates directly into visible shopper timeouts and abandoned carts.',
      jaSoWhat:
        '平均19 msという指標は待ち行列理論による非線形爆発を隠してしまう。決済処理は複数サービスへファンアウトするため、p99が100 ms SLAを超えて420 msへ悪化すると実注文のタイムアウトとカゴ落ちに直結する。',
      cutToBackup: [
        'Full 8-row 3-decimal raw Prometheus quantile export (p10, p25, p75, p90, p95, p99.9 hitting 812.6 ms at 90% CPU)',
        'JVM G1GC pause histograms confirming garbage collection stayed under 12 ms during the 90% CPU run',
        'Peak-hour cloud compute cost sensitivity (+11% baseline pod spend at 65% vs. avoided checkout timeout revenue loss)',
        'Kubernetes HPA stabilization-window configuration and pod warm-up timing traces',
      ],
    },
    narrativeArc: {
      framework: 'BLUF → Why the Average Lies → Queueing Cliff Evidence → 65% Autoscale Decision → Rollout Gate',
      steps: [
        {
          time: '0:00 - 1:30',
          beat: 'Architecture Ask & The "Average/Median Illusion"',
          detail:
            'Open directly with the request to set our checkout autoscale trigger at 65% CPU, contrasting the misleading green 19 ms mean and flat 14 ms median against the 420 ms p99 cliff at 90% CPU.',
          signpost:
            '"We are asking for sign-off today to set checkout autoscaling at 65 percent CPU, because our 19-millisecond average and 14-millisecond median are masking a 420-millisecond tail cliff."',
        },
        {
          time: '1:30 - 3:30',
          beat: 'Ruling Out False Suspects Quickly',
          detail:
            'Spend 90 seconds clearing the room\'s top two alternative suspects (JVM GC pauses stayed under 12 ms; database CPU stayed below 45%) so engineers focus squarely on worker CPU queueing saturation.',
          signpost:
            '"Before we inspect the load curve, let us clear two suspects off the table: GC pauses and database load both stayed flat throughout the 9,000 req/s sweep."',
        },
        {
          time: '3:30 - 6:30',
          beat: 'Decisive Evidence: Flat p50 vs. p99 Queueing Cliff (>75% CPU)',
          detail:
            'Walk through the linear zero-baseline 0-500 ms plot across 20%-95% CPU: trace dashed gray p50 staying flat at 14-18 ms, then solid Vermilion p99 climbing smoothly to 48 ms at 75% CPU before exploding across the 100 ms Checkout Timeout SLA line to 420 ms at 90% CPU (a 30x jump vs. median).',
          signpost:
            '"Here is the exact queueing inflection: watch what happens to the solid vermilion p99 curve the moment CPU load crosses 75 percent."',
        },
        {
          time: '6:30 - 8:30',
          beat: 'Why 65% CPU Autoscale & Honest Engineering Boundary',
          detail:
            'Point to the vertical Teal Autoscale Target at 65% CPU (where p99 sits comfortably at 36 ms, preserving a 10-point buffer for pod boot time before 75%), and state honestly that CPU scaling alone does not defend against instantaneous 3x flash bursts or downstream DB lock stalls.',
          signpost:
            '"Triggering scale-out at 65 percent keeps p99 near 36 milliseconds with a ten-point warm-up buffer, though there are two burst modes where CPU scaling alone is not enough."',
        },
        {
          time: '8:30 - 10:00',
          beat: 'Staged Canary Rollout & Verification Gate',
          detail:
            'Stop cleanly on a Rollout Checklist slide: ship 65% CPU HPA target across 10% → 50% → 100% traffic, alert if p99 exceeds 80 ms, and track pod boot lag alongside compute delta.',
          signpost:
            '"If approved today, we enable the 65 percent CPU autoscale target on 10 percent of checkout pods Thursday morning and verify p99 stays under 50 milliseconds through Friday peak."',
        },
      ],
    },
    visualGuidance: {
      en: 'Compare the misleading green 19 ms average bar + raw 3-decimal Prometheus quantile table against the redrawn linear zero-baseline latency curve below. Putting dashed gray p50 (14-18 ms) directly beneath solid Vermilion p99 (spiking to 420 ms at 90% CPU), shading the >75% CPU Queueing Cliff, and embedding both the 100 ms SLA line and the Teal 65% CPU Autoscale Target inside the plot connects telemetry directly to an engineering decision on any 13-inch laptop.',
      ja: '下のBefore / Afterで、誤解を招く平均19 ms緑棒グラフ＋3桁小数Prometheus表と、0基線線形スケールの2曲線グラフを比べてみてください。破線グレーのp50(14〜18 ms)と実線朱色のp99(CPU 90%で420 msへ30倍急騰)、75%超の飽和ゾーン、100 ms SLA線、65%オートスケール目標を1図に収めることで、13インチ画面でも意思決定が完結します。',
    },
    spokenEnglish: {
      opening:
        'Our weekly summary bar calls checkout latency *green* at a 19-millisecond average, / and median response time sits calmly near *14 milliseconds*. ↘ [1.0s pause] *Both* numbers hide a queueing failure cliff. ↘ [1.5s pause] Once CPU utilization crosses *75 percent*, / request queues compound exponentially and drive *p99* latency 30-fold up to *420 milliseconds* at 90 percent CPU / more than four times our *100-millisecond* checkout SLA. ↘ [1.0s pause] Today, I am asking for sign-off to set our checkout autoscale target at *65 percent* CPU / keeping a ten-point safety buffer ahead of that cliff. ↘',
      walkthrough:
        '[2.0s pause] Take two seconds to read both axes on this linear plot. ↘ Across the horizontal axis, / we sweep checkout CPU utilization from 20 percent up to *95 percent* across 1,000 to 9,000 requests per second. ↘ Up the vertical axis, / response latency runs on an honest zero-to-*500-millisecond* linear scale, / with our dashed *100-millisecond* checkout timeout SLA marked clearly across the chart. ↘ [1.0s pause] Look first at the dashed gray curve along the bottom: / *p50* median latency barely budges, / hovering flat at *14 to 18 milliseconds* all the way to 90 percent CPU. ↘ Now track the solid *vermilion* curve for *p99*, / the slowest one percent of shoppers: / it stays well-behaved at 36 milliseconds at 65 percent load and 48 milliseconds at 75 percent, / then crosses into the shaded *Queueing Cliff* past 75 percent CPU / and rockets past our 100-millisecond SLA to *420 milliseconds* at 90 percent load / a *30-fold* jump over the median. ↘ [1.0s pause] That is why we pinned the teal *Autoscale Target* line directly at *65 percent* CPU: / it gives pods ten percentage points of breathing room to spin up before queues explode. ↘',
      hedging:
        'Our 1,000-to-9,000 request-per-second load tests *confirm* that holding utilization near or below 65 percent CPU keeps p99 around 36 milliseconds under steady and ramping traffic. ↘ [1.0s pause] What reactive CPU autoscaling does *not* cover on its own is an instantaneous flash-sale step spike that outpaces 45-second pod boot times, / or a downstream database lock stall where worker threads wait idly at low CPU. ↘ Pairing our 65 percent CPU trigger with pre-warmed flash pools and queue-depth alerts is our next resilience milestone. ↘',
      jaDeliveryNote:
        '英語発話のコツ: エンジニアリングレビューでは冒頭25秒で結論(autoscale target at 65 percent CPU)と核心対比(14 ms median vs 420 ms p99 at 90% CPU)を言い切ります。グラフ案内では「linear scale」「100-millisecond SLA」「Queueing Cliff past 75 percent」を明確に区切りましょう。',
    },
    qaAndRevision: {
      questions: [
        {
          tag: 'Cost & Efficiency Challenge',
          question:
            '"Lowering our autoscale trigger from 80% down to 65% CPU adds extra compute headroom across the fleet. Isn\'t paying for ~11% more peak pods overkill just to protect the slowest 1% of requests?"',
          response:
            '"That cost trade-off is exactly what we modeled on Backup Slide 3. First, because each checkout fans out across multiple microservice calls, a 1% tail breach above our 100 ms SLA impacts a much larger share of live shopping carts once p99 hits 420 ms and p99.9 crosses 812 ms. Second, running at 65% CPU adds roughly 11% compute cost only during peak traffic hours, which is less than one-quarter of the estimated checkout abandonment loss from a single 20-minute saturation event."',
          whyItWorks:
            'Meets the infrastructure-cost question directly with concrete backup math and explains why 1% RPC tail failure amplifies across real customer checkouts.',
        },
        {
          tag: 'Honest Boundary / Unmeasured Scope',
          question:
            '"Does setting autoscaling at 65% CPU still keep p99 below 100 ms if traffic triples in ten seconds during a flash drop, or if a downstream payment database stalls while app CPU stays at 40%?"',
          response:
            '"No, CPU autoscaling at 65% does not protect against either of those failure modes on its own. If traffic triples in ten seconds, reactive CPU scaling lags behind our 45-second container startup window; and if a downstream database shard locks up, worker threads block on I/O so CPU stays low even while latency spikes. For scheduled flash events we need pre-scaled warm pools, and for downstream stalls we are adding in-flight queue-depth and latency scaling metrics in Q2."',
          whyItWorks:
            'Gives a crisp, non-defensive "No" explaining exact systems mechanics (pod boot lag and I/O-blocked threads) and ties both limits to concrete next controls.',
        },
      ],
      beforeWeak:
        'Topic header "API LATENCY PERFORMANCE," a misleading green 19 ms average bar declaring safety under a 50 ms target, and an unreadable 8-row 3-decimal Prometheus quantile table (420.119, 812.640) pasted directly onto the slide.',
      afterStrong:
        'Assertion headline "Median latency stays flat at 14 ms while p99 spikes 30-fold above 75% CPU load," linear zero-baseline dual curve (dashed gray p50 vs. solid Vermilion p99), shaded >75% Queueing Cliff, 100 ms SLA reference, and embedded Teal 65% CPU Autoscale Target directly inside the chart.',
    },
  },
  {
    id: 'nanowire-defense',
    discipline: 'Physics / Materials Science',
    jaDiscipline: '物理学・材料科学',
    format: '45-Minute PhD Thesis Defense',
    jaFormat: '45分・博士論文公聴会',
    title: '50 nm Silicon Nanowire Thermal Conductivity & Phonon Scattering',
    jaTitle: '50 nm シリコンナノワイヤにおける熱伝導率低減と壁面フォノン散乱',
    visualType: 'equation',
    equationTab: 'fourier',
    blueprintContext: 'defense',
    structureTag: 'Doumont Tree + Visual-First Equation Intuition',
    dataDisclosure:
      'Illustrative synthetic condensed-matter thesis case: 50 nm diameter silicon nanowires at 300 K dropping thermal conductivity 8-fold vs. bulk silicon (148 → 18 W/m·K) via boundary phonon scattering.',
    jaDataDisclosure:
      '教育用の模擬データ: 300 K における直径 50 nm シリコンナノワイヤの熱輸送 (境界フォノン散乱による 148 → 18 W/m·K の 8 分の 1 低減) に基づく博士公聴会ケースです。',
    rawMaterial: {
      artifact:
        'A 190-page doctoral dissertation, 4 journal manuscripts, 62 MATLAB thermal-bridge calibration plots across 300 K to 260 K gradients, SEM/TEM micrographs of suspended 50 nm silicon nanowires, and full Boltzmann phonon-transport derivations.',
      jaArtifact:
        '190ページの博士論文、4編の学術論文、300 K→260 K温度勾配での62枚のMATLAB熱ブリッジ校正グラフ、懸架型50 nmシリコンナノワイヤのSEM/TEM像、およびボルツマンフォノン輸送方程式の導出。',
      roomAndAudience:
        '5-member PhD Examination Committee (3 condensed-matter physicists, 1 thermoelectric mechanical engineer, 1 outside chair from physical chemistry) plus 30 faculty members and graduate peers.',
      jaRoomAndAudience:
        '5名の博士論文審査委員会(物性物理3名、熱電材料工学1名、化学専攻の外部議長1名)および専攻教員・大学院生30名。',
      constraints:
        '45-minute public presentation followed by 30-minute committee questioning. Must prove deep phonon-transport mastery for the 3 physicists while keeping the physical-chemistry outside chair oriented throughout.',
      jaConstraints:
        '公開発表45分＋審査委員会による試問30分。物性物理の専門家3名に厳密さを示しつつ、化学専攻の外部議長も置いてけぼりにしない設計が必須。',
      mentalModels:
        'Physicists take Fourier\'s law (q = -k · A · dT/dx) and bulk silicon thermal conductivity (148 W/m·K at 300 K) as baseline intuition; the outside chair thinks in macroscopic heat transfer and needs every symbol tied visually to the 50 nm cylinder before kinetic scattering equations.',
      jaMentalModels:
        '物理専門家はフーリエの法則(q = -k・A・dT/dx)とバルクシリコンの300 K熱伝導率(148 W/m·K)を基準に検証する一方、外部議長には数式の前に50 nmワイヤ上の物理的イメージの橋渡しが必要。',
    },
    audienceAndMessage: {
      topicOnly: 'Fourier\'s law and thermal conductivity measurements in 50 nm silicon nanowires.',
      goal:
        'Demonstrate independent scientific judgment to the committee by proving how confining pure silicon to 50 nm diameter cuts room-temperature (300 K) thermal conductivity 8-fold (148 down to 18 W/m·K) via boundary phonon scattering, while defending oxide-shell and contact-resistance error bounds transparently.',
      jaGoal:
        '純シリコンを直径50 nmのナノワイヤに閉じ込めることで300 Kの熱伝導率kが境界フォノン散乱によりバルク比8分の1(148→18 W/m·K)へ低下する証拠と、酸化膜・接触熱抵抗の誤差限界を明快に示し、独立研究者としての力量を証明する。',
      coreMessage:
        'At 300 K, shrinking pure silicon into 50 nm diameter nanowires cuts thermal conductivity k 8-fold versus bulk silicon (from 148 down to 18 W/m·K) via boundary phonon scattering, suppressing heat flux q across a 300 K to 260 K gradient subject to a 10% contact-resistance uncertainty floor.',
      jaCoreMessage:
        '300 Kにおいて純シリコンを直径50 nmのナノワイヤへ微細化すると、壁面での境界フォノン散乱により熱伝導率kがバルクシリコンの8分の1(148から18 W/m·K)へ激減し、300 K→260 K勾配下の熱流量qを大幅に抑制できる(ただし接触熱抵抗による10%の不確実性下限が存在する)。',
      soWhat:
        'Bulk silicon conducts heat far too readily (148 W/m·K) to sustain the temperature difference a thermoelectric generator needs. Dropping k 8-fold to 18 W/m·K through nanoscale geometry alone - without abandoning abundant, non-toxic silicon - opens a practical path toward waste-heat recovery.',
      jaSoWhat:
        'バルクシリコンは熱伝導率が高すぎて(148 W/m·K)熱電発電に必要な温度差を維持できない。希少元素を使わず純シリコンのまま幾何学構造だけでkを18 W/m·Kへ8分の1に抑えられれば、安全な廃熱回収に道が開ける。',
      cutToBackup: [
        '14-step electron-beam lithography and vapor-liquid-solid (VLS) nanowire synthesis recipe',
        'Lock-in amplifier 1/f noise floor spectra across all micro-bridge calibration sweeps',
        'Finite-element radiative heat-loss sensitivity check (< 1% across 260-300 K)',
        'Full matrix inversion of the linearized Boltzmann phonon collision operator',
      ],
    },
    narrativeArc: {
      framework: 'Doumont Hierarchical Tree Across 3 Thesis Chapters + Visual-First Equation Protocol',
      steps: [
        {
          time: '0:00 - 5:00',
          beat: 'Shared Physical Motivation & Conceptual Fence',
          detail:
            'Bridge cleanly for the chemistry outside chair (why bulk silicon at 148 W/m·K leaks heat too fast for thermoelectric conversion) and preview the 3-chapter roadmap answering how 50 nm geometry cuts k 8-fold to 18 W/m·K.',
          signpost:
            '"To keep all three chapters anchored, I will answer one physical question: how does shrinking pure silicon to a 50-nanometer wire cut thermal conductivity 8-fold from 148 down to 18 watts per meter-kelvin at 300 kelvin?"',
        },
        {
          time: '5:00 - 13:00',
          beat: 'Visual-First Equation Intuition: Fourier\'s Law (q = -k · A · dT/dx)',
          detail:
            'Before projecting scattering integrals, color-map every term of Fourier\'s law directly onto the suspended 50 nm nanowire connecting a 300 K Hot End to a 260 K Cold End: Vermilion heat flux q, slate minus sign, Blue thermal conductivity k, Teal cross-sectional area A, and Purple temperature slope dT / dx.',
          signpost:
            '"Before writing a single phonon scattering integral, let us tie every symbol in Fourier\'s law directly to our 50-nanometer wire between the 300-kelvin hot end and 260-kelvin cold end."',
        },
        {
          time: '13:00 - 27:00',
          beat: 'Chapter 1 & 2 Evidence: Bulk Silicon (148 W/m·K) vs. 50 nm Nanowires (18 W/m·K)',
          detail:
            'Contrast micron-scale phonon glide in bulk silicon (148 W/m·K at 300 K) against wall-bouncing boundary phonon scattering inside 50 nm cylinders (18 W/m·K, 8x lower k), pairing TEM diameter metrology directly beside suspended-bridge data.',
          signpost:
            '"That establishes our measurement geometry. Next, let us compare bulk silicon against our 50-nanometer wires at 300 kelvin and trace how wall scattering caps the phonon path."',
        },
        {
          time: '27:00 - 38:00',
          beat: 'Chapter 3 Mechanism & Honest Error Budget',
          detail:
            'Walk through diameter-dependent boundary-scattering fits and surface both our native SiO2 oxide-shell area correction and the 10% platinum contact-resistance uncertainty floor proactively.',
          signpost:
            '"Now, let us stress-test whether this 8-fold reduction could be an artifact of native oxide shells or platinum contact resistance."',
        },
        {
          time: '38:00 - 45:00',
          beat: 'Thesis Contributions & Open Regimes',
          detail:
            'Deliver acknowledgements at minute 42, then close firmly on a visual Contributions & Open Questions slide (leaving paired electrical-mobility trade-offs and dense nanowire-array packaging clearly marked as next-stage work).',
          signpost:
            '"To summarize the three contributions of this thesis, and the two device-integration questions that remain open for future study..."',
        },
      ],
    },
    visualGuidance: {
      en: "Explore the live interactive Equation & Table Studio below (pre-loaded to Fourier's Law). Click each color-coded term in q = -k · A · (dT / dx) or click the 50 nm nanowire diagram itself (300 K Hot End → 260 K Cold End) to see how physical-first visual mapping pairs every symbol with the 300 K quantitative inset (148 vs. 18 W/m·K, 8x lower thermal k).",
      ja: '下のインタラクティブ数式スタジオ(フーリエの法則)を操作してみてください。q = -k · A · (dT / dx) の各色分け記号や 50 nm ナノワイヤ図(300 K→260 K)をクリックすると、記号の意味と 300 K 比較インセット(バルク 148 vs 50 nm 18 W/m·K、8 分の 1 低減)が直感的に結び付きます。',
    },
    spokenEnglish: {
      opening:
        'Silicon powers modern electronics, / *but* bulk silicon is a poor thermoelectric material / because crystal vibrations called phonons carry heat away at *148 watts per meter-kelvin* at 300 kelvin. ↘ [1.5s pause] In this thesis, / I will show you that confining pure silicon into a *50-nanometer* diameter nanowire forces phonons to bounce off the wire walls / cutting thermal conductivity *8-fold* down to *18 watts per meter-kelvin* ↘ / and I will walk cleanly through the native oxide correction and *10 percent* contact-resistance bound / that define our experimental precision floor. ↘',
      walkthrough:
        '[2.0s pause] Before we introduce kinetic scattering rates, / let us anchor every symbol in *Fourier\'s law* directly onto our 50-nanometer silicon cylinder. ↘ On the left, / *q* in vermilion is simply the rate of heat leaking down the wire each second in watts / like water flowing through a pipe. ↘ The *minus* sign simply captures basic physics: / heat always flows *downhill* from our *300-kelvin* hot end on the left toward the *260-kelvin* cold end on the right. ↘ [1.0s pause] In purple across the top, / *dT over dx* is how steeply temperature drops across the wire length / if both ends sit at the same temperature, that slope hits zero and heat flow stops. ↘ In *teal*, *A* is the cross-sectional area of the 50-nanometer cylinder. ↘ [1.0s pause] Finally, the lever we actually engineer is *k* in blue, *thermal conductivity*: / look at the comparison inset on the right / at 300 kelvin, bulk silicon sits at *148 watts per meter-kelvin*, / while boundary phonon scattering inside our 50-nanometer nanowire cuts *k* *8-fold* down to *18 watts per meter-kelvin*. ↘',
      hedging:
        'Our combined TEM metrology and 300-kelvin suspended-bridge measurements *demonstrate* an 8-fold reduction in thermal conductivity / from 148 down to 18 watts per meter-kelvin / driven primarily by boundary phonon scattering in 50-nanometer wires. ↘ [1.0s pause] Platinum-to-silicon contact resistance still sets a *10 percent* systematic uncertainty floor on individual-wire conductance, / and these thermal measurements alone do *not* yet establish full thermoelectric figure of merit ZT in doped, high-density nanowire arrays. ↘ Measuring paired electrical power factor under commercial array packaging remains the next engineering step. ↘',
      jaDeliveryNote:
        '英語発話のコツ: 数式スライドでは「q equals minus k A dT dx」と記号を早口で読み上げず、q(heat rate)・-(downhill hot to cold)・k(thermal conductivity: 148 down to 18)・A(cross-sectional area)・dT/dx(temperature steepness 300 K to 260 K)を1つずつ色と物理現象に結び付けて語ります。',
    },
    qaAndRevision: {
      questions: [
        {
          tag: 'Committee Control Challenge',
          question:
            '"On a 50-nanometer silicon wire, a ~2-nanometer native SiO2 shell accounts for roughly 15% of cross-sectional area A. How do you know you are measuring boundary phonon scattering in crystalline silicon rather than just an amorphous oxide jacket?"',
          response:
            '"That cross-sectional area correction is critical, and we checked it directly in two ways. First, high-resolution TEM measured the native SiO2 shell at 1.8 +/- 0.3 nanometers, and we subtracted amorphous silica conductance explicitly when computing crystalline-core conductivity k; that oxide shell explains at most 14% of the observed drop. Second, we ran an HF-vapor oxide-strip control on three 50-nanometer wires immediately prior to vacuum loading, shown on Backup Slide 8, and the roughly 8-fold drop from 148 toward 18 W/m·K persisted."',
          whyItWorks:
            'Quantifies the exact rival hypothesis against cross-sectional area A and points calmly to a targeted HF-strip physical control in backup slides.',
        },
        {
          tag: 'Honest Boundary / Unmeasured Scope',
          question:
            '"Cutting k 8-fold from 148 to 18 W/m·K raises thermoelectric efficiency only if electrical conductivity holds up. Did you measure paired electrical power factor on these exact 50 nm wires, and will dense device arrays preserve that 8x gain?"',
          response:
            '"No, we cannot claim full thermoelectric figure-of-merit ZT gains from these single-wire thermal measurements alone. Our suspended micro-bridge platform isolated lattice thermal conductivity k on single lightly doped 50-nanometer wires, so we have not yet co-measured Seebeck coefficient and electrical mobility at heavy thermoelectric doping, nor parasitic parallel heat leakage across dense packed arrays. Co-measuring thermal and electrical transport in doped array modules is our defined next phase."',
          whyItWorks:
            'Models doctoral-level epistemic discipline: cleanly separates confirmed thermal physics (148 → 18 W/m·K) from unmeasured electrical and device-array integration.',
        },
      ],
      beforeWeak:
        'Projecting 5 stacked partial-differential Boltzmann equations on slide 6 without visual mapping, reciting symbols rapidly, and hiding contact-resistance and oxide-shell corrections until the committee extracts them during Q&A.',
      afterStrong:
        "Using the Visual-First Equation Protocol (50 nm wire 300 K → 260 K → color-coded Fourier's law q = -k · A · dT/dx → 148 vs. 18 W/m·K inset), owning the 10% contact error floor proactively, and reserving fabrication recipes for backup.",
    },
  },
  {
    id: 'bayes-lecture',
    discipline: 'Applied Mathematics',
    jaDiscipline: '応用数学',
    format: '50-Minute University Lecture',
    jaFormat: '50分・大学講義',
    title: 'Overcoming Base-Rate Neglect Through 100-Square Area Geometry',
    jaTitle: '100 マス面積幾何で「基準率の無視」を克服するベイズ定理の講義',
    visualType: 'equation',
    equationTab: 'bayes',
    blueprintContext: 'teaching',
    structureTag: 'Concreteness Fading (Prediction → 100-Square Grid → Formula)',
    dataDisclosure:
      'Illustrative synthetic diagnostic screening pedagogy model: 1,000 screened people at 1% rare prevalence (99% sensitivity, 95% specificity → 10 true positives vs. 49 false positives = 17% PPV), plus 5% and 15% prevalence shifts.',
    jaDataDisclosure:
      '教育用の模擬データ: 1,000 人スクリーニング・有病率 1%・感度 99%・特異度 95% (真陽性 10 人 vs 偽陽性 49 人 → 陽性的中率 17%) および有病率 5%・15% への変化モデルです。',
    rawMaterial: {
      artifact:
        '3 textbook chapters on conditional probability, 12 dense algebraic proof slides inherited from a prior semester, and midterm diagnostics showing 74% of last year\'s cohort failed rare-disease base-rate problems.',
      jaArtifact:
        '条件付き確率の教科書3章分、前任者から引き継いだ数式証明中心のスライド12枚、および前年の中間試験で学生の74%が基準率問題に誤答した分析結果。',
      roomAndAudience:
        '80 second-year STEM and pre-medical undergraduates in a tiered 100-seat university lecture hall. Students know basic fractions and percentages, but experience formula anxiety around conditional notation P(H|E).',
      jaRoomAndAudience:
        '階段教室(100席)に集まった理系・医学部進学課程の大学2年生80名。割合や分数は理解しているが、条件付き確率の記号P(H|E)に強い苦手意識を持つ。',
      constraints:
        '50-minute class period including one 4-minute peer prediction check and one closing transfer check shifting prevalence from 1% to 5% and 15%. Must leave students able to verify Bayes calculations intuitively on homework without blindly memorizing formulas.',
      jaConstraints:
        '50分講義(4分のペア予測ワーク＋有病率1%→5%・15%への転移確認を含む)。公式丸暗記ではなく、課題で面積比から直感的に検算できる力を定着させる必要がある。',
      mentalModels:
        'Nearly 80% of students initially hear "99% sensitivity and 95% specificity" and guess "about 95% chance of disease" after a positive screen because they confuse P(Positive | Disease) with P(Disease | Positive) and overlook the 1% base rate.',
      jaMentalModels:
        '学生の約8割は「感度99%・特異度95%の検査で陽性＝約95%の確率で病気」と直感的に混同し、P(陽性|病気)とP(病気|陽性)を取り違えて有病率1%の基準率を見落とす。',
    },
    audienceAndMessage: {
      topicOnly: 'Bayes\' theorem, conditional probability, and diagnostic test formulas.',
      goal:
        'Equip students to translate rare-disease screening into natural frequencies out of 1,000 people and a 100-square (10x10) icon-area grid so they immediately see why 49 false positives outnumber 10 true positives roughly 5 to 1 (17% PPV), and predict how raising prevalence to 5% or 15% shifts PPV dramatically.',
      jaGoal:
        '希少疾患の検査問題を1,000人の自然頻度と100マス(10x10)面積グリッドに翻訳し、偽陽性49人が真陽性10人を約5対1で上回る理由(陽性的中率17%)と、有病率5%・15%での劇的な変化を自力で導ける思考法を身につけさせる。',
      coreMessage:
        'At 1% rare prevalence, even a test with 99% sensitivity and 95% specificity yields only a 17% positive predictive value (10 true positives vs. 49 false positives out of 1,000 screened - roughly 5 to 1), whereas shifting prevalence to 5% or 15% lifts PPV to 51% and 78%.',
      jaCoreMessage:
        '有病率1%の希少スクリーニングでは、感度99%・特異度95%の検査が陽性でも陽性的中率は17%に過ぎない(1,000人中、真陽性10人対偽陽性49人で約5対1)。一方、有病率が5%・15%へ上がると陽性的中率は51%・78%へ劇的に上昇する。',
      soWhat:
        'Future doctors, data scientists, and engineers make costly mistakes whenever they confuse test specificity (95%) with positive predictive value (17%). Seeing 1 blue square beside 5 hatched vermilion squares on a 100-square grid sticks long after algebraic formulas fade.',
      jaSoWhat:
        '将来の医師・データ科学者・技術者は検査特異度(95%)と陽性的中率(17%)の混同によって重大な誤判断を下す。100マス図上で「青1マス対斜線朱色5マス」を見る直感は公式を忘れた後も残り続ける。',
      cutToBackup: [
        'Measure-theoretic sigma-algebra derivation of conditional expectation',
        'Continuous Beta-Binomial conjugate prior proofs (deferred to Week 7)',
        'Multiclass Naive Bayes spam-classifier log-odds algebra',
      ],
    },
    narrativeArc: {
      framework: 'Fyfe et al. Concreteness Fading: Prediction → Natural Frequencies → 100-Square Grid → P(H|E) Formula → Prevalence Transfer',
      steps: [
        {
          time: '0:00 - 8:00',
          beat: 'Empowerment Promise & Live Diagnostic Prediction',
          detail:
            'Present the 1% prevalence / 99% sensitivity / 95% specificity rare-disease screen and hold a full 7 seconds of silence while students commit to an intuitive guess (most pick 90% to 95%).',
          signpost:
            '"By the end of these fifty minutes, you will never get fooled by a 95-percent-specific medical test again. First, commit to a gut estimate before we compute a single number."',
        },
        {
          time: '8:00 - 19:00',
          beat: 'Step 1 (Concrete): Natural Frequencies Out of 1,000 Screened People',
          detail:
            'Drop percentages completely: out of 1,000 screened people, 10 have the condition (99% sensitivity catches virtually all 10 true positives) while 990 are healthy (5% false-alarm rate produces 49 false positives and 941 healthy negatives). Students mentally compute 10 / 59 = 17%.',
          signpost:
            '"Forget the textbook formula for five minutes. Let us put one thousand real people in this auditorium and count them directly."',
        },
        {
          time: '19:00 - 32:00',
          beat: 'Step 2 (Visual Geometry Before Math): 100-Square (10x10) Icon Grid',
          detail:
            'Map those 1,000 people onto a 10x10 grid where 1 square = 10 people: 1 solid Okabe-Ito Blue square (10 true positives) sits right beside 5 hatched Okabe-Ito Vermilion squares (49 false positives), revealing the ~5:1 false-to-true ratio at a glance.',
          signpost:
            '"Now let us draw those thousand people as a 100-square grid where every square stands for ten people, before we write a single mathematical symbol."',
        },
        {
          time: '32:00 - 42:00',
          beat: 'Step 3 (Symbolic Abstraction): Revealing Bayes\' Formula P(H|E) LAST',
          detail:
            'Fade the 941 healthy negative squares away so the universe visibly shrinks to the 59 positive tests, then color-match 10 / (10 + 49) = 17% directly onto P(H|E) = [P(E|H)·P(H)] / [P(E|H)·P(H) + P(E|~H)·P(~H)], naming prior, likelihood, and posterior last.',
          signpost:
            '"Only now are we ready to write P(H given E), because every color-coded term is just a compact label for the 10 blue and 49 vermilion people you already counted."',
        },
        {
          time: '42:00 - 50:00',
          beat: 'Transfer Check (5% & 15% Prevalence Shifts) & Independence Boundary',
          detail:
            'Run a 4-minute peer prediction keeping the identical 99%/95% test while raising prevalence to 5% clinic referral (50 TP vs. 48 FP → 51% PPV) and 15% high-risk cohort (149 TP vs. 43 FP → 78% PPV), then clarify why repeating the exact same test twice violates conditional independence when cross-reactive proteins exist.',
          signpost:
            '"Before you pack up, watch what happens to the exact same test when prevalence jumps from 1 percent to 5 percent and 15 percent, and note one clinical assumption that breaks in real labs."',
        },
      ],
    },
    visualGuidance: {
      en: 'Interact with the live Bayesian 100-Square Grid Studio below. Step through Stage 1 (Base Rate Prior), Stage 2 (100-Square Geometry before math: 10 blue true positives vs. 49 hatched vermilion false positives = 17% PPV), and Stage 3 (fading healthy negatives to map onto P(H|E)), then toggle prevalence to 5% (51% PPV) and 15% (78% PPV) to watch the base-rate shift live.',
      ja: '下のベイズ100マス面積スタジオを操作してみましょう。Step 1(事前母集団)→Step 2(数式前の100マス幾何: 青10人対斜線朱色49人＝17%)→Step 3(陰性941人を減光してP(H|E)数式へ対応付け)の順に進め、有病率5%(51%)・15%(78%)への変化も体感できます。',
    },
    spokenEnglish: {
      opening:
        'Imagine screening 1,000 people for a rare condition affecting *one percent* of the population / using a test with *99 percent* sensitivity and *95 percent* specificity. ↘ [1.0s pause] Your patient just tested *positive*. ↘ [1.5s pause] Without touching a calculator, / turn to your neighbor for thirty seconds: / is their true chance of having the condition closer to *95 percent*, *50 percent*, or *17 percent*? ↘ [2.0s pause] Hold onto that number, / because by the end of this lecture, / you will see on a *100-square* grid why false positives still outnumber true positives roughly *five to one*. ↘',
      walkthrough:
        '[2.0s pause] Look at this 10-by-10 grid of *100 squares*, / where each square stands for *ten* of our 1,000 screened people. ↘ At *one percent* prevalence, / *10* people have the condition and *990* are healthy. ↘ [1.0s pause] Our 99-percent-sensitive test catches virtually all *10* true cases / shown by that single solid *blue* square. ↘ However, a *5 percent* false-alarm rate applied to *990* healthy people / still generates *49* false positives / shown by those five *hatched vermilion* squares right next to it. ↘ [1.5s pause] Now fade out the *941* healthy negatives and restrict your universe only to the *59* positive tests: / just *10* out of *59* truly have the disease, / giving a posterior probability of only *17 percent* / nearly *five to one* false alarms to true cases. ↘ [1.0s pause] And watch the base-rate lever: / keep the exact same test, / raise prevalence to *5 percent* in a clinic referral group, and posterior probability jumps to *51 percent* / raise it to *15 percent* in a high-risk cohort, and it climbs to *78 percent*. ↘',
      hedging:
        'Bayes\' theorem itself is an exact mathematical identity, / *never* an approximation. ↘ [1.0s pause] Where real-world diagnostic reasoning *breaks down* is usually not the arithmetic: / it is either ignoring how base rate shifts from 1 percent screening to 15 percent specialty clinics, / or wrongly assuming a second follow-up test is *conditionally independent* of the first. ↘ If both rapid assays react to the same cross-reactive antibody, / chaining Bayes\' formula twice will dramatically *overstate* diagnostic certainty. ↘',
      jaDeliveryNote:
        '英語発話のコツ: 講義では予測質問の直後に2〜7秒の「待つ間」を恐れずに取ります。「10 true positives」「49 false positives」「10 out of 59 equals 17 percent」を100マス図の青1マス・斜線朱色5マスと同期させて語り、その後で5%→51%、15%→78%の変化を対比させましょう。',
    },
    qaAndRevision: {
      questions: [
        {
          tag: 'Student Conceptual Misconception',
          question:
            '"Wait: if a positive result at 1% prevalence only means a 17% chance of disease (roughly 5 to 1 false positives), doesn\'t that prove a 99%-sensitive, 95%-specific screening test is useless?"',
          response:
            '"Great catch, and it looks useless only if we treat a first-stage screen as a final diagnosis. Look at how much your odds actually moved: a positive test raised probability seventeen-fold, from 1% up to 17%. Even better, the screen cheaply ruled out 941 healthy people so the clinic only has to route 59 people (under 6% of the cohort) to an expensive, high-specificity confirmatory test."',
          whyItWorks:
            'Turns an apparent paradox into an enduring operational lesson about multi-stage clinical triage using the exact 941 vs. 59 counts from the slide.',
        },
        {
          tag: 'Honest Boundary / Assumption Limit',
          question:
            '"Could we just run the exact same 99%/95% rapid test twice on the same patient and apply Bayes\' theorem twice to push 17% certainty above 80%?"',
          response:
            '"Only if the two test outcomes are conditionally independent given the patient\'s true status, and in real clinical biochemistry we cannot assume that without measuring test-retest correlation. If a healthy patient carries an interfering protein that triggers one of those 49 false alarms on Assay 1, repeating the identical assay will trigger the same false alarm again. Without empirical independence data between two orthogonal assays, multiplying likelihood ratios produces dangerously inflated certainty."',
          whyItWorks:
            'Draws a crystal-clear line between exact algebra and unmeasured biochemical test-retest correlation.',
        },
      ],
      beforeWeak:
        'Opening Slide 1 with "Bayes\' Theorem: P(H|E) = [P(E|H)P(H)] / [P(E|H)P(H) + P(E|~H)P(~H)]", defining four Latinate terms immediately, and pushing 1%, 99%, and 95% straight through raw algebra without a single natural-frequency count or area grid.',
      afterStrong:
        'Inverting the sequence via concreteness fading: Live intuition hook → 1,000-person natural frequencies (10 sick / 990 healthy → 10 TP vs. 49 FP) → 100-square icon grid (1 blue vs. 5 hatched vermilion → 17% PPV) → Color-mapped P(H|E) LAST → Live 5% (51%) and 15% (78%) prevalence shifts plus conditional-independence boundary.',
    },
  },
  {
    id: 'grid-proposal',
    discipline: 'Climate & Operations',
    jaDiscipline: '気候・エネルギー運営',
    format: '10-Minute Executive Investment Proposal',
    jaFormat: '10分・経営投資提案',
    title: 'CAISO 4-Hour Storage Decarbonization Priority (2025-2035)',
    jaTitle: 'CAISO を最優先とする 4 時間蓄電池・2035 年系統脱炭素投資提案',
    visualType: 'slide',
    slideId: 'grid-multiples',
    blueprintContext: 'proposal',
    structureTag: 'Minto Pyramid BLUF + Tufte 2x2 Small Multiples',
    dataDisclosure:
      'Illustrative synthetic teaching data: 2025 vs. 2035 regional utility planning scenarios across CAISO, ERCOT, Midwest MISO, and Nordics (g CO2e/kWh emissions intensity and $/MWh marginal storage cost).',
    jaDataDisclosure:
      '教育用の模擬データ: 2025 年対 2035 年の地域別系統脱炭素モデル (CAISO・ERCOT・MISO・Nordics の排出原単位 g CO2e/kWh および蓄電池限界費用 $/MWh) です。',
    rawMaterial: {
      artifact:
        'A 140-page 2035 Integrated Resource Plan (IRP), an 8,760-hour multi-region dispatch optimization model across 6 utility markets (CAISO, ERCOT, MISO, Nordics, PJM, SPP), 28 battery-capex sensitivity tables, and a dense 6-line dual-y-axis overview chart.',
      jaArtifact:
        '140ページの2035年総合電源計画書(IRP)、6電力市場(CAISO・ERCOT・MISO・Nordics・PJM・SPP)の年間8,760時間需給最適化モデル、28種類の蓄電池設備費感度分析表、および6本線の二重縦軸グラフ。',
      roomAndAudience:
        'Utility Board Finance Committee, Chief Operations Officer, Chief Financial Officer, and Regulatory Counsel (9 senior decision-makers who read fast and interrupt whenever cost or reliability assumptions feel vague).',
      jaRoomAndAudience:
        '電力会社取締役会財務委員会、COO、CFO、規制法務責任者(計9名)。資料を速読し、コストや供給信頼性の前提が曖昧だと即座に質問を挟む実務的意思決定層。',
      constraints:
        'Strict 10-minute agenda item (6 minutes core recommendation + 4 minutes executive challenge). Capital prioritization vote required today: concentrate Phase-1 4-hour battery storage capital in CAISO first, split capital equally across all four regions, or defer deployment.',
      jaConstraints:
        '厳格な10分議題(提案6分＋役員質疑4分)。本日の資本配分決裁として「第1フェーズの4時間蓄電池投資をCAISOへ集中する / 4地域へ均等配分する / 導入を延期する」の判断が求められている。',
      mentalModels:
        'Finance executives scrutinize marginal storage cost ($/MWh) and capex inflation risk; Operations leaders know regional fuel mixes differ sharply (solar-heavy CAISO vs. winter-peaking MISO vs. already hydro/wind-dominated Nordics) and distrust blanket storage rollouts.',
      jaMentalModels:
        '財務陣は限界費用($/MWh)と設備費高騰リスクを注視し、運用責任者は地域ごとの電源構成差(太陽光豊富なCAISO・冬季負荷の高いMISO・水力/風力主体のNordics)を踏まえて全地域一律の蓄電池投資を警戒している。',
    },
    audienceAndMessage: {
      topicOnly: '2035 grid decarbonization overview across six regional power markets.',
      goal:
        'Secure board approval to focus Phase-1 4-hour battery storage capital on CAISO (California) first - capturing a 62% emissions intensity cut at the lowest marginal cost ($11/MWh) - while sequencing ERCOT second ($18/MWh) and holding heavy 4-hour storage outlays in Midwest MISO ($24/MWh) and Nordics ($29/MWh).',
      jaGoal:
        '最小限界費用($11/MWh)で最大の排出削減(-62%)が得られるCAISOへ第1フェーズの4時間蓄電池資本を集中する承認を得つつ、ERCOT($18/MWh)を第2段階、MISO($24/MWh)とNordics($29/MWh)を保留・別策とする優先順位に合意してもらう。',
      coreMessage:
        'On a shared 0-500 g CO2e/kWh scale from 2025 to 2035, 4-hour storage cuts CAISO emissions intensity 62% (240 down to 91 g CO2e/kWh) at the lowest marginal cost ($11/MWh vs. $18-$29/MWh in ERCOT, MISO, and Nordics), making CAISO our highest-return Phase-1 capital priority.',
      jaCoreMessage:
        '2025年から2035年の共通スケール(0〜500 g CO2e/kWh)で比較すると、4時間蓄電池はCAISOの排出原単位を最小限界費用($11/MWh、他地域は$18〜$29/MWh)で62%削減(240→91 g CO2e/kWh)でき、CAISOが最も資本効率の高い第1フェーズ優先地域である。',
      soWhat:
        'Spreading 4-hour battery capital evenly wastes funds in Nordics (already ultra-clean at 58 → 34 g CO2e/kWh, $29/MWh) and underperforms in coal-heavy winter-peaking MISO (435 → 295 g CO2e/kWh, -32% at $24/MWh). Prioritizing CAISO maximizes decarbonization per dollar while preserving flexibility for multi-day firming elsewhere.',
      jaSoWhat:
        '全地域へ均等投資すると既に低排出のNordics(58→34 g CO2e/kWh、$29/MWh)や冬季石炭・ガス比率の高いMISO(435→295 g CO2e/kWh、-32%、$24/MWh)で資本効率が大きく落ちる。CAISOへ先行集中することで投資1ドルあたりの脱炭素効果を最大化できる。',
      cutToBackup: [
        'Secondary peer grids (PJM and SPP) moved out of the main 2x2 comparison into Appendix A2',
        'Full 8,760-hour Monte Carlo weather seeds and California midday solar curtailment profiles',
        'Substation-by-substation CAISO interconnection queue schedules and tax-credit depreciation tables',
        'LFP vs. NMC battery cycle-degradation chemistry curves',
      ],
    },
    narrativeArc: {
      framework: 'Minto Pyramid BLUF: Executive Priority First → 2x2 Small Multiples → Cost Sensitivity → Regional Duration Limits → Vote',
      steps: [
        {
          time: '0:00 - 1:00',
          beat: 'Upfront Capital Priority & Scoped Ask (BLUF)',
          detail:
            'State the Phase-1 capital priority in the first 25 seconds: focus 4-hour battery storage in CAISO first (-62% emissions intensity at $11/MWh), sequence ERCOT second ($18/MWh), and hold heavy 4-hour outlays in MISO ($24/MWh) and Nordics ($29/MWh).',
          signpost:
            '"We are recommending today that we concentrate Phase-One 4-hour storage capital in CAISO, where we cut emissions 62 percent by 2035 at $11 per megawatt-hour, while holding MISO and Nordics for separate strategies."',
        },
        {
          time: '1:00 - 3:00',
          beat: '2x2 Tufte Small Multiples (Locked 0-500 g CO2e/kWh Scale)',
          detail:
            'Untangle the 6-line rainbow spaghetti chart into four aligned panels (CAISO, ERCOT, Midwest MISO, Nordics) sharing an identical 0-500 g CO2e/kWh vertical scale with faint peer-grid ghosts, spotlighting CAISO in Okabe-Ito Teal (240 → 91 g CO2e/kWh) and placing marginal storage cost ($11, $18, $24, $29/MWh) into clean mini-bars without dual-y-axis distortion.',
          signpost:
            '"Putting CAISO, ERCOT, MISO, and Nordics onto the exact same 0-to-500 vertical scale makes the geographic capital priority unmistakable in two seconds."',
        },
        {
          time: '3:00 - 4:30',
          beat: 'Marginal Cost & Capex Sensitivity Cushion',
          detail:
            'Explain why CAISO\'s steep daily solar ramps drive $11/MWh economics - less than half of MISO ($24/MWh) and nearly a third of Nordics ($29/MWh) - and show CAISO stays cheapest even under a +25% battery capex shock (~$14/MWh).',
          signpost:
            '"Next, let us stress-test CAISO\'s $11-per-megawatt-hour cost advantage against battery supply-chain inflation."',
        },
        {
          time: '4:30 - 5:15',
          beat: 'Explicit Regional & Duration Limits (Why MISO & Nordics Differ)',
          detail:
            'Acknowledge directly that 4-hour lithium batteries fit daily California solar ramps, NOT multi-day winter wind/solar droughts in MISO or extreme winter freezes in ERCOT, and that Nordics already starts at 58 g CO2e/kWh.',
          signpost:
            '"Here is the operational boundary we refused to gloss over: 4-hour storage excels in CAISO\'s daily solar cycle, not multi-day winter droughts in MISO."',
        },
        {
          time: '5:15 - 6:00',
          beat: 'Decision Gate & Next Board Milestone',
          detail:
            'Stop cleanly on a 3-row Governance Summary slide: Approve CAISO Phase-1 RFP with EPC cost cap today → Q4 interconnection check → Q1 ERCOT Phase-2 & MISO long-duration firming options review.',
          signpost:
            '"To close: prioritizing CAISO locks in a 62 percent emissions intensity drop at $11 per megawatt-hour while preserving capital discipline across ERCOT, MISO, and Nordics."',
        },
      ],
    },
    visualGuidance: {
      en: 'Compare the cluttered 6-line rainbow spaghetti plot (CAISO, ERCOT, MISO, Nordics, PJM, SPP) + distorting dual-y-axis blue cost bars against the 2x2 Tufte Small Multiples slide below. Sharing one locked 0-500 g CO2e/kWh axis across CAISO, ERCOT, Midwest MISO, and Nordics with faint gray peer ghosts, spotlighting CAISO in Okabe-Ito Teal (-62%, 240 → 91), and moving marginal storage cost ($11-$29/MWh) into aligned mini-bars eliminates both legend fatigue and dual-axis distortion.',
      ja: '下のBefore / Afterで、6本の虹色スパゲッティ＋二重縦軸コスト棒グラフと、共通縦軸(0〜500 g CO2e/kWh)の2x2スモールマルチプルズを比較してください。背面の薄いゴースト比較線、CAISO単一の青緑強調(-62%・240→91)、独立した限界費用ミニバー($11〜$29/MWh)により、最優先投資先が一瞬で合意できます。',
    },
    spokenEnglish: {
      opening:
        'Today, we are recommending that the Finance Committee concentrate Phase-One 4-hour battery storage capital in *CAISO* / California ↘ / while staging *ERCOT* second and holding heavy 4-hour outlays in *Midwest MISO* and the *Nordics*. ↘ [1.5s pause] Between 2025 and 2035, / 4-hour storage cuts CAISO emissions intensity by *62 percent* / from 240 down to *91 grams of CO2 per kilowatt-hour* / at the lowest marginal cost in our portfolio: just *11 dollars per megawatt-hour*. ↘ [1.0s pause] In the next five minutes, / I will walk through the four-grid comparison, / our capex downside margin, / and the exact operational boundaries behind holding MISO and Nordics. ↘',
      walkthrough:
        '[2.0s pause] All four panels on this slide share the exact same *vertical* scale: / zero to *500 grams of CO2 per kilowatt-hour*, / moving from 2025 on the left to *2035* on the right, / with faint gray ghosts of the other three grids behind every line. ↘ Notice we also removed the misleading dual y-axis / and placed marginal storage cost in clean mini-bars beside each slope. ↘ [1.0s pause] Start at top left in solid *teal*, *CAISO*: / strong daily solar cycling lets 4-hour storage drive a steep *62 percent* drop / from 240 down to *91* / for just *11 dollars per megawatt-hour*. ↘ Now scan the three peer grids in dashed gray: / *ERCOT* drops 41 percent from 365 to 215 at *18 dollars*; / *Midwest MISO* drops 32 percent from 435 to 295 at *24 dollars*; / and the *Nordics* already start near the floor at *58* down to *34* thanks to hydro and wind, / pushing incremental storage cost to *29 dollars per megawatt-hour*. ↘ [1.0s pause] That single shared-scale comparison is why *CAISO* earns Phase-One priority. ↘',
      hedging:
        'Our 2025-to-2035 dispatch scenarios *show* CAISO keeping a durable marginal-cost lead at 11 dollars per megawatt-hour / even if battery capex climbs *25 percent* above current vendor quotes. ↘ [1.0s pause] That advantage, however, *depends* on timely CAISO interconnection queues and existing storage tax credits, / and 4-hour lithium batteries do *not* solve multi-day winter renewable droughts in MISO or extreme winter freezes in ERCOT. ↘ We will bring long-duration firming options for MISO back to this committee in Q1. ↘',
      jaDeliveryNote:
        '英語発話のコツ: 役員提案では冒頭25秒で「最優先地域(CAISO)」「削減幅(62%: 240 to 91)」「限界費用($11/MWh vs $18-$29/MWh)」を言い切ります。4パネル案内では共通Y軸(0 to 500)を先に明示し、MISOやNordicsを保留する合理的根拠まで自分から語ると高い信頼を得られます。',
    },
    qaAndRevision: {
      questions: [
        {
          tag: 'CFO Financial Challenge',
          question:
            '"Battery supply chains have swung wildly. If installed capex comes in 20% to 25% above your base case, does CAISO lose its $11/MWh cost lead over ERCOT ($18/MWh)?"',
          response:
            '"We stress-tested battery capex inflation directly in our sensitivity matrix on Backup Slide 2. Because CAISO captures high-frequency daily solar-ramp arbitrage, even a +25% capex jump raises CAISO marginal storage cost from $11 to roughly $14/MWh, keeping it well below ERCOT ($18/MWh) and MISO ($24/MWh). Even so, our Phase-1 authorization embeds a hard EPC bid ceiling before contract execution so we retain full exit discipline if vendor pricing breaches that cap."',
          whyItWorks:
            'Answers the downside stress test with exact relative marginal-cost bounds ($14 vs. $18-$24/MWh) and pairs the risk with a contractual guardrail.',
        },
        {
          tag: 'Honest Boundary / Operational Reliability Limit',
          question:
            '"Midwest MISO has our highest starting emissions at 435 g CO2e/kWh. Why shouldn\'t we deploy 4-hour batteries in MISO right now instead of putting Phase 1 in CAISO?"',
          response:
            '"Because 4-hour batteries physically cannot bridge MISO\'s multi-day winter wind and solar lulls, and deploying them there yields half the percentage reduction at more than double the marginal cost (-32%, 435 to 295 g CO2e/kWh at $24/MWh, versus -62% at $11/MWh in CAISO). Concentrating Phase 1 in CAISO captures far more decarbonization per dollar today on daily solar cycles while we evaluate long-duration and firm-capacity technologies built for MISO\'s winter profile."',
          whyItWorks:
            'Pairs physical duration reality with exact chart figures (-32% at $24/MWh vs. -62% at $11/MWh) so the COO and CFO see disciplined capital allocation.',
        },
      ],
      beforeWeak:
        'Topic title "2035 GRID DECARBONIZATION OVERVIEW," a tangled 6-line rainbow spaghetti chart (CAISO, ERCOT, MISO, Nordics, PJM, SPP) overlaid on distorting dual-y-axis blue cost bars, pitching an undifferentiated 4-hour battery mandate everywhere.',
      afterStrong:
        'Assertion headline "4-hour storage cuts CAISO emissions 62% by 2035 at the lowest marginal cost ($11/MWh)," 2x2 Tufte small multiples across CAISO, ERCOT, Midwest MISO, and Nordics on a shared 0-500 g CO2e/kWh scale with faint peer ghosts, Okabe-Ito Teal spotlight on CAISO, aligned $/MWh mini-bars replacing the dual y-axis, and upfront duration boundaries.',
    },
  },
]

const PROGRESSION_TABS = [
  { id: 'raw', num: '01', en: 'Raw Material & Constraints', ja: '1. 元資料と制約' },
  { id: 'message', num: '02', en: 'Audience & Core Message', ja: '2. 聴衆と核心' },
  { id: 'arc', num: '03', en: 'Narrative Arc & Signposts', ja: '3. 構成と道標' },
  { id: 'visual', num: '04', en: 'Live 16:9 Key Visual', ja: '4. 実物16:9スライド' },
  { id: 'spoken', num: '05', en: 'Spoken English & Delivery', ja: '5. 英語発話設計' },
  { id: 'qa', num: '06', en: 'Adversarial Q&A & Revision', ja: '6. 難問Q&Aと改善' },
]

const GENRE_COMPARISON_MATRIX = [
  {
    genre: 'Journal Club',
    jaGenre: 'ジャーナルクラブ',
    audience: 'Peers & lab trainees reading the same published paper',
    jaAudience: '同じ論文を読む研究室・同分野の仲間',
    goal: 'Evaluate experimental rigor, controls, and whether conclusions hold',
    jaGoal: '論文の実験設計・対照群・結論の妥当性を批判的に吟味する',
    structure: 'Paper question → Key figures & controls → Strengths/flaws → Relevance to our lab',
    jaStructure: '問い → 主要図と対照 → 長所と欠点 → 自研究室への示唆',
    slideDensity: 'Low-medium: clean cropped figures, annotated controls, minimal text',
    jaSlideDensity: '低〜中: 必要な図を整理・注釈し、文章は最小限',
    pitfall: 'Reciting every supplementary panel chronologically without judging evidence quality',
    jaPitfall: '補足図まで時系列に全解説し、批判的評価の時間がなくなる',
  },
  {
    genre: 'Conference Talk',
    jaGenre: '学会口頭発表',
    audience: 'Mix of close specialists and adjacent-subfield researchers',
    jaAudience: '専門分野の近接研究者と周辺領域の混成聴衆',
    goal: 'Prove one clear research advance cleanly inside a strict 10-15 min cap',
    jaGoal: '10〜15分の厳格な時間内で1つの確かな研究貢献を証明する',
    structure: 'ABT problem → Minimal method → Decisive visual proof → Boundary → Contributions',
    jaStructure: 'ABT課題 → 最小限の手法 → 決定的な図 → 限界 → 貢献要約',
    slideDensity: 'Low: Assertion-Evidence slides, 1 figure per claim, heavy details in backup',
    jaSlideDensity: '低: Assertion-Evidence型で1主張1図、細部は補足スライドへ',
    pitfall: 'Compressing an entire manuscript into 30 rushed slides and running over time',
    jaPitfall: '論文全体を30枚に詰め込んで早口になり、質疑時間を潰す',
  },
  {
    genre: 'Department Seminar',
    jaGenre: '学科・研究セミナー',
    audience: 'Broad department faculty, postdocs, and graduate students',
    jaAudience: '幅広い専門の教員・ポスドク・大学院生',
    goal: 'Connect a multi-project research arc to broad disciplinary questions',
    jaGoal: '複数プロジェクトにまたがる研究プログラム全体の意義を共有する',
    structure: 'Broad vision → 2-3 modular vignettes with verbal landmarks → Future program',
    jaStructure: '大きな問い → 2〜3の章立てと節目要約 → 今後の展望',
    slideDensity: 'Low-medium: clear section signposts, visual roadmaps, defined subfield terms',
    jaSlideDensity: '低〜中: 章の道標スライドと平易な用語定義を各所に配置',
    pitfall: 'Using insider lab acronyms on slide 3 and losing 70% of the room for 40 minutes',
    jaPitfall: '冒頭3枚目で研究室特有の略語を連発し、会場の7割を置き去りにする',
  },
  {
    genre: 'PhD Thesis Defense',
    jaGenre: '博士論文公聴会',
    audience: 'Mixed examination committee (specialists + outside chair) & colleagues',
    jaAudience: '審査委員会(専門家＋外部議長)および専攻関係者',
    goal: 'Prove independent scientific reasoning, methodological rigor, and honest limits',
    jaGoal: '独立研究者としての論理力・手法の妥当性・限界認識を証明する',
    structure: 'Doumont tree across chapters → Controls & error budget → Independent contributions',
    jaStructure: '章立てツリー → 対照実験と誤差評価 → 独立した貢献と残課題',
    slideDensity: 'Medium: high-precision data visuals, color-mapped equations, deep backup deck',
    jaSlideDensity: '中: 高精度なデータ図・色分け数式＋手厚いバックアップ資料',
    pitfall: 'Overclaiming generality or defending flawed controls instead of owning error bounds',
    jaPitfall: '一般化を誇張したり、不備を認めず防衛的に言い訳したりする',
  },
  {
    genre: 'University Lecture',
    jaGenre: '大学講義',
    audience: 'Learners building durable mental models from prerequisite foundations',
    jaAudience: '基礎知識から新しい思考モデルを習得中の学生',
    goal: 'Enable students to explain, predict, and apply a concept independently',
    jaGoal: '学生が自力で現象を予測・計算・応用できるようにする',
    structure: 'Concreteness fading: Prediction → Concrete example → Visual model → Formalism → Check',
    jaStructure: '具体から抽象へ: 予測 → 具体例 → 視覚モデル → 数式 → 確認問題',
    slideDensity: 'Low-medium: progressive builds, worked visual steps, generous board/slide whitespace',
    jaSlideDensity: '低〜中: 段階的表示と十分な余白、思考を促す問いかけ',
    pitfall: 'Dumping finished symbolic definitions first and racing without active wait time',
    jaPitfall: '完成した定義・数式を最初に出し、学生の思考時間を待たずに進む',
  },
  {
    genre: 'Live Technical Demo',
    jaGenre: 'ライブ技術デモ',
    audience: 'Engineers, product stakeholders, or end-users evaluating real behavior',
    jaAudience: '実動作を評価するエンジニア・関係者・実務ユーザー',
    goal: 'Let listeners judge whether a workflow actually works and where limits sit',
    jaGoal: '実際のワークフローが機能するか・限界がどこかを目視判断してもらう',
    structure: 'User pain → Starting state → Live task step-by-step → Failure modes → Next test',
    jaStructure: '課題 → 初期状態 → 実演手順 → 既知の制約と障害モード → 次検証',
    slideDensity: 'Minimal slides: crisp live screen zoom, cursor discipline, recorded fallback ready',
    jaSlideDensity: 'スライド最小限: 拡大表示された実画面＋不具合時の録画バックアップ',
    pitfall: 'Clicking frantically without narrating intent or hiding bugs behind static screenshots',
    jaPitfall: '操作意図を語らず高速クリックしたり、動作不良をごまかしたりする',
  },
  {
    genre: 'Executive Pitch',
    jaGenre: '経営・投資提案',
    audience: 'Senior decision-makers allocating budget, headcount, or policy approval',
    jaAudience: '予算・人員・方針の決裁権を持つ経営層・役員',
    goal: 'Secure a scoped, reversible, evidence-backed decision cleanly',
    jaGoal: '明確な範囲とリスク管理を伴う具体的な意思決定承認を得る',
    structure: 'Minto Pyramid BLUF: Ask → Key comparison → Trade-offs & downside → Governance gate',
    jaStructure: '結論先行(BLUF): 決裁事項 → 比較根拠 → リスクと下振れ → 実行管理',
    slideDensity: 'Low-medium: executive headline takeaways, shared-scale comparisons, backup appendix',
    jaSlideDensity: '低〜中: 結論見出し＋統一尺度の比較図、詳細試算は付録へ',
    pitfall: 'Burying the decision ask on slide 14 after ten minutes of technical chronology',
    jaPitfall: '技術的背景を10分語った末に14枚目でようやく決裁依頼を出す',
  },
  {
    genre: 'Public Science / 3MT',
    jaGenre: '一般向け科学発表 / 3MT',
    audience: 'Intelligent non-specialists, judges across disciplines, or general public',
    jaAudience: '他分野の審査員や知的好奇心の高い一般市民',
    goal: 'Build authentic understanding and human relevance in 3 minutes without hype',
    jaGoal: '誇張なく3分間で本質的な理解と人間的・社会的意義を届ける',
    structure: 'Relatable anchor → Core problem → Calibrated analogy (+ limit) → Human stake',
    jaStructure: '身近な導入 → 核心課題 → 精密な比喩(と限界) → 社会的意義',
    slideDensity: 'Ultra-low: single static high-impact visual (3MT rule), zero cluttered text',
    jaSlideDensity: '極小: 1枚の静的ビジュアル(3MT規定)、文字詰め込み厳禁',
    pitfall: 'Translating accuracy into hype ("cures cancer tomorrow") or speaking at 190 WPM',
    jaPitfall: '分かりやすさと誇張を取り違える、または焦って極端な早口になる',
  },
]

function cleanForSpeech(annotatedText) {
  return annotatedText
    .replace(/\[[^\]]*pause[^\]]*\]/gi, ', ')
    .replace(/\*/g, '')
    .replace(/[↘↗]/g, '')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/([.?!:;])\s*,+/g, '$1')
    .replace(/,\s*,+/g, ',')
    .replace(/^\s*,\s*/, '')
    .replace(/\s+,/g, ',')
    .replace(/\s+/g, ' ')
    .trim()
}

function renderAnnotatedScript(text) {
  const tokenRegex = /(\[[^\]]+\]|\*[^*]+\*|\/|↘|↗)/g
  const parts = text.split(tokenRegex)
  return parts.map((part, idx) => {
    if (!part) return null
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span key={idx} className="pr2-pause-chip">
          {part.slice(1, -1)}
        </span>
      )
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <strong
          key={idx}
          style={{
            color: 'var(--p-brand-deep)',
            textDecoration: 'underline',
            textDecorationColor: 'var(--p-brand)',
            textDecorationThickness: '2px',
            textUnderlineOffset: '3px',
          }}
        >
          {part.slice(1, -1)}
        </strong>
      )
    }
    if (part === '/') {
      return (
        <span key={idx} className="pr2-slash" aria-hidden="true">
          /
        </span>
      )
    }
    if (part === '↘' || part === '↗') {
      return (
        <span
          key={idx}
          style={{
            color: 'var(--p-brand)',
            fontWeight: 700,
            marginLeft: '0.18rem',
            marginRight: '0.18rem',
          }}
          title={part === '↘' ? 'Falling declarative pitch' : 'Rising pitch'}
        >
          {part}
        </span>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

export default function PresentationCases({ onSelectCaseForBlueprint }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const [activeCaseId, setActiveCaseId] = useState(PRESENTATION_CASE_STUDIES[0].id)
  const [activeTab, setActiveTab] = useState('raw')
  const [speakingKey, setSpeakingKey] = useState(null)

  const activeCase =
    PRESENTATION_CASE_STUDIES.find((c) => c.id === activeCaseId) || PRESENTATION_CASE_STUDIES[0]

  const canSpeak =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setSpeakingKey(null)
  }, [])

  useEffect(() => () => stopSpeech(), [stopSpeech])

  const handleSelectCase = (id) => {
    stopSpeech()
    setActiveCaseId(id)
  }

  const handleSelectTab = (tabId) => {
    stopSpeech()
    setActiveTab(tabId)
  }

  const handleSpeak = (text, key) => {
    if (!canSpeak) return
    if (speakingKey === key) {
      stopSpeech()
      return
    }
    window.speechSynthesis.cancel()
    const utter = new window.SpeechSynthesisUtterance(cleanForSpeech(text))
    utter.lang = 'en-US'
    utter.rate = 0.94
    const voices = window.speechSynthesis.getVoices?.() || []
    const preferred =
      voices.find((v) => v.lang === 'en-US' && /Samantha|Alex|Google US English|Microsoft|Daniel|Aria/i.test(v.name)) ||
      voices.find((v) => v.lang === 'en-US') ||
      voices.find((v) => v.lang?.startsWith('en'))
    if (preferred) utter.voice = preferred
    utter.onend = () => setSpeakingKey(null)
    utter.onerror = () => setSpeakingKey(null)
    setSpeakingKey(key)
    window.speechSynthesis.speak(utter)
  }

  return (
    <div className="pr2-stack">
      <header className="pr2-page-head">
        <p className="pr2-kicker">
          {isJa ? '実践ケーススタディ · Case Studies' : 'Worked Examples · 6 Technical Domains'}
        </p>
        <h1>
          {isJa ? '専門分野別ケーススタディ (Case Studies)' : 'Presentation Case Studies'}
        </h1>
        <p>
          {isJa
            ? '論文・実験ノート・生データから、16:9スライド、口頭スクリプト、厳しい質疑応答まで、6つの発表がどう組み立てられるかを段階的にたどります。'
            : 'Trace six complete talks from raw manuscripts and notebooks to projected 16:9 visuals, spoken English scripts, and live Q&A.'}
        </p>

        {/* Compact 6-Case Horizontal Pill Bar */}
        <div
          className="pr2-case-pills"
          style={{ marginTop: '0.95rem' }}
          role="tablist"
          aria-label={isJa ? 'ケーススタディ選択' : 'Choose a worked case study'}
        >
          {PRESENTATION_CASE_STUDIES.map((item, idx) => {
            const isSelected = item.id === activeCase.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectCase(item.id)}
                className={`pr2-pill ${isSelected ? 'is-active' : ''}`}
              >
                <span>{String(idx + 1).padStart(2, '0')} · {isJa ? item.jaDiscipline : item.discipline}</span>
              </button>
            )
          })}
        </div>
      </header>

      {/* Active Case Study Workspace (Single Clean Panel) */}
      <section className="pr2-panel" aria-label={`Active case study: ${activeCase.title}`}>
        <div className="pr2-panel-head" style={{ paddingBottom: '0.95rem', borderBottom: '1px solid var(--p-hairline)' }}>
          <div>
            <div className="pr2-meta-inline" style={{ marginBottom: '0.3rem' }}>
              <strong style={{ color: 'var(--p-brand)' }}>
                {isJa ? activeCase.jaDiscipline : activeCase.discipline}
              </strong>
              <span aria-hidden="true">·</span>
              <span>{isJa ? activeCase.jaFormat : activeCase.format}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCase.structureTag}</span>
            </div>
            <h2 style={{ margin: '0 0 0.3rem', fontSize: '1.28rem', color: 'var(--p-heading)', lineHeight: 1.25 }}>
              {isJa ? activeCase.jaTitle : activeCase.title}
            </h2>
            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--p-muted)' }}>
              {isJa ? activeCase.jaDataDisclosure : activeCase.dataDisclosure}
            </p>
          </div>
          <a
            href="#/application/presentations/blueprint"
            className="pr2-btn pr2-btn-sm pr2-btn-primary"
            onClick={() => onSelectCaseForBlueprint?.(activeCase.blueprintContext)}
          >
            {isJa ? 'この形式で設計する →' : 'Use in Blueprint →'}
          </a>
        </div>

        {/* 6 Interactive Progression Tabs */}
        <div
          className="pr2-segmented"
          role="tablist"
          aria-label={isJa ? '発表設計の6ステップ' : 'Six presentation progression stages'}
          style={{ marginBottom: '1.15rem' }}
        >
          {PROGRESSION_TABS.map((tab) => {
            const isSelected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`pr2-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`pr2-panel-${tab.id}`}
                className={isSelected ? 'is-active' : ''}
                onClick={() => handleSelectTab(tab.id)}
              >
                {isJa ? tab.ja : `${tab.num}. ${tab.en}`}
              </button>
            )
          })}
        </div>

        {/* Tab 1: Raw Material & Constraints (Clean 2x2 Hairline Grid, No En+Ja Double Stacking) */}
        {activeTab === 'raw' && (
          <div id="pr2-panel-raw" role="tabpanel" aria-labelledby="pr2-tab-raw">
            <div className="pr2-hairline-grid" style={{ marginTop: 0, borderTop: 0 }}>
              <div className="pr2-hairline-cell" style={{ paddingTop: 0 }}>
                <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.25rem' }}>
                  {isJa ? '事前の元資料' : 'Raw Artifact Before Slides'}
                </span>
                <p style={{ margin: 0, lineHeight: 1.62, fontSize: '0.92rem', color: 'var(--p-body)' }}>
                  {isJa ? activeCase.rawMaterial.jaArtifact : activeCase.rawMaterial.artifact}
                </p>
              </div>

              <div className="pr2-hairline-cell" style={{ paddingTop: 0 }}>
                <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.25rem' }}>
                  {isJa ? '会場と聴衆構成' : 'Room & Audience Composition'}
                </span>
                <p style={{ margin: 0, lineHeight: 1.62, fontSize: '0.92rem', color: 'var(--p-body)' }}>
                  {isJa ? activeCase.rawMaterial.jaRoomAndAudience : activeCase.rawMaterial.roomAndAudience}
                </p>
              </div>

              <div className="pr2-hairline-cell">
                <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.25rem' }}>
                  {isJa ? '時間・形式の制約' : 'Time Cap & Delivery Constraints'}
                </span>
                <p style={{ margin: 0, lineHeight: 1.62, fontSize: '0.92rem', color: 'var(--p-body)' }}>
                  {isJa ? activeCase.rawMaterial.jaConstraints : activeCase.rawMaterial.constraints}
                </p>
              </div>

              <div className="pr2-hairline-cell">
                <span className="pr2-kicker" style={{ display: 'block', marginBottom: '0.25rem' }}>
                  {isJa ? '聴衆の事前メンタルモデル' : 'Existing Audience Mental Models'}
                </span>
                <p style={{ margin: 0, lineHeight: 1.62, fontSize: '0.92rem', color: 'var(--p-body)' }}>
                  {isJa ? activeCase.rawMaterial.jaMentalModels : activeCase.rawMaterial.mentalModels}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Audience & Core Message */}
        {activeTab === 'message' && (
          <div id="pr2-panel-message" role="tabpanel" aria-labelledby="pr2-tab-message" className="pr2-stack" style={{ gap: '0.95rem' }}>
            <div className="pr2-grid-2">
              <div className="pr2-compare-box is-weak">
                <span className="pr2-compare-label">
                  {isJa ? '単なるトピック (まだ主張ではない)' : 'Topic Only (Not Yet a Message)'}
                </span>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.58 }}>
                  "{activeCase.audienceAndMessage.topicOnly}"
                </p>
              </div>
              <div className="pr2-compare-box is-mid">
                <span className="pr2-compare-label">
                  {isJa ? '発表の目的 (聴衆に起こしたい判断・変化)' : 'Talk Goal (What Listeners Should Decide or Judge)'}
                </span>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.58 }}>
                  {isJa ? activeCase.audienceAndMessage.jaGoal : activeCase.audienceAndMessage.goal}
                </p>
              </div>
            </div>

            <div className="pr2-compare-box is-strong">
              <span className="pr2-compare-label">
                {isJa ? '限定条件つきの核心メッセージ' : 'Qualified Core Message (Defensible Single Takeaway)'}
              </span>
              <p style={{ margin: 0, fontSize: '0.98rem', fontWeight: 620, lineHeight: 1.62, color: 'var(--p-heading)' }}>
                "{isJa ? activeCase.audienceAndMessage.jaCoreMessage : activeCase.audienceAndMessage.coreMessage}"
              </p>
            </div>

            <div className="pr2-hairline-grid" style={{ marginTop: '0.15rem' }}>
              <div className="pr2-hairline-cell">
                <strong style={{ display: 'block', fontSize: '0.82rem', color: 'var(--p-heading)', marginBottom: '0.28rem' }}>
                  {isJa ? 'なぜこの聴衆に重要か ("So What?")' : '"So What?" (Why This Room Cares)'}
                </strong>
                <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--p-body)' }}>
                  {isJa ? activeCase.audienceAndMessage.jaSoWhat : activeCase.audienceAndMessage.soWhat}
                </p>
              </div>

              <div className="pr2-hairline-cell">
                <strong style={{ display: 'block', fontSize: '0.82rem', color: 'var(--p-heading)', marginBottom: '0.28rem' }}>
                  {isJa ? '本編から外しバックアップへ移した項目' : 'Intentionally Cut From Main Deck → Backup Slides'}
                </strong>
                <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'grid', gap: '0.3rem', fontSize: '0.88rem', lineHeight: 1.5, color: 'var(--p-body)' }}>
                  {activeCase.audienceAndMessage.cutToBackup.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Narrative Arc & Signposts */}
        {activeTab === 'arc' && (
          <div id="pr2-panel-arc" role="tabpanel" aria-labelledby="pr2-tab-arc">
            <p style={{ margin: '0 0 0.9rem', fontSize: '0.89rem', color: 'var(--p-ink-soft)' }}>
              <strong style={{ color: 'var(--p-heading)' }}>{isJa ? '論理骨格: ' : 'Logical Skeleton: '}</strong>
              {activeCase.narrativeArc.framework}
            </p>

            <div className="pr2-hairline-list">
              {activeCase.narrativeArc.steps.map((step, index) => (
                <div key={step.beat} className="pr2-hairline-row">
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--p-brand)', fontVariantNumeric: 'tabular-nums' }}>
                      {String(index + 1).padStart(2, '0')} · {step.time}
                    </span>
                    <strong style={{ fontSize: '0.96rem', color: 'var(--p-heading)' }}>
                      {step.beat}
                    </strong>
                  </div>
                  <p style={{ margin: '0 0 0.55rem', fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--p-body)' }}>
                    {step.detail}
                  </p>
                  <div className="pr2-compare-box is-strong" style={{ padding: '0.55rem 0.85rem' }}>
                    <span className="pr2-compare-label">
                      {isJa ? '口頭トランジション' : 'Spoken Signpost'}
                    </span>
                    <span style={{ fontSize: '0.89rem', color: 'var(--p-heading)' }}>{step.signpost}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Live 16:9 Key Visual Slide */}
        {activeTab === 'visual' && (
          <div id="pr2-panel-visual" role="tabpanel" aria-labelledby="pr2-tab-visual" className="pr2-stack" style={{ gap: '0.95rem' }}>
            <p style={{ margin: 0, fontSize: '0.91rem', lineHeight: 1.6, color: 'var(--p-body)' }}>
              {isJa ? activeCase.visualGuidance.ja : activeCase.visualGuidance.en}
            </p>

            {activeCase.visualType === 'slide' ? (
              <SlideComparisonDeck key={activeCase.id} slideIds={[activeCase.slideId]} />
            ) : (
              <EquationAndTableStudio key={activeCase.id} defaultTab={activeCase.equationTab} />
            )}
          </div>
        )}

        {/* Tab 5: Spoken English & Delivery */}
        {activeTab === 'spoken' && (
          <div id="pr2-panel-spoken" role="tabpanel" aria-labelledby="pr2-tab-spoken">
            <div className="pr2-meta-inline" style={{ marginBottom: '0.95rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--p-hairline)' }}>
              <strong style={{ color: 'var(--p-heading)' }}>{isJa ? 'プロソディ記号:' : 'Prosody Key:'}</strong>
              <span><span className="pr2-slash">/</span> {isJa ? '意味の区切り' : 'Thought group'}</span>
              <span>
                <strong style={{ textDecoration: 'underline', textDecorationColor: 'var(--p-brand)', textDecorationThickness: '2px', textUnderlineOffset: '3px', color: 'var(--p-brand-deep)' }}>
                  word
                </strong>{' '}
                {isJa ? '強調語' : 'Primary stress'}
              </span>
              <span><span className="pr2-pause-chip">1.5s pause</span> {isJa ? '無音の間' : 'Silent beat'}</span>
              <span><strong style={{ color: 'var(--p-brand)' }}>↘</strong> {isJa ? '下降着地' : 'Falling pitch'}</span>
            </div>

            <div className="pr2-hairline-list">
              {[
                {
                  key: `${activeCase.id}-opening`,
                  title: isJa ? '1. 冒頭スクリプト (Annotated Opening)' : '1. Annotated Opening Script',
                  text: activeCase.spokenEnglish.opening,
                },
                {
                  key: `${activeCase.id}-walkthrough`,
                  title:
                    activeCase.visualType === 'equation'
                      ? isJa ? '2. 数式ウォークスルー' : '2. Equation Walkthrough (Visual-First Protocol)'
                      : isJa ? '2. グラフ・データ案内' : '2. Graph Walkthrough (4-Step Data Narration)',
                  text: activeCase.spokenEnglish.walkthrough,
                },
                {
                  key: `${activeCase.id}-hedging`,
                  title: isJa ? '3. ヘッジングと限界の明示' : '3. Calibrated Hedging & Limitation Statement',
                  text: activeCase.spokenEnglish.hedging,
                },
              ].map((block) => {
                const isPlaying = speakingKey === block.key
                return (
                  <div key={block.key} className="pr2-hairline-row">
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                      <h3 style={{ margin: 0, fontSize: '0.96rem', color: 'var(--p-heading)' }}>
                        {block.title}
                      </h3>
                      <button
                        type="button"
                        className="pr2-btn pr2-btn-sm pr2-btn-primary"
                        disabled={!canSpeak}
                        onClick={() => handleSpeak(block.text, block.key)}
                      >
                        {isPlaying
                          ? isJa ? '■ 停止' : '■ Stop'
                          : isJa ? '▶ 英語音声を聴く' : '▶ Listen'}
                      </button>
                    </div>
                    <div className="pr2-prosody-line" lang="en">
                      {renderAnnotatedScript(block.text)}
                    </div>
                  </div>
                )
              })}
            </div>

            {isJa && (
              <div className="pr2-note pr2-note-blue" style={{ marginTop: '0.95rem' }}>
                <strong className="pr2-note-title">英語発話のポイント</strong>
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.6 }}>
                  {activeCase.spokenEnglish.jaDeliveryNote}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Tab 6: Adversarial Q&A & Before/After Revision */}
        {activeTab === 'qa' && (
          <div id="pr2-panel-qa" role="tabpanel" aria-labelledby="pr2-tab-qa" className="pr2-stack" style={{ gap: '1.1rem' }}>
            <div className="pr2-hairline-grid" style={{ marginTop: 0, borderTop: 0 }}>
              {activeCase.qaAndRevision.questions.map((qa, idx) => (
                <article key={qa.tag} className="pr2-hairline-cell" style={{ paddingTop: 0, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <span className="pr2-kicker" style={{ margin: 0 }}>
                    Q{idx + 1} · {qa.tag}
                  </span>
                  <p style={{ margin: 0, fontWeight: 680, fontSize: '0.93rem', color: 'var(--p-heading)', lineHeight: 1.54 }}>
                    {qa.question}
                  </p>
                  <div className="pr2-compare-box is-strong">
                    <span className="pr2-compare-label">
                      {isJa ? '証拠に誠実な応答例' : 'Evidence-Respecting Response'}
                    </span>
                    <p style={{ margin: 0, fontSize: '0.89rem', lineHeight: 1.6, color: 'var(--p-ink)' }}>
                      {qa.response}
                    </p>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--p-muted)', lineHeight: 1.52 }}>
                    <strong>{isJa ? 'ポイント: ' : 'Why this works: '}</strong>
                    {qa.whyItWorks}
                  </p>
                </article>
              ))}
            </div>

            <div style={{ paddingTop: '0.95rem', borderTop: '1px solid var(--p-hairline)' }}>
              <h3 style={{ margin: '0 0 0.6rem', fontSize: '0.98rem', color: 'var(--p-heading)' }}>
                {isJa ? '推敲レッスン: Before → After' : 'Revision Summary: Before → After'}
              </h3>
              <div className="pr2-grid-2">
                <div className="pr2-compare-box is-weak">
                  <span className="pr2-compare-label">
                    {isJa ? 'Before (初回ドラフトの失敗)' : 'Before (First-Draft Failure)'}
                  </span>
                  <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.58 }}>
                    {activeCase.qaAndRevision.beforeWeak}
                  </p>
                </div>
                <div className="pr2-compare-box is-strong">
                  <span className="pr2-compare-label">
                    {isJa ? 'After (聴衆基準の再設計)' : 'After (Audience-Centered Revision)'}
                  </span>
                  <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.58 }}>
                    {activeCase.qaAndRevision.afterStrong}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Calm Footer Action Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            marginTop: '1.2rem',
            paddingTop: '0.95rem',
            borderTop: '1px solid var(--p-hairline)',
          }}
        >
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {(() => {
              const tabIdx = PROGRESSION_TABS.findIndex((t) => t.id === activeTab)
              const prevTab = PROGRESSION_TABS[tabIdx - 1]
              const nextTab = PROGRESSION_TABS[tabIdx + 1]
              return (
                <>
                  {prevTab && (
                    <button
                      type="button"
                      className="pr2-btn pr2-btn-sm"
                      onClick={() => handleSelectTab(prevTab.id)}
                    >
                      ← {isJa ? prevTab.ja : prevTab.en}
                    </button>
                  )}
                  {nextTab && (
                    <button
                      type="button"
                      className="pr2-btn pr2-btn-sm pr2-btn-primary"
                      onClick={() => handleSelectTab(nextTab.id)}
                    >
                      {isJa ? nextTab.ja : nextTab.en} →
                    </button>
                  )}
                </>
              )
            })()}
          </div>
          <a
            href="#/application/presentations/blueprint"
            className="pr2-btn pr2-btn-sm"
            onClick={() => onSelectCaseForBlueprint?.(activeCase.blueprintContext)}
          >
            {isJa ? 'このジャンルをワークショップで使う →' : 'Use This Genre in Blueprint →'}
          </a>
        </div>
      </section>

      {/* 8-Genre Comparison Matrix Tucked Into Clean Bottom <details> Drawer */}
      <details className="pr2-drawer">
        <summary>
          <span>
            {isJa
              ? '8ジャンル比較マトリクスを開く (構成・スライド密度・落とし穴)'
              : 'Compare All 8 Presentation Genres (Structure, Slide Density & Pitfalls)'}
          </span>
          <span className="pr2-jumper-chevron" aria-hidden="true" />
        </summary>
        <div className="pr2-drawer-body">
          <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: 'var(--p-ink-soft)', lineHeight: 1.58 }}>
            {isJa
              ? '同じ研究やプロジェクトでも、ジャーナルクラブ・学会・公聴会・経営提案では求められる証拠の粒度と構成順序が変わります。'
              : 'Never reuse one slide deck unchanged across formats. Calibrate your opening structure, visual density, and primary trap to the room.'}
          </p>

          <div className="pr2-table-wrap">
            <table className="pr2-table">
              <thead>
                <tr>
                  <th scope="col">{isJa ? 'ジャンル' : 'Genre'}</th>
                  <th scope="col">{isJa ? '想定聴衆' : 'Audience'}</th>
                  <th scope="col">{isJa ? '主な目的' : 'Goal'}</th>
                  <th scope="col">{isJa ? '推奨構成' : 'Structure'}</th>
                  <th scope="col">{isJa ? 'スライド密度' : 'Slide Density'}</th>
                  <th scope="col">{isJa ? '典型的な落とし穴' : 'Classic Pitfall'}</th>
                </tr>
              </thead>
              <tbody>
                {GENRE_COMPARISON_MATRIX.map((row) => (
                  <tr key={row.genre}>
                    <th scope="row" style={{ color: 'var(--p-heading)', whiteSpace: 'nowrap' }}>
                      {isJa ? row.jaGenre : row.genre}
                    </th>
                    <td>{isJa ? row.jaAudience : row.audience}</td>
                    <td>{isJa ? row.jaGoal : row.goal}</td>
                    <td>{isJa ? row.jaStructure : row.structure}</td>
                    <td>{isJa ? row.jaSlideDensity : row.slideDensity}</td>
                    <td style={{ color: 'var(--p-neg)' }}>{isJa ? row.jaPitfall : row.pitfall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </details>
    </div>
  )
}
