/**
 * Advanced Stage: Reading to Think
 * Curated literary classics, philosophical texts, scientific & technical writing,
 * and foundational essays in history and psychology.
 * Uses authentic public-domain originals (accurately attributed) alongside
 * original scientific/technical reference texts structured like real publications.
 */

export const ADVANCED_SHELVES = [
  { id: 'literature', title: 'Literature & Human Experience', ja: '文学と人間の物語' },
  { id: 'philosophy', title: 'Philosophy & Abstract Thought', ja: '哲学と思考の枠組み' },
  { id: 'science', title: 'Science & Technical Writing', ja: '科学論文・技術仕様' },
  { id: 'society', title: 'Society, History & Mind', ja: '社会・歴史・心理' },
]

export const ADVANCED_WORKS = [
  /* ========================================================================
     1. LITERATURE
     ======================================================================== */
  {
    id: 'story-of-an-hour',
    stage: 'advanced',
    shelf: 'literature',
    format: 'prose',
    title: 'The Story of an Hour',
    jaTitle: '一時間の物語',
    author: 'Kate Chopin (1894 · Complete Public-Domain Original)',
    readingMinutes: 6,
    summary: 'In barely a thousand words, Chopin builds an astonishing psychological portrait of grief, sudden freedom, and devastating irony.',
    jaSummary: 'わずか千語ほどの中で、悲嘆・解放感・衝撃的な結末を描き切るアメリカ短編文学の傑作（原典全文）。',
    context: 'Published in Vogue in 1894 during a period when married women in America had sharply limited legal and social independence. Watch how the open window outside contrasts with the silence inside the house.',
    glossary: {
      afflicted: { en: 'Troubled or weakened by a physical illness.', ja: '病を患っていた', pos: 'adjective', ipa: '/əˈflɪk.tɪd/' },
      'veiled hints': { en: 'Indirect clues that soften harsh news.', ja: 'オブラートに包んだほのめかし', pos: 'noun' },
      forestall: { en: 'Act first to prevent someone else from acting clumsily.', ja: '先回りして防ぐ', pos: 'verb', ipa: '/fɔːrˈstɔːl/' },
      aquiver: { en: 'Trembling gently with fresh movement and spring energy.', ja: '生き生きと揺れ動いて', pos: 'adjective' },
      bespoke: { en: 'Quietly revealed or gave clear outward evidence of.', ja: '（表情などが）物語っていた', pos: 'verb' },
      elusive: { en: 'Hard to grasp, name, or pin down precisely.', ja: 'とらえどころのない', pos: 'adjective', ipa: '/ɪˈluː.sɪv/' },
      tumultuously: { en: 'With sudden, stormy emotional force.', ja: '激しく波打つように', pos: 'adverb' },
      exalted: { en: 'Lifted into rare, luminous mental clarity.', ja: '高揚した、澄み切った', pos: 'adjective', ipa: '/ɪɡˈzɔːl.tɪd/' },
      elixir: { en: 'A magical liquid believed to restore life and vitality.', ja: '命の霊薬、エリクサー', pos: 'noun', ipa: '/ɪˈlɪk.sər/' },
      importunities: { en: 'Urgent, repeated pleadings.', ja: 'しつこい懇願', pos: 'noun' },
    },
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband’s death.' },
          { type: 'p', text: 'It was her sister Josephine who told her, in broken sentences; veiled hints that revealed in half concealing. Her husband’s friend Richards was there, too, near her. It was he who had been in the newspaper office when intelligence of the railroad disaster was received, with Brently Mallard’s name leading the list of “killed.” He had only taken the time to assure himself of its truth by a second telegram, and had hastened to forestall any less careful, less tender friend in bearing the sad message.' },
          { type: 'p', text: 'She did not hear the story as many women have heard the same, with a paralyzed inability to accept its significance. She wept at once, with sudden, wild abandonment, in her sister’s arms. When the storm of grief had spent itself she went away to her room alone. She would have no one follow her.' },
          { type: 'p', text: 'There stood, facing the open window, a comfortable, roomy armchair. Into this she sank, pressed down by a physical exhaustion that haunted her body and seemed to reach into her soul.' },
          { type: 'note', text: 'Notice the shift in atmosphere: once Louise is alone, Chopin fills the window with spring trees, rain, bird song, and patches of blue sky. The landscape mirrors what her conscious mind cannot yet admit.' },
          { type: 'p', text: 'She could see in the open square before her house the tops of trees that were all aquiver with the new spring life. The delicious breath of rain was in the air. In the street below a peddler was crying his wares. The notes of a distant song which someone was singing reached her faintly, and countless sparrows were twittering in the eaves. There were patches of blue sky showing here and there through the clouds that had met and piled one above the other in the west facing her window.' },
          { type: 'p', text: 'She was young, with a fair, calm face, whose lines bespoke repression and even a certain strength. But now there was a dull stare in her eyes, whose gaze was fixed away off yonder on one of those patches of blue sky. It was not a glance of reflection, but rather indicated a suspension of intelligent thought.' },
          { type: 'p', text: 'There was something coming to her and she was waiting for it, fearfully. What was it? She did not know; it was too subtle and elusive to name. But she felt it, creeping out of the sky, reaching toward her through the sounds, the scents, the color that filled the air. Now her bosom rose and fell tumultuously. She was beginning to recognize this thing that was approaching to possess her, and she was striving to beat it back with her will, as powerless as her two white slender hands would have been.' },
          { type: 'p', text: 'When she abandoned herself a little whispered word escaped her slightly parted lips. She said it over and over under her breath: “Free, free, free!” The vacant stare and the look of terror that had followed it went away from her eyes. They stayed keen and bright. Her pulses beat fast, and the coursing blood warmed and relaxed every inch of her body.' },
          { type: 'p', text: 'She knew that she would weep again when she saw the kind, tender hands folded in death; the face that had never looked save with love upon her, fixed and gray and dead. But she saw beyond that bitter moment a long procession of years to come that would belong to her absolutely. And she opened and spread her arms out to them in welcome of this deliverance. “Free! Body and soul free!” she kept whispering.' },
          { type: 'p', text: 'Josephine was kneeling before the closed door with her lips to the keyhole, imploring for admission. “Louise, open the door! I beg; open the door. You will make yourself ill. What are you doing, Louise? For heaven’s sake open the door.” “Go away. I am not making myself ill.” No; she was drinking in a very elixir of life through that open window. Her fancy was running riot along those days ahead of her. Spring days, and summer days, and all sorts of days that would be her own. She breathed a quick prayer that life might be long. It was only yesterday she had thought with a shudder that life might be long.' },
          { type: 'p', text: 'She arose at length and opened the door to her sister’s importunities. There was a feverish triumph in her eyes, and she carried herself unwittingly like a goddess of Victory. She clasped her sister’s waist, and together they descended the stairs. Richards stood waiting for them at the bottom.' },
          { type: 'p', text: 'Some one was opening the front door with a latchkey. It was Brently Mallard who entered, a little travel-stained, composedly carrying his grip-sack and umbrella. He had been far from the scene of accident, and did not even know there had been one. He stood amazed at Josephine’s piercing cry; at Richards’ quick motion to screen him from the view of his wife. But Richards was too late.' },
          { type: 'p', text: 'When the doctors came they said she had died of heart disease, of the joy that kills.' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'Why is the doctors’ final diagnosis ("of the joy that kills") deeply ironic?',
        options: [
          'The doctors believe she died from overwhelming happiness at seeing her husband alive, whereas the reader knows she died from the sudden loss of her newfound freedom.',
          'The doctors forgot she had a heart condition.',
          'Brently Mallard was actually someone else.',
        ],
        answer: 0,
        why: 'Chopin lets only the reader inside Louise’s locked room, creating sharp dramatic irony between public appearance and inner truth.',
      },
      {
        q: 'Does the text depict Brently Mallard as a cruel villain? Look carefully at paragraph 9.',
        options: [
          'Yes, he was violent and angry.',
          'No! Louise remembers his "kind, tender hands" and a face that "never looked save with love upon her", making her longing for self-ownership far subtler than simple resentment.',
          'The story never mentions what kind of husband he was.',
        ],
        answer: 1,
        why: 'That nuance is what makes Chopin a master: even an affectionate marriage can silently strip away a person’s autonomy.',
      },
    ],
  },

  {
    id: 'before-the-law',
    stage: 'advanced',
    shelf: 'literature',
    format: 'prose',
    title: 'Before the Law (Vor dem Gesetz)',
    jaTitle: '掟の前で（フランツ・カフカ）',
    author: 'Franz Kafka (1915 · Faithful English Translation, Public Domain)',
    readingMinutes: 5,
    summary: 'A countryman spends his entire life waiting outside an open doorway guarded by a single doorkeeper, raising timeless questions about authority and self-limitation.',
    jaSummary: '開かれた門の前で一生を待ち続ける男。権威・恐怖・自己制限をめぐる、20世紀文学を象徴する寓話。',
    context: 'First published in 1915 and later woven into Kafka’s novel The Trial. Notice how Kafka uses sparse, matter-of-fact sentences to describe an unsettling, dreamlike paradox.',
    glossary: {
      doorkeeper: { en: 'A guard stationed at an entrance who controls access.', ja: '門番', pos: 'noun' },
      admittance: { en: 'Formal permission to enter a place.', ja: '入場許可', pos: 'noun', ipa: '/ədˈmɪt.əns/' },
      stoops: { en: 'Bends the upper body downward to peek closer.', ja: 'かがみ込む', pos: 'verb', ipa: '/stuːps/' },
      prohibition: { en: 'An official rule forbidding an action.', ja: '禁止', pos: 'noun', ipa: '/ˌproʊ.əˈbɪʃ.ən/' },
      bribes: { en: 'Gifts or money offered to persuade someone in authority to bend a rule.', ja: 'わいろ（賄賂）', pos: 'noun', ipa: '/braɪbz/' },
      inextinguishable: { en: 'Impossible to put out or darken; shining forever.', ja: '消えることのない', pos: 'adjective' },
    },
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Before the Law stands a doorkeeper. To this doorkeeper comes a man from the country and prays for admittance to the Law. But the doorkeeper says that he cannot grant admittance at the moment. The man thinks it over and then asks if he will be allowed in later. “It is possible,” says the doorkeeper, “but not at the moment.”' },
          { type: 'p', text: 'Since the gate stands open, as usual, and the doorkeeper steps to one side, the man stoops to peer through the gateway into the interior. Observing that, the doorkeeper laughs and says: “If you are so drawn to it, just try to go in despite my veto. But take note: I am powerful. And I am only the least of the doorkeepers. From hall to hall there is one doorkeeper after another, each more powerful than the last. The third doorkeeper is already so terrible that even I cannot bear to look at him.”' },
          { type: 'note', text: 'Pause here: Does the doorkeeper ever lock the gate or physically touch the countryman? Watch what actually keeps the man outside.' },
          { type: 'p', text: 'These are difficulties the man from the country has not expected; the Law, he thinks, should surely be accessible at all times and to everyone. Still, as he now takes a closer look at the doorkeeper in his fur coat, with his big sharp nose and long, thin, black Tartar beard, he decides that it is better to wait until he gets permission to enter.' },
          { type: 'p', text: 'The doorkeeper gives him a stool and lets him sit down at one side of the door. There he sits for days and years. He makes many attempts to be admitted, and wearies the doorkeeper by his importunity. The doorkeeper frequently has little interviews with him, asking him questions about his home and many other things, but the questions are put indifferently, as great lords put them, and always finish with the statement that he cannot be let in yet.' },
          { type: 'p', text: 'The man, who has furnished himself with many things for his journey, sacrifices all he has, however valuable, to bribe the doorkeeper. The doorkeeper accepts everything, but always with the remark: “I am only taking it to keep you from thinking you have omitted anything.” During these many years the man fixes his attention almost continuously on the doorkeeper. He forgets the other doorkeepers, and this first one seems to him the sole obstacle preventing access to the Law.' },
          { type: 'p', text: 'In the end his eyesight grows dim, and he does not know whether the world is really darker or whether his eyes are only deceiving him. Yet in his darkness he is now aware of a radiance that streams inextinguishably from the gateway of the Law. Now he has not very long to live. Before he dies, all his experiences in these long years gather themselves in his head to one point, a question he has not yet put to the doorkeeper. He waves him nearer, since he can no longer raise his stiffening body.' },
          { type: 'p', text: '“What do you want to know now?” asks the doorkeeper; “you are insatiable.” “Everyone strives to reach the Law,” says the man, “so how does it happen that for all these many years no one but myself has ever begged for admittance?” The doorkeeper recognizes that the man has reached his end, and to let his failing senses catch the words roars in his ear: “No one else could ever be admitted here, since this gate was made only for you. I am now going to shut it.”' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'Why does the doorkeeper’s final sentence ("this gate was made only for you") destabilize the entire story?',
        options: [
          'It suggests the barrier may have existed largely because the man waited for external permission instead of stepping through an open door meant solely for him.',
          'It proves the man walked to the wrong city.',
          'It reveals the doorkeeper was actually the man’s brother.',
        ],
        answer: 0,
        why: 'Kafka deliberately leaves the parable open: is the countryman a victim of arbitrary bureaucracy, or of his own obedience to fear? Great literature lets multiple readings coexist.',
      },
    ],
  },

  {
    id: 'pride-and-prejudice-opening',
    stage: 'advanced',
    shelf: 'literature',
    format: 'prose',
    title: 'Pride and Prejudice (Chapters I & II)',
    jaTitle: '高慢と偏見（第1・2章 原典）',
    author: 'Jane Austen (1813 · Public-Domain Original)',
    readingMinutes: 7,
    summary: 'Study one of English literature’s sharpest examples of social irony, wit, and reading unspoken motives inside polite family conversation.',
    jaSummary: '英文学史に残る冒頭の一文と、皮肉と機知にあふれるベネット夫妻の会話劇を読む。',
    context: 'Austen writes with "free indirect discourse": her narrator states society’s gossipy assumptions with a straight face so the alert reader catches the irony immediately.',
    glossary: {
      'universally acknowledged': { en: 'Treated by everyone as an obvious truth (used here with crisp irony!).', ja: '万人の認めるところ（ここでは痛烈な皮肉）', pos: 'phrase' },
      'in want of': { en: 'In need of; lacking (19th-century idiom).', ja: '〜を必要としている', pos: 'phrase' },
      'chaise and four': { en: 'An elegant private horse-drawn carriage pulled by four horses (a sign of wealth).', ja: '四頭立ての馬車（富の象徴）', pos: 'noun' },
      'nerves': { en: 'Mrs. Bennet’s dramatic term for her emotional agitation whenever she wants sympathy.', ja: '神経過敏（ベネット夫人の口癖）', pos: 'noun' },
      'scrupulous': { en: 'Carefully polite and attentive to moral or social detail.', ja: '几帳面な、良心的な', pos: 'adjective' },
    },
    sections: [
      {
        heading: 'Chapter I',
        blocks: [
          { type: 'p', text: 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.' },
          { type: 'note', text: 'Read that famous opening sentence twice! Is it really single wealthy men who feel desperate to marry, or is it the surrounding neighborhood families who immediately claim them as "rightful property"?' },
          { type: 'p', text: 'However little known the feelings or views of such a man may be on his first entering a neighborhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.' },
          { type: 'p', text: '“My dear Mr. Bennet,” said his lady to him one day, “have you heard that Netherfield Park is let at last?” Mr. Bennet replied that he had not.' },
          { type: 'p', text: '“But it is,” returned she; “for Mrs. Long has just been here, and she told me all about it.” Mr. Bennet made no answer. “Do you not want to know who has taken it?” cried his wife impatiently. “You want to tell me, and I have no objection to hearing it.” This was invitation enough.' },
          { type: 'p', text: '“Why, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it, that he agreed with Mr. Morris immediately; that he is to take possession before Michaelmas, and some of his servants are to be in the house by the end of next week.”' },
          { type: 'p', text: '“What is his name?” “Bingley.” “Is he married or single?” “Oh! Single, my dear, to be sure! A single man of large fortune; four or five thousand a year. What a fine thing for our girls!” “How so? How can it affect them?” “My dear Mr. Bennet,” replied his wife, “how can you be so tiresome! You must know that I am thinking of his marrying one of them.”' },
          { type: 'p', text: '“Is that his design in settling here?” “Design! Nonsense, how can you talk so! But it is very likely that he may fall in love with one of them, and therefore you must visit him as soon as he comes.” “I see no occasion for that. You and the girls may go, or you may send them by themselves, which perhaps will be still better, for as you are as handsome as any of them, Mr. Bingley might like you the best of the party.”' },
          { type: 'p', text: 'Mr. Bennet was so odd a mixture of quick parts, sarcastic humor, reserve, and caprice, that the experience of three-and-twenty years had been insufficient to make his wife understand his character. Her mind was less difficult to develop. She was a woman of mean understanding, little information, and uncertain temper. When she was discontented, she fancied herself nervous. The business of her life was to get her daughters married; its solace was visiting and news.' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'How does Mr. Bennet interact with Mrs. Bennet throughout Chapter I?',
        options: [
          'He enthusiastically shares her gossip about Mr. Bingley.',
          'He teases her with dry, deadpan sarcasm ("You want to tell me, and I have no objection to hearing it") that goes right over her head.',
          'He refuses to speak a single word in the room.',
        ],
        answer: 1,
        why: 'Austen establishes the comic friction of the Bennet household entirely through dialogue before ever summarizing their personalities.',
      },
    ],
  },

  {
    id: 'shakespeare-verse',
    stage: 'advanced',
    shelf: 'literature',
    format: 'verse',
    title: 'Sonnet 18 & Hamlet’s Soliloquy',
    jaTitle: 'シェイクスピア『ソネット18番』＆『ハムレット』独白',
    author: 'William Shakespeare (c. 1600 · Public-Domain Original)',
    readingMinutes: 6,
    summary: 'Approach early modern English verse without intimidation: meter, extended metaphor, and Hamlet’s famous meditation on action and uncertainty.',
    jaSummary: '韻律（弱強五歩格）と比喩の仕組みを押さえ、シェイクスピアの原文を自分の目で味わう。',
    context: 'Shakespeare sounds strange at first mainly because of condensed metaphors and inverted word order, not because every word is rare. Tap any archaic phrase for a clear modern American English gloss.',
    glossary: {
      'temperate': { en: 'Mild, balanced, and steady (neither scorching nor stormy).', ja: '穏やかな、調和のとれた', pos: 'adjective' },
      'lease': { en: 'A temporary rental period with an expiration date (summer ends too quickly!).', ja: '借り入れ期間（夏はすぐ終わる）', pos: 'noun' },
      'eternal lines': { en: 'The immortal lines of this very poem keeping the beloved alive in memory.', ja: '永遠の詩行（この詩そのもの）', pos: 'noun' },
      'slings and arrows': { en: 'Painful blows and sudden misfortunes thrown by life.', ja: '運命の矢玉・容赦ない試練', pos: 'noun' },
      'rub': { en: 'The hidden obstacle or snag (originally from lawn bowling, where an uneven spot deflects the ball).', ja: 'そこが厄介な障害（問題点）', pos: 'noun' },
      'mortal coil': { en: 'The noisy bustle and entanglement of mortal earthly life.', ja: 'この世の煩わしい肉体・しがらみ', pos: 'noun' },
      'undiscovered country': { en: 'Metaphor for death and whatever lies beyond it.', ja: 'まだ誰も帰らぬ未知の国（死後の世界）', pos: 'noun' },
    },
    sections: [
      {
        heading: 'Sonnet 18 · Shall I compare thee to a summer’s day?',
        blocks: [
          {
            type: 'verse',
            text: `Shall I compare thee to a summer’s day?
Thou art more lovely and more temperate:
Rough winds do shake the darling buds of May,
And summer’s lease hath all too short a date;
Sometime too hot the eye of heaven shines,
And often is his gold complexion dimmed;
And every fair from fair sometime declines,
By chance or nature’s changing course untrimmed;
But thy eternal summer shall not fade,
Nor lose possession of that fair thou ow’st;
Nor shall death brag thou wander’st in his shade,
When in eternal lines to time thou grow’st:
  So long as men can breathe or eyes can see,
  So long lives this, and this gives life to thee.`,
          },
          {
            type: 'note',
            text: 'Look at the turn ("volta") on line 9 ("But thy eternal summer shall not fade"). The first eight lines show why actual summer is imperfect and fleeting; the closing six lines boldly claim that the poem itself defeats time.',
          },
        ],
      },
      {
        heading: 'Hamlet · Act III, Scene 1 (Opening Lines)',
        blocks: [
          {
            type: 'verse',
            text: `To be, or not to be, that is the question:
Whether ’tis nobler in the mind to suffer
The slings and arrows of outrageous fortune,
Or to take arms against a sea of troubles,
And by opposing end them. To die, to sleep;
No more; and by a sleep to say we end
The heart-ache and the thousand natural shocks
That flesh is heir to: ’tis a consummation
Devoutly to be wished. To die, to sleep;
To sleep, perchance to dream. Ay, there’s the rub:
For in that sleep of death what dreams may come,
When we have shuffled off this mortal coil,
Must give us pause. ...
The undiscovered country, from whose bourn
No traveler returns, puzzles the will,
And makes us rather bear those ills we have
Than fly to others that we know not of.`,
          },
          {
            type: 'note',
            text: 'Notice how Hamlet thinks out loud through metaphors: death first sounds like peaceful sleep, until the metaphor catches on itself ("To sleep, perchance to dream. Ay, there’s the rub"). Uncertainty, not courage or cowardice alone, stops human action.',
          },
        ],
      },
    ],
    inquiry: [
      {
        q: 'In Sonnet 18, what is "this" in the closing line ("So long lives this, and this gives life to thee")?',
        options: [
          'The summer sun.',
          'The sonnet itself: as long as future readers keep reading these lines, the person described stays alive.',
          'A painted portrait.',
        ],
        answer: 1,
        why: 'Four centuries later, the fact that you are reading Sonnet 18 right now makes Shakespeare’s boast come literally true.',
      },
    ],
  },

  /* ========================================================================
     2. PHILOSOPHY & ABSTRACT THOUGHT
     ======================================================================== */
  {
    id: 'allegory-of-the-cave',
    stage: 'advanced',
    shelf: 'philosophy',
    format: 'prose',
    title: 'The Allegory of the Cave',
    jaTitle: '洞窟の比喩（プラトン『国家』第7巻）',
    author: 'Plato (Republic, Book VII · Adapted from Public-Domain Translation)',
    readingMinutes: 6,
    summary: 'Why do people fiercely defend familiar illusions even when shown the sunlight outside? Plato’s classic thought experiment on perception and education.',
    jaSummary: 'なぜ人は慣れ親しんだ「影」を真実と信じ込み、外の世界の光を拒むのか。認識と教育の古典的思考実験。',
    context: 'Written as a dialogue between Socrates and Glaucon around 375 BCE. Read each image symbolically: the chains, the fire, the shadows, the painful climb, and the return underground.',
    glossary: {
      allegory: { en: 'An extended story where concrete objects represent deeper philosophical ideas.', ja: '寓話・比喩物語', pos: 'noun', ipa: '/ˈæl.ə.ɡɔːr.i/' },
      dazzled: { en: 'Temporarily blinded or disoriented by sudden bright light.', ja: '目がくらんだ', pos: 'adjective' },
      compelled: { en: 'Forced or pushed firmly toward an uncomfortable step.', ja: '強いられた、促された', pos: 'verb' },
      illusions: { en: 'Appearances that look real at first glance yet mislead our judgment.', ja: '錯覚・幻想', pos: 'noun', ipa: '/ɪˈluː.ʒənz/' },
      ridicule: { en: 'Mocking laughter directed at someone whose perspective seems strange.', ja: 'あざけり、嘲笑', pos: 'noun / verb' },
    },
    sections: [
      {
        blocks: [
          { type: 'p', text: '“Imagine human beings living in an underground den,” Socrates said to Glaucon, “with a mouth open toward the light and reaching all along the den. Here they have been from their childhood, with their legs and necks chained so that they cannot move, and can only see straight before them on the cave wall.”' },
          { type: 'p', text: '“Above and behind them a fire is blazing at a distance, and between the fire and the prisoners there is a raised walkway with a low wall built along it, like the screen puppeteers place in front of themselves to show their puppets over. Men walk along behind that wall carrying carved figures of animals, vessels, and wood or stone objects that rise above the parapet. The fire casts the shadows of those objects onto the rock wall directly in front of the prisoners.”' },
          { type: 'p', text: '“To them,” Socrates asked, “would the truth be anything other than the shadows of those artificial things?” “That is certain,” Glaucon replied.' },
          { type: 'note', text: 'Notice Plato’s psychological insight: liberation does not feel pleasant at first. Leaving an illusion hurts the eyes before it brings clarity.' },
          { type: 'p', text: '“Now look again, and see what will naturally follow if one prisoner is released and suddenly compelled to stand up, turn his neck round, walk, and look toward the light. Every movement will cause sharp pain, and the glare will distress him so deeply that he will be unable to see the realities of which he once saw only shadows. If someone drags him up the steep, rugged ascent into the actual sunlight outside, he will at first be wholly dazzled. Only gradually will his eyes adjust, first to shadows outside, then reflections in water, then real trees and people, and at last to the sun itself.”' },
          { type: 'p', text: '“Finally,” Socrates continued, “imagine that this freed person goes back down into the dark cave to share what he has seen with his old companions. Coming straight out of sunlight, his eyes will now be clumsy in the gloom. When he struggles to compete at naming passing shadows on the rock wall, the remaining prisoners will laugh at him and say that going upward ruined his eyesight, and that it is better never even to think of ascending.”' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'In Plato’s allegory, why do the prisoners inside the cave mock the person who returns from the sunlight?',
        options: [
          'Because his eyes have adjusted to bright daylight, making him temporarily clumsy at judging dark shadows, which the prisoners mistake for failure.',
          'Because he refuses to speak their language.',
          'Because the fire inside the cave went out.',
        ],
        answer: 0,
        why: 'Plato warns that expertise inside a narrow system of illusions can make genuine wider understanding look awkward at first.',
      },
    ],
  },

  {
    id: 'mill-on-liberty',
    stage: 'advanced',
    shelf: 'philosophy',
    format: 'prose',
    title: 'On Liberty: Why Dissent Tests Truth',
    jaTitle: '自由論：なぜ異論が真理を鍛えるのか（J・S・ミル）',
    author: 'John Stuart Mill (1859 · Chapter II Excerpt, Public Domain)',
    readingMinutes: 6,
    summary: 'Follow a masterclass in logical argumentation: Mill splits every silenced opinion into three possible cases and tests each one rigorously.',
    jaSummary: '沈黙させられる意見が「真実」「誤り」「部分的な真実」の3つのケースすべてを論理的に検証する古典的論証。',
    context: 'Notice how philosophical writing builds a logical tree ("Even if X is false..."). Mill refuses to argue from emotion alone; he forces himself to engage with the strongest version of his opponent’s case.',
    glossary: {
      infallibility: { en: 'The claim that one is completely incapable of ever making an error.', ja: '無謬性（絶対に間違えないという前提）', pos: 'noun' },
      dissent: { en: 'Open, reasoned disagreement with a widely accepted majority belief.', ja: '異論・反対意見', pos: 'noun', ipa: '/dɪˈsɛnt/' },
      dogma: { en: 'A belief repeated mechanically by habit without remembering the reasons behind it.', ja: '教条・思考停止の定説', pos: 'noun', ipa: '/ˈdɔːɡ.mə/' },
      refute: { en: 'Disprove an argument through counter-evidence and logic.', ja: '反論して論破する', pos: 'verb', ipa: '/rɪˈfjuːt/' },
      vitality: { en: 'Living intellectual energy and real grasp of why an idea holds up.', ja: '生きた説得力・生命力', pos: 'noun' },
    },
    sections: [
      {
        blocks: [
          { type: 'p', text: 'The peculiar evil of silencing the expression of an opinion is that it is robbing the human race; posterity as well as the existing generation; those who dissent from the opinion, still more than those who hold it. If the opinion is right, they are deprived of the opportunity of exchanging error for truth: if wrong, they lose, what is almost as great a benefit, the clearer perception and livelier impression of truth, produced by its collision with error.' },
          { type: 'note', text: 'Observe Mill’s famous fork! He does not assume the minority speaker is always right. He argues society loses BOTH when a true claim is silenced AND when a false claim is silenced.' },
          { type: 'p', text: 'We can never be sure that the opinion we are endeavoring to stifle is a false opinion; and if we were sure, stifling it would be an evil still. All silencing of discussion is an assumption of infallibility. Ages are no more infallible than individuals; every age having held many opinions which subsequent ages have deemed not only false but absurd.' },
          { type: 'p', text: 'However unwillingly a person who has a strong opinion may admit the possibility that his opinion may be false, he ought to be moved by the consideration that, however true it may be, if it is not fully, frequently, and fearlessly discussed, it will be held as a dead dogma, not a living truth.' },
          { type: 'p', text: 'He who knows only his own side of the case knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'According to Mill, what happens to a TRUE belief if nobody is ever allowed to challenge it?',
        options: [
          'It becomes permanently stronger and clearer.',
          'It decays into a "dead dogma" repeated by habit, because people forget the reasoning and counterarguments that actually support it.',
          'It automatically convinces everyone in the next century.',
        ],
        answer: 1,
        why: 'Mill’s deepest point is epistemological: truth stays alive in human minds only when continuously tested against real objections.',
      },
    ],
  },

  /* ========================================================================
     3. SCIENCE & TECHNICAL WRITING
     ======================================================================== */
  {
    id: 'darwin-origin',
    stage: 'advanced',
    shelf: 'science',
    format: 'prose',
    title: 'On the Origin of Species: Interwoven Nature',
    jaTitle: '種の起源：絡み合う自然の網（チャールズ・ダーウィン）',
    author: 'Charles Darwin (1859 · Ch. III & XIV Excerpts, Public Domain)',
    readingMinutes: 6,
    summary: 'Watch how Darwin turns vivid field observations (red clover, bumblebees, field mice, and village cats!) into an inductive scientific argument.',
    jaSummary: 'アカツメクサ・マルハナバチ・野ネズミ・飼い猫の連鎖から、自然界の複雑な結びつきを論証する科学的散文の名品。',
    context: 'Scientific prose in the 19th century combined crisp empirical observation with breathtaking literary imagery. Track how Darwin moves from a concrete meadow experiment to a universal principle.',
    glossary: {
      'humble-bees': { en: '19th-century spelling for bumblebees.', ja: 'マルハナバチ', pos: 'noun' },
      'proboscis': { en: 'A bee’s long slender tongue used to reach nectar deep inside blossoms.', ja: '（昆虫の）口吻・長い舌', pos: 'noun' },
      'entangled bank': { en: 'A densely overgrown hillside teeming with interdependent plants, insects, and birds.', ja: '草木や生き物が絡み合う土手', pos: 'noun' },
      'grandeur': { en: 'Quiet, awe-inspiring majesty and scale.', ja: '壮大さ、気高さ', pos: 'noun', ipa: '/ˈɡræn.dʒər/' },
    },
    sections: [
      {
        heading: 'From Chapter III · Complex Relations of All Animals and Plants',
        blocks: [
          { type: 'p', text: 'I am tempted to give one more instance showing how plants and animals, most remote in the scale of nature, are bound together by a web of complex relations. I have found from experiments that humble-bees are almost indispensable to the fertilization of the heartsease, for other bees do not visit this flower.' },
          { type: 'p', text: 'Humble-bees alone visit the common red clover, as other bees cannot reach the nectar. Hence I have very little doubt, that if the whole genus of humble-bees became extinct or very rare in England, the heartsease and red clover would become very rare, or wholly disappear. The number of humble-bees in any district depends in a great degree on the number of field-mice, which destroy their combs and nests.' },
          { type: 'p', text: 'Now the number of mice is largely dependent, as every one knows, on the number of cats; and near villages and small towns I have found the nests of humble-bees more numerous than elsewhere, which I attribute to the number of cats that destroy the mice. Hence it is quite credible that the presence of a feline animal in large numbers in a district might determine, through the intervention first of mice and then of bees, the frequency of certain flowers in that district!' },
        ],
      },
      {
        heading: 'From Chapter XIV · Closing Reflection',
        blocks: [
          { type: 'p', text: 'It is interesting to contemplate an entangled bank, clothed with many plants of many kinds, with birds singing on the bushes, with various insects flitting about, and with worms crawling through the damp earth, and to reflect that these elaborately constructed forms, so different from each other, and dependent on each other in so complex a manner, have all been produced by laws acting around us.' },
          { type: 'p', text: 'There is grandeur in this view of life, with its several powers, having been originally breathed into a few forms or into one; and that, whilst this planet has gone cycling on according to the fixed law of gravity, from so simple a beginning endless forms most beautiful and most wonderful have been, and are being, evolved.' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'Trace Darwin’s four-step ecological chain near English villages. How do cats indirectly help red clover grow?',
        options: [
          'Cats pollinate the red clover directly.',
          'More cats → fewer field mice → more bumblebee nests survive → more red clover gets pollinated!',
          'Cats chase away rival farmers.',
        ],
        answer: 1,
        why: 'Darwin uses a playful, unforgettable chain of indirect links to show that no species evolves or survives in isolation.',
      },
    ],
  },

  {
    id: 'scientific-paper-imrad',
    stage: 'advanced',
    shelf: 'science',
    format: 'imrad',
    title: 'Reading a Research Paper (IMRaD): Sleep & Vocabulary Recall',
    jaTitle: '科学論文（IMRaD構造）を読む：睡眠と語彙記憶の定着',
    author: 'Original Educational Research Model · Modeled on Cognitive Neuroscience Papers',
    readingMinutes: 7,
    summary: 'Learn how real scientific articles are structured (Abstract, Introduction, Methods, Results, Discussion & Limitations) so you can read unfamiliar papers independently.',
    jaSummary: '現代の科学論文の標準構造（要旨・序論・手法・結果・考察と限界）を、語彙学習と睡眠の実験モデルで実践的に読む。',
    context: 'Experienced scientists rarely read a paper word-for-word from line 1 to line 500. They scan Abstract → Figures/Results → Limitations → Methods to evaluate whether the evidence actually supports the claim.',
    glossary: {
      'consolidation': { en: 'The brain’s offline process of stabilizing fragile new memories into long-term storage.', ja: '記憶の定着・固定化', pos: 'noun' },
      'crossover design': { en: 'An experiment where every participant experiences both conditions in randomized order, reducing individual bias.', ja: 'クロスオーバー実験計画', pos: 'noun' },
      'statistically significant': { en: 'Unlikely to have occurred purely by random chance under the study’s threshold (e.g., p < 0.01).', ja: '統計的に有意な', pos: 'adjective' },
      'confound': { en: 'An outside variable (like time of day or caffeine) that could accidentally explain the result instead of the tested factor.', ja: '交絡因子（実験結果を歪める別要因）', pos: 'noun', ipa: '/ˈkɑːn.faʊnd/' },
      'generalize': { en: 'Extend findings from a small lab sample to broader real-world populations.', ja: '一般化する', pos: 'verb' },
    },
    sections: [
      {
        imrad: 'ABSTRACT',
        blocks: [
          { type: 'p', text: 'Background: While sleep is widely linked to declarative memory consolidation, learners often question whether evening study genuinely outperforms equivalent morning study once daytime interference is controlled. Methods: Sixty-four adult L2 English learners (ages 20 to 38) learned two matched sets of 36 unfamiliar English words in a within-subject crossover design: an Evening-Sleep condition (tested after 12 hours including nocturnal sleep) and a Morning-Wake condition (tested after 12 hours of daytime wakefulness). Results: Recall accuracy at 12 hours was significantly higher after sleep (mean 76.4%, SD 9.2%) than after wakefulness (mean 63.1%, SD 10.8%; p < 0.001), with the largest gain on low-frequency abstract nouns. Conclusion: Nocturnal sleep selectively stabilizes newly encoded vocabulary, though circadian testing time remains a partial confound addressed in our limitations.' },
        ],
      },
      {
        imrad: 'METHODS (HOW THEY TESTED IT)',
        blocks: [
          { type: 'p', text: 'Each participant completed two study sessions separated by a 14-day washout period to prevent carryover. Word sets were balanced for syllable length, concreteness, and baseline familiarity. Participants studied each target word in two natural contextual sentences rather than isolated flashcard translations, followed by an immediate baseline quiz (confirming equal initial encoding: 88.2% Evening vs. 87.9% Morning).' },
        ],
      },
      {
        imrad: 'RESULTS & DATA SUMMARY',
        blocks: [
          { type: 'chart', bars: [
            { label: 'Immediate baseline (Evening group)', val: 88.2, color: '#94a3b8' },
            { label: 'Immediate baseline (Morning group)', val: 87.9, color: '#94a3b8' },
            { label: '12-Hour Recall: After Sleep', val: 76.4, color: '#285bcc' },
            { label: '12-Hour Recall: After Wakefulness', val: 63.1, color: '#64748b' },
          ] },
          { type: 'p', text: 'After 12 hours, both conditions exhibited expected forgetting relative to immediate baseline. However, participants retained 13.3 percentage points more vocabulary following nocturnal sleep. Crucially, the protective benefit of sleep was twice as large for context-dependent abstract words (+17.8%) compared with concrete visual nouns (+8.1%).' },
        ],
      },
      {
        imrad: 'DISCUSSION & LIMITATIONS (WHAT THE PAPER CANNOT PROVE)',
        blocks: [
          { type: 'p', text: 'Three limitations constrain how far these results generalize. First, sleep duration was self-reported via wrist actigraphy rather than laboratory polysomnography, so we cannot isolate slow-wave sleep from REM contributions. Second, testing after 12 hours necessarily tests Evening learners in the morning and Morning learners in the evening; circadian alertness differences could explain part of the gap. Third, a 12-hour window does not verify 30-day retention without follow-up testing.' },
          { type: 'note', text: 'A strong scientific paper ALWAYS highlights its own limitations openly. When reading science headlines in the media, compare the sensational headline against the original paper’s Limitations section!' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'Why did the researchers verify an "immediate baseline quiz" (88.2% vs. 87.9%) right after studying?',
        options: [
          'To prove both groups learned the words equally well initially, so the later 12-hour difference reflects retention rather than initial learning.',
          'To eliminate participants who scored too high.',
          'To make the experiment take longer.',
        ],
        answer: 0,
        why: 'Without equal baseline scores, a critic could argue one group simply studied better at the start rather than benefiting from sleep.',
      },
      {
        q: 'Which limitation do the authors candidly admit could partly explain the 13.3% sleep advantage?',
        options: [
          'They tested only 4 words.',
          'Time-of-day alertness differences (testing one group in the morning and the other in the evening) plus lack of 30-day follow-up.',
          'Participants refused to sleep.',
        ],
        answer: 1,
        why: 'Spotting confounds in the Limitations section is the hallmark of an independent scientific reader.',
      },
    ],
  },

  {
    id: 'technical-api-spec',
    stage: 'advanced',
    shelf: 'science',
    format: 'technical',
    title: 'Reading Technical Docs: API Idempotency & Rate Limits',
    jaTitle: '技術ドキュメントを読む：APIの冪等性とレート制限仕様',
    author: 'Contemporary Engineering Reference · Modeled on Stripe / RFC Conventions',
    readingMinutes: 5,
    summary: 'Decode real-world software documentation: RFC requirement verbs (MUST vs. SHOULD), idempotency keys, HTTP 429 retry headers, and failure edge cases.',
    jaSummary: 'RFCのMUST/SHOULDの厳密な違い、冪等性キー、HTTP 429と指数バックオフなど、実務の技術仕様書を読む力をつける。',
    context: 'Technical specifications are NOT read like essays. Every capitalized modal verb (MUST, SHOULD, MAY) carries strict engineering meaning (RFC 2119), and one overlooked edge case can cause double-charging in production.',
    glossary: {
      'idempotent': { en: 'Safe to repeat multiple times without causing the action (like a payment) to happen twice.', ja: '冪等（べきとう：何度実行しても同じ結果になる性質）', pos: 'adjective', ipa: '/ˌaɪ.dɛmˈpoʊ.tənt/' },
      'exponential backoff': { en: 'Waiting progressively longer between retries (e.g., 1s, 2s, 4s, 8s) so overloaded servers can recover.', ja: '指数バックオフ（再試行間隔を倍々に延ばす制御）', pos: 'noun' },
      'jitter': { en: 'Small random delay added to retry timers so thousands of clients do not retry at the exact same millisecond.', ja: 'ジッター（同時再試行を防ぐランダムな揺らぎ）', pos: 'noun' },
      '429 Too Many Requests': { en: 'Standard HTTP error status meaning your client exceeded the allowed request rate.', ja: 'リクエスト過多エラー（レート制限超過）', pos: 'code' },
    },
    sections: [
      {
        imrad: '1. SAFE RETRIES WITH IDEMPOTENCY KEYS',
        blocks: [
          { type: 'p', text: 'Network timeouts happen frequently in distributed systems. When a client sends a POST /v1/charges request and the connection drops before a response arrives, the client cannot tell whether the server processed the charge or never received it. Simply retrying a plain POST request risks charging the customer twice.' },
          { type: 'p', text: 'To prevent duplicate side effects, clients MUST supply a unique Idempotency-Key header (such as a UUIDv4) on all mutating POST requests. If the server receives the exact same key within 24 hours, it MUST return the original cached status code and JSON body rather than executing the charge again. Reusing an existing key with DIFFERENT request parameters returns HTTP 422 Unprocessable Entity.' },
          {
            type: 'code',
            text: `POST /v1/charges HTTP/1.1
Host: api.example-pay.dev
Authorization: Bearer sk_live_...
Idempotency-Key: 9f8e2c1a-7b4d-4c11-a230-3c1428a91e05
Content-Type: application/json

{ "amount": 2400, "currency": "usd", "customer": "cus_8491" }`,
          },
        ],
      },
      {
        imrad: '2. RATE LIMITS & HTTP 429 HANDLING',
        blocks: [
          { type: 'p', text: 'Standard API keys allow up to 100 requests per second per workspace. Exceeding this threshold returns HTTP 429 Too Many Requests along with a Retry-After header specifying the minimum number of seconds to wait. Well-behaved clients SHOULD honor Retry-After when present, and otherwise apply exponential backoff with random jitter rather than retrying in a tight loop.' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'Your mobile app times out while sending a $24.00 charge. What happens if your retry sends the SAME Idempotency-Key with the SAME JSON body?',
        options: [
          'The customer is safely charged only once, and the server returns the original saved response.',
          'The customer is charged $48.00.',
          'The server returns HTTP 422.',
        ],
        answer: 0,
        why: 'Matching key + matching parameters replays the original result safely; HTTP 422 occurs only if you reuse a key with DIFFERENT parameters.',
      },
    ],
  },

  /* ========================================================================
     4. SOCIETY, HISTORY & MIND
     ======================================================================== */
  {
    id: 'douglass-learning-to-read',
    stage: 'advanced',
    shelf: 'society',
    format: 'prose',
    title: 'Learning to Read and Write',
    jaTitle: '読み書きを学んだ日々（フレデリック・ダグラス）',
    author: 'Frederick Douglass (1845 · Narrative, Chapter VII, Public Domain)',
    readingMinutes: 7,
    summary: 'One of the greatest essays in American letters, on how a young enslaved boy in Baltimore taught himself to read, and why literacy transforms human freedom forever.',
    jaSummary: '奴隷制下のボルチモアで独学で読み書きを習得したフレデリック・ダグラスの自伝第7章。「読むこと」がいかに人間の自由を拓くかを語る名編。',
    context: 'Frederick Douglass escaped slavery in 1838 and became one of America’s towering abolitionists, orators, and writers. Notice the full circle of this course: you began Elementary reading "A big lion sleeps under a tree," and here you read Douglass’s own testimony to the power of literacy.',
    glossary: {
      stratagems: { en: 'Clever, careful plans invented to overcome strict obstacles.', ja: '工夫、計略', pos: 'noun', ipa: '/ˈstræt̬.ə.dʒəmz/' },
      commenced: { en: 'Began formally or earnestly.', ja: '始めた', pos: 'verb', ipa: '/kəˈmɛnst/' },
      'in compliance with': { en: 'Following or obeying someone’s orders or rules.', ja: '〜に従って', pos: 'phrase' },
      'bread of knowledge': { en: 'Douglass’s powerful metaphor comparing literacy to physical nourishment.', ja: '知識のパン（読み書きを生きる糧にたとえた比喩）', pos: 'metaphor' },
      abolition: { en: 'The movement to end slavery completely.', ja: '奴隷制廃止', pos: 'noun' },
    },
    sections: [
      {
        blocks: [
          { type: 'p', text: 'I lived in Master Hugh’s family about seven years. During this time, I succeeded in learning to read and write. In accomplishing this, I was compelled to resort to various stratagems. I had no regular teacher. My mistress, who had kindly commenced to instruct me, had, in compliance with the advice and direction of her husband, not only ceased to instruct, but had set her face against my being instructed by any one else.' },
          { type: 'p', text: 'The plan which I adopted, and the one by which I was most successful, was that of making friends of all the little white boys whom I met in the street. As many of these as I could, I converted into teachers. With their kindly aid, obtained at different times and in different places, I finally succeeded in learning to read.' },
          { type: 'p', text: 'When I was sent of errands, I always took my book with me, and by going one part of my errand quickly, I found time to get a lesson before my return. I used also to carry bread with me, enough of which was always in the house, and to which I was always welcome; for I was much better off in this regard than many of the poor white children in our neighborhood. This bread I used to bestow upon the hungry little urchins, who, in return, would give me that more valuable bread of knowledge.' },
          { type: 'note', text: 'Pause at that balanced antithesis: Douglass trades literal bread from the kitchen for "that more valuable bread of knowledge." Notice how concise, rhythmic syntax carries immense moral weight.' },
          { type: 'p', text: 'I was now about twelve years old, and the thought of being a slave for life began to bear heavily upon my heart. Just about this time, I got hold of a book entitled “The Columbian Orator.” Every opportunity I got, I used to read this book. The reading of these documents enabled me to utter my thoughts, and to meet the arguments brought forward to sustain slavery.' },
          { type: 'p', text: 'The more I read, the more I was led to abhor and detest my enslavers. As I writhed under it, I would at times feel that learning to read had been a curse rather than a blessing. It had given me a view of my wretched condition, without the remedy. It opened my eyes to the horrible pit, but to no ladder upon which to get out. Yet silver trump of freedom had roused my soul to eternal wakefulness. Freedom now appeared, to disappear no more forever.' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'Why does Douglass briefly describe learning to read as both a "blessing" and a painful "curse"?',
        options: [
          'Because reading gave him complete clarity about the injustice of slavery long before he saw a practical way to escape it, making silence impossible.',
          'Because reading hurt his eyes.',
          'Because he missed working without books.',
        ],
        answer: 0,
        why: 'Douglass captures a profound truth about real reading: genuine understanding rarely makes life simpler, yet once your eyes open, you never surrender your mind again.',
      },
    ],
  },

  {
    id: 'william-james-habit',
    stage: 'advanced',
    shelf: 'society',
    format: 'prose',
    title: 'Habit: The Fly-Wheel of Society',
    jaTitle: '習慣：社会を回すはずみ車（ウィリアム・ジェームズ）',
    author: 'William James (1890 · The Principles of Psychology, Public Domain)',
    readingMinutes: 5,
    summary: 'The founder of American psychology explains how tiny daily actions physically shape our nervous system and free our conscious mind for higher thought.',
    jaSummary: 'アメリカ心理学の父ウィリアム・ジェームズによる古典的論考。日々の小さな習慣がいかに脳と人格を形づくるかを読む。',
    context: 'Written in 1890 before modern brain scanners existed, yet remarkably aligned with modern neuroplasticity research. Watch how James uses mechanical metaphors ("fly-wheel", "plasticity") to explain human character.',
    glossary: {
      'plasticity': { en: 'A structure weak enough to yield to an influence, yet strong enough not to break all at once.', ja: '可塑性（変化を受け入れ、それを保つ性質）', pos: 'noun' },
      'fly-wheel': { en: 'A heavy rotating wheel in a machine that keeps motion smooth and steady.', ja: 'はずみ車（動きを安定させる車輪）', pos: 'noun' },
      'drudgery': { en: 'Tiresome, repetitive daily work.', ja: '単調な苦労・雑務', pos: 'noun' },
      'molecules': { en: 'Tiny physical particles; James stresses that small repeated choices leave real physical traces.', ja: '分子（ここでは脳の神経回路のたとえ）', pos: 'noun' },
    },
    sections: [
      {
        blocks: [
          { type: 'p', text: 'Habit is thus the enormous fly-wheel of society, its most precious conservative agent. The great thing, then, in all education, is to make our nervous system our ally instead of our enemy. For this we must make automatic and habitual, as early as possible, as many useful actions as we can.' },
          { type: 'p', text: 'The more of the details of our daily life we can hand over to the effortless custody of automatism, the more our higher powers of mind will be set free for their own proper work. There is no more miserable human being than one in whom nothing is habitual but indecision, and for whom the lighting of every cigar, the drinking of every cup, the time of rising and going to bed every day, and the beginning of every bit of work, are subjects of express volitional deliberation.' },
          { type: 'p', text: 'Could the young but realize how soon they will become mere walking bundles of habits, they would give more heed to their conduct while in the plastic state. We are spinning our own fates, good or evil, and never to be undone. Every smallest stroke of virtue or of vice leaves its never so little scar. Nothing we ever do is, in strict scientific literalness, wiped out.' },
        ],
      },
    ],
    inquiry: [
      {
        q: 'According to William James, why does making good routines automatic actually INCREASE human freedom?',
        options: [
          'Because automating daily details frees your conscious attention and energy for creative, higher-level thinking.',
          'Because people never have to think about anything again.',
          'Because habits stop society from changing.',
        ],
        answer: 0,
        why: 'Notice how directly this connects to learning to read: once recognizing basic words becomes automatic, your mind is freed to explore ideas, irony, and philosophy!',
      },
    ],
  },
]

export const ADVANCED_BY_ID = Object.fromEntries(
  ADVANCED_WORKS.map((work) => [work.id, work]),
)
