// Longitudinal Creative Writing Workshops: 3 multi-stage project workspaces.
// Short Story (9 stages), Novel Architecture & Manuscript (9 stages), and
// Memoir & Creative Nonfiction (6 stages). Every stage scaffolds original
// thinking while keeping 100% creative ownership in the writer's hands.

export const CREATIVE_WORKSHOPS = [
  {
    slug: 'short-story',
    title: 'Short Story Workshop: From Spark to Finished Story',
    jaTitle: '短編小説ワークショップ：着想から完成稿まで',
    subtitle: 'Shape one vivid premise into a tight, resonant story from 1,500 to 5,000 words.',
    jaSubtitle: '1つの着想を、余韻の残る1,500〜5,000語の短編小説へと育てます。',
    stageCountLabel: '9 stages',
    jaStageCountLabel: '全9ステージ',
    targetLength: '1,500-5,000 words',
    jaTargetLength: '目安 1,500-5,000語',
    archetype: 'fiction',
    defaultProjectTitle: 'Untitled Short Story',
    summary:
      'A short story is not a shrunken novel. It thrives on focus: a compact cast, a bounded stretch of time, an earned turning point, and a final image that keeps vibrating after the last sentence.',
    jaSummary:
      '短編小説は長編を縮めたものではありません。絞られた登場人物、限られた時間枠、必然性のある転換点、そして読後に静かに響き続ける結末が力になります。',
    ownershipNote:
      'Protect your original premise, odd details, and lived intuition. Use these nine stages as a steady frame while keeping every image, turn, and cadence unmistakably yours.',
    jaOwnershipNote:
      '独自の着想や細部への直感は書き手自身の財産です。この9段階を思考の足場にしつつ、すべての情景と文体の呼吸をあなた自身の言葉で育ててください。',
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Idea Spark & "What If?" Seed',
        jaTitle: '着想の火花と「もしも」の種',
        goal: 'Capture one concrete curiosity, overheard moment, or premise collision before judgment shuts it down.',
        jaGoal: '批判的な検閲が働く前に、具体的な違和感・記憶・2つの要素の衝突から物語の種を拾い上げます。',
        guidance:
          'Strong short stories rarely begin with grand philosophical themes. They begin with a concrete friction: an unusual object, a small lie told at the wrong moment, or two ordinary situations colliding. Pair one grounded everyday reality with one disruptive "What if?" question. Keep the scope lean enough for one sitting (one to three key characters and a single primary thread, following Mary Robinette Kowal\'s short-story budget).',
        jaGuidance:
          '優れた短編は壮大なテーマではなく、具体的な違和感から始まります。日常の風景に1つの「もしも」を掛け合わせ、人物は1〜3人に絞って短編に収まる器を作りましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Real-world seed',
            jaLabel: '現実の小さな種',
            prompt: 'What overheard line, physical object, small habit, or memory refuses to leave your head?',
            placeholder: 'e.g., A retired cello teacher still schedules a piano tuner twice a year for an instrument nobody plays...',
          },
          {
            id: 'w2',
            label: 'The "What if?" twist',
            jaLabel: '「もしも」の揺さぶり',
            prompt: 'Introduce one surprising disruption or collision: what happens if this quiet situation meets an unexpected pressure?',
            placeholder: 'e.g., What if the tuner discovers a hidden note wedged under the cracked soundboard, addressed to someone the teacher refuses to name?',
          },
          {
            id: 'w3',
            label: 'Scope check (short-story budget)',
            jaLabel: '短編のスケール確認',
            prompt: 'Keep the cast and timeframe compact: who are the 2-3 essential people, and roughly how long does the story span (an afternoon, a weekend, one season)?',
            placeholder: 'e.g., Two characters (the tuner and the retired cellist) across one rainy October afternoon.',
          },
          {
            id: 'w4',
            label: 'Curiosity hook',
            jaLabel: '自分が知りたい問い',
            prompt: 'What genuinely intrigues YOU about this seed, even if you do not yet know the ending?',
            placeholder: 'e.g., Why do people maintain expensive rituals for losses they insist they have moved past?',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Seed Notes for "The Second Visit"',
          excerpt:
            'Seed: A freelance piano tuner visits a hillside house every autumn to tune an upright piano whose soundboard has a hairline crack. Nobody in the house plays piano anymore.\n\nWhat if: On this visit, the owner asks him to tune it a half-step lower than concert pitch, insisting her late sister always sang slightly flat on cold evenings.\n\nScope: 2 characters (Kenji, the tuner; Clara, the owner), 1 living room, 90 minutes on a November afternoon. Primary thread: Character + quiet Inquiry.',
          takeaway:
            'Notice how concrete and bounded this seed is. It does not try to summarize a whole family saga; a single unusual request creates instant curiosity.',
        },
        checklist: [
          'My seed grows out of a specific human moment, image, or question rather than a vague moral slogan.',
          'I can explain the disruptive "What if?" in two plain sentences.',
          'The cast and timeframe are lean enough to breathe inside a short story rather than demanding a novel.',
        ],
        jaChecklist: [
          '抽象的な教訓ではなく、具体的なイメージや人間の違和感から始まっている。',
          '物語を動かす「もしも」を簡潔な2文以内で説明できる。',
          '登場人物と時間幅が長編にならず、短編の器に収まっている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '01', title: 'Creative 01: Imagination, Idea Generation & The "What If?" Spark', jaTitle: '創作 01：想像力・アイデア創出と「もしも」の火花' },
          { track: 'creative', id: '15', title: 'Creative 15: Short Fiction & Flash Fiction', jaTitle: '創作 15：短編小説とフラッシュフィクション' },
          { track: 'expression', id: '02', title: 'Expression 02: Observing and Describing the World Precisely', jaTitle: '表現 02：世界を細やかに観察し、的確に描写する' },
        ],
      },
      {
        id: 's2',
        step: 2,
        title: 'Premise, Tension & Emotional Core',
        jaTitle: 'プレミス・緊張・感情の核',
        goal: 'Turn your raw spark into a working premise with an active reader promise and an unspoken emotional question.',
        jaGoal: '着想の種を、読者への約束と物語の奥にある感情的な問いを備えたプレミスへと磨きます。',
        guidance:
          'A premise unites three living pieces: a particular person, a disruption that unsettles their equilibrium, and a tension that matters emotionally. Borrow Brandon Sanderson\'s idea of Tone and Plot Promises: tell yourself what kind of emotional experience this story invites (wry humor, quiet ache, eerie suspense, tender recognition). Frame your theme as an open question rather than a sermon.',
        jaGuidance:
          'プレミスは「特定の人物・均衡を破る出来事・感情的な緊張」の3つで成り立ちます。教訓を押しつけるのではなく、物語全体を通して問いかける開かれた問いを定めましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Two-sentence premise',
            jaLabel: '2文のプレミス',
            prompt: 'Draft your working premise in 1-2 concrete sentences naming who acts, what disrupts them, and what is at stake.',
            placeholder: 'e.g., When a meticulous piano tuner is asked to detune a damaged upright to match a dead sister\'s voice, he must choose between professional honesty and sparing an aging woman her last illusion.',
          },
          {
            id: 'w2',
            label: 'Tone & reader promise',
            jaLabel: 'トーンと読者への約束',
            prompt: 'What mood and genre promise should the opening paragraph signal (quiet realism, dry irony, gentle speculative wonder, tight suspense)?',
            placeholder: 'e.g., Quiet literary realism with dry, attentive observation and understated grief.',
          },
          {
            id: 'w3',
            label: 'The open thematic question',
            jaLabel: '開かれた主題の問い',
            prompt: 'Phrase the emotional core as a genuine question with no cheap answer, rather than a neat lesson.',
            placeholder: 'e.g., When is a gentle lie kinder than precision, and when does it quietly isolate the person you meant to protect?',
          },
          {
            id: 'w4',
            label: 'M.I.C.E. primary thread',
            jaLabel: '主軸となる物語の糸口',
            prompt: 'Which thread opens first and closes last: Milieu (entering/leaving a place), Inquiry (answering a question), Character (shifting identity/attitude), or Event (restoring disrupted order)?',
            placeholder: 'e.g., Primary: Character (Kenji\'s rigid pride in technical accuracy); Nested: Inquiry (why the piano must be tuned flat).',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Premise & Emotional Core',
          excerpt:
            'Premise: Kenji, a tuner who measures integrity by exact pitch, is hired by Clara to tune a cracked upright piano deliberately flat. As he works through the stiff pins, he realizes she is not confused about music at all; she is staging a quiet rehearsal for selling the house.\n\nEmotional Question: What do we owe the truth when accuracy costs someone their dignity?\n\nTone Promise: Unhurried, tactile, slightly wry, grounded in tools, wood, and polite restraint.',
          takeaway:
            'Notice that the thematic question stays open. Both accuracy and mercy have weight, which guarantees real dramatic tension instead of a flat lecture.',
        },
        checklist: [
          'My premise names a concrete situation and a real dilemma, not just a mood or backdrop.',
          'The emotional core is framed as an open human question rather than a preachy moral.',
          'I know the dominant tone promise I want the first page to establish.',
        ],
        jaChecklist: [
          '状況だけでなく、人物が向き合う具体的なジレンマがプレミスに含まれている。',
          'テーマが説教ではなく、簡単に答えの出ない人間の問いになっている。',
          '冒頭ページで読者に約束するトーン（雰囲気）が明確である。',
        ],
        linkedLessons: [
          { track: 'creative', id: '02', title: 'Creative 02: Premise Development & Promise-Progress-Payoff', jaTitle: '創作 02：前提の発展・劇的緊張と「約束・進展・回収」' },
          { track: 'creative', id: '03', title: 'Creative 03: Theme & Moral Question: Exploring Without Preaching', jaTitle: '創作 03：テーマと倫理的問い：説教せずに探究する' },
          { track: 'expression', id: '10', title: 'Expression 10: Contradiction, Ambivalence & Honest Uncertainty', jaTitle: '表現 10：矛盾・アンビバレンス・誠実な迷いを描き切る' },
        ],
      },
      {
        id: 's3',
        step: 3,
        title: 'Character Psychology (Desire, Flaw, Contradiction)',
        jaTitle: '人物の心理学（欲求・弱み・矛盾）',
        goal: 'Create living characters driven by concrete wants, defensive habits, and authentic internal contradictions.',
        jaGoal: '表層的な属性リストではなく、具体的な欲求・思い込み・内面の矛盾から動く人物を立ち上げます。',
        guidance:
          'Skip long questionnaires about favorite foods and eye color. Real characters come alive at the intersection of Want (what they chase on the surface), Need or Blind Spot (what they avoid facing), and Contradiction (how their best trait creates their worst trouble). Give every secondary character an agenda of their own so nobody acts like a cardboard prop.',
        jaGuidance:
          '好きな食べ物のようなプロフィール表は不要です。「表向きの欲求」「見ないようにしている弱み」「長所がそのまま弱点になる矛盾」の3点から人物を掘り下げましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Protagonist surface want vs. hidden need',
            jaLabel: '主人公の表の欲求と隠れた必要',
            prompt: 'What concrete thing does your protagonist want in this specific hour, and what deeper emotional truth are they avoiding?',
            placeholder: 'e.g., Wants to finish the job cleanly, collect his fee, and leave by four; avoids admitting his own loneliness since his apprenticeship ended.',
          },
          {
            id: 'w2',
            label: 'Productive contradiction',
            jaLabel: '人間らしい矛盾',
            prompt: 'Pair two genuine traits that pull against each other so the character feels unmistakably human.',
            placeholder: 'e.g., Deeply patient with broken instruments, yet brisk and impatient when people ask for comfort.',
          },
          {
            id: 'w3',
            label: 'Counterpart\'s independent agenda',
            jaLabel: '相手役の独自の目的',
            prompt: 'What does the other key character want out of this exact encounter, and why do they feel completely justified?',
            placeholder: 'e.g., Clara wants to hear one last honest chord in her sister\'s key before the movers come on Monday, without pity from a stranger.',
          },
          {
            id: 'w4',
            label: 'Physical tell & speech habit',
            jaLabel: '仕草と話し方の癖',
            prompt: 'Identify one recurring physical gesture and one verbal habit (avoidance, over-politeness, clipped precision) that reveal psychology without naming it.',
            placeholder: 'e.g., Wipes his tuning hammer on his trousers whenever a conversation gets personal; speaks in calm technical measurements.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Character Pressure Sketch',
          excerpt:
            'Kenji (38): Takes fierce pride in never fudging a job. Surface want: convince Clara to repair or retire the cracked upright rather than mistuning it. Defensive habit: hides embarrassment behind professional rules. Contradiction: hears the faintest dissonance in steel wire, yet misses plain grief sitting six feet away.\n\nClara (74): Crisp, unsentimental, hates being treated as fragile. Agenda: keep full command of her own house on her final weekend there. Gesture: pours tea in small cups so nobody stays long enough to feel sorry for her.',
          takeaway:
            'Both characters are reasonable from inside their own skin. Their friction grows naturally out of who they are, not out of forced villainy.',
        },
        checklist: [
          'My protagonist wants something concrete and observable inside the story\'s timeframe.',
          'The protagonist has a believable contradiction rather than a neat list of quirks.',
          'The secondary character has an independent goal and dignity of their own.',
          'I have at least two physical gestures or habits that show character without abstract labels.',
        ],
        jaChecklist: [
          '主人公が物語の時間内で求める具体的な欲求がある。',
          '単なる癖の羅列ではなく、納得感のある内面の矛盾がある。',
          '相手役にも独自の目的と尊厳が与えられている。',
          '性格を形容詞で説明せず、仕草や話し方で示せる手がかりがある。',
        ],
        linkedLessons: [
          { track: 'creative', id: '04', title: 'Creative 04: Character Psychology: Desire, Wound, Contradiction & Agency', jaTitle: '創作 04：人物の心理学：欲望・傷・矛盾と主体性' },
          { track: 'creative', id: '06', title: 'Creative 06: Character Arcs: Positive, Flat, Negative & Subtle Shifts', jaTitle: '創作 06：キャラクターアーク：成長・不変・転落と微細な変化' },
          { track: 'expression', id: '05', title: 'Expression 05: Writing Vividly About People, Places & Memories', jaTitle: '表現 05：人・場所・記憶・関係性を鮮やかに描く' },
        ],
      },
      {
        id: 's4',
        step: 4,
        title: 'Conflict, Stakes & The Choice That Matters',
        jaTitle: '葛藤・賭け金・意味のある選択',
        goal: 'Clarify what resists your protagonist, what quietly escalates, and which irreversible choice defines the story.',
        jaGoal: '主人公を阻む抵抗、段階的な緊張の高まり、そして物語を決定づける選択を明確にします。',
        guidance:
          'Conflict does not require shouting, villains, or sword fights. As Janet Burroway and Anton Chekhov show, conflict is simply desire colliding with resistance - internal, interpersonal, social, or quiet situational pressure. Look for the single decision your protagonist cannot undo once made, even if the decision is as small as turning a tuning pin a quarter-turn left or locking a door.',
        jaGuidance:
          '葛藤とは怒鳴り合いや悪役との戦いだけではありません。「欲求と抵抗の衝突」です。たとえ小さな行動でも、一度選べば元に戻せない決定的な選択を探しましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Primary resistance',
            jaLabel: '欲求を阻む抵抗',
            prompt: 'What pushes back against the protagonist\'s desire (another person\'s will, their own misbelief, time running out, or an unspoken social rule)?',
            placeholder: 'e.g., Clara quietly insists on the detuning; Kenji\'s own rulebook says doing it deliberately ruins the instrument\'s integrity.',
          },
          {
            id: 'w2',
            label: 'Personal stakes',
            jaLabel: '何が失われるか（賭け金）',
            prompt: 'Why does this matter RIGHT NOW? What quiet loss of pride, trust, connection, or self-respect hangs in the balance?',
            placeholder: 'e.g., If Kenji insists on being right, he humiliates Clara on her last week in the house; if he compromises, he admits his neat rules cannot measure human grief.',
          },
          {
            id: 'w3',
            label: 'Point of pressure',
            jaLabel: '圧力が最大化する瞬間',
            prompt: 'What small discovery or escalation makes it impossible for the protagonist to stay neutral?',
            placeholder: 'e.g., While lifting the front panel, he finds a pencil date written on the wood from forty years ago and realizes the house is already half-packed in the hallway.',
          },
          {
            id: 'w4',
            label: 'The irreversible choice',
            jaLabel: '元に戻せない選択',
            prompt: 'What concrete action (or refusal to act) proves the character has crossed an emotional threshold?',
            placeholder: 'e.g., He pockets his electronic tuner, tunes the middle octave slightly flat by ear, and lets the note settle without announcing the concession.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Quiet Escalation & Choice',
          excerpt:
            'Beat 1 (Polite friction): Kenji points out the crack in the spruce bridge and recommends leaving the piano unstrung.\nBeat 2 (Escalation): Clara sets a crisp envelope on the bench and asks only for the middle three octaves, lowered half a step.\nBeat 3 (Discovery): Fetching water from the kitchen, Kenji notices stacked moving cartons labeled "Estate" and a single framed recital program left unboxed.\nThe Choice: Instead of delivering his prepared speech about acoustic tension, he turns off his digital strobe and lowers A-440 down to match the room.',
          takeaway:
            'Stakes feel weighty without melodrama because the decision directly tests the character\'s core pride.',
        },
        checklist: [
          'The protagonist actively makes a choice under pressure rather than having the ending happen to them.',
          'The stakes feel personally urgent to this character, even if they are quiet and domestic.',
          'Each beat raises pressure through cause and effect ("because of this") rather than random coincidence.',
        ],
        jaChecklist: [
          '主人公が受け身ではなく、圧力の中で自ら選択を下している。',
          '大事件でなくても、この人物にとって切実な賭け金（失うもの）がある。',
          '偶然の羅列ではなく、因果関係によって緊張が高まっている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '05', title: 'Creative 05: Conflict, Stakes & Quiet vs. External Tension', jaTitle: '創作 05：葛藤・賭け金・静かな緊張と外的な衝突' },
          { track: 'creative', id: '06', title: 'Creative 06: Character Arcs: Positive, Flat, Negative & Subtle Shifts', jaTitle: '創作 06：キャラクターアーク：成長・不変・転落と微細な変化' },
          { track: 'expression', id: '04', title: 'Expression 04: Emotional Granularity: Naming Subtle Feelings', jaTitle: '表現 04：感情の解像度を上げる：微細な内面を名づける' },
        ],
      },
      {
        id: 's5',
        step: 5,
        title: 'Setting, Sensory Atmosphere & Time Frame',
        jaTitle: '舞台・感覚的な空気・時間枠',
        goal: 'Ground your story in a tactile physical space where light, sound, objects, and time pressure carry subtext.',
        jaGoal: '光・音・手触り・小道具・時間の流れを通して、感情の背景を語る生きた舞台を設計します。',
        guidance:
          'Setting is never painted wallpaper behind talking heads. Use the physical room, weather, acoustics, and objects to echo or contrast the character\'s inner state (as Kate Chopin does with spring trees outside a grieving woman\'s window). Anchor at least three non-visual senses - sound, touch, temperature, or smell - and choose a tight time window so every minute counts.',
        jaGuidance:
          '舞台は単なる背景画ではありません。視覚だけに頼らず、音・温度・匂い・触覚を織り込み、登場人物の心理と響き合う（あるいは対照をなす）空間と時間幅を決めましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Primary physical space',
            jaLabel: '中心となる空間',
            prompt: 'Where do the key scenes happen, and what small physical constraint shapes how people move or avoid each other there?',
            placeholder: 'e.g., A narrow wood-paneled parlor smelling of cedar polish and wet wool; the upright piano sits against the rain-streaked garden window.',
          },
          {
            id: 'w2',
            label: 'Four-sense inventory',
            jaLabel: '五感のアンカー',
            prompt: 'List one sharp detail each for sound, texture/temperature, smell, and light - avoiding generic adjectives like "cozy" or "gloomy."',
            placeholder: 'e.g., Sound: brass pedal squeak and rain ticking on aluminum eaves. Touch: cool ivory keys slightly gritty with dust. Smell: lemon oil and roasted barley tea. Light: flat gray glare off wet persimmon leaves.',
          },
          {
            id: 'w3',
            label: 'Telling physical object',
            jaLabel: '意味を帯びる小道具',
            prompt: 'Choose one ordinary object that does literal work in the plot while quietly accumulating emotional weight.',
            placeholder: 'e.g., A felt mute strip wedged between strings, or a chipped teacup set too close to the music rack.',
          },
          {
            id: 'w4',
            label: 'Time frame & clock',
            jaLabel: '時間の区切り',
            prompt: 'When does the story open (enter late!), and what natural boundary marks its close (dusk, a departing train, closing hour)?',
            placeholder: 'e.g., Opens at 2:30 p.m. as Kenji sets his leather tool roll on the bench; closes just after dusk when streetlights blink on down the hill.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Sensory Atmosphere Sheet',
          excerpt:
            'Space: High-ceilinged parlor stripped of wall paintings, leaving pale rectangles on the plaster where frames used to hang.\nAcoustic cue: Each damped string rings dull and metallic before opening into a clean hum; outside, a delivery van idles twice and pulls away.\nTactile detail: Cold steel tuning pin resisting under the lever until it gives with a tiny dry pop.\nEmotional contrast: Crisp, orderly tools laid in a neat line beside a house quietly coming undone.',
          takeaway:
            'Not one sentence declares "the house felt sad." Pale rectangles on the plaster let the reader assemble the grief themselves.',
        },
        checklist: [
          'My setting engages at least three senses rather than relying only on visual description.',
          'At least one physical object or environmental detail reflects the story\'s unspoken tension.',
          'The time frame enters close to the turning point instead of summarizing days of routine.',
        ],
        jaChecklist: [
          '視覚だけでなく、聴覚・触覚・嗅覚など少なくとも3つの感覚が織り込まれている。',
          '小道具や空間の細部が、言葉にされない感情の緊張を映し出している。',
          '長い前置きを避け、転換点の近くから時間を切り取っている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '12', title: 'Creative 12: Worldbuilding, Setting & The Iceberg Principle', jaTitle: '創作 12：世界観構築・舞台設定と「氷山の原則」' },
          { track: 'creative', id: '13', title: 'Creative 13: Atmosphere, Sensory Immersion & Earned Symbolism', jaTitle: '創作 13：空気感・五感の没入と「必然の象徴」' },
          { track: 'expression', id: '01', title: 'Expression 01: Turning Vague Thoughts into Clear Language', jaTitle: '表現 01：漠然とした思いを、くっきりした言葉に変える' },
        ],
      },
      {
        id: 's6',
        step: 6,
        title: 'Scene Sequence & Structural Arc (3-Act, Kishotenketsu, or Chekhovian)',
        jaTitle: 'シーン構成と物語構造（三幕・起承転結・チェーホフ型）',
        goal: 'Choose a narrative shape that honestly serves your story and map 4-6 turning beats plus POV distance.',
        jaGoal: '物語の感情曲線に本当に合う構造を選び、4〜6個の転換ビートと視点距離を設計します。',
        guidance:
          'Never cram a quiet realization into a Hollywood combat formula. Pick the architecture that matches your story\'s engine: Three-Act or Fichtean Curve for escalating causal pressure; Kishotenketsu (Ki-Sho-Ten-Ketsu) when an unexpected juxtaposition reframes everything without a villain; or a Chekhovian epiphany arc where accumulating micro-details trigger an irreversible inner shift. Decide your POV and John Gardner psychic distance before drafting.',
        jaGuidance:
          'すべての物語を三幕構成に押し込む必要はありません。因果の激化なら三幕・フィヒテ曲線、対立なき視点転換なら起承転結、静かな気づきならチェーホフ型など、作品に合う器と視点を選びましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Chosen structural shape',
            jaLabel: '採用する構造と理由',
            prompt: 'Which shape fits your emotional payoff best (Three-Act, Fichtean Curve, Kishotenketsu, or Chekhovian Slice-of-Life), and why?',
            placeholder: 'e.g., Kishotenketsu blended with a quiet Chekhovian turn: no antagonist, just a Ten shift when Kenji sees the packed hallway.',
          },
          {
            id: 'w2',
            label: 'POV & psychic distance',
            jaLabel: '視点と心理的距離',
            prompt: 'Who filters the story (1st person, close 3rd limited, or distant omniscient), and what tense feels sharpest?',
            placeholder: 'e.g., Close third-person limited past tense inside Kenji\'s sensory perception (Gardner Level 3-4).',
          },
          {
            id: 'w3',
            label: '4-6 scene beats',
            jaLabel: '4〜6個のシーン展開',
            prompt: 'List each beat with what shifts in value or perception (remember George Saunders: link beats with "because" or meaningful reframing, not "and then").',
            placeholder: '1. Ki: Routine arrival and first jarring strike of C4.\n2. Sho: Clara\'s calm request to detune; Kenji resists with polite craft logic.\n3. Ten: Kitchen errand reveals moving boxes and an unboxed recital photo.\n4. Ketsu: Kenji lowers the pitch by ear; Clara listens from the doorway without thanking him.',
          },
          {
            id: 'w4',
            label: 'Closing resonance',
            jaLabel: '結末の余韻',
            prompt: 'What concrete image, sound, or quiet change should linger in the reader\'s ear on the final line?',
            placeholder: 'e.g., Walking down the wet stone steps hearing one slow chord struck upstairs, slightly flat and unmistakably warm.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: 4-Beat Kishotenketsu / Chekhovian Sequence',
          excerpt:
            'Shape: Kishotenketsu (Ki-Sho-Ten-Ketsu) in Close Third-Person Limited (Past).\n- Ki (Entry): Kenji opens the lid, strikes middle C, and hears the unmistakable buzz of a cracked bridge.\n- Sho (Development): Polite tug-of-war over the tuning fork; Clara refuses repair and insists on lowering pitch half a step.\n- Ten (Reframing): Going to rinse his dusty hands, he passes stacked boxes labeled with a charity thrift address and sees her sister\'s choral sheet music annotated "-1/2 step, winter."\n- Ketsu (Harmonization): He switches off the strobe meter, tunes by ear to her memory, packs his roll, and hears her test a single gentle triad as he latches the garden gate.',
          takeaway:
            'Every beat turns the reader\'s understanding slightly. Nothing is wasted on travel transitions or small talk.',
        },
        checklist: [
          'My chosen structure genuinely fits the story\'s emotional engine instead of forcing unnatural twists.',
          'Each planned scene shifts an emotional value, piece of knowledge, or power balance.',
          'Point of view and tense are deliberately chosen so I will not accidentally head-hop while drafting.',
        ],
        jaChecklist: [
          '選んだ構造が作品の感情的な核に無理なく合っている。',
          '各シーンで感情・認識・関係性のいずれかが確実に動いている。',
          '視点と時制が定まっており、執筆中に視点がぶれない設計になっている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '07', title: 'Creative 07: Narrative Structures', jaTitle: '創作 07：多様な物語構造' },
          { track: 'creative', id: '08', title: 'Creative 08: POV & Gardner\'s 5 Levels of Psychic Distance', jaTitle: '創作 08：視点と5段階の心理的距離' },
          { track: 'creative', id: '09', title: 'Creative 09: Scene vs. Summary & Pacing', jaTitle: '創作 09：シーンと要約、ペーシング' },
        ],
      },
      {
        id: 's7',
        step: 7,
        title: 'Complete First Draft (Permission to Write Imperfectly)',
        jaTitle: '初稿を最後まで書き切る（不完全でよい許可）',
        goal: 'Write the complete story from opening line to closing image without stopping to polish earlier paragraphs.',
        jaGoal: '途中の推敲をいったん止め、冒頭から結末まで物語を一息に書き切ります。',
        guidance:
          'Give yourself full permission to write an uneven, alive first draft (Anne Lamott\'s "shitty first draft"). If a line feels stiff or you cannot remember a street name, drop a bracketed marker like [CHECK DETAIL] and keep moving forward. Your only task here is to carry the story across the finish line so you have living clay to sculpt in Stage 8. Save a Snapshot when you hit the end!',
        jaGuidance:
          '初稿の目的は名文を書くことではなく、最後まで辿り着くことです。引っかかる箇所には [後で確認] のような目印だけ残して先へ進み、書き終えたらスナップショットを保存しましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Opening line / entry image',
            jaLabel: '書き出しの1文・情景',
            prompt: 'Drop the reader directly into motion, sound, or tension (skip waking up, commuting, or biography dumps).',
            placeholder: 'e.g., The second Kenji struck middle C, the spruce behind the hammers answered with a dry rattle.',
          },
          {
            id: 'w2',
            label: 'One rule for this draft',
            jaLabel: '初稿マイルール',
            prompt: 'Set one gentle boundary that defeats perfectionism during drafting (e.g., no backspacing full paragraphs, write 400 words before pausing).',
            placeholder: 'e.g., Keep moving forward; mark clunky dialogue with [TIGHTEN] and keep writing until the gate clicks shut.',
          },
          {
            id: 'w3',
            label: 'Mid-draft compass check',
            jaLabel: '中盤の羅針盤',
            prompt: 'If the story veers somewhere richer than your outline, note the surprise here instead of panicking.',
            placeholder: 'e.g., Clara turned out funnier and sharper than I planned - let her tease him about his electronic tuner.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Alive Rough-Draft Opening (Unpolished on Purpose)',
          excerpt:
            'The second Kenji struck middle C, the spruce behind the hammers answered with a dry, papery rattle. He held the key down and leaned his ear near the mahogany lip. A hairline crack, probably running two inches off the treble bridge. [CHECK ACTUAL BRIDGE PART NAME]\n\n"Still breathing?" Clara called from the hallway, carrying two cups that were too small for real tea.\n\n"Breathing," Kenji said, reaching for his felt strip. "Though it would prefer a warmer room."',
          takeaway:
            'Look at the bracketed placeholder [CHECK ACTUAL BRIDGE PART NAME]. Leaving small gaps unresolved preserves voice momentum instead of losing an hour to research.',
        },
        checklist: [
          'The draft reaches a real ending rather than stopping halfway to polish page one.',
          'Rough passages stay in my own natural phrasing and rhythm, leaving line-level smoothing for later passes.',
          'I saved a labeled Revision Snapshot ("First Complete Draft") before making structural edits.',
        ],
        jaChecklist: [
          '冒頭の手直しで止まらず、結末まで物語を書き切った。',
          '粗い箇所も無理に整えすぎず、自分自身の言葉と呼吸で初稿を書き進めた。',
          '大きな改稿に入る前に「初稿」のスナップショットを保存した。',
        ],
        linkedLessons: [
          { track: 'creative', id: '09', title: 'Creative 09: Scene vs. Summary, Pacing, White Space & Tension', jaTitle: '創作 09：シーンと要約・ペース配分・余白と緊張感' },
          { track: 'creative', id: '15', title: 'Creative 15: Short Fiction & Flash Fiction', jaTitle: '創作 15：短編小説とフラッシュフィクション' },
          { track: 'expression', id: '14', title: 'Expression 14: Revising Without Erasing Your Personality', jaTitle: '表現 14：自分の個性を消さずに推敲する技術' },
        ],
      },
      {
        id: 's8',
        step: 8,
        title: 'Structural & Scene-Level Revision (Cutting Throat-Clearing, Deepening Subtext)',
        jaTitle: '構造・シーン単位の改稿（前置きを削り、行間を深める）',
        goal: 'Cut warm-up paragraphs, tighten causal flow, and replace on-the-nose emotional explanations with action and subtext.',
        jaGoal: '助走のような冒頭を削り、シーン間の因果関係を整え、説明的な感情描写を行動と行間に置き換えます。',
        guidance:
          'Step away from your first draft for at least a day if you can, then read with fresh eyes. First check where the story REALLY starts - many first drafts warm up for two paragraphs before the true opening sentence arrives. Next audit George Saunders\'s causality test (does each beat happen "because" of the previous one?) and Andrew Stanton\'s "2 + 2" rule: wherever you wrote "he felt guilty" or "she explained her grief," replace the explicit "4" with concrete behavior, silence, or dialogue subtext.',
        jaGuidance:
          '可能なら一日置いてから初稿を読み直します。「本当の書き出し」はどこかを探し、前置きを削りましょう。感情を直接説明する箇所は、仕草・沈黙・会話のズレに置き換えて読者に「2+2」を委ねます。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Where the story truly begins',
            jaLabel: '本当の書き出し位置',
            prompt: 'Look at your first two paragraphs: what happens if you cut the opening warm-up and start on paragraph two or three?',
            placeholder: 'e.g., Cut the whole bus ride up the hill; start right on the cracked rattle of middle C.',
          },
          {
            id: 'w2',
            label: 'Causality & pacing audit',
            jaLabel: '因果とテンポの点検',
            prompt: 'Where does your own attention dip slightly? Identify one sluggish stretch to compress into summary or cut completely.',
            placeholder: 'e.g., The middle tea conversation repeats her request twice; trim 120 words and let her set the envelope down silently.',
          },
          {
            id: 'w3',
            label: 'Subtext & "2 + 2" upgrade',
            jaLabel: '行間と「2+2」の強化',
            prompt: 'Spot 1-2 lines where a character announces their feelings too directly, and rewrite them through evasion, gesture, or silence.',
            placeholder: 'e.g., Delete "I miss my sister every winter." Replace with Clara smoothing the corner of the penciled margin note without looking up.',
          },
          {
            id: 'w4',
            label: 'POV consistency check',
            jaLabel: '視点の一貫性確認',
            prompt: 'Verify you never slipped into another character\'s private thoughts unless your chosen POV genuinely permits it.',
            placeholder: 'e.g., Line 48 said "Clara secretly hoped he would refuse" - change to what Kenji can observe in her posture.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Before & After Subtext Revision',
          excerpt:
            'Draft 1 (On-the-nose): "I want it tuned low because my sister died three years ago and I miss her terribly," Clara said sadly. Kenji felt sorry for her and realized he was being stubborn.\n\nRevised (Subtext + Action): Clara rested two fingers on the flat wood above the keyboard. "Half a step down, please. November air always made the top notes sharp for her."\nKenji looked at the brass tuning fork in his palm, then clicked his digital meter shut.',
          takeaway:
            'Cutting the explicit emotion labels ("sadly," "felt sorry") doubles the emotional weight. Clicking the digital meter shut tells the reader everything.',
        },
        checklist: [
          'I tested cutting opening throat-clearing so the story enters at live tension.',
          'Every remaining scene shifts the situation or deepens the core question.',
          'Dialogue carries unspoken tension rather than characters explaining their own psychology.',
          'I saved a fresh Snapshot and compared it with my First Draft using the Diff view.',
        ],
        jaChecklist: [
          '冒頭の助走を削り、物語が動き出す地点から始められるか検証した。',
          '残したすべてのシーンが状況や問いを前に進めている。',
          '登場人物が自分の心理を解説しすぎず、会話に行間がある。',
          '改稿後のスナップショットを保存し、差分表示で変化を確認した。',
        ],
        linkedLessons: [
          { track: 'creative', id: '11', title: 'Creative 11: Dialogue, Subtext & The Power of Silence', jaTitle: '創作 11：会話・行間（サブテキスト）と沈黙の力' },
          { track: 'creative', id: '19', title: 'Creative 19: Professional Revision & Critique', jaTitle: '創作 19：多段階の推敲と合評' },
          { track: 'expression', id: '13', title: 'Expression 13: Removing Cliches, Filler & Artificial Sophistication', jaTitle: '表現 13：紋切り型・冗長表現・背伸びした気取りを見抜いて削る' },
        ],
      },
      {
        id: 's9',
        step: 9,
        title: 'Line Polish, Ending Resonance & Final Read-Aloud',
        jaTitle: '文体の研磨・結末の余韻・音読チェック',
        goal: 'Sharpen verbs, listen to sentence cadence aloud, protect your distinctive voice, and prepare a clean final manuscript.',
        jaGoal: '動詞とリズムを研ぎ澄まし、声に出して読んで自分の文体を守りながら完成稿に仕上げます。',
        guidance:
          'Ursula K. Le Guin reminds writers that prose exists in the ear and body before the eye. Read your entire story aloud slowly without skipping a single word. Notice where your breath catches, where sentences march in identical lengths, where an adverb props up a weak verb ("walked quietly" → "crept" or "slipped"), and whether the last line stops at peak resonance instead of lingering one sentence too long. Run Craft Check below as a quiet surface mirror, never a mechanical censor.',
        jaGuidance:
          '作品全体を必ず声に出して通読しましょう。息継ぎが不自然な箇所、同じ長さの文が続く箇所、弱い動詞を副詞で補っている箇所を耳で拾い、結末が最も響く一行で潔く閉じます。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Read-aloud friction spots',
            jaLabel: '音読で引っかかった箇所',
            prompt: 'Note 2-3 sentences where your tongue stumbled, cadence turned flat, or a word echoed accidentally.',
            placeholder: 'e.g., Paragraph 6 uses "quietly" twice in three lines; sentence 4 runs 42 words without a clean breath.',
          },
          {
            id: 'w2',
            label: 'Voice-immunity phrases',
            jaLabel: '絶対に削らない自分の声',
            prompt: 'List 2-3 phrasing quirks, images, or rhythmic choices that sound unmistakably like YOU and must survive line-editing.',
            placeholder: 'e.g., "cups that were too small for real tea" and the metallic taste of the damp room.',
          },
          {
            id: 'w3',
            label: 'Final-line audit',
            jaLabel: '結末の一行の検証',
            prompt: 'Test cutting your very last sentence: does the second-to-last image actually land harder and leave more room for the reader?',
            placeholder: 'e.g., Cut the final summary sentence explaining how Kenji felt wiser; end on the faint flat triad drifting down the wet garden steps.',
          },
          {
            id: 'w4',
            label: 'Title & closing note',
            jaLabel: 'タイトルと仕上げ',
            prompt: 'Try three candidate titles (one concrete object, one subtle phrase, one understated action) and pick the one that widens the story\'s meaning.',
            placeholder: 'e.g., "Half a Step Down" / "The Second Visit" / "Winter Pitch" → pick "Winter Pitch."',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Final Ending Cut & Read-Aloud Polish',
          excerpt:
            'Before final trim:\nAt the bottom of the stone steps, he paused with his hand on the iron latch. Upstairs, behind the rain-fogged window, three notes sounded together - slightly low, warm, and steady. He realized then that perfection was never the point of his trade, and walked home changed.\n\nAfter final trim:\nAt the bottom of the stone steps, he paused with his hand on the iron latch. Behind the rain-fogged parlor window, three notes sounded together: slightly low, steady, unhurried. He let the latch click shut and walked down toward the bus stop.',
          takeaway:
            'Deleting the neat moral ("He realized then...") hands the emotional insight directly to the reader, where it lasts ten times longer.',
        },
        checklist: [
          'I read the complete story aloud from title to final period and smoothed every awkward stumble.',
          'Strong nouns and kinetic verbs carry the prose instead of stacked modifiers or vague intensifiers.',
          'The ending stops on a resonant image or shift rather than over-explaining the theme.',
          'My finished manuscript is saved locally and exported cleanly (.md, .txt, or Print/PDF).',
        ],
        jaChecklist: [
          'タイトルから最後のピリオドまで声に出して通読し、リズムの引っかかりを整えた。',
          '過剰な修飾語ではなく、的確な名詞と動きのある動詞が文章を支えている。',
          'テーマを解説しすぎず、余韻の残るイメージや変化で物語を閉じている。',
          '完成稿を保存し、必要に応じて書き出し（Markdown・テキスト・PDF）を行った。',
        ],
        linkedLessons: [
          { track: 'creative', id: '14', title: 'Creative 14: Literary Prose Style, Metaphor & Experimentation', jaTitle: '創作 14：文学的文体・比喩の技法と実験的精神' },
          { track: 'expression', id: '07', title: 'Expression 07: Sentence Craft, Rhythm, Cadence & Paragraphs', jaTitle: '表現 07：文のクラフト、リズム、抑揚、意味ある段落' },
          { track: 'creative', id: '20', title: 'Creative 20: Manuscript Prep & Publishing Pathways', jaTitle: '創作 20：原稿書式と出版への道筋' },
        ],
      },
    ],
  },

  {
    slug: 'novel',
    title: 'Novel Architecture & Manuscript Workshop: Building a Full-Length Book',
    jaTitle: '長編小説設計・原稿ワークショップ：一冊の本を組み上げる',
    subtitle: 'Design a resilient long-form story engine, draft anchor chapters, and prepare a serious manuscript.',
    jaSubtitle: '5万〜11万語を支える強固な物語エンジンを設計し、主要章の執筆から推敲・投稿準備まで進めます。',
    stageCountLabel: '9 stages',
    jaStageCountLabel: '全9ステージ',
    targetLength: '50,000-110,000 words',
    jaTargetLength: '目安 50,000-110,000語',
    archetype: 'fiction',
    defaultProjectTitle: 'Untitled Novel',
    summary:
      'A novel succeeds when character psychology, world pressures, subplots, and structural turns reinforce each other over dozens of chapters. Flexible for Architects, Discovery writers, and Hybrids alike.',
    jaSummary:
      '長編小説の要は、人物の心理・世界の法則・サブプロット・大きな構造転換が数十章にわたって響き合うことです。設計型・発見型・ハイブリッド型のいずれにも適応します。',
    ownershipNote:
      'Long-form fiction earns its soul through lived curiosity and sustained personal obsession. Keep the world, cast, and manuscript voice authentically yours across every chapter.',
    jaOwnershipNote:
      '長編の魂は書き手自身の尽きない好奇心と持続的な視点から生まれます。世界観も人物も文章の呼吸も、すべてあなた自身の手で育てましょう。',
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Core Concept, Genre Promise & Central Question',
        jaTitle: '中核コンセプト・ジャンル約束・中心的な問い',
        goal: 'Test whether your premise carries enough structural fuel for a full-length book and clarify its genre contract.',
        jaGoal: '長編一冊を支えるだけの推進力が着想にあるかを検証し、読者へのジャンル上の約束を定めます。',
        guidance:
          'Many promising ideas run out of fuel at chapter four because they are single-twist vignettes rather than book-sized engines. A novel-scale premise generates cascading consequences: solving problem A inevitably triggers problem B. Clarify your target category and realistic debut length (e.g., 70k-90k for mystery/romance, 70k-100k for literary, 90k-120k for sci-fi/fantasy), your elemental genre promises (wonder, dread, inquiry, relationship), and the central dramatic question that binds page 1 to page 300.',
        jaGuidance:
          '長編に向く着想は、問題Aを解決すると次の問題Bが連鎖的に立ち上がる推進力を持っています。想定ジャンルと語数規模、読者に届ける感情的約束、物語全体を貫く中心的な問いを言葉にしましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'High-pressure concept pitch',
            jaLabel: '長編コンセプトの要約',
            prompt: 'Write a 3-sentence concept pitch naming protagonist, disruptive event, escalating conflict, and world/human stakes.',
            placeholder: 'e.g., A disgraced coastal surveyor is hired to chart seven tidal islands whose iron fog erases ordinary ink from navigation charts...',
          },
          {
            id: 'w2',
            label: 'Genre & emotional contract',
            jaLabel: 'ジャンルと読者の期待',
            prompt: 'What genre (or crossover) are you writing, what target word count fits it, and what emotional satisfactions must the book deliver?',
            placeholder: 'e.g., Speculative Maritime Mystery (~90,000 words): atmospheric wonder, fair-play investigative clues, and an earned moral reckoning.',
          },
          {
            id: 'w3',
            label: 'Central dramatic & thematic question',
            jaLabel: '中心的な物語の問い',
            prompt: 'State both the external plot question ("Will they...?") and the deeper thematic inquiry ("What does it cost to...?").',
            placeholder: 'e.g., External: Can Mara chart the vanishing shoals before the winter fleet sails? Internal: When does loyalty to a craft become complicity with an empire?',
          },
          {
            id: 'w4',
            label: 'Two literary/genre touchstones',
            jaLabel: '対比となる参照作（コンプ）',
            prompt: 'Name 2 existing books or films whose tone, pacing, or audience intersects with yours - and note what makes YOUR book distinct.',
            placeholder: 'e.g., Atmospheric coastal mystery meets historical cartography ethics, told through a pragmatic working-class protagonist.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Novel Concept Brief for "Salt and Lantern"',
          excerpt:
            'Concept: Mara Sato, a coastal hydrographer stripped of her guild seal after refusing to falsify a harbor depth report, takes a private contract to map the Salt Shoals - an archipelago where shifting brine mists dissolve standard ink unless mixed with scarce local quarry salt. When she discovers the previous surveyor did not drown by accident, charting the coast turns into a race to expose who profits from shipwrecks.\n\nGenre & Target: Low-Fantasy Maritime Mystery, ~92,000 words.\nCentral Question: Can an honest map survive in a port built on profitable secrets?',
          takeaway:
            'Look at the cascading engine: guild disgrace → dangerous contract → discovery of foul play → civic conspiracy. That naturally supports 25+ chapters.',
        },
        checklist: [
          'My concept produces cascading complications rather than one isolated dilemma.',
          'I can name the core emotional promises my intended genre readers expect.',
          'Both the external plot question and the inner thematic question are sharp and connected.',
        ],
        jaChecklist: [
          '1つの事件で終わらず、連鎖的な展開を生む長編向きの推進力がある。',
          '想定する読者・ジャンルが求める感情的な満足（約束）を把握している。',
          '外的なプロットの問いと内的なテーマの問いが結びついている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '02', title: 'Creative 02: Premise Development & Promise-Progress-Payoff', jaTitle: '創作 02：前提の発展・劇的緊張と「約束・進展・回収」' },
          { track: 'creative', id: '16', title: 'Creative 16: Genre Conventions & Subversion', jaTitle: '創作 16：ジャンルの約束と刷新' },
          { track: 'creative', id: '18', title: 'Creative 18: Scaling to a Full-Length Novel', jaTitle: '創作 18：短編から長編小説への拡張' },
        ],
      },
      {
        id: 's2',
        step: 2,
        title: 'Worldbuilding Iceberg & Rules of Place',
        jaTitle: '世界観の氷山と「場所のルール」',
        goal: 'Build a lived-in social, physical, or speculative world governed by clear limits and costs - without falling into lore-dumping.',
        jaGoal: '設定解説に溺れず、明確な制約・代償・日常への影響を備えた立体的な世界を設計します。',
        guidance:
          'Whether you are writing contemporary Tokyo, Victorian London, or a secondary-world fantasy, every novel needs an Iceberg World Bible: know enough beneath the surface to keep logic rock-solid, yet reveal only the telling 10% through character friction. Follow Brandon Sanderson\'s second and third laws: limitations and costs create far more tension than powers, and expanding the daily economic/cultural ripples of ONE strong premise beats piling on ten shallow gimmicks.',
        jaGuidance:
          '現代小説でも歴史小説でもファンタジーでも、世界設定は「氷山の一角」が鉄則です。能力や魅力よりも「制限・代償・不自由さ」を定め、1つの設定が経済や日常の習慣にどう波及するかを掘り下げましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Core constraint or rule',
            jaLabel: '世界を縛る中心ルール',
            prompt: 'What physical, social, historical, or speculative rule shapes everyday life in your novel - and what are its strict limits or costs?',
            placeholder: 'e.g., Brine fog corrodes brass instruments and erases ordinary ink within 48 hours; only salt-bound ink lasts, controlled by one harbor syndicate.',
          },
          {
            id: 'w2',
            label: 'Daily-life ripples (expand before adding)',
            jaLabel: '日常・経済への波及',
            prompt: 'Trace 3 concrete downstream consequences of your setting (jobs, slang, architecture, food, class tensions, rituals).',
            placeholder: 'e.g., 1. Pilots memorize sung rhymes of reef depths; 2. Counterfeit salt-ink is a capital crime; 3. Lighthouse keepers trade dried kelp for fresh water.',
          },
          {
            id: 'w3',
            label: 'Pressure points & geography',
            jaLabel: '舞台となる主要拠点',
            prompt: 'Name 3-4 recurring physical locations that contrast in mood, power, and sensory texture.',
            placeholder: 'e.g., The Guild Drafting Hall (dry cedar, cold hierarchy), Old Pier Nine (diesel, kelp, gossip), and Lantern Rock (wind-scoured shale).',
          },
          {
            id: 'w4',
            label: 'Anti-lore-dump rule',
            jaLabel: '説明過多を防ぐ約束',
            prompt: 'How will you show these rules in action through friction and mistakes rather than encyclopedic prologues?',
            placeholder: 'e.g., Show Mara\'s borrowed logbook smearing into gray streaks mid-crossing instead of lecturing on fog chemistry.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Iceberg Rulebook ("Salt and Lantern")',
          excerpt:
            'Core Rule & Limit: Salt-bound ink fixes coordinates permanently in the Salt Shoals, but harvesting pure quarry salt requires low-tide dives that scar divers\' lungs within five years.\n\nSocial Ripple: Because durable charts are costly, shipping captains rent single-voyage charts from the Harbor Board instead of owning them - giving the Board quiet monopoly power over which islands officially exist.\n\nSensory Signature: Damp wool, iron-tasting fog, brass calipers wiped dry with oiled rags every twenty minutes.',
          takeaway:
            'One grounded constraint immediately generates economics, class injustice, sensory texture, and plot danger without a single page of dry history.',
        },
        checklist: [
          'My setting has concrete limitations, costs, or social rules that actively obstruct the protagonist.',
          'At least three everyday details (work, speech, architecture, or economy) grow logically from the premise.',
          'I have avoided "Worldbuilder\'s Disease": my notes serve the actual plot rather than delaying drafting indefinitely.',
        ],
        jaChecklist: [
          '世界の制約・代償・社会規範が、主人公の行動に具体的な摩擦を生んでいる。',
          '仕事・言葉・建築・経済など、少なくとも3つの日常要素が中核設定から自然に派生している。',
          '設定沼にはまらず、本編のドラマに直結する情報に絞れている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '12', title: 'Creative 12: Worldbuilding, Setting & Immersion', jaTitle: '創作 12：世界観・舞台設定と五感の没入' },
          { track: 'creative', id: '16', title: 'Creative 16: Genre Conventions & Subversion', jaTitle: '創作 16：ジャンルの約束と刷新' },
          { track: 'expression', id: '02', title: 'Expression 02: Observing & Describing Precisely', jaTitle: '表現 02：観察と具体的な描写' },
        ],
      },
      {
        id: 's3',
        step: 3,
        title: 'Protagonist, Antagonist & Relationship Web',
        jaTitle: '主人公・敵対者・人間関係網',
        goal: 'Design an ensemble whose competing philosophies, loyalties, and character arcs force constant dramatic friction.',
        jaGoal: '異なる信念・利害・変化の軸を持つ主要人物たちを配置し、関係性そのものが物語を動かす構造を作ります。',
        guidance:
          'In a novel, character architecture is plot architecture. Define your protagonist\'s arc type (K.M. Weiland\'s Positive Change, Flat Arc, or Negative/Tragic Arc), starting misbelief, and Sanderson sliders (Proactivity, Relatability, Capability). Then build an antagonist - human, institutional, or relational - who believes they are the rational hero of their own story. Populate your relationship web with thematic foils who argue different answers to your central question.',
        jaGuidance:
          '長編では人物設計がそのままプロット設計になります。主人公の変化の型（成長・不変・転落）と出発点の思い込みを定め、自分なりの正義を持つ敵対者や、主題への異なる答えを体現する対照人物（フォイル）を配置しましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Protagonist arc & starting misbelief',
            jaLabel: '主人公のアークと思い込み',
            prompt: 'Choose Positive, Flat, or Negative arc. What protective misbelief ("Lie") holds them back on page 1, and what truth challenges it?',
            placeholder: 'e.g., Positive Change Arc. Misbelief: "If my measurements are flawless, politics cannot touch me." Truth: neutrality in an unjust system quietly serves the powerful.',
          },
          {
            id: 'w2',
            label: 'Antagonist\'s coherent logic',
            jaLabel: '敵対者の筋の通った正義',
            prompt: 'Who (or what force) opposes the protagonist, what do they genuinely want, and why do they consider their methods necessary?',
            placeholder: 'e.g., Harbor Commissioner Vane hides the western shoal charts not out of cartoon malice, but to block foreign warships and protect local dockworkers\' monopoly.',
          },
          {
            id: 'w3',
            label: '2-3 thematic foils & allies',
            jaLabel: '対照人物と味方の配置',
            prompt: 'Sketch 2-3 key supporting characters whose values clash with both the protagonist and each other.',
            placeholder: 'e.g., Tomas (pragmatic boat pilot who prefers quiet bribes to futile crusades); Lin (young apprentice diver who believes truth should be public no matter the cost).',
          },
          {
            id: 'w4',
            label: 'Dynamic relationship fault line',
            jaLabel: '変化し続ける関係性の亀裂',
            prompt: 'Which central relationship (mentor/student, siblings, rivals, romantic partners) will bend, crack, or deepen across the whole book?',
            placeholder: 'e.g., Mara and Tomas start as wary coworkers trading dry insults, grow into genuine trust, then fracture at the midpoint when Tomas hides a ledger page to save his brother.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Thematic Relationship Web',
          excerpt:
            '- Mara (Protagonist, Positive Arc): High Capability, moderate Likability (prickly, stubborn), rising Proactivity. Starts believing technical honesty is separate from civic courage.\n- Commissioner Vane (Antagonist): Methodical, paternalistic, genuinely remembers the blockade famine of twenty years ago; sees secrecy as the price of harbor survival.\n- Tomas (B-Story Foil/Partner): Warm, improvisational, loyal to individuals over institutions. Challenges Mara\'s rigidity while forcing her to weigh real human collateral.',
          takeaway:
            'Every major character answers the book\'s central question differently, guaranteeing lively scenes whenever any two of them share a room.',
        },
        checklist: [
          'My protagonist has clear agency and a defined arc trajectory (Positive, Flat, or Negative).',
          'The opposing force has coherent, human motivation rather than being wicked for convenience.',
          'Supporting characters have distinct voices, independent stakes, and thematic friction with the lead.',
        ],
        jaChecklist: [
          '主人公に明確な主体性と変化の軌道（成長・不変・転落）がある。',
          '敵対者が都合のよい悪役ではなく、納得できる独自の動機を持っている。',
          '脇役それぞれに独自の声・利害・主人公との価値観の摩擦がある。',
        ],
        linkedLessons: [
          { track: 'creative', id: '04', title: 'Creative 04: Character Psychology: Desire, Wound, Contradiction & Agency', jaTitle: '創作 04：人物の心理学：欲望・傷・矛盾と主体性' },
          { track: 'creative', id: '05', title: 'Creative 05: Conflict, Stakes & Quiet vs. External Tension', jaTitle: '創作 05：葛藤・賭け金・静かな緊張と外的な衝突' },
          { track: 'creative', id: '06', title: 'Creative 06: Character Arcs: Positive, Flat, Negative & Subtle Shifts', jaTitle: '創作 06：キャラクターアーク：成長・不変・転落と微細な変化' },
        ],
      },
      {
        id: 's4',
        step: 4,
        title: 'Macro-Architecture & Alternative Structure Blueprint',
        jaTitle: '大構造の設計と多様なアーキテクチャ',
        goal: 'Choose a macro-structure that prevents Act II sag and binds external turning points directly to inner change.',
        jaGoal: '中盤の中だるみを防ぎ、外的な事件の転換点と主人公の内面の変化を噛み合わせる大構造を設計します。',
        guidance:
          'Treat structure as a load-bearing skeleton, never a paint-by-numbers cage. Most full-length novels benefit from four clear anchor points (Crossing into the main problem ~20-25%, Midpoint paradigm shift ~50%, All Is Lost / Crisis ~75%, and Climax ~90%), yet you may equally build a braided dual-timeline, a multi-POV ensemble, a Freytag tragic descent, or nested Kishotenketsu movements. Ensure the Midpoint shifts your protagonist from reactive coping to proactive choice.',
        jaGuidance:
          '構造は型枠ではなく建物を支える骨組みです。25%の越境、50%の中間点での認識転換、75%の危機、90%のクライマックスを軸にしてもよく、二時間軸の編み込みや群像劇、悲劇的ピラミッドなど作品に最も合う骨組みを選びましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Macro architecture & POV plan',
            jaLabel: '大構造と視点計画',
            prompt: 'Which overall architecture fits your novel (3-Act/4-Part, Dual-Timeline Braided, Multi-POV Ensemble, or Tragic Pyramid), and how many POVs will carry it?',
            placeholder: 'e.g., 4-Part Mystery/Adventure structure with 1 primary POV (Mara) plus brief 3-chapter interlude letters from the vanished surveyor.',
          },
          {
            id: 'w2',
            label: 'Act I turn (Crossing the threshold)',
            jaLabel: '第一幕の転換点（後戻りできない越境）',
            prompt: 'What inciting disruption shakes the status quo, and what irreversible choice locks the protagonist into the main journey?',
            placeholder: 'e.g., Mara signs the private survey charter and discovers the previous surveyor\'s brass compass wedged under the boat\'s floorboards.',
          },
          {
            id: 'w3',
            label: 'Midpoint turn (Reactive → Proactive)',
            jaLabel: '中間点の転換（受動から能動へ）',
            prompt: 'What revelation, false victory, or hard defeat near 50% rewrites the protagonist\'s goal and forces them onto the offensive?',
            placeholder: 'e.g., Mara proves the harbor charts were deliberately falsified; instead of merely finishing her contract, she decides to map the forbidden western channel herself.',
          },
          {
            id: 'w4',
            label: 'Crisis & climactic payoff',
            jaLabel: '最大の危機とクライマックスの決着',
            prompt: 'What strips away the protagonist\'s safety net near 75%, and what ultimate choice resolves BOTH the external plot and internal arc?',
            placeholder: 'e.g., Crisis: Her finished map is confiscated and Tomas is arrested. Climax: She navigates the winter convoy blind by memorized rhyme, exposing the Board publicly at the risk of her license.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: 4-Anchor Macro Blueprint',
          excerpt:
            '- Act I (0-25%): Disgraced hydrographer accepts a suspicious island survey; discovers her predecessor\'s disappearance was staged.\n- Act II-A (25-50%): Try-Fail charting expeditions; deepening bond with pilot Tomas; Midpoint revelation that the Harbor Board owns the salvage firms profiting from wrecks.\n- Act II-B (50-75%): Mara goes proactive, smuggling salt-ink to build an open public chart; Board raids the boathouse and arrests Tomas; Mara\'s faith in pure neutrality shatters.\n- Act III (75-100%): Storm-night convoy test; Mara pairs technical mastery with public courage, forcing the port charter open while accepting the personal cost.',
          takeaway:
            'Every external turning point forces an internal reassessment. That linkage is the antidote to a busy yet emotionally hollow middle.',
        },
        checklist: [
          'My macro structure includes a genuine Midpoint shift that raises stakes and changes the protagonist\'s strategy.',
          'Each major plot turning point connects directly to the protagonist\'s internal misbelief or central question.',
          'The POV count is lean enough to maintain strong reader intimacy without fragmenting momentum.',
        ],
        jaChecklist: [
          '中盤（中間点）で認識や作戦が大きく変わり、受動から能動へ移る転換点がある。',
          '大きな出来事の節目が、主人公の内面の問いや思い込みと直結している。',
          '視点人物の数が過剰にならず、物語の推進力と親密さを保てる計画である。',
        ],
        linkedLessons: [
          { track: 'creative', id: '07', title: 'Creative 07: Narrative Structures', jaTitle: '創作 07：多様な物語構造' },
          { track: 'creative', id: '18', title: 'Creative 18: Scaling to a Full-Length Novel', jaTitle: '創作 18：短編から長編小説への拡張' },
          { track: 'creative', id: '08', title: 'Creative 08: POV & Gardner\'s 5 Levels of Psychic Distance', jaTitle: '創作 08：視点と5段階の心理的距離' },
        ],
      },
      {
        id: 's5',
        step: 5,
        title: 'Subplots, B-Stories & Thematic Echoes',
        jaTitle: 'サブプロット・Bストーリー・主題の響き合い',
        goal: 'Design 1-3 subplots that enrich emotional texture, complicate the main plot, and close in satisfying order.',
        jaGoal: '本筋を単なる水増しではなく感情と主題の両面から深める1〜3本のサブプロットを編み込みます。',
        guidance:
          'Subplots are not side quests bolted on to inflate word count. The strongest B-stories (a testing friendship, a slow-burn romance, a family obligation, a quiet mystery) mirror or challenge the A-plot\'s theme AND physically collide with the A-plot at the crisis or climax. Use Mary Robinette Kowal\'s nested M.I.C.E. brackets: close secondary threads cleanly so the final pages feel inevitable rather than tangled.',
        jaGuidance:
          'サブプロットは語数を稼ぐ寄り道ではありません。人間関係や小さな謎などのBストーリーが、本筋のテーマを別の角度から照らし、終盤の危機やクライマックスで本筋と実際に交差するよう編み込みましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Primary B-story (emotional heart)',
            jaLabel: '主要Bストーリー（感情の軸）',
            prompt: 'What relationship or personal subplot carries the book\'s emotional warmth, intimacy, or moral mirror alongside the main external plot?',
            placeholder: 'e.g., Mara and Tomas\'s evolving partnership as he quietly hides his brother\'s debt to the Harbor Board.',
          },
          {
            id: 'w2',
            label: 'Secondary thread or mystery',
            jaLabel: '副次的な糸口・謎',
            prompt: 'Add at most 1-2 smaller threads (e.g., a mentor\'s secret, a rival\'s ambition, a recurring motif) that deepen the world.',
            placeholder: 'e.g., Young diver Lin secretly teaching harbor kids to read the banned tide rhymes.',
          },
          {
            id: 'w3',
            label: 'Collision point with A-plot',
            jaLabel: '本筋（Aプロット）との交差点',
            prompt: 'Where does a B-story complication directly sabotage - or unexpectedly rescue - the protagonist\'s A-plot plan?',
            placeholder: 'e.g., Tomas\'s secret debt exposes Mara\'s hidden chart at 70%, yet Lin\'s memorized tide rhymes save the storm convoy at 90%.',
          },
          {
            id: 'w4',
            label: 'Thread closure order',
            jaLabel: '伏線と糸口の回収順',
            prompt: 'Verify how each open promise closes in the final act without leaving dangling subplots.',
            placeholder: 'e.g., Close convoy crisis (Event) → expose Commissioner Vane (Inquiry) → rebuild honest trust with Tomas (Character/B-story).',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Story Weave Map',
          excerpt:
            '- A-Plot (Inquiry/Event): Map the Salt Shoals and expose the falsified harbor charts.\n- B-Story (Relationship): Mara learning to trust Tomas despite his messy pragmatism.\n- C-Thread (Thematic Echo): Apprentice diver Lin keeping a pocket notebook of sung reef verses.\n\nCollision: At Chapter 19, Mara\'s rigid suspicion pushes Tomas away right when she needs his boat; at Chapter 24, Lin\'s oral tide verses bridge the gap where written salt-ink fails in the storm.',
          takeaway:
            'Because the subplots alter the outcome of the main climax, cutting them would collapse the book - the surest test of earned subplot design.',
        },
        checklist: [
          'Every subplot echoes or challenges the novel\'s central thematic question.',
          'At least one subplot physically collides with the A-plot near the Crisis or Climax.',
          'The number of subplots stays disciplined (1-3) so the main narrative never loses focus.',
        ],
        jaChecklist: [
          'すべてのサブプロットが本編のテーマ的な問いを照らし返している。',
          '少なくとも1つのサブプロットが終盤の危機やクライマックスで本筋と直接交差する。',
          'サブプロットを増やしすぎず（1〜3本）、主軸の焦点を保てている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '10', title: 'Creative 10: Subplots, Secondary Characters & Structural Weaving', jaTitle: '創作 10：サブプロット・脇役設計と構造の編み込み' },
          { track: 'creative', id: '03', title: 'Creative 03: Theme & Moral Question: Exploring Without Preaching', jaTitle: '創作 03：テーマと倫理的問い：説教せずに探究する' },
          { track: 'creative', id: '18', title: 'Creative 18: Scaling to a Full-Length Novel', jaTitle: '創作 18：短編から長編小説への拡張' },
        ],
      },
      {
        id: 's6',
        step: 6,
        title: 'Act-by-Act & Chapter Roadmap (Flexible for Architects & Discovery Writers)',
        jaTitle: '幕・章ロードマップ（設計型にも発見型にも対応）',
        goal: 'Build a right-sized drafting map - detailed chapter cards, "headlights" act milestones, or a Discovery compass.',
        jaGoal: '自分の気質に合わせ、詳細な章立て・中距離の「ヘッドライト計画」・発見型コンパスのいずれかで執筆の道筋を作ります。',
        guidance:
          'One outlining method does not fit every novelist. Architects thrive on chapter-by-chapter beats tracking Goal, Conflict, and Outcome ("Yes, but..." / "No, and..."). Discovery writers often choke on rigid 40-chapter spreadsheets and write better with a Hybrid "headlights" map: outline the next 3-4 chapters clearly while keeping distant milestones flexible. Choose the granularity that keeps you excited to open the page tomorrow.',
        jaGuidance:
          'すべての作家に同じアウトライン法が合うわけではありません。緻密な章カード（設計型）、次の3〜4章だけ見通すヘッドライト法（ハイブリッド型）、主要節目だけ置くコンパス法（発見型）から、明日書く気力が湧く粒度を選びましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Your drafting temperament',
            jaLabel: '自分の執筆スタイル',
            prompt: 'Are you working as an Architect (full chapter map), Hybrid ("headlights" 3-5 chapters ahead), or Discovery writer (compass + key milestones)?',
            placeholder: 'e.g., Hybrid: detailed cards for Chapters 1-6, loose 1-line signposts for Acts II and III.',
          },
          {
            id: 'w2',
            label: 'Act I chapter sequence',
            jaLabel: '第一幕の章構成',
            prompt: 'Sketch your opening 4-6 chapters: what scene value shifts in each chapter, and what quiet question pulls the reader into the next?',
            placeholder: 'Ch 1: Guild hearing + disgrace (Status → Ruin)\nCh 2: Private offer at Pier Nine (Caution → Curiosity)\nCh 3: First mist crossing & compass find (Routine → Suspicion)',
          },
          {
            id: 'w3',
            label: 'Try-Fail cycles for Act II',
            jaLabel: '第二幕の試行と挫折サイクル',
            prompt: 'Sketch 3 escalating attempts in the middle act using "Yes, but..." or "No, and furthermore..." outcomes.',
            placeholder: '1. Steals old dock ledger → Yes, gets dates, BUT reveals Tomas\'s brother signed one.\n2. Confronts Commissioner Vane → No, he stays calm, AND cuts off her salt-ink supply.',
          },
          {
            id: 'w4',
            label: 'Sustainable weekly drafting rhythm',
            jaLabel: '持続可能な執筆リズム',
            prompt: 'Set an honest weekly word or session cadence you can maintain without burning out (e.g., 4 mornings x 500 words).',
            placeholder: 'e.g., Four 45-minute sessions per week (~2,000 words/week), drafting cleanly before touching line edits.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Hybrid "Headlights" Roadmap',
          excerpt:
            'Style: Hybrid (Detailed Act I + Milestone Compass for Acts II-III).\n- Ch. 1 (3,000w): Mara refuses to alter depth readings for Pier Four; stripped of guild brass seal. Chapter hook: a salt-stained courier envelope slides under her door.\n- Ch. 2 (3,200w): Meets boat pilot Tomas at dawn; discovers why no licensed surveyor will touch the Salt Shoals.\n- Ch. 3 (3,500w): First fog run; ordinary ink melts off her spare pad; finds predecessor\'s cracked compass wedged in the bilge.\n- Act II Compass: 3 Try-Fail cycles → Midpoint harbor ledger reveal → Boathouse raid.\n- Act III Compass: Storm-night convoy + public reckoning.',
          takeaway:
            'Every chapter has a clear shift and a clean reason for the reader to turn the page, while leaving room for live creative discovery.',
        },
        checklist: [
          'My roadmap matches my actual creative temperament instead of causing outline paralysis.',
          'Each planned chapter shifts a dramatic value or raises a concrete question.',
          'I included at least two Try-Fail escalations so the middle act keeps building pressure.',
        ],
        jaChecklist: [
          '自分の執筆気質に合った粒度で、書く意欲を削がないロードマップになっている。',
          '予定している各章に状況の変化や次の章へ引く問いがある。',
          '中盤が平坦にならないよう、試行と悪化の連鎖（Try-Fail）が組み込まれている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '07', title: 'Creative 07: Narrative Structures Without Dogma', jaTitle: '創作 07：ドグマなき物語構造' },
          { track: 'creative', id: '09', title: 'Creative 09: Scene vs. Summary, Pacing, White Space & Tension', jaTitle: '創作 09：シーンと要約・ペース配分・余白と緊張感' },
          { track: 'creative', id: '18', title: 'Creative 18: Scaling to a Full-Length Novel', jaTitle: '創作 18：短編から長編小説への拡張' },
        ],
      },
      {
        id: 's7',
        step: 7,
        title: 'Opening Chapters Draft (Voice, Hook & Promise)',
        jaTitle: '冒頭章の執筆（声・フック・読者への約束）',
        goal: 'Draft your opening chapter(s) establishing narrative voice, psychic distance, sensory world, and clear genre promises.',
        jaGoal: '物語の声・視点距離・五感のリアリティ・ジャンル上の約束が立ち上がる冒頭章を執筆します。',
        guidance:
          'Your opening chapters have one supreme duty: invite the reader effortlessly into John Gardner\'s "vivid and continuous dream." Avoid starting with an alarm clock, a mirror description, or a three-page history textbook. Drop your protagonist into a telling small action that displays both their competence and their friction with the world, while planting the tone and plot promises that the finale will eventually pay off.',
        jaGuidance:
          '冒頭章の最大の使命は、読者を途切れのない物語の夢へと招き入れることです。目覚まし時計や長い世界史解説は避け、主人公の持ち味と世界との摩擦が自然に伝わる小さな行動から始めましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Opening scene anchor',
            jaLabel: '冒頭シーンの核となる行動',
            prompt: 'What concrete activity is your protagonist performing in the opening 500 words that naturally reveals who they are?',
            placeholder: 'e.g., Mara measuring harbor silt depth in cold drizzle while a clerk pressures her to round the number up by two feet.',
          },
          {
            id: 'w2',
            label: 'Voice & diction register',
            jaLabel: '文体と語彙の質感',
            prompt: 'How does your POV character notice the world (dry and precise, lyrical and restless, warmly ironic)?',
            placeholder: 'e.g., Crisp, practical, alert to weights, tide angles, and tiny evasions in people\'s voices.',
          },
          {
            id: 'w3',
            label: 'Explicit opening promises',
            jaLabel: '冒頭に仕込む約束',
            prompt: 'Check that your opening pages plant at least 1 tone promise, 1 character question, and 1 hint of the larger mystery or stakes.',
            placeholder: 'e.g., Tone: atmospheric maritime tension. Character: stubborn integrity under financial pressure. Mystery: the missing surveyor\'s unmarked chart tube.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Opening Scene Excerpt ("Salt and Lantern")',
          excerpt:
            'The harbor clerk held his umbrella over the ledger instead of his own hat, which told Mara everything she needed to know about how he ranked dry paper against dry lungs.\n\n"Sixteen feet at low slack," he said briskly, tapping the wet column with a pencil stub. "Call it eighteen and we sign before the noon bell."\n\nMara wiped brine off the lead line with her thumb. "A freighter drawing seventeen feet does not care what the clerk called it."',
          takeaway:
            'In 85 words, the reader meets the protagonist\'s competence, stubborn wit, sensory setting, and the ethical conflict driving the entire novel.',
        },
        checklist: [
          'The opening drops into live action, character voice, and sensory grounding rather than lore exposition.',
          'The protagonist makes an active choice or takes a clear stance inside the opening chapter.',
          'Tone, setting, and genre promises accurately reflect the book I intend to write.',
        ],
        jaChecklist: [
          '設定説明の長い前置きを避け、生きた行動・声・感覚描写から始めている。',
          '冒頭章の中で主人公が明確な選択または態度表明を行っている。',
          'トーン・世界観・ジャンルの約束が本編の方向性と一致している。',
        ],
        linkedLessons: [
          { track: 'creative', id: '08', title: 'Creative 08: POV & John Gardner\'s Five Levels of Psychic Distance', jaTitle: '創作 08：視点設計とジョン・ガードナーの「心的距離5段階」' },
          { track: 'creative', id: '09', title: 'Creative 09: Scene vs. Summary, Pacing, White Space & Tension', jaTitle: '創作 09：シーンと要約・ペース配分・余白と緊張感' },
          { track: 'creative', id: '14', title: 'Creative 14: Literary Prose Style, Metaphor & Experimentation', jaTitle: '創作 14：文学的文体・比喩の技法と実験的精神' },
        ],
      },
      {
        id: 's8',
        step: 8,
        title: 'Midpoint Turn, Crisis & Climax Assembly',
        jaTitle: '中間点の転換・危機・クライマックスの構築',
        goal: 'Draft or assemble the decisive middle-to-end turning scenes so your novel escalates cleanly into an earned payoff.',
        jaGoal: '物語の屋台骨となる中間点・最大の危機・クライマックスの要となるシーンを書き上げ、必然的な決着を組み上げます。',
        guidance:
          'Long manuscripts stall in the middle when obstacles feel interchangeable. Use this studio stage to draft your load-bearing tentpole scenes - the Midpoint revelation, the Crisis where the protagonist\'s old strategy breaks, and the Climax where external stakes and internal growth collide. Check that every major setup or promise from your opening chapters pays off with surprise and inevitability.',
        jaGuidance:
          '長編の中盤が失速するのは、障害が似通ってしまうからです。ここでは物語を支える大黒柱（中間点の真実、古いやり方が破綻する危機、内的成長と外的決着が重なるクライマックス）を書き上げ、冒頭の約束を鮮やかに回収しましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Midpoint pivot scene',
            jaLabel: '中間点の転換シーン',
            prompt: 'What exact scene flips the protagonist\'s understanding at the middle of the book and raises the cost of turning back?',
            placeholder: 'e.g., Mara matches the shipwreck dates against the Harbor Board\'s salvage auctions and realizes the fog is being weaponized.',
          },
          {
            id: 'w2',
            label: 'Crisis / Dark Night beat',
            jaLabel: '最大の危機と内面の揺らぎ',
            prompt: 'When the protagonist\'s old crutch fails completely, what quiet realization or human moment lets them rise differently?',
            placeholder: 'e.g., Alone in the empty drafting loft after Tomas\'s arrest, Mara admits her proud neutrality left her friends exposed.',
          },
          {
            id: 'w3',
            label: 'Climax choice under maximum cost',
            jaLabel: '最大代償の中での決断',
            prompt: 'How does the protagonist actively resolve the climax using hard-won insight or skills earned earlier in the book (never a lucky rescue)?',
            placeholder: 'e.g., Guides the supply ship through the shoals by combining her compass bearings with Lin\'s oral tide verses.',
          },
          {
            id: 'w4',
            label: 'Promise-to-payoff ledger',
            jaLabel: '約束と回収の照合表',
            prompt: 'List 3 setups planted in Act I and verify where each one pays off in Act III.',
            placeholder: '1. Brass guild seal → returned refused; 2. Sung reef rhymes → guides the storm run; 3. Predecessor\'s compass → proves deliberate sabotage.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Climax Decision Beat',
          excerpt:
            'The harbor bell rang twice through the sleet - Vane\'s recall signal. Every official chart aboard the merchant hull showed deep water dead ahead, and Mara knew to the fathom that granite teeth waited four hundred yards to port.\n\n"Your license goes into the sea if we break convoy order," Tomas yelled over the spray.\n\nMara dropped the brass guild token into her coat pocket and pointed toward the narrow lantern gap. "Hard to starboard. Sing the second verse."',
          takeaway:
            'Plot mechanics, character arc (abandoning institutional approval for real truth), and B-story trust converge in one kinetic moment.',
        },
        checklist: [
          'The Midpoint genuinely alters the protagonist\'s goal rather than repeating Act I problems.',
          'The protagonist earns the climax through their own difficult choice, not coincidence.',
          'Key opening promises, motifs, and B-story tensions receive clear, resonant payoff.',
        ],
        jaChecklist: [
          '中間点が第一幕の繰り返しにならず、主人公の目的と行動原理を実際に変えている。',
          'クライマックスの解決が偶然ではなく、主人公自身の厳しい選択によって勝ち取られている。',
          '冒頭の約束・モチーフ・Bストーリーの緊張が納得感をもって回収されている。',
        ],
        linkedLessons: [
          { track: 'creative', id: '07', title: 'Creative 07: Narrative Structures Without Dogma', jaTitle: '創作 07：ドグマなき物語構造' },
          { track: 'creative', id: '10', title: 'Creative 10: Subplots, Secondary Characters & Structural Weaving', jaTitle: '創作 10：サブプロット・脇役設計と構造の編み込み' },
          { track: 'creative', id: '11', title: 'Creative 11: Dialogue, Subtext & The Power of Silence', jaTitle: '創作 11：会話・行間（サブテキスト）と沈黙の力' },
        ],
      },
      {
        id: 's9',
        step: 9,
        title: 'Structural Editing, Beta-Reader Prep & Query/Submission Package',
        jaTitle: '構造改稿・ベータ読者準備・クエリ／投稿パッケージ',
        goal: 'Plan a multi-pass revision, prepare sharp beta-reader questions, and draft a professional submission or indie release kit.',
        jaGoal: '多段階の改稿計画、的確なベータ読者への質問票、そして伝統出版・独立出版いずれにも通用する実務パッケージを整えます。',
        guidance:
          'Never line-edit chapters you might still cut. Revise in disciplined passes: (1) Reverse-outline and macro structure, (2) Continuity, pacing, and character arcs, (3) Scene subtext and POV discipline, (4) Line rhythm and copyediting. Remember Neil Gaiman\'s rule for beta readers: readers are almost always right when something feels slow or confusing, and often wrong about how to fix it. Whether querying agents (250-350 word query letter, Shunn manuscript format, zero reading fees - Yog\'s Law: money flows toward the author!) or self-publishing with professional editing and cover design, keep your business literacy as sharp as your prose.',
        jaGuidance:
          '削除するかもしれない章を先に細部推敲してはいけません。「全体構造→整合性とテンポ→シーンと行間→文体と校正」の順に改稿します。ベータ読者の違和感には耳を傾けつつ、解決策は自分で設計しましょう。投稿時は標準書式と250〜350語のクエリを整え、審査料を取る悪質な業者（Writer Bewareの警告対象）を避ける実務知識も備えます。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Reverse-outline & Pass 1 notes',
            jaLabel: 'リバースアウトラインと大改稿メモ',
            prompt: 'List the 2-3 biggest structural repairs your manuscript needs first (sagging chapters to merge, missing foreshadowing, flattened antagonist scenes).',
            placeholder: 'e.g., Merge Chapters 9 and 10 (two redundant dock visits); plant Commissioner Vane\'s famine backstory earlier in Chapter 5.',
          },
          {
            id: 'w2',
            label: 'Beta-reader diagnostic questions',
            jaLabel: 'ベータ読者への質問設計',
            prompt: 'Write 4 focused reader-experience questions (where did attention dip? where did a character feel off? did the ending satisfy the opening promise?).',
            placeholder: 'e.g., 1. Where did you feel tempted to skim? 2. Did Mara\'s midpoint choice feel earned? 3. Was the salt-ink rule clear without feeling like a lecture?',
          },
          {
            id: 'w3',
            label: 'Query letter / back-cover blurb',
            jaLabel: 'クエリレターまたは紹介文（250-350語）',
            prompt: 'Draft your crisp 250-350 word query letter (Housekeeping: title, genre, word count, 2 comps + non-spoiling blurb + brief author bio) OR indie launch plan.',
            placeholder: 'e.g., SALT AND LANTERN is a 92,000-word speculative maritime mystery...',
          },
          {
            id: 'w4',
            label: 'Ethical publishing & anti-scam check',
            jaLabel: '出版ルートと安全確認',
            prompt: 'Note your chosen pathway (traditional agent querying, small press, or indie release) and verify Shunn formatting plus Writer Beware red-flag checks.',
            placeholder: 'e.g., Traditional querying: verify 15% contingency-only agents with verified sales; never pay reading fees; format opening pages in Shunn Standard Manuscript Format.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Clean Query Blurb Core (No Spoilers)',
          excerpt:
            'SALT AND LANTERN is a 92,000-word speculative maritime mystery set in an industrial-era archipelago where salt-bound ink is the only medium that resists a map-erasing coastal mist.\n\nStripped of her guild seal for refusing to falsify harbor soundings, hydrographer Mara Sato accepts a private contract to survey the treacherous Salt Shoals. When she pulls her vanished predecessor\'s compass from the bilge of her hired boat, a routine charting job becomes a quiet war against a Harbor Board built on profitable shipwrecks. To save the winter supply convoy, Mara must decide whether technical neutrality is integrity - or simply another way to look away.',
          takeaway:
            'Clear housekeeping, concrete protagonist, escalating stakes, and a sharp thematic choice - all under 130 words for the core blurb.',
        },
        checklist: [
          'My revision plan addresses macro structure and pacing before sentence-level polish.',
          'My beta-reader questions invite honest reader reactions rather than fishing for praise.',
          'My query letter or indie launch summary stays crisp, specific, and free of spoilers.',
          'I verified standard manuscript hygiene and anti-scam red flags (zero upfront agent reading fees).',
        ],
        jaChecklist: [
          '細部の表現より先に、構造とテンポを見直す多段階改稿の計画ができている。',
          '褒め言葉を引き出すのではなく、読者の率直な引っかかりを聞ける質問を用意した。',
          'クエリレターまたは作品紹介文が簡潔で具体的で、ネタバレを避けている。',
          '原稿書式の基準と、悪質な出版・エージェント詐欺を見抜く原則を確認した。',
        ],
        linkedLessons: [
          { track: 'creative', id: '19', title: 'Creative 19: Professional Revision & Critique', jaTitle: '創作 19：多段階の推敲と合評' },
          { track: 'creative', id: '20', title: 'Creative 20: Manuscript Prep & Publishing Pathways', jaTitle: '創作 20：原稿書式と出版への道筋' },
          { track: 'expression', id: '14', title: 'Expression 14: Revising Without Erasing Voice', jaTitle: '表現 14：自分の声を消さずに推敲する' },
        ],
      },
    ],
  },

  {
    slug: 'memoir-cnf',
    title: 'Memoir & Creative Nonfiction Workshop: Turning Lived Experience into Art',
    jaTitle: '回想録・クリエイティブノンフィクション：実体験を文学へ',
    subtitle: 'Shape honest memory, sensory scenes, and reflective inquiry into a resonant personal essay or chapter.',
    jaSubtitle: '実体験の記憶を、五感のシーンと誠実な省察を通して読者に響くエッセイや回想章へと昇華させます。',
    stageCountLabel: '6 stages',
    jaStageCountLabel: '全6ステージ',
    targetLength: '2,000-10,000+ words',
    jaTargetLength: '目安 2,000-10,000語以上',
    archetype: 'reflection',
    defaultProjectTitle: 'Untitled Memoir Essay',
    summary:
      'Great personal nonfiction moves beyond diary reportage. Grounded in Vivian Gornick\'s Situation vs. Story and Lee Gutkind\'s immersive scene craft, these six stages help you honor both lived truth and literary form.',
    jaSummary:
      '優れたノンフィクションは単なる日記の記録を超えます。ヴィヴィアン・ゴーニックの「状況と物語」およびリー・ガットカインドのシーン技法を軸に、事実への誠実さと表現の深みを両立させます。',
    ownershipNote:
      'Personal nonfiction draws its quiet authority from lived memory, honest uncertainty, and hard-won perspective. Keep every scene and reflective turn grounded in your own voice.',
    jaOwnershipNote:
      'ノンフィクションの静かな説得力は、実体験の記憶や率直な迷い、時間の中で得た視点から生まれます。すべての情景と省察を、あなた自身の誠実な声で紡いでください。',
    stages: [
      {
        id: 's1',
        step: 1,
        title: 'Situation vs. Story (Finding the Deeper Question Behind the Event)',
        jaTitle: '「状況」と「物語」を分ける（出来事の奥にある問い）',
        goal: 'Separate the raw facts of what happened (Situation) from the human discovery or inquiry that gives it meaning (Story).',
        jaGoal: '実際に起きた事実の羅列（状況）と、そこに宿る普遍的な問いや気づき（物語）を明確に切り分けます。',
        guidance:
          'Vivian Gornick\'s enduring rule saves memoirists from flat chronology: the Situation is the external context or series of events ("I inherited my grandfather\'s toolbox after moving abroad"), while the Story is the emotional and intellectual preoccupation you uncover through telling it ("How do we inherit craft and affection from people who rarely spoke aloud?"). Ask yourself why a thoughtful stranger should care about this memory ten pages from now.',
        jaGuidance:
          'ヴィヴィアン・ゴーニックの名原則に従い、「状況（何が起きたかという外側の事実）」と「物語（そこから浮かび上がる感情的・人間的な問い）」を分けましょう。見知らぬ読者が心を動かされる接点がここにあります。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'The Situation (raw facts)',
            jaLabel: '状況（外側の事実）',
            prompt: 'Summarize the literal circumstances, dates, places, and events in 2-3 plain factual sentences.',
            placeholder: 'e.g., After my grandfather died in 2019, my aunt shipped his dented steel carpenter\'s box to my small apartment in Seattle.',
          },
          {
            id: 'w2',
            label: 'The Story (underlying inquiry)',
            jaLabel: '物語（奥にある人間の問い）',
            prompt: 'What deeper question, tension, or unspoken change in you is this piece REALLY exploring?',
            placeholder: 'e.g., How quiet competence becomes a language of love across generations - and what gets lost when you no longer share a workshop.',
          },
          {
            id: 'w3',
            label: 'Then-self vs. Now-self',
            jaLabel: '当時の自分と現在の自分',
            prompt: 'Contrast how you misunderstood the moment while living through it against what you see more clearly (or still wrestle with) today.',
            placeholder: 'e.g., At sixteen I thought his silence meant disapproval; at thirty-two, holding his worn chisels, I recognize steady care and pride.',
          },
          {
            id: 'w4',
            label: 'Scope boundary',
            jaLabel: '扱う範囲の線引き',
            prompt: 'To keep the essay focused, what tempting side eras or extra family branches will you deliberately leave OUT of this piece?',
            placeholder: 'e.g., Leave out his wartime years and my cousin\'s move; stay anchored to three workshop afternoons and unpacking the steel box.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Situation vs. Story Card ("The Borrowed Toolbox")',
          excerpt:
            'Situation: Inheriting a twenty-pound rusted steel toolbox from my grandfather and trying to store it inside a fourth-floor studio apartment where I own no workbench.\n\nStory: Negotiating grief and cultural distance through physical objects that outlive the hands that shaped them.\n\nThen vs. Now: As a teenager, I hurried through his garage chores to get back to my books. Now, wiping machine oil off a brass square, I realize his patience with wood joints was the clearest conversation we ever had.',
          takeaway:
            'Separating Situation from Story immediately turns a personal anecdote into an inquiry any reader can recognize in their own life.',
        },
        checklist: [
          'I can state both the external Situation and the deeper Story in separate sentences.',
          'There is a clear reflective distance between my "then-self" inside the memory and my "now-self" narrating.',
          'The scope is bounded tightly enough that the piece feels shaped rather than rambling.',
        ],
        jaChecklist: [
          '外的な「状況」と内的な「物語（問い）」を別々の文で言い表せる。',
          '出来事の中にいた「当時の自分」と、振り返る「現在の自分」の視点差がある。',
          '何でも詰め込まず、1つの作品として引き締まる範囲に線引きできている。',
        ],
        linkedLessons: [
          { track: 'expression', id: '12', title: 'Expression 12: Reflective Writing (Situation vs. Story)', jaTitle: '表現 12：省察的エッセイ（状況と物語）' },
          { track: 'creative', id: '17', title: 'Creative 17: Poetry, Memoir & Creative Nonfiction', jaTitle: '創作 17：詩・回想録・クリエイティブノンフィクション' },
          { track: 'expression', id: '03', title: 'Expression 03: Developing an Idea Past First Formulation', jaTitle: '表現 03：最初の思いつきをさらに深める' },
        ],
      },
      {
        id: 's2',
        step: 2,
        title: 'Anchoring Memory in Concrete Sensory Scenes',
        jaTitle: '記憶を五感のシーンに定着させる',
        goal: 'Turn summarized memories into 2-4 vivid, verifiable real-time scenes built from concrete sensory detail.',
        jaGoal: '記憶の要約に留めず、確かな五感の細部で立ち上がる2〜4個の実時間シーンを組み立てます。',
        guidance:
          'Lee Gutkind defines creative nonfiction as "true stories, well told" - and well-told nonfiction earns emotion through dramatized scenes rather than abstract summaries ("It was a very meaningful summer"). Excavate real sensory anchors you genuinely remember or can verify: the weight of an object, the pitch of a voice, the smell of a room, the exact weather on a kitchen window. Never fabricate sensory "facts" to sound poetic; if a detail is hazy, either lean on what you truly recall or acknowledge memory\'s honest edge.',
        jaGuidance:
          '「とても意義深い夏だった」という要約では読者の心は動きません。本当に記憶している重み・声の調子・部屋の匂い・窓の景色など、事実に基づく五感のアンカーから2〜4個のシーンを立ち上げましょう。曖昧な細部を詩的に捏造してはいけません。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Anchor Scene 1 (entering the world)',
            jaLabel: '核となるシーン1（入口）',
            prompt: 'Recall one concrete 5-minute moment that drops the reader straight into a real room, street, or season.',
            placeholder: 'e.g., Cutting open the packing tape on my apartment floor and smelling cedar shavings mixed with old three-in-one oil.',
          },
          {
            id: 'w2',
            label: 'Anchor Scene 2 (memory in motion)',
            jaLabel: '核となるシーン2（記憶の再現）',
            prompt: 'Select one lived scene from the past with physical action, setting, and a small revealing exchange or silence.',
            placeholder: 'e.g., Age fourteen, holding a pine board crooked on the sawhorse while he tapped my elbow two inches left without speaking.',
          },
          {
            id: 'w3',
            label: 'Verifiable sensory facts & artifacts',
            jaLabel: '確認できる感覚ディテールと資料',
            prompt: 'List concrete artifacts (letters, photos, worn tools, receipts, dates) and honest sensory details you know are true.',
            placeholder: 'e.g., Green metal latch bent at the corner; a 1978 hardware store sticker under the lid; pencil tally marks along the wooden ruler.',
          },
          {
            id: 'w4',
            label: 'Honest memory gaps',
            jaLabel: '記憶が曖昧な境界のメモ',
            prompt: 'Note anything you do NOT remember verbatim (exact dialogue, exact year) so you handle it transparently instead of inventing quotes.',
            placeholder: 'e.g., I do not remember his exact words when the shelf wobbled, only the quiet puff of breath through his nose before he handed me the plane.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Sensory Scene Fragment',
          excerpt:
            'When I pried open the bent green latch on my apartment rug, the box breathed out a sharp, familiar mix of cedar dust and machine oil. Inside the top tray lay four steel chisels wrapped in a faded blue handkerchief, a brass try-square dark at the rivets, and three stubby carpenter\'s pencils sharpened flat with a pocketknife. Beneath them, stuck to the painted metal bottom, a yellowed hardware label still read 1978.',
          takeaway:
            'Concrete verifiable objects carry decades of biography without a single melodramatic adjective.',
        },
        checklist: [
          'My essay relies on at least 2-3 dramatized real-time scenes rather than pure summary.',
          'Every sensory detail is genuinely remembered or grounded in real artifacts.',
          'Where exact quotes or memories fade, I note them honestly rather than fabricating dialogue.',
        ],
        jaChecklist: [
          '要約ばかりに頼らず、少なくとも2〜3個の具体的な実時間シーンがある。',
          'すべての感覚描写が実際の記憶や手元の資料・遺品に基づいている。',
          '記憶が曖昧な会話や年号を捏造せず、誠実に扱う準備ができている。',
        ],
        linkedLessons: [
          { track: 'expression', id: '01', title: 'Expression 01: Climbing Down the Ladder of Abstraction', jaTitle: '表現 01：抽象の梯子を下りる' },
          { track: 'expression', id: '05', title: 'Expression 05: Writing Vividly About People & Places', jaTitle: '表現 05：人・場所・記憶を鮮やかに書く' },
          { track: 'creative', id: '17', title: 'Creative 17: Poetry, Memoir & Creative Nonfiction', jaTitle: '創作 17：詩・回想録・クリエイティブノンフィクション' },
        ],
      },
      {
        id: 's3',
        step: 3,
        title: 'Narrative Persona & Honest Reflective Voice',
        jaTitle: '語り手のペルソナと誠実な省察の声',
        goal: 'Craft a trustworthy, self-aware narrative "I" that invites the reader in with candor, restraint, and warmth.',
        jaGoal: '自己弁護や感傷に陥らず、率直さ・ユーモア・節度を備えた信頼できる語り手「私」の声を作り上げます。',
        guidance:
          'In memoir, the narrator "I" is a deliberate literary persona, not an unfiltered diary vent. Phillip Lopate emphasizes two traits that earn instant reader trust: introspective candor (admitting your own impatience, vanity, or blind spots without fishing for sympathy) and restraint (understating big emotions so the reader feels them directly rather than resisting sentimentality). Speak to the reader like an observant, humane companion.',
        jaGuidance:
          '回想録の「私」は生の愚痴ではなく、読者を導くために整えられた誠実なペルソナです。フィリップ・ロペイトが説くように、自分の未熟さや見落としを飾らず認め、大きな感情ほど控えめに差し出すことで読者の深い信頼が生まれます。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Persona posture & warmth',
            jaLabel: '語り手の立ち位置と温度感',
            prompt: 'How should your narrator sound on the page (dry and self-aware, quiet and investigative, warmly conversational, wryly candid)?',
            placeholder: 'e.g., Quietly observant, gently self-deprecating about my clumsy apartment DIY attempts, unsentimental about grief.',
          },
          {
            id: 'w2',
            label: 'Honest self-implication',
            jaLabel: '自分の弱さや盲点の開示',
            prompt: 'Where were YOU impatient, defensive, naive, or mistaken in this story? Owning your flaws makes the narrator trustworthy.',
            placeholder: 'e.g., Admit that for years I felt vaguely embarrassed by how quiet he was around my university friends.',
          },
          {
            id: 'w3',
            label: 'Anti-sentimentality guard',
            jaLabel: '感傷へのブレーキ',
            prompt: 'Identify one emotional beat where you might be tempted to gush or preach - and decide how understatement can sharpen it.',
            placeholder: 'e.g., Instead of calling him "the wisest man I ever knew," show him silently fixing my loose chair rung while I talked on the phone.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Honest, Self-Aware Persona Voice',
          excerpt:
            'At nineteen, I mistook volume for intelligence. Whenever I came home from university, I filled the kitchen with brisk opinions about novels and politics while my grandfather peeled apples in one unbroken ribbon. It took me another decade - and one badly assembled bookshelf that leaned like a tired commuter - to notice that he had never been quiet out of emptiness. He simply disliked saying anything less sturdy than the table in front of him.',
          takeaway:
            'A touch of dry self-deprecation ("a bookshelf that leaned like a tired commuter") disarms ego and makes the emotional turn feel completely earned.',
        },
        checklist: [
          'My narrative "I" shows honest self-awareness instead of casting myself as the flawless hero or pure victim.',
          'Emotional peaks rely on concrete observation and understatement rather than swelling adjectives.',
          'The voice feels companionable, specific, and unmistakably human.',
        ],
        jaChecklist: [
          '自分を一方的な善人や被害者にせず、自身の盲点や未熟さにも誠実に向き合っている。',
          '感情の高まりを大げさな形容詞ではなく、具体的な観察と抑制で伝えている。',
          '読者に寄り添う自然で血の通った人間らしい声になっている。',
        ],
        linkedLessons: [
          { track: 'expression', id: '11', title: 'Expression 11: Tone, Humor, Warmth & Sincerity', jaTitle: '表現 11：トーン・ユーモア・節度ある誠実さ' },
          { track: 'expression', id: '10', title: 'Expression 10: Contradiction & Honest Uncertainty', jaTitle: '表現 10：矛盾と誠実な揺らぎ' },
          { track: 'expression', id: '04', title: 'Expression 04: Emotional Granularity', jaTitle: '表現 04：感情の解像度を高める' },
        ],
      },
      {
        id: 's4',
        step: 4,
        title: 'Structure, Braiding & Time Shifts',
        jaTitle: '構成・編み込み（ブレイディング）・時間移動',
        goal: 'Architect how scenes, reflections, and secondary strands interweave so white space generates insight.',
        jaGoal: '記憶のシーン・現在の省察・歴史や専門知識などの補助的な糸をどう織り交ぜ、余白から気づきを生むかを設計します。',
        guidance:
          'Personal nonfiction does not have to march chronologically from birth to Tuesday. Choose the structural container that best illuminates your Story: (a) Focused Chronological Arc anchored around one turning period, (b) Braided Essay interweaving personal memory with a second strand (craft history, botany, music, place research) so meaning sparks at the joints, or (c) Thematic Mosaic / Kishotenketsu letting fragments echo across white space. Always anchor time shifts with crisp sensory cues so readers never lose their footing.',
        jaGuidance:
          '回想録は時系列どおりに並べる必要はありません。「一点集中の時系列」「個人記憶と歴史・技術・自然誌などを交互に織るブレイデッド（編み込み）構成」「余白で響かせる断章・起承転結構成」から最適な器を選び、時間移動には明確な手がかりを置きましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Chosen structural form',
            jaLabel: '採用するエッセイ構造',
            prompt: 'Select Focused Chronology, Braided Essay (personal + research/craft strand), or Thematic Mosaic / Kishotenketsu - and explain why it serves your inquiry.',
            placeholder: 'e.g., Braided Essay: weave unpacking the toolbox (present), three workshop memories (past), and brief notes on Japanese mortise-and-tenon joinery (craft strand).',
          },
          {
            id: 'w2',
            label: 'Section-by-section blueprint',
            jaLabel: 'セクションごとの流れ',
            prompt: 'Map 4-6 movements showing how you alternate between concrete scene (being there) and reflective turn (making meaning).',
            placeholder: '1. Present: Opening the rusted latch on the apartment rug.\n2. Strand B: How a wedged joint holds tighter under seasonal humidity.\n3. Past: Age 14 sawhorse afternoon.\n4. Shift: Visiting him the autumn he could no longer grip the plane.\n5. Return: Using his square to level a cramped desk abroad.',
          },
          {
            id: 'w3',
            label: 'Transition & white-space anchors',
            jaLabel: '場面転換と余白の手がかり',
            prompt: 'Identify 2 visual, acoustic, or conceptual bridges (a tool, a smell, a repeated phrase) that carry the reader smoothly across time shifts without clunky signposts.',
            placeholder: 'e.g., Bridge from cedar dust in the apartment box straight into the sound of his hand plane curling ribbons on the garage floor.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Braided Nonfiction Structure',
          excerpt:
            'Movement I (Present Scene): Unlatching the steel box in a narrow fourth-floor studio.\nMovement II (Craft Strand): Why traditional joiners leave tiny seasonal expansion gaps instead of forcing wood rigid with nails.\nMovement III (Past Scene): My teenage impatience in his garage; mistaking silence for distance.\nMovement IV (Juxtaposition Turn): Realizing a good joint holds because it allows space to shift without snapping - just as our quiet relationship weathered an ocean between us.\nMovement V (Closing Image): Pencil-marking a shelf bracket with his flat carpenter\'s lead.',
          takeaway:
            'The joinery strand never feels like a textbook detour; it gives the personal memory an unexpected physical vocabulary.',
        },
        checklist: [
          'My structure balances concrete scenes with brief, earned reflective turns rather than lecturing continuously.',
          'Time shifts use clean grounding cues (age, season, place, or object) so the reader never feels disoriented.',
          'If braiding a second strand, it genuinely illuminates the emotional core rather than feeling decorative.',
        ],
        jaChecklist: [
          '抽象的な省察が続かず、具体的なシーンと短い気づきのリズムが取れている。',
          '時代や場所の移動に明確な手がかりがあり、読者が迷子にならない。',
          '別の主題を編み込む場合、飾りではなく感情の核を照らす働きをしている。',
        ],
        linkedLessons: [
          { track: 'expression', id: '08', title: 'Expression 08: Meaningful Paragraphs & Organic Flow', jaTitle: '表現 08：段落の造形と自然なつながり' },
          { track: 'creative', id: '07', title: 'Creative 07: Narrative Structures', jaTitle: '創作 07：多様な物語構造' },
          { track: 'expression', id: '12', title: 'Expression 12: Reflective Writing (Situation vs. Story)', jaTitle: '表現 12：省察的エッセイ（状況と物語）' },
        ],
      },
      {
        id: 's5',
        step: 5,
        title: 'Complete Essay / Chapter First Draft',
        jaTitle: 'エッセイ／回想章の初稿を書き切る',
        goal: 'Write the full draft end-to-end in your living voice, letting genuine discoveries emerge on the page.',
        jaGoal: '飾らず生きた自分の声で冒頭から結末まで初稿を書き切り、書く過程で生まれる本物の気づきをすくい上げます。',
        guidance:
          'Personal essays often discover their truest insight three-quarters of the way through the first draft. Resist tidying up your prose too early or forcing a neat inspirational moral onto the final paragraph. Follow Michel de Montaigne and Phillip Lopate: stay loyal to what actually happened and what you honestly think right now, contradictions and all. Save a Revision Snapshot as soon as you finish drafting.',
        jaGuidance:
          'エッセイの最も誠実な発見は、しばしば初稿の後半で思いがけず現れます。早すぎる推敲や綺麗なまとめを急がず、揺らぎや矛盾も含めて今の自分の目で最後まで書き切り、スナップショットを保存しましょう。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Opening image & invitation',
            jaLabel: '書き出しの情景',
            prompt: 'Start directly inside a tangible moment or sharp question rather than announcing "In this essay I will reflect on..."',
            placeholder: 'e.g., The toolbox weighed twenty-two pounds at the post office counter and smelled of cedar before I even cut the tape.',
          },
          {
            id: 'w2',
            label: 'Allowing genuine discovery',
            jaLabel: '執筆中の意外な発見メモ',
            prompt: 'Jot down any unexpected emotional turn or nuance that surfaces while you write - even if it complicates your Stage 1 plan.',
            placeholder: 'e.g., Realized I am also grieving the physical skill I never slowed down to learn from him, not just the person.',
          },
          {
            id: 'w3',
            label: 'Fact & memory placeholders',
            jaLabel: '事実確認メモ',
            prompt: 'Drop [VERIFY] markers in the draft for dates, place spellings, or quotes to check in Stage 6 so drafting momentum stays intact.',
            placeholder: 'e.g., [VERIFY YEAR HE RETIRED FROM THE MILL] and [CHECK HARDWARE SHOP NAME ON 4TH STREET].',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: First-Draft Reflective Turn',
          excerpt:
            'For months I kept the steel box pushed under my radiator because I had nowhere honest to put it. In a rented studio where even picture nails cost a security deposit, twenty pounds of hand-forged iron feels almost accusing. [CHECK WEIGHT ON SHIPPING RECEIPT] Yet every Sunday I caught myself resting my heel against its corner while drinking coffee. It was not waiting for me to become a carpenter. It was only asking me to stay patient with things that take time.',
          takeaway:
            'Notice how a modest daily habit (resting a heel on the corner while drinking coffee) bridges physical detail straight into understated emotional truth.',
        },
        checklist: [
          'I drafted the complete essay or chapter from opening to close without stopping to polish every sentence.',
          'The prose reflects my authentic lived voice and resists neat, artificial "moral-of-the-story" cliches.',
          'I saved a labeled Revision Snapshot before entering final ethical and line revision.',
        ],
        jaChecklist: [
          '細部の推敲で止まらず、冒頭から結末まで一通しの初稿を書き終えた。',
          'ありきたりな美談や教訓に逃げず、実体験に根ざした自分の声で書けている。',
          '最終改稿に入る前に初稿のスナップショットを保存した。',
        ],
        linkedLessons: [
          { track: 'expression', id: '09', title: 'Expression 09: Articulating Personal Views Cleanly', jaTitle: '表現 09：自分の見解を澄んだ言葉で伝える' },
          { track: 'expression', id: '10', title: 'Expression 10: Contradiction & Honest Uncertainty', jaTitle: '表現 10：矛盾と誠実な揺らぎ' },
          { track: 'creative', id: '17', title: 'Creative 17: Poetry, Memoir & Creative Nonfiction', jaTitle: '創作 17：詩・回想録・クリエイティブノンフィクション' },
        ],
      },
      {
        id: 's6',
        step: 6,
        title: 'Ethical Truthfulness, Emotional Precision & Final Revision',
        jaTitle: '倫理的な誠実さ・感情の精度・最終推敲',
        goal: 'Audit factual integrity, treat living people with fairness, sharpen emotional granularity, and polish cadence aloud.',
        jaGoal: '事実への誠実さと実在の人物への配慮を点検し、感情表現の解像度と音読リズムを仕上げて完成稿にします。',
        guidance:
          'Creative nonfiction carries a sacred contract with both readers and the real people who walk through your pages. Verify every factual date, place, and quotation; never present invented dialogue as verbatim fact; where memory blurs, use honest phrasing ("as I remember it," "he must have said"). Examine how you portray living family members or colleagues with fairness rather than score-settling. Finally, swap coarse emotion words ("sad," "nostalgic") for exact shades (wistful, sheepish, bittersweet, reconciled), read aloud from start to finish, and export your finished piece.',
        jaGuidance:
          'ノンフィクションには読者と実在の登場人物に対する倫理的な約束があります。年号や引用を確認し、記憶が曖昧な箇所は正直に示しましょう。家族や知人を公平に描けているかを見直し、大雑把な感情語を的確な言葉に磨き、全文音読で仕上げます。',
        worksheetSteps: [
          {
            id: 'w1',
            label: 'Factual & memory transparency audit',
            jaLabel: '事実と記憶の透明性チェック',
            prompt: 'Resolve every [VERIFY] marker. Are any remembered conversations framed honestly so the reader knows what is verbatim vs. recalled impression?',
            placeholder: 'e.g., Confirmed 1978 sticker; softened reconstructed kitchen line into indirect speech so I do not claim word-for-word memory.',
          },
          {
            id: 'w2',
            label: 'Ethics toward living people',
            jaLabel: '実在の人物への倫理的配慮',
            prompt: 'If a living person mentioned in this essay read it tomorrow, is your portrayal fair, compassionate, and respectful of private boundaries (or should identifying details be anonymized with a note)?',
            placeholder: 'e.g., Kept my aunt\'s kindness accurate without exposing her private grief; focused critique gently on my own nineteen-year-old impatience.',
          },
          {
            id: 'w3',
            label: 'Emotional precision & clutter trim',
            jaLabel: '感情の解像度と冗長さの整理',
            prompt: 'Replace 2-3 broad emotional abstractions or filler phrases with exact emotional shades and concrete gestures, then check rhythm aloud.',
            placeholder: 'e.g., Changed "I felt deeply nostalgic and sad" to "a sheepish, belated tenderness"; trimmed two redundant summary transitions.',
          },
          {
            id: 'w4',
            label: 'Resonant closing check',
            jaLabel: '余韻の残る結びの確認',
            prompt: 'Does your closing paragraph leave the question open and alive rather than tying experience up with a fake bow?',
            placeholder: 'e.g., End on the flat pencil mark along the shelf edge - imperfect, level enough to hold books, unmistakably in his line of work.',
          },
        ],
        craftExample: {
          title: 'Illustrative Example: Ethical & Precision Polish',
          excerpt:
            'Earlier draft: "You always rush the grain," my grandfather snapped every single time I touched a plane, making me feel terrible and misunderstood.\n\nRevised (Honest memory + fairness + precision): I cannot swear to his exact words thirty years on, only the steady tap of his knuckle against the workbench whenever I pushed the plane too fast across the grain. Back then, the correction stung like scolding; now it reads more like an impatient teacher trying to spare a stubborn grandson a splintered board.',
          takeaway:
            'Acknowledging the limits of memory ("I cannot swear to his exact words") paradoxically makes the narrator far more credible and humane.',
        },
        checklist: [
          'Every verifiable fact is checked, and hazy memories are framed with honest transparency.',
          'Living people in the piece are portrayed with fairness, complexity, and thoughtful privacy boundaries.',
          'Coarse emotion labels and clutter have been refined into precise language without erasing my personal voice.',
          'I read the complete essay aloud, saved a final Snapshot, and exported my finished work cleanly.',
        ],
        jaChecklist: [
          '確認できる事実をすべて検証し、記憶の曖昧な箇所は誠実に表現した。',
          '実在の人物が公平かつ立体的に描かれ、プライバシーへの配慮が行き届いている。',
          '大雑把な感情語や冗長さを整えつつ、自分自身の声とリズムを守り抜いた。',
          '全文を音読し、最終スナップショットの保存と書き出しを完了した。',
        ],
        linkedLessons: [
          { track: 'expression', id: '04', title: 'Expression 04: Emotional Granularity', jaTitle: '表現 04：感情の解像度を高める' },
          { track: 'expression', id: '13', title: 'Expression 13: Removing Clutter & Filler', jaTitle: '表現 13：冗長さと決まり文句を削る' },
          { track: 'expression', id: '15', title: 'Expression 15: Capstone Expressive Essay & Voice Manifesto', jaTitle: '表現 15：総仕上げエッセイと自分の声の宣言' },
        ],
      },
    ],
  },
]

export function getCreativeWorkshop(slug) {
  if (!slug || typeof slug !== 'string') return null
  return CREATIVE_WORKSHOPS.find((item) => item.slug === slug) || null
}

export function getWorkshopStageDraftId(slug, stageId) {
  const safeSlug = String(slug || '')
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')
  const rawStage =
    typeof stageId === 'number'
      ? `s${stageId}`
      : String(stageId || '').toLowerCase()
  const safeStage = rawStage.replace(/[^a-z0-9-]/g, '')
  if (!safeSlug || !safeStage) return ''
  const draftId = `cw-${safeSlug}-${safeStage}`
  return /^cw-[a-z0-9-]{2,64}$/.test(draftId) ? draftId : ''
}
