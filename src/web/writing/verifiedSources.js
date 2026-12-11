// Live-verified Public-Domain Literary Corpus (8 Expression + 16 Creative excerpts)
// and Live-Verified Curated YouTube Craft Lectures (5 Expression + 12 Creative talks).
//
// INTEGRITY GUARANTEE:
// - Every literary excerpt is verbatim from live-verified Wikisource / Project Gutenberg texts.
// - Every YouTube video ID, duration, embed status, and chapter timestamp was live-verified via
//   YouTube oEmbed (HTTP 200) and ytInitialPlayerResponse (playabilityStatus == "OK", playableInEmbed == true).
// - Zero invented quotes, zero invented URLs, zero invented timestamps, zero Unicode em dashes.

export const EXPRESSION_LITERARY_EXCERPTS = [
  {
    id: 'exp-lit-hazlitt',
    stream: 'expression',
    title: 'Exact Word vs. Pretentious Diction',
    jaTitle: '的確な一語と気取った文体',
    author: 'William Hazlitt (1778-1830)',
    work: 'On familiar Style (Table-Talk; or, Original Essays, Vol. 2, Essay VIII)',
    year: '1822',
    pdBasis: 'Public Domain worldwide (published 1822; author died 1830)',
    sourceUrl: 'https://en.wikisource.org/wiki/Table-Talk/Volume_2/Essay_8',
    sourceLabel: 'Wikisource (Table-Talk, Vol. 2)',
    wordCount: 76,
    isVerse: false,
    mappedLessons: ['06', '13'],
    text:
      'Thus it is easy to affect a pompous style, to use a word twice as big as the thing you want to express: it is not so easy to pitch upon the very word that exactly fits it. Out of eight or ten words equally common, equally intelligible, with nearly equal pretensions, it is a matter of some nicety and discrimination to pick out the very one the preferableness of which is scarcely perceptible, but decisive.',
    craftAnalysis:
      'Hazlitt dismantles thesaurus syndrome two centuries before spellcheckers. Notice how he builds his own point syntactically: the first sentence balances "affect a pompous style" against "pitch upon the very word," and the second delays the decisive judgment until the final stress-position word: "decisive."',
    jaCraftAnalysis:
      'ハズリットは「大きすぎる語を気取って使うのは簡単だが、対象にぴったり合う一語を選び抜くことこそ難しい」と喝破します。第1文で対比を置き、第2文の文末（強調位置）に "decisive" を遅らせて配置する構文そのものが主張を体現しています。',
  },
  {
    id: 'exp-lit-thoreau',
    stream: 'expression',
    title: 'Deliberate Cadence & Spare Philosophical Conviction',
    jaTitle: '意識的なリズムと飾らない思索の力',
    author: 'Henry David Thoreau (1817-1862)',
    work: 'Walden; or, Life in the Woods ("Where I Lived, and What I Lived for")',
    year: '1854',
    pdBasis: 'Public Domain worldwide (published 1854; author died 1862)',
    sourceUrl: 'https://en.wikisource.org/wiki/Walden_(1854)_Thoreau/Where_I_Lived,_and_What_I_Lived_for',
    sourceLabel: 'Wikisource (Walden, 1854)',
    wordCount: 70,
    isVerse: false,
    mappedLessons: ['02', '07', '12'],
    text:
      'I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived. I did not wish to live what was not life, living is so dear; nor did I wish to practise resignation, unless it was quite necessary.',
    craftAnalysis:
      'Plain Anglo-Saxon verbs (went, live, front, learn, die) carry enormous philosophical gravity. Watch the subtle ironic restraint in the closing clause ("unless it was quite necessary"): a dry, human turn that prevents solemnity from tipping into preachiness.',
    jaCraftAnalysis:
      'went / live / front / learn / die のような簡潔な基本動詞が深い哲学的重みを支えています。最後の "unless it was quite necessary" という控えめな皮肉が、説教臭さを防ぎ人間味を残しています。',
  },
  {
    id: 'exp-lit-twain',
    stream: 'expression',
    title: 'Concrete Perception & The Cost of Expertise',
    jaTitle: '具体的観察と専門知識がもたらす喪失',
    author: 'Mark Twain (1835-1910)',
    work: 'Life on the Mississippi, Chapter 9 ("Continued Perplexities")',
    year: '1883',
    pdBasis: 'Public Domain worldwide (published 1883; author died 1910)',
    sourceUrl: 'https://en.wikisource.org/wiki/Life_on_the_Mississippi/Chapter_9',
    sourceLabel: 'Wikisource (Life on the Mississippi)',
    wordCount: 73,
    isVerse: false,
    mappedLessons: ['01', '05', '07', '08'],
    text:
      'Now when I had mastered the language of this water and had come to know every trifling feature that bordered the great river as familiarly as I knew the letters of the alphabet, I had made a valuable acquisition. But I had lost something, too. I had lost something which could never be restored to me while I lived. All the grace, the beauty, the poetry had gone out of the majestic river!',
    craftAnalysis:
      'A textbook lesson in sentence-length pacing and emotional turn. After a sweeping 41-word opening sentence modeling mastery, Twain drops a six-word hammer: "But I had lost something, too." He then expands that echo into loss and grief without a single mechanical transition.',
    jaCraftAnalysis:
      '文の長さの緩急による感情転換のお手本です。41語の長い文で熟達を描いた直後、わずか6語の "But I had lost something, too." を落とし、機械的な接続語を一切使わずに喪失感へと展開します。',
  },
  {
    id: 'exp-lit-woolf',
    stream: 'expression',
    title: 'Rendering Relationships Through Spatial Gesture & Contradiction',
    jaTitle: '距離感としぐさ、そして心理の曖昧さで関係を描く',
    author: 'Virginia Woolf (1882-1941)',
    work: 'Kew Gardens (in Monday or Tuesday, 1921; first published 1919)',
    year: '1921 (first published 1919)',
    pdBasis: 'Public Domain worldwide (published pre-1931 in US; author died 1941)',
    sourceUrl: 'https://en.wikisource.org/wiki/Monday_or_Tuesday/Kew_Gardens',
    sourceLabel: 'Wikisource (Monday or Tuesday)',
    wordCount: 60,
    isVerse: false,
    mappedLessons: ['02', '05', '10'],
    text:
      'The man was about six inches in front of the woman, strolling carelessly, while she bore on with greater purpose, only turning her head now and then to see that the children were not too far behind. The man kept this distance in front of the woman purposely, though perhaps unconsciously, for he wished to go on with his thoughts.',
    craftAnalysis:
      'Woolf never once labels the couple\'s marriage "distant" or "unequal." Instead she measures it to the inch ("about six inches in front") and contrasts two physical verbs (strolling carelessly vs. bore on with greater purpose). Then comes a masterstroke of psychological ambiguity: "purposely, though perhaps unconsciously."',
    jaCraftAnalysis:
      'ウルフは夫婦関係を「疎遠」「不平等」と一度も説明しません。「約6インチ前」という物理的距離と2つの動作の対比、さらに "purposely, though perhaps unconsciously" という繊細な心理の揺らぎで関係性を浮かび上がらせます。',
  },
  {
    id: 'exp-lit-montaigne',
    stream: 'expression',
    title: 'Honest Uncertainty, Self-Revision & Flux',
    jaTitle: '率直な不確かさ・自己修正・変化を描く',
    author: 'Michel de Montaigne (1533-1592), tr. Charles Cotton (1685), ed. W.C. Hazlitt (1877)',
    work: 'Of Repentance (The Essays of Montaigne, Book III, Chapter II)',
    year: '1580 (1877 English edition)',
    pdBasis: 'Public Domain worldwide',
    sourceUrl: 'https://en.wikisource.org/wiki/The_Essays_of_Montaigne/Book_III/Chapter_II',
    sourceLabel: 'Wikisource (The Essays of Montaigne)',
    wordCount: 83,
    isVerse: false,
    mappedLessons: ['03', '10', '12'],
    text:
      "I cannot fix my object; 'tis always tottering and reeling by a natural giddiness; I take it as it is at the instant I consider it; I do not paint its being, I paint its passage; not a passing from one age to another, or, as the people say, from seven to seven years, but from day to day, from minute to minute, I must accommodate my history to the hour: I may presently change, not only by fortune, but also by intention.",
    craftAnalysis:
      'The patron saint of the personal essay shows how to write directly into flux and contradiction. The parallel cadence ("I do not paint its being, I paint its passage") turns uncertainty from a weakness into a razor-sharp method of self-knowledge.',
    jaCraftAnalysis:
      'エッセイの祖モンテーニュは、変化や矛盾をそのまま書く姿勢を示します。"I do not paint its being, I paint its passage" の対句が、不確かさを弱さではなく鋭い自己観察の技法へ変えています。',
  },
  {
    id: 'exp-lit-chesterton',
    stream: 'expression',
    title: 'Humor, Understatement & Situation-to-Story Pivot',
    jaTitle: 'ユーモア・控えめな語り・日常から思索への転換',
    author: 'G.K. Chesterton (1874-1936)',
    work: 'A Piece of Chalk (Tremendous Trifles, 1909; originally The Daily News, 1905)',
    year: '1909 (first published 1905)',
    pdBasis: 'Public Domain worldwide (published 1905/1909; author died 1936)',
    sourceUrl: 'https://en.wikisource.org/wiki/Tremendous_Trifles/A_Piece_of_Chalk',
    sourceLabel: 'Wikisource (Tremendous Trifles)',
    wordCount: 92,
    isVerse: false,
    mappedLessons: ['09', '11', '12'],
    text:
      "I sat on the hill in a sort of despair. There was no town nearer than Chichester at which it was even remotely probable that there would be such a thing as an artist's colourman. And yet, without white, my absurd little pictures would be as pointless as the world would be if there were no good people in it. I stared stupidly round, racking my brain for expedients. Then I suddenly stood up and roared with laughter, again and again, so that the cows stared at me and called a committee.",
    craftAnalysis:
      'Pure Lopatean warmth and comic timing. Chesterton mocks his own solemn panic ("my absurd little pictures," "stared stupidly round"), sneaks in a playful philosophical analogy ("without white... as pointless as the world would be if there were no good people in it"), and lands an unforgettable surreal punchline in the final stress position ("called a committee").',
    jaCraftAnalysis:
      '自分自身の大げさな絶望を軽やかに笑い飛ばしながら、さりげなく哲学的な比喩を差し込み、最後の強調位置に「牛たちが委員会を開いた」という奇抜なオチを着地させる見事なタイミングです。',
  },
  {
    id: 'exp-lit-stevenson',
    stream: 'expression',
    title: 'Warm, Self-Aware Stance & Intellectual Generosity',
    jaTitle: '温かく自覚的な立場表明と知的な余裕',
    author: 'Robert Louis Stevenson (1850-1894)',
    work: 'An Apology for Idlers (Virginibus Puerisque and Other Papers, 1881; originally 1877)',
    year: '1881 (first published 1877)',
    pdBasis: 'Public Domain worldwide (published 1877/1881; author died 1894)',
    sourceUrl: 'https://en.wikisource.org/wiki/Virginibus_Puerisque_and_Other_Papers/An_Apology_for_Idlers',
    sourceLabel: 'Wikisource (Virginibus Puerisque)',
    wordCount: 76,
    isVerse: false,
    mappedLessons: ['09', '11'],
    text:
      'You could not be put in prison for speaking against industry, but you can be sent to Coventry for speaking like a fool. The greatest difficulty with most subjects is to do them well; therefore, please to remember this is an apology. It is certain that much may be judiciously argued in favour of diligence; only there is something to be said against it, and that is what, on the present occasion, I have to say.',
    craftAnalysis:
      'Stevenson models Classic conversational stance. Instead of bullying the reader or nervously over-apologizing, he concedes the merit of the opposing view ("much may be judiciously argued in favour of diligence") and playfully claims his right to voice the neglected side with effortless poise.',
    jaCraftAnalysis:
      '読み手を押し切るのでも過度に恐縮するのでもなく、反対意見の妥当性をさらりと認めたうえで、見過ごされがちな側面を語る権利を品よく引き受ける知的対話の姿勢を学べます。',
  },
  {
    id: 'exp-lit-douglass',
    stream: 'expression',
    title: 'Emotional Precision, Syntactic Rhythm & Sincerity Without Sentimentality',
    jaTitle: '感情の精密さ・統語のリズム・感傷に流れない誠実さ',
    author: 'Frederick Douglass (1818-1895)',
    work: 'Narrative of the Life of Frederick Douglass, an American Slave, Chapter 10',
    year: '1845',
    pdBasis: 'Public Domain worldwide (published 1845; author died 1895)',
    sourceUrl: 'https://en.wikisource.org/wiki/Narrative_of_the_Life_of_Frederick_Douglass,_an_American_Slave/Chapter_10',
    sourceLabel: 'Wikisource (Narrative of the Life of Frederick Douglass)',
    wordCount: 86,
    isVerse: false,
    mappedLessons: ['04', '07', '11'],
    text:
      'This battle with Mr. Covey was the turning-point in my career as a slave. It rekindled the few expiring embers of freedom, and revived within me a sense of my own manhood. It recalled the departed self-confidence, and inspired me again with a determination to be free. The gratification afforded by the triumph was a full compensation for whatever else might follow, even death itself. He only can understand the deep satisfaction which I experienced, who has himself repelled by force the bloody arm of slavery.',
    craftAnalysis:
      'Look at the disciplined musicality of Douglass\'s parallel verbs (rekindled / revived / recalled / inspired). Every emotion word (self-confidence, determination, gratification, deep satisfaction) is earned, exact, and dignified, proving that fierce sincerity never requires shrill exclamation marks or melodramatic adjectives.',
    jaCraftAnalysis:
      'rekindled / revived / recalled / inspired の並列動詞が生む端正な音楽性に注目してください。感情語の一つひとつが的確かつ抑制されており、強い誠実さに過剰な感嘆や感傷は不要だと教えてくれます。',
  },
]

export const CREATIVE_LITERARY_EXCERPTS = [
  {
    id: 'crv-lit-chekhov',
    stream: 'creative',
    title: 'The Chekhovian Open Ending',
    jaTitle: 'チェーホフ的な余韻の残る結末',
    author: 'Anton Chekhov (tr. Constance Garnett)',
    work: 'The Lady with the Dog (1899; Garnett translation 1917)',
    year: '1899 / 1917',
    pdBasis: 'Public domain in the United States (published before Jan 1, 1931; Chekhov died 1904, Garnett died 1946)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/13415',
    sourceLabel: 'Project Gutenberg (#13415)',
    wordCount: 72,
    isVerse: false,
    craftFocus: 'Chekhovian open ending, emotional authenticity over tidy plot closure, dramatic irony of longing',
    mappedLessons: ['02', '07', '10', '15'],
    text:
      'How could they be free from this intolerable bondage? "How? How?" he asked, clutching his head. "How?" And it seemed as though in a little while the solution would be found, and then a new and splendid life would begin; and it was clear to both of them that they had still a long, long road before them, and that the most complicated and difficult part of it was only just beginning.',
    craftAnalysis:
      'Chekhov violates every neat commercial rule of closure in the final four lines and achieves immortality because of it. Notice the three-beat emotional architecture: raw kinetic desperation ("How? How?" clutching his head), the seductive illusion of ease, and the devastating pivot on a single semicolon ("; and it was clear to both of them...") that joins hope and dread inside one breath.',
    jaCraftAnalysis:
      '物語の結末で問題をきれいに解決せず、切迫した問い、束の間の希望、そしてセミコロンひとつで現実の困難へ反転する三拍子によって、登場人物の内面の不可逆な変化を深く刻みつけます。',
  },
  {
    id: 'crv-lit-joyce',
    stream: 'creative',
    title: 'The Modernist Epiphany',
    jaTitle: '具体的な細部が導くモダニズムのエピファニー',
    author: 'James Joyce',
    work: 'Araby (from Dubliners)',
    year: '1914',
    pdBasis: 'Public domain in the United States and worldwide (published 1914; author died 1941)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/2814',
    sourceLabel: 'Project Gutenberg (#2814)',
    wordCount: 76,
    isVerse: false,
    craftFocus: 'Literary epiphany, concrete physical gesture triggering internal collapse, tonal crescendo',
    mappedLessons: ['04', '15'],
    text:
      'Then I turned away slowly and walked down the middle of the bazaar. I allowed the two pennies to fall against the sixpence in my pocket. I heard a voice call from one end of the gallery that the light was out. The upper part of the hall was now completely dark. Gazing up into the darkness I saw myself as a creature driven and derided by vanity; and my eyes burned with anguish and anger.',
    craftAnalysis:
      'Joyce engineers the archetypal modernist epiphany by grounding self-recognition in tiny, humiliating physical details: slow retreat, two pennies falling against a sixpence in a pocket, and the gallery lights going out. Four plain declarative sentences then surge into elevated self-scourging rhythm ("driven and derided by vanity").',
    jaCraftAnalysis:
      'ポケットの中で硬貨が鳴る音や会場の消灯といった小さな身体・感覚の積み重ねのあとに、最終文で一気に文体の格調を高めることで、抽象的な苦悩と怒りが説得力をもって立ち上がります。',
  },
  {
    id: 'crv-lit-mansfield',
    stream: 'creative',
    title: 'Free Indirect Discourse & Psychic Distance',
    jaTitle: '自由間接話法と心理的距離の制御',
    author: 'Katherine Mansfield',
    work: 'The Garden-Party (from The Garden Party and Other Stories)',
    year: '1922',
    pdBasis: 'Public domain in the United States and worldwide (published 1922; author died 1923)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/1429',
    sourceLabel: 'Project Gutenberg (#1429)',
    wordCount: 77,
    isVerse: false,
    craftFocus: 'Close third-person psychic distance (Gardner Level 4), Free Indirect Discourse, class-consciousness epiphany',
    mappedLessons: ['06', '08', '15'],
    text:
      'Oh, so remote, so peaceful. He was dreaming. Never wake him up again. His head was sunk in the pillow, his eyes were closed; they were blind under the closed eyelids. He was given up to his dream. What did garden-parties and baskets and lace frocks matter to him? He was far from all those things. He was wonderful, beautiful. While they were laughing and while the band was playing, this marvel had come to the lane.',
    craftAnalysis:
      'Not a single "Laura thought" or "she felt" appears in these 77 words. Third-person narration dissolves seamlessly into the protagonist\'s breathless cadence ("Oh, so remote, so peaceful", "What did garden-parties and baskets and lace frocks matter to him?"), rendering an entire class awakening without a word of lecturing.',
    jaCraftAnalysis:
      '「ローラは思った」という標識を一切置かず、三人称のまま主人公の息づかいと問いかけへ溶け込む自由間接話法の傑作です。園遊会の小道具と静かな死の対比が、説明なしで階級意識の目覚めを伝えます。',
  },
  {
    id: 'crv-lit-woolf',
    stream: 'creative',
    title: 'Stream of Consciousness & Elastic Time',
    jaTitle: '意識の流れと記憶の時間跳躍',
    author: 'Virginia Woolf',
    work: 'Mrs. Dalloway',
    year: '1925',
    pdBasis: 'Public domain in the United States (entered US PD Jan 1, 2021) and Australia (author died 1941)',
    sourceUrl: 'https://gutenberg.net.au/ebooks02/0200991h.html',
    sourceLabel: 'Project Gutenberg Australia',
    wordCount: 42,
    isVerse: false,
    craftFocus: 'Stream of consciousness, elastic temporal leaping, rhythmic breath and sentence propulsion',
    mappedLessons: ['08', '13', '18'],
    text:
      'What a lark! What a plunge! For so it had always seemed to her, when, with a little squeak of the hinges, which she could hear now, she had burst open the French windows and plunged at Bourton into the open air.',
    craftAnalysis:
      'In just 42 words, Woolf collapses thirty years of memory into one tactile instant. Two crisp exclamatory fragments establish kinetic vitality, then nested subordinate clauses ("when, with a little squeak of the hinges, which she could hear now,") let a tiny sound in London teleport consciousness straight back to youth.',
    jaCraftAnalysis:
      'わずか42語で30年の歳月を一瞬の感覚へ折り畳みます。短い感嘆の直後に従属節を入れ子状に開くことで、蝶番のきしみ音ひとつから過去の記憶へ飛び込む意識の動きを構文そのもので再現しています。',
  },
  {
    id: 'crv-lit-chopin',
    stream: 'creative',
    title: 'Ironic Setting & Sensory Objective Correlative',
    jaTitle: '感情を先取りする皮肉な情景描写',
    author: 'Kate Chopin',
    work: 'The Story of an Hour (originally Vogue, Dec 6, 1894)',
    year: '1894',
    pdBasis: 'Public domain in the United States and worldwide (published 1894; author died 1904)',
    sourceUrl: 'https://en.wikisource.org/wiki/The_Story_of_an_Hour',
    sourceLabel: 'Wikisource (The Story of an Hour)',
    wordCount: 92,
    isVerse: false,
    craftFocus: 'Sensory objective correlative, ironic emotional foreshadowing, compressed short-story pacing',
    mappedLessons: ['06', '09', '14'],
    text:
      'She could see in the open square before her house the tops of trees that were all aquiver with the new spring life. The delicious breath of rain was in the air. In the street below a peddler was crying his wares. The notes of a distant song which some one was singing reached her faintly, and countless sparrows were twittering in the eaves. There were patches of blue sky showing here and there through the clouds that had met and piled one above the other in the west facing her window.',
    craftAnalysis:
      'Moments after Louise receives news of her husband\'s death, Chopin refuses to state "secretly she felt relieved." Instead, every external sense detail (new spring life, delicious breath of rain, twittering sparrows, blue sky through piled clouds) quietly contradicts conventional mourning and prepares her forbidden epiphany.',
    jaCraftAnalysis:
      '夫の訃報の直後、内面の安堵を直接言葉にせず、新芽の震え・雨の香り・雀のさえずり・雲間の青空という外景の感覚を通して、哀悼に反する解放感を静かに予感させます。',
  },
  {
    id: 'crv-lit-poe',
    stream: 'creative',
    title: 'Unreliable Narration & Acoustic Escalation',
    jaTitle: '信頼できない語り手と聴覚的リズムの加速',
    author: 'Edgar Allan Poe',
    work: 'The Tell-Tale Heart (originally The Pioneer, Jan 1843)',
    year: '1843',
    pdBasis: 'Public domain in the United States and worldwide (published 1843; author died 1849)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/2148',
    sourceLabel: 'Project Gutenberg (#2148)',
    wordCount: 55,
    isVerse: false,
    craftFocus: 'Unreliable narrator, acoustic pacing, parataxis and rhythmic escalation of dread',
    mappedLessons: ['05', '08', '13', '16'],
    text:
      'But even yet I refrained and kept still. I scarcely breathed. I held the lantern motionless. I tried how steadily I could maintain the ray upon the eye. Meantime the hellish tattoo of the heart increased. It grew quicker and quicker, and louder and louder every instant. The old man’s terror must have been extreme!',
    craftAnalysis:
      'Poe turns syntax into a racing pulse. Four clipped assertions enact breathless stillness, then accelerating doubles ("quicker and quicker, and louder and louder") drive auditory panic. The closing exclamation exposes unreliable narration: the speaker projects his own roaring mania onto his victim.',
    jaCraftAnalysis:
      '4つの短い平叙文で息を潜める静寂を刻んだのち、比較級の反復で鼓動の加速を耳に直接響かせます。最後の一文は語り手が自らの錯乱を老人に投影していることを暴く、信頼できない語りの典型です。',
  },
  {
    id: 'crv-lit-austen',
    stream: 'creative',
    title: 'Tonal Promise & Ironic Authorial Wit',
    jaTitle: '冒頭二文で示すトーンの約束と皮肉な語り',
    author: 'Jane Austen',
    work: 'Pride and Prejudice (Chapter I)',
    year: '1813',
    pdBasis: 'Public domain in the United States and worldwide (published 1813; author died 1817)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/1342',
    sourceLabel: 'Project Gutenberg (#1342)',
    wordCount: 71,
    isVerse: false,
    craftFocus: 'Ironic authorial narrator, tonal promise, economic social satire in opening lines',
    mappedLessons: ['01', '05', '10', '11', '16'],
    text:
      'It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.',
    craftAnalysis:
      'Austen demonstrates tonal promise and social irony in two sharp sentences. Sentence 1 adopts the pompous cadence of Enlightenment philosophy only to undercut it with marriage-market comedy; Sentence 2 flips perspective so it is the neighboring families who treat the bachelor as "rightful property."',
    jaCraftAnalysis:
      '第1文で啓蒙哲学風の重々しい断言を装いながら結婚市場の現実を風刺し、第2文で視点を周囲の家族側へ鮮やかに反転させます。わずか71語で作品全体のジャンル・主題・機知のトーンを約束しています。',
  },
  {
    id: 'crv-lit-shelley',
    stream: 'creative',
    title: 'Gothic Atmosphere & Iceberg Restraint',
    jaTitle: 'ゴシックの空気感と設定を語りすぎない抑制',
    author: 'Mary Shelley',
    work: 'Frankenstein; or, The Modern Prometheus (1818 First Edition, Vol. I, Ch. IV)',
    year: '1818',
    pdBasis: 'Public domain in the United States and worldwide (published 1818; author died 1851)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/41445',
    sourceLabel: 'Project Gutenberg (#41445)',
    wordCount: 82,
    isVerse: false,
    craftFocus: 'Speculative turning point, Gothic atmosphere, sensory contrast between ambition and visceral revulsion',
    mappedLessons: ['01', '12', '16'],
    text:
      'With an anxiety that almost amounted to agony, I collected the instruments of life around me, that I might infuse a spark of being into the lifeless thing that lay at my feet. It was already one in the morning; the rain pattered dismally against the panes, and my candle was nearly burnt out, when, by the glimmer of the half-extinguished light, I saw the dull yellow eye of the creature open; it breathed hard, and a convulsive motion agitated its limbs.',
    craftAnalysis:
      'Shelley strips creation of all triumph. Atmosphere foreshadows catastrophe (one in the morning, rain on panes, dying candle), while iceberg restraint omits pseudo-scientific wiring diagrams ("instruments of life") so every sensory ounce focuses on the grotesque awakening ("dull yellow eye", "breathed hard").',
    jaCraftAnalysis:
      '技術的な仕組みを長々と説明せず、午前1時の雨音と燃え尽きかけの蝋燭、そして「鈍い黄色の目」が開く生理的戦慄へ焦点を絞ることで、SF・ゴシックの転換点に圧倒的な臨場感を与えています。',
  },
  {
    id: 'crv-lit-dickens',
    stream: 'creative',
    title: 'Anaphora & Atmospheric Worldbuilding',
    jaTitle: '頭韻的反復と現在分詞断片による世界構築',
    author: 'Charles Dickens',
    work: 'Bleak House (Chapter I, "In Chancery")',
    year: '1853',
    pdBasis: 'Public domain in the United States and worldwide (published 1853; author died 1870)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/1023',
    sourceLabel: 'Project Gutenberg (#1023)',
    wordCount: 78,
    isVerse: false,
    craftFocus: 'Anaphora, present-tense verbless fragments, panoramic atmospheric worldbuilding as thematic metaphor',
    mappedLessons: ['11', '12', '13', '18'],
    text:
      'Fog everywhere. Fog up the river, where it flows among green aits and meadows; fog down the river, where it rolls defiled among the tiers of shipping and the waterside pollutions of a great (and dirty) city. Fog on the Essex marshes, fog on the Kentish heights. Fog creeping into the cabooses of collier-brigs; fog lying out on the yards and hovering in the rigging of great ships; fog drooping on the gunwales of barges and small boats.',
    craftAnalysis:
      'Dickens breaks textbook grammar deliberately: not one independent finite main verb drives the root clauses ("Fog everywhere... Fog creeping... fog lying... fog drooping..."). Those verbless fragments trap London in a suffocating static present, mirroring the stagnant legal labyrinth of Chancery.',
    jaCraftAnalysis:
      '定動詞を省いた断片文と "Fog" の反復によって、ロンドン全体を停滞した現在に閉じ込め、直後に登場する大法官府裁判所の霧のような停滞を視覚的・音響的に先取りしています。',
  },
  {
    id: 'crv-lit-bierce',
    stream: 'creative',
    title: 'Subjective Time Dilation & Micro-Reveal',
    jaTitle: '主観的時間の引き伸ばしと末尾の反転',
    author: 'Ambrose Bierce',
    work: 'An Occurrence at Owl Creek Bridge (originally The San Francisco Examiner, July 13, 1890)',
    year: '1890',
    pdBasis: 'Public domain in the United States and worldwide (published 1890; author disappeared c. 1913-1914)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/375',
    sourceLabel: 'Project Gutenberg (#375)',
    wordCount: 46,
    isVerse: false,
    craftFocus: 'Subjective time dilation, sensory hyper-focus, micro-twist preparation for macro-twist structure',
    mappedLessons: ['07', '09'],
    text:
      'The intervals of silence grew progressively longer; the delays became maddening. With their greater infrequency the sounds increased in strength and sharpness. They hurt his ear like the thrust of a knife; he feared he would shriek. What he heard was the ticking of his watch.',
    craftAnalysis:
      'Bierce plants the psychological key to his famous ending right in Section I. By withholding the literal source of the sound until the seven-word finale ("What he heard was the ticking of his watch."), he forces the reader to feel time stretching before snapping back to reality.',
    jaCraftAnalysis:
      '音の正体を最終文のわずか7語（懐中時計の秒針の音）まで伏せることで、極限状態で主観時間が引き伸ばされる知覚の歪みを読者に追体験させ、物語全体のどんでん返しへの布石としています。',
  },
  {
    id: 'crv-lit-maupassant',
    stream: 'creative',
    title: 'Dialogue Economy & Character-Earned Twist',
    jaTitle: '無駄のない会話と性格から生まれる逆転',
    author: 'Guy de Maupassant (tr. McMaster, Henderson, Quesada et al.)',
    work: 'The Necklace (La Parure, originally Le Gaulois, Feb 17, 1884)',
    year: '1884',
    pdBasis: 'Public domain in the United States (published before Jan 1, 1931; Maupassant died 1893)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/3090',
    sourceLabel: 'Project Gutenberg (#3090)',
    wordCount: 64,
    isVerse: false,
    craftFocus: 'Economy of dialogue, dramatic irony, devastating twist payoff earned by character flaw',
    mappedLessons: ['02', '06', '10'],
    text:
      'Madame Forestier had stopped. “You say that you bought a necklace of diamonds to replace mine?” “Yes. You never noticed it, then! They were very similar.” And she smiled with a joy that was at once proud and ingenuous. Madame Forestier, deeply moved, took her hands. “Oh, my poor Mathilde! Why, my necklace was paste! It was worth at most only five hundred francs!”',
    craftAnalysis:
      'A twist lands with tragic force only when it arises from character psychology rather than cheap trickery. Notice the pacing: a physical halt, a proud smile, a tender gesture ("took her hands"), and a twenty-word revelation where Maupassant stops immediately without moralizing summary.',
    jaCraftAnalysis:
      '立ち止まる動作、無邪気で誇らしげな微笑み、手を取るしぐさという簡潔なビートの直後に事実を明かし、説教や解説を一切足さずに物語を閉じることで、10年間の歳月を一瞬で反転させます。',
  },
  {
    id: 'crv-lit-dickinson',
    stream: 'creative',
    title: 'Extended Metaphor & Concrete Compression',
    jaTitle: '持続する隠喩と具体的な一語への着地',
    author: 'Emily Dickinson',
    work: 'Hope ("Hope is the thing with feathers", 1891 Second Series print edition)',
    year: '1891 (written c. 1861)',
    pdBasis: 'Public domain in the United States and worldwide (1891 print edition; author died 1886)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/12242',
    sourceLabel: 'Project Gutenberg (#12242)',
    wordCount: 70,
    isVerse: true,
    craftFocus: 'Extended metaphor, ballad-meter sonic compression, enjambment, concrete precision for abstract emotion',
    mappedLessons: ['14', '17'],
    text: [
      'Hope is the thing with feathers',
      'That perches in the soul,',
      'And sings the tune without the words,',
      'And never stops at all,',
      '',
      'And sweetest in the gale is heard;',
      'And sore must be the storm',
      'That could abash the little bird',
      'That kept so many warm.',
      '',
      "I 've heard it in the chillest land,",
      'And on the strangest sea;',
      'Yet, never, in extremity,',
      'It asked a crumb of me.',
    ].join('\n'),
    craftAnalysis:
      'Dickinson refuses to name "bird" until stanza two, forcing imagination to assemble it through kinetic verbs (perches, sings, never stops). After escalating to vast abstract extremes ("chillest land", "strangest sea", "extremity"), the poem lands on the tiniest physical noun imaginable: "a crumb."',
    jaCraftAnalysis:
      '第1連では「鳥」と名指さず動作だけで姿を結ばせ、嵐や極限（extremity）へとスケールを広げた末尾で、わずか一片のパンくず（a crumb）という極小の具体名詞に着地させる鮮烈な対比です。',
  },
  {
    id: 'crv-lit-whitman',
    stream: 'creative',
    title: 'Free-Verse Breath & Associative Metaphor',
    jaTitle: '自由詩の呼吸と連想的に広がる隠喩',
    author: 'Walt Whitman',
    work: 'Song of Myself, Section 6 (from Leaves of Grass)',
    year: '1855 / 1891-92',
    pdBasis: 'Public domain in the United States and worldwide (published 1855-1892; author died 1892)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/1322',
    sourceLabel: 'Project Gutenberg (#1322)',
    wordCount: 81,
    isVerse: true,
    craftFocus: 'Expansive free-verse breath, associative metaphor catalog, democratic voice and inquisitive wonder',
    mappedLessons: ['14', '17'],
    text: [
      'A child said What is the grass? fetching it to me with full hands;',
      'How could I answer the child? I do not know what it is any more than he.',
      '',
      'I guess it must be the flag of my disposition, out of hopeful green',
      '    stuff woven.',
      '',
      'Or I guess it is the handkerchief of the Lord,',
      'A scented gift and remembrancer designedly dropt,',
      'Bearing the owner’s name someway in the corners, that we may see',
      '    and remark, and say Whose?',
    ].join('\n'),
    craftAnalysis:
      'Paired against Dickinson\'s compression, Whitman models expansive free verse built on breath, parallelism ("I guess... Or I guess..."), and candid wonder. Admitting ignorance ("I do not know what it is any more than he") becomes the engine for successive, leaping metaphors.',
    jaCraftAnalysis:
      'ディキンソンの凝縮と対照的に、ホイットマンは「私にも分からない」という率直な告白を起点に、"I guess... Or I guess..." と息の長い自由詩のリズムで次々と隠喩を試み、草の葉を宇宙的な驚きへ開きます。',
  },
  {
    id: 'crv-lit-thoreau',
    stream: 'creative',
    title: 'Creative Nonfiction Persona: Situation vs. Story',
    jaTitle: 'ノンフィクションの語り手像（状況と物語）',
    author: 'Henry David Thoreau',
    work: 'Walden; or, Life in the Woods (Chapter II, "Where I Lived, and What I Lived For")',
    year: '1854',
    pdBasis: 'Public domain in the United States and worldwide (published 1854; author died 1862)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/205',
    sourceLabel: 'Project Gutenberg (#205)',
    wordCount: 70,
    isVerse: false,
    craftFocus: 'Creative nonfiction persona, Situation-to-Story pivot (Gornick), rhetorical cadence and aphoristic clarity',
    mappedLessons: ['03', '17'],
    text:
      'I went to the woods because I wished to live deliberately, to front only the essential facts of life, and see if I could not learn what it had to teach, and not, when I came to die, discover that I had not lived. I did not wish to live what was not life, living is so dear; nor did I wish to practise resignation, unless it was quite necessary.',
    craftAnalysis:
      'Thoreau exemplifies Vivian Gornick\'s distinction between Situation (moving into a cabin by Walden Pond) and Story (confronting mortality so one does not die unlived). The parenthetical warmth ("living is so dear") and dry closing qualifier ("unless it was quite necessary") forge a living, self-aware narrator persona.',
    jaCraftAnalysis:
      '森の小屋に住んだという事実（状況）を「生き切らずに死ぬことを避ける」という普遍的な問い（物語）へ引き上げつつ、"living is so dear" の温もりと末尾の控えめな皮肉で確かな語り手像を築いています。',
  },
  {
    id: 'crv-lit-gilman',
    stream: 'creative',
    title: 'Epistolary Intimacy & Self-Minimizing Irony',
    jaTitle: '日記体の親密さと自己矮小化が漏らす劇的皮肉',
    author: 'Charlotte Perkins Gilman',
    work: 'The Yellow Wallpaper (originally The New England Magazine, Jan 1892)',
    year: '1892',
    pdBasis: 'Public domain in the United States and worldwide (published 1892; author died 1935)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/1952',
    sourceLabel: 'Project Gutenberg (#1952)',
    wordCount: 79,
    isVerse: false,
    craftFocus: 'Epistolary/diary intimacy, dramatic irony via self-minimizing voice, quiet institutional conflict',
    mappedLessons: ['04', '08', '15'],
    text:
      'I am sitting by the window now, up in this atrocious nursery, and there is nothing to hinder my writing as much as I please, save lack of strength. John is away all day, and even some nights when his cases are serious. I am glad my case is not serious! But these nervous troubles are dreadfully depressing. John does not know how much I really suffer. He knows there is no reason to suffer, and that satisfies him.',
    craftAnalysis:
      'Gilman achieves chilling dramatic irony without a single screamed accusation. The narrator sounds polite and compliant ("I am glad my case is not serious!"), yet the closing contrast between "does not know" (emotional blindness) and "knows" (clinical arrogance) exposes the power dynamic cleanly.',
    jaCraftAnalysis:
      '従順で控えめな日記の口調の裏から、閉じ込められた苦痛がにじみ出ます。末尾2文の "does not know"（感情的な無理解）と "knows"（医師としての断定）の対比が、声高な告発以上に鋭く権力関係を暴きます。',
  },
  {
    id: 'crv-lit-wilde',
    stream: 'creative',
    title: 'Olfactory Immersion & Layered Periodic Cadence',
    jaTitle: '嗅覚の重層描写と優雅な周期文の響き',
    author: 'Oscar Wilde',
    work: 'The Picture of Dorian Gray (Chapter I; serialized 1890, book edition 1891)',
    year: '1891 (1890 original)',
    pdBasis: 'Public domain in the United States and worldwide (published 1890-1891; author died 1900)',
    sourceUrl: 'https://www.gutenberg.org/ebooks/174',
    sourceLabel: 'Project Gutenberg (#174)',
    wordCount: 44,
    isVerse: false,
    craftFocus: 'Olfactory sensory immersion, lush Aestheticist cadence, mood setting through subtle contrast',
    mappedLessons: ['12', '13'],
    text:
      'The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac, or the more delicate perfume of the pink-flowering thorn.',
    craftAnalysis:
      'Rather than defaulting to visual checklists, Wilde opens by saturating smell across three layered fragrances ("rich odour of roses", "heavy scent of the lilac", "more delicate perfume of the pink-flowering thorn"). The languorous cadence sets Aestheticist tone while the final noun ("thorn") plants a quiet omen inside beauty.',
    jaCraftAnalysis:
      '視覚偏重になりがちな情景描写を離れ、薔薇・ライラック・サンザシの3層の香りで冒頭を満たします。優雅な文末に置かれた "thorn"（棘）が、美の内側に潜む不吉さを静かに響かせます。',
  },
]

export const WRITING_VIDEO_REGISTRY = [
  // -------------------------------------------------------------------------
  // 5 Verified Expression Talks (from 02-research-art-of-expression.md Sec. 7)
  // -------------------------------------------------------------------------
  {
    id: 'vid-barrett',
    stream: 'expression',
    videoId: '0gks6ceq4eQ',
    title: "You aren't at the mercy of your emotions - your brain creates them",
    speaker: 'Lisa Feldman Barrett',
    channel: 'TED',
    totalDurationSec: 1109,
    startSec: 0,
    endSec: 1109,
    mappedLessons: ['04'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true)',
    teachingPurpose:
      'Explains how the brain constructs nuanced emotional concepts rather than triggering fixed coarse buckets, anchoring the science behind Emotional Granularity in expressive writing.',
    jaTeachingPurpose:
      '感情は固定された粗い反応ではなく脳が概念として構築するものであるという理論を紹介し、繊細な感情語を使い分ける「感情粒度」の科学的背景を学びます。',
    beforeWatching:
      'Jot down the last three times you wrote or said "stressed," "sad," or "weird." Ask yourself what exact bodily sensation and social situation actually sat underneath each word.',
    jaBeforeWatching:
      '最近「stressed / sad / weird」のような広い言葉で済ませた場面を3つ思い出し、その裏にあった具体的な身体感覚や状況をメモしてから視聴してください。',
    afterWatching:
      'Rewrite one flat sentence ("I felt really stressed and sad about moving") using one precise emotional concept (such as apprehensive, wistful, or unsettled) paired with one concrete physical detail.',
    jaAfterWatching:
      '大まかな感情表現の一文（例: "I felt really stressed and sad about moving"）を、より精密な感情語（apprehensive / wistful / unsettled など）と具体的な身体・場面の細部1つで書き直してみましょう。',
    verifiedChapters: [],
  },
  {
    id: 'vid-pinker',
    stream: 'expression',
    videoId: '3ZKTmsgqi0U',
    title: 'The Sense of Style',
    speaker: 'Steven Pinker',
    channel: 'Talks at Google',
    totalDurationSec: 4170,
    startSec: 551,
    endSec: 1451,
    mappedLessons: ['06', '09', '13'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true)',
    teachingPurpose:
      'Introduces Classic Style (writing as clear conversation between equals pointing at the world) and diagnoses bureaucratic pitfalls, metadiscourse clutter, and the Curse of Knowledge.',
    jaTeachingPurpose:
      '読み手を対等な知性として扱う「クラシック・スタイル」の姿勢と、専門的・官僚的な文章が陥りがちな冗長表現や「知識の呪い」を解く方法を学びます。',
    beforeWatching:
      'Read one paragraph you wrote recently and circle any opening throat-clearing ("It is important to note that...", "In my personal opinion...") or abstract "zombie nouns."',
    jaBeforeWatching:
      '自分の書いた段落を1つ用意し、前置き表現（"It is important to note that..." など）や抽象的な名詞化表現に丸をつけてから視聴してください。',
    afterWatching:
      'Revise that paragraph as if speaking directly across a cafe table to a curious peer: cut metadiscourse clutter and replace at least two abstract nouns with visible actors and concrete verbs.',
    jaAfterWatching:
      '好奇心のある友人にカフェの向かいから語りかけるつもりでその段落を推敲し、前置き表現を削って少なくとも2つの抽象名詞を具体的な主語と動詞へ書き換えてみましょう。',
    verifiedChapters: [
      { sec: 551, label: 'The model of classic style' },
      { sec: 832, label: 'Pitfalls in professional prose' },
      { sec: 1451, label: 'Syntax and the passive voice' },
      { sec: 1934, label: 'Overcoming the curse of knowledge' },
    ],
  },
  {
    id: 'vid-lamott',
    stream: 'expression',
    videoId: 'X41iulkRqZU',
    title: '12 truths I learned from life and writing',
    speaker: 'Anne Lamott',
    channel: 'TED',
    totalDurationSec: 954,
    startSec: 143,
    endSec: 498,
    mappedLessons: ['10', '11', '14'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true)',
    teachingPurpose:
      'Explores honest paradox, warmth, self-deprecating candor, and separating uninhibited rough drafting from compassionate revision so perfectionism never suffocates voice.',
    jaTeachingPurpose:
      '人生の逆説を率直に抱える姿勢や温かなユーモア、そして完璧主義に押し潰されずに荒削りな初稿から自分の声を守り抜く推敲の心得を学びます。',
    beforeWatching:
      'Notice where your inner editor interrupts you mid-sentence when you try to write personally. Write down one uncomfortable truth or contradiction you usually smooth over.',
    jaBeforeWatching:
      '個人的な文章を書くとき、文の途中で内なる検閲官が口を挟む瞬間を思い出し、普段は丸く収めてしまいがちな矛盾や本音を1つメモしてみてください。',
    afterWatching:
      'Give yourself a five-minute unedited discovery sprint about that contradiction without deleting a single line, then underline two honest phrases you want to protect during revision.',
    jaAfterWatching:
      'その矛盾をテーマに5分間、一切消さずに荒削りな初稿を書き切り、推敲のときにも絶対に削らず守りたい率直な表現を2か所選んでみましょう。',
    verifiedChapters: [
      { sec: 143, label: 'Truth is a paradox' },
      { sec: 408, label: 'Writing' },
      { sec: 498, label: 'Publication' },
    ],
  },
  {
    id: 'vid-clark',
    stream: 'expression',
    videoId: 'AEo5-W0H2-c',
    title: 'Finding Your Voice: 50 Essential Strategies for Great Writing',
    speaker: 'Roy Peter Clark',
    channel: 'National Press Club Live',
    totalDurationSec: 5885,
    startSec: 2029,
    endSec: 2840,
    mappedLessons: ['01', '07', '08', '13'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true)',
    teachingPurpose:
      'Demonstrates the Theory of Emphasis (placing the strongest words at the end of a sentence and the second strongest at the beginning), juxtaposition, pacing, and clarity editing.',
    jaTeachingPurpose:
      '最も響かせたい語を文末に、次に強い語を文頭に置く「強調の理論」や、並列・ペース配分・明快さを高める実践的な推敲ツールを具体的に学びます。',
    beforeWatching:
      'Look at the final three words of five consecutive sentences in your latest draft. Do they end on vivid, decisive words, or trail off with weak qualifiers like "in many ways"?',
    jaBeforeWatching:
      '最近書いた文章から連続する5文を選び、それぞれの文末3語を確認してください。印象的な語で締まっているか、曖昧な修飾語で尻すぼみになっていないか見てみましょう。',
    afterWatching:
      'Re-order three sentences from your draft so each one places its sharpest image, insight, or turn squarely at the final stress position without adding extra words.',
    jaAfterWatching:
      '自分の下書きから3文を選び、余分な語を足さずに語順だけを整えて、最も伝えたいイメージや気づきが文末の強調位置に収まるよう磨いてみましょう。',
    verifiedChapters: [
      { sec: 1100, label: 'Juxtaposition in writing' },
      { sec: 2029, label: 'Theory of emphasis' },
      { sec: 2350, label: 'Emphatic word order in action' },
      { sec: 2840, label: 'Front-loading and pacing' },
      { sec: 4148, label: 'Editing for clarity' },
    ],
  },
  {
    id: 'vid-klinkenborg',
    stream: 'expression',
    videoId: 'SLgOcWvA1Uk',
    title: '18 Several Short Sentences About Writing',
    speaker: 'Verlyn Klinkenborg',
    channel: 'Daniel Scrivner',
    totalDurationSec: 4275,
    startSec: 2681,
    endSec: 3321,
    mappedLessons: ['02', '07', '13', '14'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true)',
    teachingPurpose:
      'Teaches prose rhythm, reading aloud as the ultimate ear test, self-authorization (trusting what you genuinely notice), and dismantling institutional habits and cliches.',
    jaTeachingPurpose:
      '文のリズム、声に出して読む耳の検証、自分の観察を信じる「自己承認（self-authorization）」、そして定型句や型にはまった文体から自由になる実践を学びます。',
    beforeWatching:
      'Read one paragraph of your own writing aloud at natural conversational speed and note the exact moment your breath stumbles or your voice flattens out.',
    jaBeforeWatching:
      '自分の文章の一段落を自然な速さで声に出して読み、息が詰まった箇所や声が平板になった箇所に印をつけてから視聴してください。',
    afterWatching:
      'Break two overworked sentences into crisp short sentences, cut any mechanical transition words between them, and read the revised lines aloud to verify that your own noticing carries the rhythm.',
    jaAfterWatching:
      '詰め込みすぎた2文を短い文へほどき、あいだの機械的な接続語を削ったうえで、もう一度声に出して自分の観察そのものがリズムを運ぶか確かめてみましょう。',
    verifiedChapters: [
      { sec: 1610, label: 'The sentence structure' },
      { sec: 2086, label: 'Academic prose' },
      { sec: 2681, label: 'Rhythm' },
      { sec: 2867, label: 'Read aloud' },
      { sec: 2925, label: 'Self authorization' },
      { sec: 3321, label: 'Cliches' },
    ],
  },

  // -------------------------------------------------------------------------
  // 12 Verified Creative Writing Talks (from 03-research-creative-writing-craft-and-lit.md Sec. 4)
  // -------------------------------------------------------------------------
  {
    id: 'vid-sanderson-plot',
    stream: 'creative',
    videoId: 'ihd76ijy9LU',
    title: "Promise, Progress, Payoff - Plot Theory: Brandon Sanderson's Writing Lecture #2 (2025)",
    speaker: 'Brandon Sanderson',
    channel: 'Brandon Sanderson',
    totalDurationSec: 4565,
    startSec: 1157,
    endSec: 2060,
    mappedLessons: ['01', '03', '09', '11', '16'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Introduces the foundational reader-contract model of plotting: how opening tone promises and plot promises create narrative expectations that must be tracked via visible progress and satisfied in earned payoffs.',
    jaTeachingPurpose:
      '冒頭の「トーンの約束」と「プロットの約束」が読者の期待を形づくり、目に見える前進を経て納得のいく回収（ペイオフ）へ至るプロット設計の基本構造を学びます。',
    beforeWatching:
      'Pull up the opening paragraph of a story you are drafting (or a favorite novel). Note down what genre, emotional mood, and central question you think those first 150 words promise the reader.',
    jaBeforeWatching:
      '自分の書きかけの物語（または好きな小説）の冒頭段落を見返し、最初の150語が読者にどんなジャンル・情緒・中心的な問いを約束しているか書き出してみてください。',
    afterWatching:
      "Audit your draft's first page against Sanderson's Tone Promise and Plot Promise criteria. Write down one explicit promise your opening makes and verify whether your planned climax actually pays off that exact promise.",
    jaAfterWatching:
      '冒頭ページを「トーンの約束」と「プロットの約束」に照らして点検し、冒頭で立てた約束をクライマックスが本当に回収できているか確認してみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Introduction' },
      { sec: 15, label: 'Plot components' },
      { sec: 133, label: 'Plot vs little plot' },
      { sec: 265, label: 'Purpose of plot' },
      { sec: 427, label: 'Archetypes and structure' },
      { sec: 556, label: 'Pantser vs outliner' },
      { sec: 724, label: 'Cultural differences' },
      { sec: 817, label: 'Writing process' },
      { sec: 1157, label: 'Making promises' },
      { sec: 1506, label: 'Tone promises' },
      { sec: 1800, label: 'Plot promises' },
      { sec: 2060, label: 'Structure and subplots' },
      { sec: 2658, label: 'Progress and pacing' },
      { sec: 3113, label: 'Subplots and focus' },
      { sec: 3851, label: 'Twists and escalation' },
      { sec: 4200, label: 'Payoff examples' },
    ],
  },
  {
    id: 'vid-sanderson-struct',
    stream: 'creative',
    videoId: 'SyuJI8xU0gc',
    title: "Story Structures - Plot Theory: Brandon Sanderson's Writing Lecture #3 (2025)",
    speaker: 'Brandon Sanderson',
    channel: 'Brandon Sanderson',
    totalDurationSec: 4596,
    startSec: 1823,
    endSec: 3274,
    mappedLessons: ['07', '18'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Moves learners beyond abstract plot charts into scene-level causal momentum using the "Yes, but..." / "No, and furthermore..." Try-Fail Cycle so middle acts escalate organically rather than meandering.',
    jaTeachingPurpose:
      '抽象的な構成図を超え、「Yes, but... / No, and furthermore...」の試行錯誤サイクルによって中盤の場面を因果的に加速させる技術を学びます。',
    beforeWatching:
      'Recall a middle section of a story or novel (yours or a published book) that felt flat or repetitive. Ask: were the protagonist\'s setbacks genuinely altering the situation, or just delaying the ending?',
    jaBeforeWatching:
      '中盤が平坦に感じられた物語を1つ思い出し、主人公の挫折が本当に状況を変化させていたのか、単に結末を先延ばししていただけだったのか考えてみてください。',
    afterWatching:
      'Map three consecutive attempts by your protagonist to solve their main problem, labeling each outcome strictly as "Yes, but..." or "No, and furthermore..." so every attempt raises irreversible stakes.',
    jaAfterWatching:
      '主人公が中心課題に挑む連続3回の試みを書き出し、それぞれの結果を必ず「Yes, but...」または「No, and furthermore...」で分類して不可逆な高まりを設計しましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Opening Class' },
      { sec: 155, label: 'A Reminder on Plot' },
      { sec: 378, label: 'The Story Circle' },
      { sec: 841, label: "The Hero's Journey" },
      { sec: 1823, label: 'Yes, But, No, And' },
      { sec: 2160, label: 'Try/Fail Cycle' },
      { sec: 3274, label: '3 Act Story' },
      { sec: 4356, label: 'Structure Model' },
    ],
  },
  {
    id: 'vid-sanderson-char',
    stream: 'creative',
    videoId: 'G-6z7JqvDoE',
    title: "Creating Proactive, Relatable, and Capable Characters: Brandon Sanderson's Writing Lecture #5 (2025)",
    speaker: 'Brandon Sanderson',
    channel: 'Brandon Sanderson',
    totalDurationSec: 4209,
    startSec: 180,
    endSec: 1684,
    mappedLessons: ['04', '05'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Equips writers with Sanderson\'s actionable 3-slider character diagnostic (Proactivity, Relatability/Likability, Capability), explaining why even prickly or morally flawed characters grip readers when their agency or competence is dialed high.',
    jaTeachingPurpose:
      '「主体性（Proactivity）・共感性（Relatability）・能力（Capability）」の3スライダー診断を用い、欠点のある人物でも読者を強く惹きつけるキャラクター設計法を学びます。',
    beforeWatching:
      'Score your current protagonist from 1 to 10 on three traits: How actively do they drive events? How likable/relatable are they? How skilled are they at something concrete?',
    jaBeforeWatching:
      '自分の主人公について「出来事を自ら動かす力」「共感しやすさ」「具体的な技能」の3項目を1〜10点で仮評価してから視聴してください。',
    afterWatching:
      'Identify which slider is lowest for your protagonist and draft one 200-word scene that deliberately turns up Proactivity (making a difficult choice under pressure rather than waiting for plot rescue).',
    jaAfterWatching:
      '主人公の最も低いスライダーを特定し、展開の助けを待つのではなくプレッシャーの中で難しい選択を下す「主体性」を前面に出した200語の場面を書いてみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Introduction' },
      { sec: 26, label: 'Class Start' },
      { sec: 180, label: 'Writing Compelling Characters' },
      { sec: 636, label: 'Proactivity' },
      { sec: 1684, label: 'Questions on Proactivity' },
      { sec: 2245, label: 'Relatability' },
      { sec: 3783, label: 'Capability' },
    ],
  },
  {
    id: 'vid-sanderson-world',
    stream: 'creative',
    videoId: 'mGgGBZutVVg',
    title: "The Tools to Make Your Worlds Better - Brandon Sanderson's Writing Lecture #8 (2025)",
    speaker: 'Brandon Sanderson',
    channel: 'Brandon Sanderson',
    totalDurationSec: 4552,
    startSec: 1230,
    endSec: 3257,
    mappedLessons: ['08', '12', '18'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Prevents endless lore-dumping ("Worldbuilder\'s Disease") by teaching the Iceberg Principle and how to anchor abstract societal rules in concrete sensory moments on the page.',
    jaTeachingPurpose:
      '設定説明の詰め込みすぎ（世界構築病）を防ぎ、氷山の原則と抽象のピラミッドを使って世界のルールを具体的な五感描写に落とし込む手法を学びます。',
    beforeWatching:
      'Look at a worldbuilding or setting passage you wrote recently. Underline every sentence that explains history or mechanics instead of showing a character interacting physically with the environment.',
    jaBeforeWatching:
      '最近書いた舞台描写を見返し、人物が環境と触れ合う姿ではなく歴史や仕組みの説明になっている文に下線を引いてみてください。',
    afterWatching:
      'Cut 70% of your explicit lore exposition from that passage and replace it with two concrete, low-level sensory details from the bottom of the Pyramid of Abstraction that imply the larger world beneath the surface.',
    jaAfterWatching:
      'その場面の直接的な設定説明を7割ほど削り、代わりに世界の背景をほのめかす具体的な五感の細部を2つ差し込んで書き直してみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Class Updates' },
      { sec: 90, label: 'Making world building a highlight' },
      { sec: 671, label: 'The 3 Portions of Worldbuilding' },
      { sec: 1230, label: 'Worldbuilders Disease' },
      { sec: 1581, label: 'The Iceberg' },
      { sec: 2034, label: 'The Pyramid of Abstraction' },
      { sec: 3257, label: 'Viewpoints and Tense' },
    ],
  },
  {
    id: 'vid-sanderson-pub',
    stream: 'creative',
    videoId: 'Kr6YkWCXqCU',
    title: "What Publishing Does For You - Brandon Sanderson's Writing Lecture #11 (2025)",
    speaker: 'Brandon Sanderson',
    channel: 'Brandon Sanderson',
    totalDurationSec: 4439,
    startSec: 285,
    endSec: 1738,
    mappedLessons: ['20'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Demystifies literary agents, contingency commission structures, publishing contracts, and pitching etiquette so debut writers navigate traditional vs. independent careers without falling prey to scams.',
    jaTeachingPurpose:
      '文芸エージェントの役割、成果報酬の仕組み、出版契約、ピッチの基本を解き明かし、商業出版と個人出版を詐欺被害なく見極める実務知識を学びます。',
    beforeWatching:
      'List three assumptions you currently hold about how books get acquired, how literary agents get paid, and what a traditional publisher actually provides versus an indie route.',
    jaBeforeWatching:
      '書籍の採用プロセス、エージェントへの報酬の仕組み、商業出版と個人出版の違いについて、今の自分が持っている前提を3つ書き出してから視聴してください。',
    afterWatching:
      "Write a 5-point personal Publishing Readiness Checklist specifying which pathway (traditional, small press, or self-published) aligns with your project's genre, goals, and appetite for business management, plus three Writer Beware red flags to screen against.",
    jaAfterWatching:
      '自分の作品のジャンルや目標に合う出版経路（商業・小規模出版・自費/インディ）を整理し、注意すべき危険サイン3点を含む5項目のチェックリストを作成してみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Intro' },
      { sec: 36, label: 'A Little More Publishing History' },
      { sec: 285, label: 'Agents and What They Do' },
      { sec: 1738, label: 'Questions on Agents' },
      { sec: 2391, label: 'Publishing Contracts' },
      { sec: 2814, label: 'Pitching Your Novel' },
      { sec: 3298, label: 'Questions on Pitching' },
      { sec: 4038, label: 'Conferences and Conventions' },
    ],
  },
  {
    id: 'vid-kowal-short',
    stream: 'creative',
    videoId: 'blehVIDyuXk',
    title: 'Lecture #7: Short Stories - With Special Guest Instructor Mary Robinette Kowal',
    speaker: 'Mary Robinette Kowal (hosted by Brandon Sanderson at BYU)',
    channel: 'Brandon Sanderson',
    totalDurationSec: 2680,
    startSec: 178,
    endSec: 1429,
    mappedLessons: ['01', '11', '15'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Teaches the single clearest practical framework for controlling short-story scope and structural symmetry: nested M.I.C.E. brackets (Milieu, Inquiry, Character, Event) paired with word-count "story budget" discipline.',
    jaTeachingPurpose:
      '短編小説の規模と対称的な回収を制御する実践フレームワーク「入れ子型M.I.C.E.構造（環境・問い・人物・出来事）」と語数予算の考え方を学びます。',
    beforeWatching:
      'Think of a short story idea that kept ballooning past your target word count. Count how many POV characters, settings, and major questions it tried to juggle simultaneously.',
    jaBeforeWatching:
      '予定の語数を超えて膨らみすぎた短編のアイデアを思い出し、視点人物・舞台・大きな問いをいくつ同時に抱えていたか数えてみてください。',
    afterWatching:
      'Draw nested M.I.C.E. opening and closing tags (<M> <C> ... </C> </M>) for a 1,500-word short story, ensuring the first promise opened is the final promise closed.',
    jaAfterWatching:
      '1,500語の短編を想定し、最初に開いた要素を最後に閉じる入れ子構造（例: <M> <C> ... </C> </M>）で物語の枠組みを設計してみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Short story fundamentals' },
      { sec: 178, label: 'The mice quotient theory' },
      { sec: 473, label: 'Structuring nested stories' },
      { sec: 683, label: 'Crafting the opening hook' },
      { sec: 794, label: 'Sensory and genre details' },
      { sec: 1031, label: 'Managing story budget' },
      { sec: 1429, label: 'The try-fail cycle' },
      { sec: 1807, label: 'Resolving the middle' },
      { sec: 2036, label: 'Writing satisfying endings' },
      { sec: 2285, label: 'Application and QA' },
    ],
  },
  {
    id: 'vid-vonnegut-shapes',
    stream: 'creative',
    videoId: 'oP3c1h8v2ZQ',
    title: 'Kurt Vonnegut on the Shapes of Stories',
    speaker: 'Kurt Vonnegut',
    channel: 'David Comberg',
    totalDurationSec: 276,
    startSec: 0,
    endSec: 276,
    mappedLessons: ['01', '07'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Visually illustrates emotional trajectory on a Good Fortune / Ill Fortune vs. Beginning / End axis ("Man in Hole," "Boy Gets Girl," "Cinderella") while reminding writers that emotional movement - not rigid formulas - defines story shape.',
    jaTeachingPurpose:
      '幸運と不運の軸で物語の感情曲線を描き出し、硬直した公式ではなく感情のうねりこそが物語の「かたち」を生むことをユーモアたっぷりに示します。',
    beforeWatching:
      'Draw a quick blank X-Y graph (X = Beginning to End; Y = Ill Fortune to Good Fortune) and sketch what you think the emotional curve of your favorite story looks like.',
    jaBeforeWatching:
      '横軸を始まりから終わり、縦軸を不運から幸運とした簡単なグラフを描き、自分の好きな物語の感情曲線を予想して描いてみてください。',
    afterWatching:
      'Graph the emotional arc of your current work-in-progress alongside one alternative curve (for instance, comparing Vonnegut\'s "Man in Hole" with a flat/ambiguous Chekhovian curve or Hamlet-style uncertainty) and evaluate whether your turns actually register emotionally.',
    jaAfterWatching:
      '執筆中の作品の感情曲線と、対照的な別の曲線（例: 穴に落ちて這い上がる型 vs チェーホフ的な曖昧な余韻型）を並べて描き、転換点が感情として伝わるか点検してみましょう。',
    verifiedChapters: [],
  },
  {
    id: 'vid-saunders-short',
    stream: 'creative',
    videoId: 'r5gHaWsApDI',
    title: 'George Saunders on His New Book: A Swim in a Pond in the Rain',
    speaker: 'George Saunders',
    channel: 'The National Arts Club',
    totalDurationSec: 3477,
    startSec: 2139,
    endSec: 2472,
    mappedLessons: ['06', '13', '15', '19'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Articulates the heart of literary craft: how sentence-to-sentence causality, escalation, and iterative intuitive revision generate meaning without mechanical outlining.',
    jaTeachingPurpose:
      '文から文への因果関係、緊張の高まり、そして直感的な微調整を繰り返す推敲によって、機械的な設計図なしに物語の意味が立ち上がる仕組みを語ります。',
    beforeWatching:
      'Take one page of your own draft and read consecutive sentences asking: does Sentence B happen because of Sentence A, or merely after Sentence A?',
    jaBeforeWatching:
      '自分の下書き1ページを読み返し、次の文が前の文の「結果（だから）」になっているか、単に「その後（そして）」と並んでいるだけか確かめてみてください。',
    afterWatching:
      'Perform a 15-minute Saunders "micro-intuition" pass on that page: make at least ten small cuts, substitutions, or causal link tightenings purely by noticing where your own attention slightly dips.',
    jaAfterWatching:
      'その1ページに対して15分間、自分の注意力がふっと途切れる箇所を手がかりに、小さな削除・言い換え・因果の引き締めを10か所以上試してみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Introduction' },
      { sec: 154, label: 'Teaching Philosophy' },
      { sec: 323, label: "The Educator's Role" },
      { sec: 444, label: 'Impact on Craft' },
      { sec: 642, label: 'Finding a Voice' },
      { sec: 867, label: 'Career Journey' },
      { sec: 1016, label: 'The Russian Writers' },
      { sec: 1225, label: 'Moral Function of Art' },
      { sec: 1366, label: 'The Revision Process' },
      { sec: 1528, label: 'Favorite Russian Authors' },
      { sec: 1726, label: 'Translating Literature' },
      { sec: 1901, label: 'Accretion of Knowledge' },
      { sec: 2139, label: 'Laws of Short Fiction' },
      { sec: 2320, label: 'Causality and Revision' },
      { sec: 2472, label: 'Q&A: Russian Literature' },
      { sec: 2611, label: "Q&A: Writer's Block" },
      { sec: 2860, label: 'Q&A: Artistic Voice' },
      { sec: 3060, label: 'Q&A: Future Projects' },
      { sec: 3163, label: 'Closing Remarks' },
    ],
  },
  {
    id: 'vid-leguin-craft',
    stream: 'creative',
    videoId: 'M73cyc9lhhI',
    title: 'Exploring Creativity with Ursula K. Le Guin',
    speaker: 'Ursula K. Le Guin',
    channel: 'CreativeOutletPortland.org',
    totalDurationSec: 1703,
    startSec: 351,
    endSec: 1018,
    mappedLessons: ['03', '13', '16'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Models anti-snobbery across literary and genre writing, disciplined daily work habits, transforming lived experience through imagination, and preserving creative playfulness during serious craft labor.',
    jaTeachingPurpose:
      '純文学とジャンル小説の垣根を越える姿勢、日々の執筆習慣、実体験を想像力で変容させる力、そして真剣な創作の中に「遊び心」を保つ大切さを学びます。',
    beforeWatching:
      'Reflect honestly on whether you feel pressure to sound "serious" or stay inside a rigid literary/genre box when you sit down to draft.',
    jaBeforeWatching:
      '机に向かうとき、「立派に書かなければ」「決まったジャンルの枠に収めなければ」という力みがないか、率直に振り返ってみてください。',
    afterWatching:
      'Write a 200-word playful experiment transforming one mundane memory from your own week into a brief speculative or fabulist scene without worrying about commercial marketability.',
    jaAfterWatching:
      '今週のありふれた記憶を1つ選び、商業的な枠を気にせず、ちょっとした幻想や寓話の場面へと遊び心いっぱいに変容させた200語の実験作を書いてみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Introduction' },
      { sec: 204, label: 'What keeps a person creative' },
      { sec: 274, label: 'Deciding to be a writer' },
      { sec: 351, label: 'Being in a genre' },
      { sec: 493, label: 'How do you work' },
      { sec: 722, label: 'How do you take your experience' },
      { sec: 849, label: 'Being a woman' },
      { sec: 933, label: 'Playfulness' },
      { sec: 1018, label: 'Womens Writing' },
      { sec: 1078, label: 'Women Writers' },
      { sec: 1170, label: 'Children' },
      { sec: 1228, label: 'Recent books' },
      { sec: 1308, label: 'PostHolocaust books' },
      { sec: 1435, label: 'Dancing books' },
      { sec: 1551, label: 'Outro' },
    ],
  },
  {
    id: 'vid-stanton-story',
    stream: 'creative',
    videoId: 'KxDwieKpawg',
    title: 'The clues to a great story | Andrew Stanton | TED',
    speaker: 'Andrew Stanton (Pixar writer-director: WALL-E, Finding Nemo, Toy Story)',
    channel: 'TED',
    totalDurationSec: 1157,
    startSec: 177,
    endSec: 918,
    mappedLessons: ['02', '04', '10'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Distills high-craft storytelling principles into memorable operational heuristics: "Make me care," the Unifying Theory of 2 + 2 (let readers assemble the 4 themselves instead of spoon-feeding exposition), loving flawed protagonists, and treating rules as guidelines.',
    jaTeachingPurpose:
      '「読者に気にかけさせる」「答えの4ではなく2+2を渡す」「欠点ある主人公を愛する」「ルールは絶対ではなく指針」といった物語創作の核心を明快に学びます。',
    beforeWatching:
      'Find one paragraph in your draft where you explicitly explain why a character is sad, angry, or suspicious (giving the reader "4" directly).',
    jaBeforeWatching:
      '自分の下書きの中から、登場人物が悲しい・怒っている・疑っている理由をそのまま説明してしまっている（「4」を直接渡している）段落を1つ探してみてください。',
    afterWatching:
      'Apply Stanton\'s "2 + 2" principle: delete the explicit explanation and replace it with two concrete behavioral or sensory clues ("2" and "2") that force the reader to deduce the emotion actively.',
    jaAfterWatching:
      'スタントンの「2 + 2」原則を実践し、直接的な感情説明を消して、読者が自ら気持ちを察せる具体的な行動や感覚の手がかり2つに置き換えてみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'The importance of storytelling' },
      { sec: 86, label: 'Connecting through narratives' },
      { sec: 177, label: 'Beginning with a promise' },
      { sec: 315, label: 'Engaging the audience' },
      { sec: 438, label: 'Characters with purpose' },
      { sec: 516, label: 'Fundamental story elements' },
      { sec: 645, label: 'Guidelines, not hard rules' },
      { sec: 749, label: 'Liking flawed characters' },
      { sec: 819, label: 'The power of theme' },
      { sec: 918, label: 'Invoking wonder and meaning' },
      { sec: 1029, label: 'Drawing from personal truth' },
    ],
  },
  {
    id: 'vid-hopkinson-desc',
    stream: 'creative',
    videoId: 'RSoRzTtwgP4',
    title: 'How to write descriptively - Nalo Hopkinson',
    speaker: 'Nalo Hopkinson (SFWA Grand Master novelist)',
    channel: 'TED-Ed',
    totalDurationSec: 282,
    startSec: 0,
    endSec: 282,
    mappedLessons: ['12', '14'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Provides a crisp, accessible demonstration of sensory immersion beyond visual cliches, showing how unexpected tactile, auditory, and olfactory details awaken the reader\'s embodied imagination.',
    jaTeachingPurpose:
      '視覚の定型表現を超え、触覚・聴覚・嗅覚の意外な細部によって読者の身体感覚を呼び覚ます描写のコツを短時間で学べます。',
    beforeWatching:
      'Write a quick 2-sentence description of a kitchen or train station from memory; circle every sensory detail and notice how many rely solely on sight.',
    jaBeforeWatching:
      '記憶を頼りに台所か駅を2文で描写し、感覚描写に丸をつけて視覚だけに頼っていないか確かめてから視聴してください。',
    afterWatching:
      'Rewrite that same space in 100 words using zero visual adjectives (only sound, smell, temperature, texture, and kinetic motion) while replacing every stock phrase with one fresh sensory image.',
    jaAfterWatching:
      '同じ空間を視覚の形容詞を一切使わずに（音・匂い・温度・質感・動きだけで）100語で書き直し、ありきたりな言い回しを新鮮な感覚イメージへ置き換えてみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'The purpose of fiction' },
      { sec: 28, label: 'Showing versus telling' },
      { sec: 78, label: 'Engaging reader senses' },
      { sec: 133, label: 'Using metaphors and imagery' },
      { sec: 208, label: 'Avoiding cliches' },
    ],
  },
  {
    id: 'vid-hirshfield-metaphor',
    stream: 'creative',
    videoId: 'A0edKgL9EgM',
    title: 'The art of the metaphor - Jane Hirshfield',
    speaker: 'Jane Hirshfield (acclaimed poet and essayist)',
    channel: 'TED-Ed',
    totalDurationSec: 338,
    startSec: 0,
    endSec: 338,
    mappedLessons: ['14', '17'],
    verificationStatus: 'Live-verified via YouTube oEmbed (200) and ytInitialPlayerResponse (playableInEmbed=true, EN captions)',
    teachingPurpose:
      'Clarifies the cognitive mechanics of metaphor vs. simile, extended metaphors, and why figurative surprise unlocks emotional precision in both poetry and literary prose.',
    jaTeachingPurpose:
      '直喩と隠喩の違い、持続する隠喩の働き、そして意外な結びつきが詩や散文に深い感情的精密さをもたらす仕組みを明快に学びます。',
    beforeWatching:
      'Name an abstract feeling (grief, envy, relief, dread) and write the first comparison that pops into your head; set it aside as your "first-draft cliche."',
    jaBeforeWatching:
      '抽象的な感情を1つ選び（悲嘆・羨望・安堵・恐れなど）、最初に浮かんだたとえを書き留めたうえで「初稿の定型句」として脇に置いてみてください。',
    afterWatching:
      'Push past that default comparison to craft a 4-line extended metaphor (in prose or verse) pairing that same emotion with an unexpected physical craft, weather phenomenon, or mechanical object.',
    jaAfterWatching:
      '最初の定型表現を乗り越え、同じ感情を意外な手仕事・気象現象・道具に結びつけた4行の持続的な隠喩（散文または詩）を作ってみましょう。',
    verifiedChapters: [
      { sec: 0, label: 'Introduction to Metaphor' },
      { sec: 30, label: 'Sensory and Precise Language' },
      { sec: 54, label: 'The Nature of Imagery' },
      { sec: 80, label: 'Paradox of Metaphor' },
      { sec: 111, label: 'Similes vs. Metaphors' },
      { sec: 145, label: 'Metaphor in Different Forms' },
      { sec: 180, label: 'Metaphors in Poetry' },
      { sec: 222, label: 'Extended Metaphors' },
      { sec: 270, label: 'The Power of Imagery' },
    ],
  },
]

const ALL_EXCERPTS_BY_ID = new Map([
  ...EXPRESSION_LITERARY_EXCERPTS.map((item) => [item.id, item]),
  ...CREATIVE_LITERARY_EXCERPTS.map((item) => [item.id, item]),
])

const VIDEOS_BY_ID = new Map(WRITING_VIDEO_REGISTRY.map((item) => [item.id, item]))
const VIDEOS_BY_YT_ID = new Map(WRITING_VIDEO_REGISTRY.map((item) => [item.videoId, item]))

export function getLiteraryExcerpt(id) {
  if (typeof id !== 'string') return null
  return ALL_EXCERPTS_BY_ID.get(id) || null
}

export function getWritingVideo(id) {
  if (typeof id !== 'string') return null
  return VIDEOS_BY_ID.get(id) || VIDEOS_BY_YT_ID.get(id) || null
}

export function formatTimestamp(sec) {
  const safe = Math.max(0, Math.floor(Number(sec) || 0))
  const hours = Math.floor(safe / 3600)
  const mins = Math.floor((safe % 3600) / 60)
  const secs = safe % 60
  if (hours > 0) {
    return `${hours}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export function buildYouTubeEmbedUrl(seg, opts = {}) {
  if (!seg || !seg.videoId) return ''
  const start = Math.max(0, Math.floor(Number(opts.startSec ?? seg.startSec ?? 0)))
  const rawEnd = opts.endSec ?? seg.endSec
  const params = new URLSearchParams({
    start: String(start),
    cc_load_policy: '1',
    rel: '0',
    modestbranding: '1',
  })
  if (Number.isFinite(Number(rawEnd)) && Number(rawEnd) > start) {
    params.set('end', String(Math.floor(Number(rawEnd))))
  }
  if (opts.autoplay) {
    params.set('autoplay', '1')
  }
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(seg.videoId)}?${params.toString()}`
}

export function buildYouTubeWatchUrl(seg, startSec) {
  if (!seg || !seg.videoId) return ''
  const t = Math.max(0, Math.floor(Number(startSec ?? seg.startSec ?? 0)))
  const base = `https://www.youtube.com/watch?v=${encodeURIComponent(seg.videoId)}`
  return t > 0 ? `${base}&t=${t}s` : base
}
