// Original fictional teaching documents. Names, organisations, prompts and facts
// are invented for the lesson; the facts bound what each example may claim.
// Document text stays in English. Reader notes and scenario guidance are bilingual.
type ArticoDocExample = {
  context: { en: string; ja: string };
  facts: readonly string[];
  name: string;
  contact: string;
  groups: readonly {
    heading?: string;
    lines: readonly {
      text: string;
      note?: { en: string; ja: string };
      label?: { en: string; ja: string };
    }[];
  }[];
};

export const articoDocExamples: Readonly<Record<string, ArticoDocExample>> = (() => {
  const bi = (en: string, ja: string) => ({ en, ja });
  const plain = (text: string) => ({ text });
  const mark = (text: string, labelEn: string, labelJa: string, en: string, ja: string) =>
    ({ text, label: bi(labelEn, labelJa), note: bi(en, ja) });
  const mina = { name: 'Mina Reed', contact: 'mina.reed@example.invalid' };
  const aya = { name: 'Aya Lane', contact: 'aya.lane@example.invalid' };
  return {
    'professional-resume': {
      ...mina,
      context: bi(
        'Fictional résumé. The desk coordinator at Vale Street Workshop keeps booking records and hands open requests to the next shift. Mina has done both in other settings.',
        '架空の英文レジュメです。Vale Street Workshopの窓口担当は予約を記録し、未対応の依頼を次の勤務者に引き継ぎます。ミナは別の職場で、どちらも経験しています。'
      ),
      facts: [
        'Target: desk coordinator at Vale Street Workshop; duties include booking records and shift handovers.',
        'Closing shift assistant, Lantern Yard Café, March 2024–present. Checks till receipts against the daily sheet and flags differences for the shift lead.',
        'Found a gap in a week of temperature logs. Wrote a checklist reminder; the shift lead agreed to trial it. No later impact was measured.',
        'Volunteer bookings assistant, Alder Room Centre, September 2023–February 2024. Logged room, date and organiser in a shared spreadsheet; used a filter to find bookings by date.',
        'Called organisers to clarify clashes; left unresolved requests for the next volunteer with a name and next action.',
        'Certificate in Business Administration, Fenwick Quay College, June 2024.'
      ],
      groups: [
        { heading: 'Experience', lines: [
          plain('Closing Shift Assistant | Lantern Yard Café | Mar 2024–present'),
          mark('Check till receipts against the daily sheet and flag differences for the shift lead.',
            'An ordinary task, made visible', '日々の仕事を具体的に',
            'The reader can see what Mina checks and who handles a discrepancy. Neither “attention to detail” nor a bigger job title is needed.',
            '何と何を照合し、差額があれば誰に伝えるのかが分かります。「注意力があります」と書いたり、役職を大きく見せたりする必要はありません。'),
          mark('Found a gap in a week of temperature logs and wrote a checklist reminder for the shift lead to trial.',
            'Where the evidence stops', '確かめたところまで',
            'The trial was agreed; its effect was not measured. A claim that the reminder reduced errors would go beyond the facts.',
            '試してもらえることは決まりましたが、効果は測っていません。「ミスを減らした」とまで書く根拠はありません。'),
          plain('Volunteer Bookings Assistant | Alder Room Centre | Sep 2023–Feb 2024'),
          plain('Recorded the room, date and organiser for each request in a shared spreadsheet. Called organisers when bookings clashed.'),
          mark('Left the next volunteer a name to contact and a next action for each unresolved request.',
            'A direct link to the job', '応募先の仕事との接点',
            'This is a handover. Someone hiring for a front desk can recognise it even though the role was unpaid.',
            'これが実際の引き継ぎです。ボランティアでの経験でも、窓口の採用担当者には仕事とのつながりが伝わります。')
        ] },
        { heading: 'Education', lines: [plain('Certificate in Business Administration | Fenwick Quay College | Jun 2024')] },
        { heading: 'Skills', lines: [
          mark('Spreadsheets: enter bookings and filter records by date.',
            'Say what you can do', 'できる操作を書く',
            'Naming the operation is more informative than rating spreadsheet ability “advanced.”',
            '「上級」と自己評価するより、何を入力し、どう検索できるかを書く方が具体的です。')
        ] }
      ]
    },
    'academic-cv': {
      ...aya,
      context: bi(
        'Fictional early-career academic CV for a research assistant post in environmental monitoring. Aya has a dissertation and a poster, but no publication.',
        '環境モニタリングの研究補助職に応募する、研究を始めたばかりの人の架空のCVです。アヤには卒業研究とポスター発表の経験があり、論文の出版歴はありません。'
      ),
      facts: [
        'BSc in Environmental Science, Merebank College, June 2025. Dissertation: “Missing readings in stream temperature records.”',
        'Undergraduate researcher, Merebank Stream Records Group, September 2024–May 2025. Compared logger files with field notes at two sites.',
        'Wrote an R script to flag gaps; checked flagged intervals against field notes and kept a record of cases with no documented cause.',
        'Presented “When the stream record goes quiet” as a poster at the Merebank Student Research Forum, May 2025; no paper was published.',
        'Field Methods peer tutor, Merebank College, February–April 2025: demonstrated how to import logger files and helped students check dates before plotting.'
      ],
      groups: [
        { heading: 'Education', lines: [
          plain('BSc in Environmental Science | Merebank College | Jun 2025'),
          plain('Dissertation: Missing readings in stream temperature records.')
        ] },
        { heading: 'Research experience', lines: [
          plain('Undergraduate Researcher | Merebank Stream Records Group | Sep 2024–May 2025'),
          mark('Compared temperature logger files from two stream sites with the field notes from the same visits.',
            'The material matters', '何を調べたのか',
            'The records and the comparison are both named. Two sites describe the scope, not the size of an effect.',
            'どんな記録を照合したのかが分かります。「2地点」は調査の範囲であって、効果の大きさではありません。'),
          mark('Wrote an R script to flag missing readings; recorded which gaps the field notes could not explain.',
            'Your part and its limit', '自分の担当と限界',
            'Aya wrote the script. It found gaps, not their causes. That distinction is worth keeping.',
            'スクリプトを書いたのは本人です。分かったのは記録の抜けで、その原因まで特定できたわけではありません。')
        ] },
        { heading: 'Conference presentation', lines: [
          mark('Lane, A. (May 2025). When the stream record goes quiet. Poster, Merebank Student Research Forum.',
            'Name the actual output', '成果の形を正確に',
            'A poster is a real research contribution. It belongs under presentations; it does not need to be recast as a journal paper.',
            'ポスター発表も研究成果です。発表として記載すれば十分で、学術誌の論文のように見せる必要はありません。')
        ] },
        { heading: 'Teaching', lines: [
          plain('Field Methods Peer Tutor | Merebank College | Feb–Apr 2025'),
          mark('Showed students how to import logger files and check dates before plotting.',
            'What teaching involved', '実際に教えたこと',
            'The task shows what Aya demonstrated without claiming she designed the course or proved everyone learned the method.',
            '何を教えたかが伝わります。授業全体の企画や担当までしたとは書いていません。')
        ] }
      ]
    },
    'job-cover-letter': {
      ...mina,
      context: bi(
        'Fictional complete cover letter for the same desk role as the résumé. Read it alongside Mina’s résumé: the letter explains why these particular duties interest her.',
        '先ほどの窓口担当職に宛てた架空のカバーレターの全文です。レジュメと読み比べると、この仕事のどこに本人が惹かれたのかが分かります。'
      ),
      facts: [
        'Recipient: hiring team, Vale Street Workshop. Desk coordinator maintains room bookings and hands open requests between shifts.',
        'Mina likes helping people pick up unfinished work without making the organiser explain the same request again.',
        'At Alder Room Centre she kept a shared booking sheet, called organisers about clashes, and left the next volunteer the contact and next action when unresolved.',
        'At Lantern Yard Café she checks till receipts against the daily sheet and refers discrepancies to the shift lead.'
      ],
      groups: [
        { lines: [plain('Dear Vale Street Workshop hiring team,')] },
        { lines: [mark('I’m applying for the desk coordinator role. The part that caught my attention was the handover between shifts: I like making sure someone can pick up a request without asking the organiser to start again.',
          'Why this work', 'どの仕事に惹かれたか',
          'Mina chooses one real responsibility and says why she wants it. She does not have to invent a lifelong interest in the organisation.',
          '実際の業務を一つ挙げて、それに取り組みたい理由を伝えています。昔からこの組織に憧れていたことにする必要はありません。')] },
        { lines: [mark('At Alder Room Centre, I kept the room-booking sheet and called organisers when two bookings clashed. If I couldn’t settle a request before my shift ended, I left the next volunteer the organiser’s name and the next action.',
          'Show the handover', '引き継ぎの中身',
          'A reader can picture what the next volunteer received. No invented complaint rate or claim about time saved is needed.',
          '次の担当者に何が残ったのかが目に浮かびます。苦情が減った、時間を短縮したといった数字を足す必要はありません。')] },
        { lines: [mark('I also check till receipts against the daily sheet at Lantern Yard Café. When the figures don’t match, I flag the difference for the shift lead rather than guessing which entry is right. I’d bring the same care to your booking records.',
          'Connect, don’t just repeat', '経験を次の仕事につなぐ',
          'The résumé names the task. Here Mina explains the judgment behind it and where she would use it next.',
          'レジュメに書いた作業に加えて、数字が合わないときにどう判断するのか、その姿勢を新しい仕事でどう活かすかを伝えています。')] },
        { lines: [plain('Thank you for considering my application. I’d welcome the chance to discuss the role.'), plain('Kind regards,'), plain('Mina Reed')] }
      ]
    },
    'research-cover-letter': {
      ...aya,
      context: bi(
        'Fictional complete letter for a research assistant post. The Fenmere Catchment Unit asks for experience checking sensor files against field notes. It is hiring someone to do a job, not admitting a student.',
        'Fenmere Catchment Unitの研究補助職に宛てた架空の手紙の全文です。募集要項が求めているのは、センサーの記録と現場のメモを照合した経験。大学院の志望理由書とは目的が異なります。'
      ),
      facts: [
        'Post: research assistant in the Fenmere Catchment Unit; the unit maintains stream records from field teams and wants help checking sensor files against field notes.',
        'Aya’s BSc dissertation compared temperature logs and field notes from two sites; she wrote an R script to flag missing readings.',
        'When field notes documented a logger removal, she recorded that explanation; where notes gave no reason, she marked the cause unknown.',
        'As a peer tutor she demonstrated file import and date checks. She is interested in making the record usable for the next person.'
      ],
      groups: [
        { lines: [plain('Dear Fenmere Catchment Unit selection committee,')] },
        { lines: [mark('I’m applying for the research assistant post because I’d like to help keep the field teams’ stream records usable for the next person who opens them. Checking sensor files against field notes was the part of my dissertation I most wanted to pursue.',
          'A specific point of fit', '研究室との具体的な接点',
          'The fit is a task the unit actually needs, not a compliment about its reputation.',
          '研究室の評判を褒めるのではなく、実際に募集されている作業との接点を示しています。')] },
        { lines: [mark('For my environmental science dissertation, I wrote an R script to flag missing temperatures at two stream sites. If the field notes said a logger had been removed, I recorded that explanation. If the notes said nothing, I left the cause marked unknown.',
          'Let the reader see the decision', '判断のしかたを見せる',
          'The script located a gap; Aya decided what the field notes justified. Those are two different contributions.',
          '欠測を見つけたのはスクリプトです。現場の記録からどこまで説明できるかを判断したのは本人。その違いが伝わります。')] },
        { lines: [mark('As a peer tutor, I showed field methods students how to import logger files and check their dates before plotting. I would be glad to use that experience when explaining a file check to a colleague.',
          'Past work, future use', '過去の経験と今後の活かし方',
          '“I showed” reports something Aya did. “I would” describes a possible contribution without pretending she has worked in this unit.',
          '実際に教えたことは過去形で、採用後に役立てたいことは「I would」で表しています。まだこの研究室で働いたかのようには書いていません。')] },
        { lines: [plain('Thank you for considering my application. I would welcome a conversation about how your team checks and documents its records.'), plain('Kind regards,'), plain('Aya Lane')] }
      ]
    },
    'statement-of-purpose': {
      ...aya,
      context: bi(
        'Fictional excerpt, not a full statement. Fenmere’s MSc in Environmental Data asks what you want to learn, what prepared you and how you would use one part of the programme.',
        '志望理由書の一部を示す架空の例です。全文ではありません。Fenmereの環境データ修士課程が尋ねているのは、学びたいこと、その準備、そして課程をどう活用するかです。'
      ),
      facts: [
        'Aya wrote missing-reading checks for two stream sites in her undergraduate dissertation. For some gaps the field notes gave no cause.',
        'That work left Aya wanting to know whether missing times of day affect estimates of peak daily temperature. She has not tested this.',
        'The fictional MSc offers a field-data practicum in which students design comparisons. Aya wants to test the idea using complete days as a reference and distinguish a measurement from an estimate.'
      ],
      groups: [
        { heading: 'Statement of purpose · excerpt', lines: [
          mark('My dissertation script could tell me that a stream temperature was missing. It could not tell me whether the missing hour mattered. Would a missing afternoon reading change the estimated daily peak more than a missing morning reading?',
            'From experience to question', '経験から問いが生まれるまで',
            'A real limit in the earlier work gives rise to a new question. The question is not presented as a discovery.',
            '前の研究で解けなかったことから、次の問いへ進んでいます。まだ調べていないことを発見としては書いていません。'),
          mark('I learned to compare logger files with field notes at two sites. That helped me distinguish a documented removal from a gap with no known cause. What I still need to learn is how to judge the effect of such gaps on an estimate.',
            'Preparation is not mastery', 'できることと、これから学ぶこと',
            'The reader learns both what Aya can already do and why she needs further training.',
            'すでにできる作業と、進学して身につけたい力の両方が分かります。'),
          mark('In Fenmere’s field-data practicum, I would start with days that have a complete record, hide selected readings and compare the estimated peaks with the recorded ones. I want to know when a daily peak can be reported with confidence and when to leave it uncertain.',
            'What you would do there', 'その課程で何をするのか',
            'The named course matters because it would let Aya design a comparison. Naming a famous institution alone would not make this connection.',
            '授業名を出すのは、そこで自分の比較方法を試せるからです。有名な大学名だけを挙げても、この接点は伝わりません。')
        ] }
      ]
    },
    'personal-statement': {
      name: 'Robin Dale', contact: 'robin.dale@example.invalid',
      context: bi(
        'Fictional excerpt, not a full statement. The prompt asks about an experience that changed how you participate in a group. It does not ask for private hardship or family history.',
        'パーソナルステートメントの一部を示す架空の例です。設問は「集団の中での関わり方が変わった経験」について。つらい経験や家族の事情を打ち明けるよう求めてはいません。'
      ),
      facts: [
        'Robin volunteered with the Mill Arch Library repair club. During a workshop a visitor silently followed the wrong diagram in Robin’s printed instructions.',
        'Robin had assumed the two cable ends were easy to distinguish. Instead of rereading the sheet aloud, Robin asked which end the visitor was looking at. The visitor pointed to the other end.',
        'At the next workshop Robin set both ends side by side before the demonstration and asked newcomers to identify the end shown in the diagram.',
        'Robin wants to make room for others to show what they see before offering a correction. The club did not measure the effect of the change.'
      ],
      groups: [
        { heading: 'Personal statement · excerpt', lines: [
          mark('At our library repair club, a visitor and I were looking at the same sheet and seeing different things. I was about to read my instructions aloud a second time. Instead I asked which end of the cable they were holding. They pointed to the other end.',
            'A moment, not a label', '肩書きではなく、一場面から',
            'A small misunderstanding is enough to answer this prompt. The visitor is not named or blamed.',
            '大きな出来事でなくても、この設問には答えられます。相手の名前や、相手を責めるような説明は要りません。'),
          mark('I had drawn the diagram myself, so the difference between the two ends seemed obvious to me. At the next workshop I put them side by side and asked newcomers to show me which end they thought the diagram meant before I demonstrated anything.',
            'A later choice', 'その後に変えた行動',
            'The second workshop lets the reader see a change in Robin. It does not claim that every visitor understood the revised demonstration.',
            '次の回の行動から、本人の変化が分かります。これで全員に伝わるようになったとまでは言っていません。'),
          mark('That is the habit I want to bring to a group: before I correct someone, find out what they are looking at.',
            'An insight earned by the story', '経験から出てきた自分の考え',
            'The last line names a specific habit. “I am empathetic” would leave the reader to guess what that looks like.',
            '最後に具体的な習慣を言葉にしています。「共感力があります」だけでは、どんな行動を指すのか読み手に伝わりません。')
        ] }
      ]
    },
    'scholarship-statement': {
      name: 'Jo Field', contact: 'jo.field@example.invalid',
      context: bi(
        'Fictional excerpt for a travel award, not a full application. The Brook Steps Travel Award asks which cost prevents attendance, how the sum was calculated and how the training would be used. Another fund may ask different questions.',
        '交通費助成の申請文から抜粋した架空の例です。Brook Steps Travel Awardが尋ねるのは、参加を難しくしている費用、その内訳、研修をどう活かすかです。ほかの奨学金でも同じ設問とは限りません。'
      ),
      facts: [
        'Jo has a confirmed place on eight Saturday archive-handling sessions at Rain Quay Archive. Tuition is waived.',
        'The return bus fare is £7.50 for each session. Eight return trips cost £60. Jo can cover meals but not the eight fares; the award can fund local travel.',
        'Jo volunteers at West Harth History Room, where volunteers sort donated photographs. Jo wants to learn how to handle and label fragile prints.',
        'The volunteer coordinator agreed to give Jo time at the next intake meeting after the course to demonstrate the handling methods; the demonstration has not happened.'
      ],
      groups: [
        { heading: 'Scholarship statement · excerpt', lines: [
          mark('I have a place on the eight Saturday sessions at Rain Quay Archive, and the course fee has been waived. I am asking for £60 for the bus: eight return journeys at £7.50 each. I can cover my meals, but not those fares.',
            'A request someone can check', '根拠を確認できる申請額',
            'The calculation answers this fund’s question directly. It does not turn a specific shortfall into a claim about Jo’s whole financial situation.',
            'この助成が求める金額と内訳を示しています。一つの費用が足りないことと、家計全体についての話は分けています。'),
          mark('At West Harth History Room, I help sort boxes of donated photographs. I want to learn how to handle fragile prints and label them without marking the originals.',
            'What the award makes possible', '支援があればできること',
            'Jo connects a practical need to the training rather than declaring that the award would be “life-changing.”',
            '「人生が変わる」と大きく語る代わりに、今の作業で必要なことを研修内容と結びつけています。'),
          mark('Our volunteer coordinator has offered me time at the next intake meeting after the course. I plan to use it to show the other volunteers the handling methods I learn.',
            'A plan, not a promised outcome', '計画と成果を分ける',
            'A meeting slot is agreed. The demonstration and its effect are still in the future.',
            '打ち合わせの時間はすでに確保できています。実演もその効果も、まだこれからです。')
        ] }
      ]
    },
    'research-proposal': {
      ...aya,
      context: bi(
        'Fictional research proposal excerpt, not a complete proposal or a result. The call asks for a question, a feasible comparison and a limit. A full submission may also require literature, permissions, a timetable and a budget.',
        '研究計画書の一部を示す架空の例です。全文でも実験結果でもありません。ここでの募集要項は問い、実行できる比較、その限界を尋ねています。本申請では、先行研究、許可、日程、予算などを求められる場合もあります。'
      ),
      facts: [
        'Proposed question: whether losing an afternoon rather than morning interval changes the highest remaining reading of the day more at the two monitored streams.',
        'The fictional Merebank Stream Records Group has agreed to provide Aya with complete five-minute temperature series from two sites; she has not run the new comparison.',
        'Plan: for each complete site-day calculate the highest recorded reading, then delete 08:00–09:59 or 14:00–15:59 local time in separate copies and recalculate. Compare losses against the same original day.',
        'The comparison addresses the two selected windows and sites only. It cannot reveal why equipment failed, the temperature between readings, or what happened on days with actual gaps.'
      ],
      groups: [
        { heading: 'Research proposal · excerpt', lines: [
          mark('At two monitored streams, how much does losing an afternoon interval change the highest recorded temperature of the day, compared with losing a morning interval of the same length?',
            'A question with a comparison', '何と何を比べるのか',
            'The two conditions and the quantity to compare are explicit. “Recorded” matters: the logger did not measure every instant.',
            '比べる二つの条件と、見る値が明確です。「記録された」という言葉も重要で、センサーが全瞬間を測ったわけではありません。'),
          mark('The Merebank Stream Records Group has agreed to share complete five-minute records from both sites. For each site and day, I will first find the highest recorded temperature.',
            'What makes the test feasible', '実行できる根拠',
            'Access to the records is agreed; the new analysis has not yet been done. State that distinction only if it is true for your project.',
            '記録の提供については合意済みで、新しい解析はまだです。自分の研究では、実際の状況に合わせて書き分けましょう。'),
          mark('I will make two copies of each day. In one I will omit the readings from 08:00 to just before 10:00; in the other, those from 14:00 to just before 16:00. I will compare each remaining peak with the peak from the complete record, then compare those two differences.',
            'The same day is its own reference', '同じ日の完全な記録を基準に',
            'Deleting equal-length intervals from copies of the same day keeps differences between warm and cool days out of this comparison.',
            '同じ日のコピーから同じ長さの記録を除くため、暑い日と涼しい日の違いがこの比較に混ざりません。'),
          mark('This would show how sensitive the recorded peak is to those two gaps. It would not tell us what the stream temperature was during a real equipment failure.',
            'What the test cannot recover', 'この方法で分からないこと',
            'A gap created in a complete file gives a known reference. A real missing interval does not.',
            '完全な記録に人工的な欠測を作れば元の値と比べられます。本当に記録がない時間帯には、その比較対象がありません。')
        ] }
      ]
    }
  };
})();
