// Batch 7 Writing Lab prompt details:
// t10 (Books, Art, Media & Curiosity - 20 prompts)
// t11 (Society, Ethics, Philosophy & Hypotheticals - 16 prompts)
// Total: 36 prompts.

export const BATCH_07_PROMPTS = {
  // =========================================================================
  // t10-a: Taste, Listening, Watching & Discovery (7 prompts)
  // =========================================================================

  'c09-001': {
    id: 'c09-001',
    intro: 'A great recommendation does more than announce that a book, film, or album is "good." It names the exact mood or curiosity the work satisfies and lets another person sense why it lingered with you long after the credits or final page.',
    jaIntro: '誰かに作品を勧めるとき、「面白かった」だけでは魅力は伝わりにくいものです。どんな気分のときに響くのか、見終えたあとに何が心に残ったのかを自分の言葉で描いてみましょう。',
    styles: ['Conversational', 'Personal', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Pacing, Tone & Craft',
          jaTheme: 'テンポ・雰囲気・つくり込み',
          items: [
            {
              term: 'slow burn',
              pos: 'noun',
              depth: 'core',
              meaning: 'A story or piece of music that builds tension or feeling gradually rather than rushing.',
              example: 'The documentary is a slow burn, spending twenty quiet minutes in the workshop before any conflict appears.',
            },
            {
              term: 'understated',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Quietly effective and restrained rather than loud, dramatic, or showy.',
              example: 'What won me over was the understated acting; one sideways glance carried more weight than a shouting match.',
            },
            {
              term: 'pull someone in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Capture a reader, viewer, or listener right away and hold their attention.',
              example: 'The opening bass line pulls you in before the singer finishes the first sentence.',
            },
            {
              term: 'well-paced',
              pos: 'adj',
              depth: 'core',
              meaning: 'Moving at a balanced rhythm that feels neither dragged out nor rushed.',
              example: 'For a four-hundred-page novel, it is remarkably well-paced and never loses momentum.',
            },
            {
              term: 'earns its ending',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Delivers an emotional or narrative payoff that feels genuinely prepared by earlier scenes.',
              example: 'I rarely cry at movies, but this one earns its ending without cheap manipulation.',
            },
          ],
        },
        {
          theme: 'Lasting Emotional Resonance',
          jaTheme: '余韻と心に残る手触り',
          items: [
            {
              term: 'stay with someone',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Keep returning to your mind days or years after finishing a work.',
              example: 'I finished that short novel on a rainy flight, and its quiet final scene has stayed with me for months.',
            },
            {
              term: 'hold up',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remain fresh, believable, or rewarding when revisited years later.',
              example: 'I rewatched it last weekend expecting nostalgia, and I was surprised by how well the humor holds up.',
            },
            {
              term: 'bittersweet',
              pos: 'adj',
              depth: 'core',
              meaning: 'Blending warmth or pleasure with a quiet ache of loss or passage of time.',
              example: 'The album has a bittersweet glow that fits late-October evening walks.',
            },
            {
              term: 'hit close to home',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Feel startlingly personal because it mirrors your own experience or fears.',
              example: 'The documentary about family restaurants hit close to home for anyone raised around small businesses.',
            },
            {
              term: 'linger',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Remain gently present in your mood or memory after the experience ends.',
              example: 'Good nonfiction informs you; great nonfiction lingers and quietly rearranges how you notice the street outside.',
            },
          ],
        },
        {
          theme: 'Recommending Without Overselling',
          jaTheme: '押しつけずに勧める視点',
          items: [
            {
              term: 'go in blind',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Watch or read something without reading trailers, spoilers, or summaries first.',
              example: 'If you decide to watch this mystery, go in blind and skip the preview clip.',
            },
            {
              term: 'grow on someone',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually become more appealing after an uncertain first impression.',
              example: 'Her rough voice felt odd on the first track, but the whole record grew on me by the third listen.',
            },
            {
              term: 'right mood',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The specific frame of mind or setting where a work lands best.',
              example: 'Save this book for a slow weekend when you are in the right mood for long, patient chapters.',
            },
            {
              term: 'not for everyone',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An honest acknowledgment that a work suits particular tastes rather than all audiences.',
              example: 'Its dry, deadpan humor is not for everyone, yet people who click with it quote it for years.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On paper, [work] sounds like [simple premise], yet what actually makes it memorable is [deeper quality].',
          note: 'Bridges a plain plot summary into what gives the piece real weight.',
        },
        {
          frame: 'If you enjoy [mood or reference point], give [work] a try when you want [specific feeling].',
          note: 'Tailors your recommendation to the right listener rather than issuing a blanket endorsement.',
        },
        {
          frame: 'I would not oversell it as [exaggerated claim]; its real gift is [specific craft strength].',
          note: 'Builds trust by recommending with restraint instead of hype.',
        },
      ],
      distinctions: [
        {
          pair: 'popular vs. acclaimed',
          difference: 'Popular means widely watched, read, or streamed by large audiences; acclaimed means praised strongly by critics or fellow craftspeople for artistic quality, regardless of commercial size.',
        },
        {
          pair: 'enjoyable vs. memorable',
          difference: 'Enjoyable describes pleasant entertainment while you are experiencing it; memorable means specific images, ideas, or feelings continue to echo well afterward.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Work and Its Premise',
          prompt: 'Which book, movie, show, song, or documentary are you recommending, and how would you describe it in two spoiler-free sentences?',
        },
        {
          id: 'w2',
          label: 'One Concrete Moment of Craft',
          prompt: 'Skip vague praise like "great acting" or "good story." What single scene, line, musical shift, or structural choice proves why it works?',
        },
        {
          id: 'w3',
          label: 'Who It Fits (and Who Might Pass)',
          prompt: 'What kind of reader, mood, or evening does this piece suit best, and what honest caveat would you offer before someone starts?',
        },
        {
          id: 'w4',
          label: 'What Stayed With You',
          prompt: 'Days after finishing it, what feeling, question, or small shift in attention remained in your mind?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'A Documentary Worth a Quiet Sunday',
        text: 'If you have a free Sunday evening and want something calm, I would recommend a documentary I watched last winter about a tiny neighborhood clock repair shop. On paper, watching an elderly craftsman clean brass gears for ninety minutes sounds almost too quiet. Once you settle in, though, the film pulls you in gently.\n\nWhat I like most is how patiently it listens. Customers bring in broken watches inherited from parents or grandparents, and while the repairman works, they end up telling small stories about their families. Nothing dramatic happens, yet the movie feels warm and deeply human. I would not put it on at a noisy party, because it needs a quiet room. Still, if you enjoy slow, thoughtful films that make you notice ordinary objects again, this one stays with you.',
        craftNote: 'Frames the recommendation honestly by naming the right setting and mood, and replaces vague adjectives with one clear picture of what happens on screen.',
      },
      {
        depth: 'Developing',
        angle: 'Conversational',
        title: 'A Novel I Keep Buying Secondhand Copies Of',
        text: 'I have a bad habit of lending out my favorite paperback mystery and never getting it back, so now I buy extra secondhand copies whenever I spot one. The premise is simple: a retired letter carrier in a rainy port town tries to figure out why an unmarked parcel keeps arriving at an abandoned storefront. It is definitely a slow burn, and readers looking for car chases or breathless plot twists might find the first forty pages too calm.\n\nFor me, that restraint is the whole appeal. The author trusts small clues (a smudged postmark, an awkward pause at a bakery counter) instead of explaining every suspicion out loud. Even the minor neighbors feel like people with full lives off the page. By the final chapter, the mystery resolves quietly, and it earns its ending without lecturing the reader. Go in blind if you can, preferably with a mug of tea and nowhere urgent to be.',
        craftNote: 'Uses an engaging personal hook (buying spare copies) and earns credibility by candidly stating who might find the opening slow.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Why One Acoustic Album Holds Up After Fifteen Years',
        text: 'Most albums I loved in college now feel like time capsules: affectionate, slightly embarrassing reminders of who I used to be. One exception is a sparse folk record recorded live in a wooden church hall, using two microphones and almost no studio polish. Every time I return to it, I am struck by how effortlessly it holds up.\n\nPart of its longevity comes from what the musicians chose to leave in. You can hear a chair creak before the chorus, a singer taking an unhurried breath, and the soft hiss of rain against high windows. In an era of spotless digital production, those tiny imperfections anchor the songs in a real room rather than an abstract playlist. Lyrically, the record avoids grand declarations; its bittersweet lines circle modest subjects like borrowing a winter coat or missing the last commuter train. I recommend it whenever a friend says music has started sounding like wallpaper. Listen straight through on headphones once, without scrolling, and the songs quietly teach your ears to slow down.',
        craftNote: 'Moves from personal history to concrete sonic evidence (creaking chair, room ambience) to explain why understated craft ages better than trend-chasing polish.',
      },
    ],
  },

  'c09-002': {
    id: 'c09-002',
    intro: 'Reacting to the movie you saw most recently is a great test of honest taste. Even a flawed film or an unexpectedly absorbing rental gives you plenty to unpack once you ask what worked, what dragged, and what you noticed on the walk out.',
    jaIntro: '直近で観た映画の感想には、名作を語るときとは違う飾らない視点が表れます。楽しめた場面だけでなく、少し物足りなかった点や観終えたあとの率直な余韻も含めて振り返ってみましょう。',
    styles: ['Conversational', 'Analytical', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'First Impressions & Expectations',
          jaTheme: '期待値と第一印象',
          items: [
            {
              term: 'go in expecting',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Start watching a film with a particular assumption about its tone or quality.',
              example: 'I went in expecting a light weekend comedy and ended up watching a surprisingly sharp family drama.',
            },
            {
              term: 'caught off guard',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Surprised by an unexpected turn, joke, or emotional shift.',
              example: 'The quiet courtroom scene caught me off guard after an hour of playful banter.',
            },
            {
              term: 'live up to the hype',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Be as impressive in reality as enthusiastic reviews or buzz promised.',
              example: 'The cinematography was gorgeous, yet the thin script never quite lived up to the hype.',
            },
            {
              term: 'mixed feelings',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Having both genuine admiration and real reservations about the same work.',
              example: 'I walked out with mixed feelings: thrilled by the cast, frustrated by the rushed final act.',
            },
            {
              term: 'win someone over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Gradually persuade a skeptical viewer through charm, sincerity, or skill.',
              example: 'The premise felt gimmicky at first, but the lead actor won me over inside ten minutes.',
            },
          ],
        },
        {
          theme: 'Storytelling, Rhythm & Weak Spots',
          jaTheme: '構成・テンポ・気になった点',
          items: [
            {
              term: 'drag in the middle',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Lose energy or feel stretched out during the second act.',
              example: 'The film opened crisply, dragged in the middle for twenty minutes, and then found its pulse again.',
            },
            {
              term: 'predictable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Easy to guess ahead of time because it follows familiar genre beats.',
              example: 'Even though the romance was predictable, the lively dialogue kept it enjoyable.',
            },
            {
              term: 'character-driven',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Powered primarily by human choices and inner tension rather than spectacle or plot twists.',
              example: 'I prefer character-driven thrillers where a quiet betrayal matters more than an explosion.',
            },
            {
              term: 'heavy-handed',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Pushing a message or emotion too obviously instead of letting viewers sense it.',
              example: 'The swelling violin music felt heavy-handed in a scene that already spoke for itself.',
            },
            {
              term: 'loose ends',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Subplots or questions left unresolved by the end of a story.',
              example: 'Leaving a few loose ends actually made the detective story feel truer to real life.',
            },
          ],
        },
        {
          theme: 'Visuals, Sound & Performances',
          jaTheme: '映像・音・演技の印象',
          items: [
            {
              term: 'steal the show',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Draw the most admiration despite playing a smaller supporting part.',
              example: 'A retired neighbor with only ten minutes of screen time completely stole the show.',
            },
            {
              term: 'chemistry',
              pos: 'noun',
              depth: 'core',
              meaning: 'Natural spark, timing, and believability between actors sharing a scene.',
              example: 'You believed their twenty-year friendship immediately because the two leads had effortless chemistry.',
            },
            {
              term: 'cinematography',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The art of camera framing, movement, color, and lighting in a film.',
              example: 'The muted winter cinematography turned an ordinary train station into something quietly haunting.',
            },
            {
              term: 'sound design',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The deliberate layering of everyday noises, silence, and effects to shape atmosphere.',
              example: 'The sound design made every footsteps echo down the corridor feel tense without a single note of music.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I went into [movie] expecting [assumption], so it surprised me when [actual experience].',
          note: 'Sets up a natural contrast between expectation and reality.',
        },
        {
          frame: 'What worked best for me was [specific strength], even though [honest flaw] held it back slightly.',
          note: 'Balances praise and critique in one clean, credible sentence.',
        },
        {
          frame: 'Long after the credits rolled, the scene I kept thinking about was [moment].',
          note: 'Grounds your verdict in concrete cinematic memory rather than a generic star rating.',
        },
      ],
      distinctions: [
        {
          pair: 'predictable vs. comforting',
          difference: 'Predictable criticizes a story for feeling stale or mechanically scripted; comforting acknowledges that a familiar rhythm can feel warm and welcome when done with care.',
        },
        {
          pair: 'plot vs. pacing',
          difference: 'Plot is the sequence of events that happens; pacing is how fast or slow those events unfold and breathe on screen.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'Where and Why You Watched It',
          prompt: 'Which movie did you watch most recently, and what put you in the seat (a theater outing, a friend\'s tip, or a late-night scroll)?',
        },
        {
          id: 'w2',
          label: 'Expectation vs. Actual Experience',
          prompt: 'How did the movie compare to what you expected in the first fifteen minutes?',
        },
        {
          id: 'w3',
          label: 'One High Point and One Flaw',
          prompt: 'Name one specific element that worked well (a performance, dialogue, lighting, or sound) and one moment where your attention slipped.',
        },
        {
          id: 'w4',
          label: 'Your Honest Verdict',
          prompt: 'If a friend asked "Is it worth two hours?", how would you answer without giving away the ending?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'A Late-Night Rental That Turned Out Better Than Expected',
        text: 'The most recent movie I watched was a small courtroom drama I rented on a rainy Friday night. I did not know much about it, and I went in expecting a loud legal battle full of angry speeches. Instead, most of the story took place in quiet offices and hallways, focusing on two lawyers trying to decide whether to settle a difficult case.\n\nAt first, I thought it might be too slow for a tired Friday evening. About twenty minutes in, though, the strong chemistry between the two lead actors won me over. Their arguments sounded like real people disagreeing under stress, not actors reciting speeches. The middle dragged slightly when the plot shifted to a secondary witness, and the ending left a few loose ends. Still, I am glad I picked it. It felt honest, grown-up, and well worth two hours on the couch.',
        craftNote: 'Keeps the voice relaxed and conversational while naming exact reasons the film worked (natural dialogue, realistic conflict) alongside one fair criticism.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Two Hours of Beautiful Rain and One Very Confused Ending',
        text: 'Last Saturday I went to an afternoon matinee of a big-budget sci-fi thriller that everyone at my office had been praising all week. On a purely visual level, it lived up to the hype. The cinematography made neon city streets and flooded subway tunnels look strangely peaceful, and the sound design rattled my armrest whenever a ship passed overhead. A supporting actor playing a tired transit inspector practically stole the show with five dry one-liners.\n\nUnfortunately, the script seemed determined to explain its own mystery twice while still making less sense each time. Every time the characters reached an emotional moment, the movie cut away to another noisy chase scene, which felt a little heavy-handed. Walking out into the bright afternoon parking lot, I had mixed feelings. Would I watch it again? Probably not. Did I regret spending ten dollars for big-screen popcorn and two hours of impressive spectacle? Not at all.',
        craftNote: 'Uses playful contrast between sensory delight and script confusion, modeling how to critique a flawed film with warmth instead of cynicism.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'When Restraint Outweighs Plot',
        text: 'The last film I saw was an unhurried Japanese family drama screened at a neighborhood repertory theater, and it reminded me how much cinema can accomplish simply by refusing to hurry. Very little happens in conventional plot terms: three adult siblings gather over a weekend to clear out their late mother\'s house, sorting dishes, old letters, and furniture nobody quite has room to keep.\n\nWhat caught me off guard was how sharply the camera framed everyday clutter to tell the story of class, aging, and unspoken resentment. Rather than staging a tearful confession, the director lingered on two sisters silently wrapping teacups in newspaper while a radio murmured in the next room. That discipline kept the movie from ever tipping into melodrama. If I have one minor reservation, it is that the youngest brother\'s subplot vanishes abruptly in the final third, leaving his change of heart half-explained. Even so, it is the rare recent film that trusted its audience to read silence, and I kept thinking about its quiet rooms all the way home on the train.',
        craftNote: 'Demonstrates film-criticism precision by connecting technical choices (framing, ambient sound, refusal of melodrama) directly to emotional effect.',
      },
    ],
  },

  'c09-003': {
    id: 'c09-003',
    intro: 'Television invites a different kind of loyalty than a two-hour movie: we spend months or years with the same living room, workplace, or cast of voices. Look past "it was addictive" and examine the exact hook that kept you clicking Next Episode.',
    jaIntro: '連続ドラマやシットコムには、2時間の映画とは違う「生活の隣に寄り添う親しみ」があります。ただ「面白かった」にとどめず、次の話を再生せずにはいられなかった仕組みを言葉にしてみましょう。',
    styles: ['Conversational', 'Personal', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Viewing Momentum & Hooks',
          jaTheme: '止まらなくなる仕掛けと視聴習慣',
          items: [
            {
              term: 'binge-watch',
              pos: 'verb',
              depth: 'core',
              meaning: 'Watch several episodes of a series back to back in one sitting.',
              example: 'I meant to watch a single episode after dinner and ended up binge-watching half the season.',
            },
            {
              term: 'cliffhanger',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unresolved dramatic ending that urges you to watch the next episode immediately.',
              example: 'The writers stopped relying on cheap cliffhangers once viewers cared deeply about the characters.',
            },
            {
              term: 'comfort watch',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A familiar show you replay to unwind when stressed or tired.',
              example: 'Whenever work gets hectic, that 1990s workplace sitcom becomes my automatic comfort watch.',
            },
            {
              term: 'hit its stride',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Find its confident tone, comedic rhythm, or storytelling balance after an uneven start.',
              example: 'The first season is slightly awkward, but the show truly hits its stride halfway through season two.',
            },
            {
              term: 'hooked',
              pos: 'adj',
              depth: 'core',
              meaning: 'Completely absorbed and eager to keep watching.',
              example: 'By the third episode, my partner and I were hooked enough to skip our usual weekend plans.',
            },
          ],
        },
        {
          theme: 'Ensemble, Dialogue & Comedy',
          jaTheme: '登場人物・会話劇・笑いのリズム',
          items: [
            {
              term: 'ensemble cast',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A group of actors sharing roughly equal screen time rather than centering on one solo star.',
              example: 'The series thrives on its ensemble cast; even the grumpy office accountant gets three-dimensional arcs.',
            },
            {
              term: 'banter',
              pos: 'noun',
              depth: 'core',
              meaning: 'Quick, playful back-and-forth teasing or conversation.',
              example: 'Half the joy of the sitcom is the rapid banter across the kitchen counter.',
            },
            {
              term: 'running gag',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A recurring joke that grows funnier each time the show brings it back.',
              example: 'The broken elevator that nobody ever repairs turns into the show\'s best running gag.',
            },
            {
              term: 'character arc',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The gradual emotional or moral transformation of a character across episodes or seasons.',
              example: 'What elevated the comedy was watching a selfish rival earn a genuinely moving character arc.',
            },
            {
              term: 'hangout show',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A relaxed series watched mainly for the pleasure of spending time with its characters.',
              example: 'At heart it is a hangout show: the plot barely matters as long as the four friends are talking.',
            },
          ],
        },
        {
          theme: 'Longevity & Series Craft',
          jaTheme: '長編シリーズとしての完成度',
          items: [
            {
              term: 'pay off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reward patient viewers when an earlier detail or setup becomes meaningful later.',
              example: 'A throwaway line from episode one paid off brilliantly in the season finale.',
            },
            {
              term: 'formulaic',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Built out of predictable, recycled patterns without fresh invention.',
              example: 'Police dramas often turn formulaic, yet this series kept surprising me with moral ambiguity.',
            },
            {
              term: 'overstay its welcome',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Continue running for extra seasons after its best ideas have already ended.',
              example: 'I admire shows that finish cleanly in three tight seasons instead of overstaying their welcome.',
            },
            {
              term: 'rewatchable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Still funny, rich, or satisfying even when you already know what happens.',
              example: 'Dense background jokes make the series endlessly rewatchable.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I started watching [show] for [initial hook], yet what kept me coming back was [deeper reason].',
          note: 'Distinguishes surface appeal from lasting attachment.',
        },
        {
          frame: 'Unlike more formulaic series in the same genre, [show] refuses to [predictable habit].',
          note: 'Highlights what makes your chosen series stand apart.',
        },
        {
          frame: 'Even after [number] seasons, the writers kept the premise fresh by [specific craft choice].',
          note: 'Shows how serialized storytelling sustains momentum.',
        },
      ],
      distinctions: [
        {
          pair: 'binge-worthy vs. rewatchable',
          difference: 'Binge-worthy describes fast momentum and suspense that make you keep hitting Next Episode the first time; rewatchable means warmth, craft, or layered humor reward returning once the surprises are gone.',
        },
        {
          pair: 'sitcom vs. prestige drama',
          difference: 'A sitcom relies on recurring settings, tight half-hour comedic beats, and character familiarity; a prestige drama typically builds slower, cinematic, multi-episode arcs with higher dramatic stakes.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Series and Your Viewing Habit',
          prompt: 'Which show are you writing about, and how did you watch it (one late-night binge, weekly ritual, or repeated comfort rewatches)?',
        },
        {
          id: 'w2',
          label: 'The Real Engine Behind the Hook',
          prompt: 'What actually kept you pressing play: suspenseful cliffhangers, sharp dialogue, an ensemble cast you wanted to spend time with, or a world that felt lived-in?',
        },
        {
          id: 'w3',
          label: 'A Detail Only Regular Viewers Notice',
          prompt: 'What small running gag, character habit, or quiet episode shows the writers really cared about their craft?',
        },
        {
          id: 'w4',
          label: 'Why It Beat Formula',
          prompt: 'Where could this series easily have turned predictable or overstayed its welcome, and how did it avoid (or partly fall into) that trap?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'The Sitcom I Play While Folding Laundry',
        text: 'My favorite comfort watch is a small-town workplace sitcom that ended years ago, yet I still return to it whenever I have had a long week. I watched it straight through for the first time during a freezing January, and I was hooked by the third episode.\n\nWhat kept me watching was not a complicated mystery. It was the warm banter among an ensemble cast of imperfect, ordinary coworkers. Even the characters who start out annoying slowly grow on you because the writers let them show kindness in unexpected moments. The show is also full of tiny running gags, like a broken office coffee machine that everyone treats as a fragile pet. Because each episode lasts only twenty-two minutes and feels genuinely friendly, it is endlessly rewatchable. When my brain feels crowded after work, spending half an hour in that messy office feels like visiting old friends.',
        craftNote: 'Captures the appeal of a comfort sitcom clearly and warmly, pairing everyday viewing context (folding laundry, freezing January) with concrete observations about character growth.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Why One Three-Season Thriller Earned My Whole Weekend',
        text: 'I usually avoid binge-watching because episodes blur together when I consume five in a row, yet a British financial thriller completely broke my rule last summer. I started watching on a Friday evening out of mild curiosity and finished the second season by Sunday afternoon.\n\nOn the surface, the show sounds like a formulaic office drama about young analysts chasing promotions. What kept me glued to the screen was how smartly it avoided cartoon villains. Nobody in the trading room was purely heroic or purely corrupt; everyone had rent to pay, fragile pride, and a slightly different line they swore they would never cross. Instead of leaning on cheap cliffhangers, the writers let small lies from episode two pay off disastrously five hours later. Just as impressively, the creators wrapped the story after three tight seasons instead of stretching the premise until it overstayed its welcome.',
        craftNote: 'Explains the difference between cheap suspense and earned dramatic tension, backing the claim with specific observations about character ambiguity and structural discipline.',
      },
      {
        depth: 'Advanced',
        angle: 'Wry & Observational',
        title: 'The Strange Alchemy of a Great Hangout Show',
        text: 'Ask someone why they watched eighty episodes of a series about four underemployed roommates arguing over sandwiches, and they will usually struggle to summarize a single plot. That is the quiet paradox of a great hangout show: its real currency is not eventfulness, but company.\n\nThe comedy I have rewatched more times than I care to admit barely hits its stride until the middle of season two, when the creators realized their characters were funnier failing at mundane errands than chasing big romantic milestones. Once the scripts slowed down, the rhythm turned razor-sharp. A five-minute debate over how to split a restaurant bill could reveal more about class anxiety and loyalty than a melodramatic monologue. In a media landscape crowded with high-stakes dystopias demanding total focus, there is something quietly radical about television that treats minor embarrassments, petty grudges, and small acts of decency as worthy of close comic attention. I do not watch it to find out what happens next; I watch it to hear how these people talk their way out of Tuesday.',
        craftNote: 'Builds a sharp critical thesis around the paradox of "hangout television," moving cleanly from ironic humor to an insightful cultural observation.',
      },
    ],
  },

  'c09-004': {
    id: 'c09-004',
    intro: 'Some songs wear out after a week, while others survive hundreds of replays and quietly become part of your daily furniture. Consider both what draws you back to a track or genre and what practical or emotional work music does in your day.',
    jaIntro: '数日で聴き飽きる曲もあれば、何百回再生しても色あせない音楽もあります。繰り返し聴きたくなる理由と、日々の暮らしの中で音楽が果たしている役割を掘り下げてみましょう。',
    styles: ['Personal', 'Descriptive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Listening Habits & Daily Functions',
          jaTheme: '聴き方と日常での役割',
          items: [
            {
              term: 'play on repeat',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Listen to the same song or album over and over again without skipping.',
              example: 'Whenever I discover a crisp guitar track, I play it on repeat for three straight mornings.',
            },
            {
              term: 'tune out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Block out surrounding noise, chatter, or distractions.',
              example: 'Putting on instrumental jazz helps me tune out the rumble of the morning commuter train.',
            },
            {
              term: 'set the pace',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Establish the energy or tempo for a task, walk, or routine.',
              example: 'Upbeat funk sets the pace when I am chopping vegetables and cleaning up the kitchen.',
            },
            {
              term: 'white noise',
              pos: 'noun',
              depth: 'core',
              meaning: 'Steady background sound that masks jarring interruptions without demanding attention.',
              example: 'During deep writing sessions, wordless ambient tracks act like warm white noise.',
            },
            {
              term: 'mood regulator',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Something used deliberately to calm, lift, or steady your emotional state.',
              example: 'For me, music is less a hobby than a daily mood regulator between work and home.',
            },
          ],
        },
        {
          theme: 'Musical Texture & Appeal',
          jaTheme: '音の質感と飽きない魅力',
          items: [
            {
              term: 'layered',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Containing multiple subtle instruments, harmonies, or rhythms you notice gradually.',
              example: 'Her arrangements are so layered that I still catch a new horn line on the twentieth listen.',
            },
            {
              term: 'groove',
              pos: 'noun',
              depth: 'core',
              meaning: 'An inviting rhythmic feel that makes you nod along or move naturally.',
              example: 'You do not need flashy lyrics when a bass and drum track locks into a groove like that.',
            },
            {
              term: 'wear thin',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Start feeling repetitive, tiring, or less effective after too much exposure.',
              example: 'Loud pop hooks catch my ear fast, yet they tend to wear thin within a fortnight.',
            },
            {
              term: 'catchy',
              pos: 'adj',
              depth: 'core',
              meaning: 'Instantly memorable and easy to hum or recall.',
              example: 'The chorus is catchy without feeling engineered solely for a fifteen-second clip.',
            },
            {
              term: 'stripped-down',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Minimal and unembellished, using only a few bare instruments or voice.',
              example: 'Late at night I prefer stripped-down piano pieces over dense stadium rock.',
            },
          ],
        },
        {
          theme: 'Inner Atmosphere & Focus',
          jaTheme: '内面の余白と集中',
          items: [
            {
              term: 'unwind',
              pos: 'verb',
              depth: 'core',
              meaning: 'Release built-up tension and relax after work or pressure.',
              example: 'Ten minutes of slow cello music helps me unwind faster than scrolling my phone.',
            },
            {
              term: 'drown out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Cover up an unwanted sound or anxious train of thought.',
              example: 'Sometimes I turn the volume up just enough to drown out my own second-guessing.',
            },
            {
              term: 'companionable',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Offering quiet, friendly company without demanding conversation.',
              example: 'A crackling vinyl record turns an empty apartment into a companionable space.',
            },
            {
              term: 'shift gears',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Transition mentally from one mode of activity or energy to another.',
              example: 'My walk-home playlist helps me shift gears from spreadsheet mode back into human mode.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Most catchy tracks wear thin after a week, yet [song/genre] keeps rewarding attention because [reason].',
          note: 'Explains durability rather than mere first-listen excitement.',
        },
        {
          frame: 'Across an ordinary day, music serves less as decoration and more as [practical/emotional function].',
          note: 'Elevates a personal listening habit into a reflective observation.',
        },
        {
          frame: 'When I need to [state or task], I reach almost automatically for [type of music].',
          note: 'Connects sound directly to concrete daily moments.',
        },
      ],
      distinctions: [
        {
          pair: 'background music vs. active listening',
          difference: 'Background music supports another activity (cooking, reading, commuting) by shaping the room\'s atmosphere; active listening gives the music full, undivided attention.',
        },
        {
          pair: 'catchy vs. enduring',
          difference: 'Catchy means a melody hooks your memory immediately; enduring means the song continues to yield pleasure or meaning across seasons and moods.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Track or Genre You Never Tire Of',
          prompt: 'Which specific song, album, or style of music can you replay endlessly without it wearing thin?',
        },
        {
          id: 'w2',
          label: 'What Your Ears Keep Finding',
          prompt: 'What musical quality keeps it alive for you: a steady groove, layered instruments, stripped-down intimacy, or lyrics that mean different things on different days?',
        },
        {
          id: 'w3',
          label: 'Map Your Day in Sound',
          prompt: 'At which exact hours of an ordinary day do you reach for music (commuting, cooking, deep focus, winding down), and when do you prefer total silence?',
        },
        {
          id: 'w4',
          label: 'What Would Change Without It',
          prompt: 'If you went a full week with no headphones or speakers, which part of your routine would feel noticeably harder or flatter?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Acoustic Guitar for Morning Coffee and Night Dishes',
        text: 'The kind of music I can play on repeat without ever growing tired is instrumental acoustic guitar. Loud pop songs are fun on a road trip, yet after five or six plays they start to wear thin for me. Simple fingerstyle guitar feels different. Because there are no lyrics competing for my thoughts, the melodies fit almost any mood.\n\nMusic plays a practical role in my daily routine by helping me shift gears. On weekday mornings, a bright, rhythmic track sets the pace while I make coffee and pack my bag. On the subway, my headphones let me tune out announcements and crowded platforms so I arrive at work calmer. In the evening, slower stripped-down tracks make washing dishes feel less like a chore and more like a quiet way to unwind before bed.',
        craftNote: 'Organizes the response cleanly around concrete times of day (morning, commute, evening dishes), showing music\'s real function in plain, natural English.',
      },
      {
        depth: 'Developing',
        angle: 'Sensory & Descriptive',
        title: 'Why Ninety Seconds of Brass Never Gets Old',
        text: 'There is an old 1970s soul-jazz instrumental on my phone that I have played hundreds of times, and I still smile every time the warm electric piano enters in the first four bars. Unlike louder tracks built around one huge chorus, this song is patient and layered. A dry snare drum locks into an unhurried groove, and halfway through, a horn section slides in softly like late afternoon sunlight crossing a wooden floor.\n\nIn everyday life, music works as my invisible architecture. Living in a small city apartment means hearing sirens, neighbors\' footsteps, and elevator doors all day. Putting on a familiar record does not merely drown out street noise; it reshapes the room. I reach for brisk Motown when cleaning, spare piano pieces while answering emails, and this single soul-jazz track whenever I step outside at dusk. It never tells me how to feel, yet it reliably steadies my breathing.',
        craftNote: 'Uses concrete sensory imagery (dry snare, sunlight across wood, apartment sounds) and a fresh metaphor ("invisible architecture") to describe everyday listening.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'A Daily Mood Regulator, and the Case for Silence',
        text: 'People often talk about music as pure escape, as though headphones were a door out of ordinary life. My own habit looks almost the opposite: I play the same handful of minimalist chamber pieces and warm Brazilian bossa nova records precisely to stay inside ordinary life without feeling frayed by it. The tracks that survive endless repetition share one quality: restraint. When a musician leaves generous air between notes, the song adapts to whatever weather I bring to it. On a hopeful Tuesday, the same chord progression sounds buoyant; on an exhausted Thursday, it sounds quietly companionable.\n\nOver time, though, I have noticed a trade-off in treating music as a constant mood regulator. When every walk, errand, and train ride comes pre-scored, my own thoughts rarely get a turn to surface unprompted. These days I try to keep a loose truce: lively grooves for chores and momentum, layered acoustic records for evening reading, and at least one silent walk each day so the songs still feel like a choice rather than nervous white noise.',
        craftNote: 'Introduces a thoughtful complication in the second paragraph (constant sound versus chosen silence), turning a simple preference prompt into a perceptive reflection on attention.',
      },
    ],
  },

  'c09-008': {
    id: 'c09-008',
    intro: 'Recorded audio and high-definition broadcasts are sharper than ever, yet people still save up and cross cities to sit in a crowded hall or open field together. Think about the specific live event on your wish list and what happens in person that a screen cannot copy.',
    jaIntro: '高画質・高音質の配信が当たり前になった今でも、人はわざわざ会場へ足を運びます。いつか行ってみたいライブやイベントをひとつ選び、画面越しでは味わえない「その場の空気」を描いてみましょう。',
    styles: ['Conversational', 'Descriptive', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Venue, Acoustics & Atmosphere',
          jaTheme: '会場の空間・響き・臨場感',
          items: [
            {
              term: 'electric atmosphere',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A thrilling, charged feeling of shared anticipation in a crowded venue.',
              example: 'Even before the lights dimmed, the small jazz club had an electric atmosphere.',
            },
            {
              term: 'acoustics',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The way a room or hall carries, reflects, and shapes live sound.',
              example: 'Wood-paneled concert halls are famous for warm acoustics that need almost no amplification.',
            },
            {
              term: 'intimate venue',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A small hall, club, or theater where the audience sits close to the performers.',
              example: 'Given the choice, I would pick an intimate venue of two hundred seats over a giant stadium.',
            },
            {
              term: 'open-air',
              pos: 'adj',
              depth: 'core',
              meaning: 'Held outdoors under the sky rather than inside a closed building.',
              example: 'Watching an orchestra in an open-air amphitheater as dusk settles is high on my list.',
            },
            {
              term: 'front-row energy',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The vivid, immediate excitement of witnessing a live performance up close.',
              example: 'Even from the balcony, you can feel the front-row energy ripple back through the theater.',
            },
          ],
        },
        {
          theme: 'Crowd Connection & Shared Ritual',
          jaTheme: '観客の一体感と共有体験',
          items: [
            {
              term: 'sing along',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Join the performer and crowd in singing a familiar chorus together.',
              example: 'Hearing ten thousand strangers sing along to an acoustic refrain gives me chills.',
            },
            {
              term: 'hushed silence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A collective, attentive stillness right before a solo or dramatic entrance.',
              example: 'There is nothing quite like the hushed silence of a theater seconds before the curtain lifts.',
            },
            {
              term: 'once-in-a-lifetime',
              pos: 'adj',
              depth: 'core',
              meaning: 'Rare and unrepeatable enough to feel like a milestone memory.',
              example: 'Seeing a historic orchestra perform in Vienna feels like a once-in-a-lifetime evening.',
            },
            {
              term: 'take it all in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Pause and absorb the sights, sounds, and mood of a moment fully.',
              example: 'I would leave my phone in my pocket for the whole set just to take it all in.',
            },
            {
              term: 'shared moment',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An experience felt together by a room full of strangers at the same instant.',
              example: 'A live comedy show thrives on that shared moment when an entire room laughs on the exact same beat.',
            },
          ],
        },
        {
          theme: 'Live Spontaneity vs. Recording',
          jaTheme: '生ならではの偶然と即興',
          items: [
            {
              term: 'improvise',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Invent a musical passage, joke, or turn spontaneously in response to the moment.',
              example: 'Live jazz shines when the musicians improvise off a surprise chord and grin at one another.',
            },
            {
              term: 'unscripted',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Not planned in advance, making a live moment feel uniquely alive.',
              example: 'The best memory from any festival is usually an unscripted encore or a sudden summer shower.',
            },
            {
              term: 'bucket list',
              pos: 'noun',
              depth: 'core',
              meaning: 'A personal wish list of memorable experiences you hope to have someday.',
              example: 'Attending a midnight film festival screening in an old movie palace has been on my bucket list for years.',
            },
            {
              term: 'worth the trip',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Rewarding enough to justify the travel, ticket cost, and effort.',
              example: 'Seeing my favorite quartet in a century-old hall would easily be worth the trip.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'You can stream [artist or event] anytime at home, yet what draws me to seeing it live is [irreplaceable element].',
          note: 'Highlights why physical presence still matters in a streaming era.',
        },
        {
          frame: 'I picture the evening starting with [sensory detail] and building toward [peak moment].',
          note: 'Invites vivid scene-building rather than a flat wish list.',
        },
        {
          frame: 'Even more than [obvious highlight], I would love to witness [smaller human or acoustic detail].',
          note: 'Shows attentive, personal taste rather than generic hype.',
        },
      ],
      distinctions: [
        {
          pair: 'spectacle vs. intimacy',
          difference: 'Spectacle refers to grand visual scale, lights, and huge crowd energy (like an arena tour or opening ceremony); intimacy describes close physical proximity where small expressions and raw acoustics stand out.',
        },
        {
          pair: 'fan vs. enthusiast',
          difference: 'A fan follows a specific artist, team, or franchise passionately; an enthusiast has broad curiosity and appreciation for an entire craft or tradition (such as jazz, theater, or classical cello).',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Specific Event and Setting',
          prompt: 'Which concert, festival, theater performance, or live gathering tops your wish list, and what kind of venue do you picture?',
        },
        {
          id: 'w2',
          label: 'What a Screen Leaves Out',
          prompt: 'What physical, acoustic, or social detail would you experience in person that a crisp YouTube video or livestream simply cannot reproduce?',
        },
        {
          id: 'w3',
          label: 'Imagine Being There',
          prompt: 'Name two sensory details you hope to notice on the night itself (the hum of the crowd, evening air, tuning instruments, a quiet pause before an encore).',
        },
        {
          id: 'w4',
          label: 'Why This Event Matters to You Now',
          prompt: 'How does this dream outing connect to your personal tastes, memories, or curiosity?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'An Outdoor Symphony Under a Summer Sky',
        text: 'The live event I would most like to attend is an open-air classical concert in a hillside park on a warm summer evening. I have listened to orchestra recordings through earbuds for years, yet I have never heard seventy musicians fill real evening air together.\n\nWhat appeals to me is how relaxed and welcoming an outdoor concert looks. Instead of stiff formal clothes and expensive velvet seats, people spread blankets on the grass, share simple picnic food, and watch the sky turn dark blue while the violins warm up. Even more than one famous symphony, I want to feel that hushed silence right before the conductor lifts the baton, followed by music mixing with crickets and cool night wind. It feels like a once-in-a-lifetime evening that would be completely worth the trip.',
        craftNote: 'Contrasts formal expectations with a relaxed outdoor atmosphere and anchors anticipation in concrete sensory cues (picnic blankets, tuning violins, crickets).',
      },
      {
        depth: 'Developing',
        angle: 'Sensory & Descriptive',
        title: 'One Night in a Brick-Walled Jazz Basement',
        text: 'Plenty of people dream of stadium tours with fireworks and giant screens, yet the ticket at the top of my bucket list is for a cramped, basement jazz club that holds barely eighty chairs. I can stream classic live albums from my sofa anytime, of course, but recordings tidy up the room. In an intimate venue, the bass vibration travels straight up through the floorboards and into your ribs.\n\nWhat excites me most about live jazz is its unscripted risk. Musicians trade quick glances, stretch a solo four bars longer than planned, or answer a sudden laugh from a corner table with a playful riff. Watching a drummer and pianist improvise three feet away makes music feel less like a finished product and more like a lively conversation happening in real time. I would put my phone away at the door, order one cold ginger ale, and simply take it all in.',
        craftNote: 'Clearly explains the artistic difference between stadium spectacle and club intimacy, bringing live improvisation alive through physical and acoustic detail.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Why I Still Want to Stand in a Field With Strangers',
        text: 'By every sensible metric, watching a favorite band from home is superior: the sound mix is balanced, the view is unobstructed, and nobody taller than you blocks the stage with an outstretched phone. Yet the event I still hope to attend is a three-day folk and indie festival held in a coastal valley every August, rain or shine.\n\nMy reason has less to do with perfection than with collective attention. So much of modern culture is consumed alone through personalized feeds that we rarely experience the same chorus at the exact same second as anyone else. At an open-air festival, strangers who share nothing else in politics or profession lean into the same acoustic refrain while salt air blows off the bay. A microphone might crackle, a set might start ten minutes late, and someone\'s umbrella might drip onto my sleeve. Oddly, those minor inconveniences are proof that the moment actually happened in physical time rather than an endless digital archive. I want one loud, slightly muddy weekend that leaves my shoes dusty and my head full of voices.',
        craftNote: 'Frames a personal wish inside a larger cultural reflection on solitary streaming versus shared physical presence, embracing imperfect details as part of live meaning.',
      },
    ],
  },

  'c09-009': {
    id: 'c09-009',
    intro: 'Music acts like a hidden bookmark for memory: three seconds of an old chorus can drop you right back into a teenage bedroom, a first job, or a long train ride. Try curating three or four tracks that trace distinct chapters or moods of your life.',
    jaIntro: '音楽は記憶のしおりのような働きをします。数秒イントロが流れるだけで、当時の部屋や通学路、誰かとの会話までよみがえることがあります。人生の節目や気分を映す数曲を選び、その理由を語ってみましょう。',
    styles: ['Personal', 'Reflective', 'Descriptive'],
    lexicon: {
      groups: [
        {
          theme: 'Memory, Time & Association',
          jaTheme: '記憶と時間を呼び戻す力',
          items: [
            {
              term: 'bring someone right back',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Instantly trigger a vivid memory of a past time or place.',
              example: 'The opening guitar chords bring me right back to the cramped back seat of my uncle\'s station wagon.',
            },
            {
              term: 'time capsule',
              pos: 'noun',
              depth: 'core',
              meaning: 'Something that preserves the exact feeling and details of an earlier era.',
              example: 'My high school playlists feel like an embarrassingly honest time capsule.',
            },
            {
              term: 'anchor a memory',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Tie a specific period or person tightly to a sound, smell, or song.',
              example: 'That lullaby anchors my earliest memory of my grandmother\'s sunlit kitchen.',
            },
            {
              term: 'bittersweet nostalgia',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Fond longing for an earlier chapter mixed with awareness that it cannot return.',
              example: 'Hearing that graduation ballad always sparks a wave of bittersweet nostalgia.',
            },
            {
              term: 'turning point',
              pos: 'noun',
              depth: 'core',
              meaning: 'A moment when your direction, confidence, or stage of life shifted noticeably.',
              example: 'I played that upbeat brass album nonstop during the turning point when I moved to a new city alone.',
            },
          ],
        },
        {
          theme: 'Curating & Sequencing Tracks',
          jaTheme: '選曲と並び順の工夫',
          items: [
            {
              term: 'opening track',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The first song that establishes the tone of an album or life chapter.',
              example: 'For my opening track, I would pick the cheerful radio pop my mother played on Saturday mornings.',
            },
            {
              term: 'tempo shift',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A noticeable change in speed or energy between one section and the next.',
              example: 'My twenties require a sharp tempo shift from restless punk rock to calmer folk songs.',
            },
            {
              term: 'closing credits',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The final stretch of a film, often used figuratively for a calm, reflective ending.',
              example: 'If my thirties had closing credits, a warm solo cello piece would suit them well.',
            },
            {
              term: 'set the mood',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Shape the emotional tone of a scene or moment softly in the background.',
              example: 'Rain on the windshield and a quiet piano tune set the mood for our whole drive north.',
            },
            {
              term: 'reprise',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The return of an earlier melody later in a work, often changed in mood.',
              example: 'Hearing my dad\'s favorite song in my own kitchen feels like a gentle reprise of childhood.',
            },
          ],
        },
        {
          theme: 'Personal Seasons & Moods',
          jaTheme: '人生の季節と感情の輪郭',
          items: [
            {
              term: 'restless',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unable to sit still emotionally; eager for movement, novelty, or change.',
              example: 'Fast indie rock matched my restless first year after university.',
            },
            {
              term: 'get someone through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Provide steady emotional support during a difficult stretch.',
              example: 'One warm gospel-inspired chorus got me through a lonely winter of job hunting.',
            },
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Gradually move past an earlier taste, fear, or version of yourself.',
              example: 'I outgrew the angry guitars of my teenage years, though I still smile when they come on the radio.',
            },
            {
              term: 'steady',
              pos: 'adj',
              depth: 'core',
              meaning: 'Calm, reliable, and unhurried in spirit.',
              example: 'The song for my life today would need a steady, unhurried rhythm rather than fireworks.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Track one belongs to [period or person], because [song/style] brings me right back to [concrete memory].',
          note: 'Creates a clean, engaging album-liner structure for organizing life stages.',
        },
        {
          frame: 'When I hit [difficult or transitional period], my soundtrack shifted abruptly toward [new genre or mood].',
          note: 'Uses musical contrast to show personal growth.',
        },
        {
          frame: 'If I had to add one track for the chapter I am living right now, it would sound less like [past mood] and more like [present mood].',
          note: 'Closes on a reflective, present-tense note.',
        },
      ],
      distinctions: [
        {
          pair: 'nostalgia vs. sentimentality',
          difference: 'Nostalgia is a genuine, often bittersweet longing for a remembered time; sentimentality leans toward exaggerated, sugary emotion that glosses over what was actually hard.',
        },
        {
          pair: 'theme song vs. soundtrack',
          difference: 'A theme song tries to sum up one single personality in three minutes; a soundtrack allows contradictions, quiet interludes, and completely different moods across seasons of life.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Opening Track (Early Years)',
          prompt: 'Which song or style of music anchors your childhood or family home, and what sensory detail returns whenever you hear it?',
        },
        {
          id: 'w2',
          label: 'The Restless or Transitional Track',
          prompt: 'What music got you through a turning point, a stressful move, a heartbreak, or a year of figuring yourself out?',
        },
        {
          id: 'w3',
          label: 'A Song Tied to One Person',
          prompt: 'Which melody instantly reminds you of a specific friend, parent, sibling, or partner, even if it would never have been your own first choice?',
        },
        {
          id: 'w4',
          label: 'The Track for Right Now',
          prompt: 'What tempo and texture fit the chapter you are living today, and how is that different from five years ago?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Four Tracks From Kitchen Radio to Quiet Evenings',
        text: 'If my life had a soundtrack, it would not be all cool or impressive songs. It would be an honest mix of the music that actually surrounded me. Track one belongs to my childhood: the cheerful 1980s pop my father played on a small kitchen radio while making Sunday pancakes. Whenever I hear those bright synthesizers, they bring me right back to the smell of butter and warm syrup.\n\nThe second track would be loud, fast rock from my college years, when I felt restless and impatient to prove myself. Later, during my first tough year working in a new city, a gentle folk song about taking one small step at a time got me through lonely train rides home. For my life right now, I would choose warm acoustic jazz with a steady beat. I am calmer than I used to be, and my soundtrack finally has room to breathe.',
        craftNote: 'Uses a clear chronological sequence of four tracks and keeps the tone affectionate and unpretentious ("not all cool or impressive songs").',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'An Embarrassingly Honest Compilation',
        text: 'Most people curate an imaginary life soundtrack full of tasteful indie classics, as if a cool film critic were judging their biography. Mine would require a warning label for sudden genre whiplash. The opening track would be a wildly dramatic movie theme I hummed while riding my bicycle down a completely flat suburban sidewalk at age nine, convinced I was escaping international spies.\n\nNext comes a sharp tempo shift to angsty teenage guitar anthems played way too loudly behind a closed bedroom door, songs I have mostly outgrown yet still know word for word in the car. Track three belongs entirely to my older sister: an old disco hit she insisted on playing every time we cleaned out our parents\' garage, turning a dusty chore into a bad dance contest. Today\'s track is a mellow soul tune with a relaxed bass line. It may not win awards for stylistic unity, yet as a time capsule of who I have been, every awkward transition earns its spot.',
        craftNote: 'Pokes gentle fun at self-conscious taste-making, turning genre shifts into lively character storytelling.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Melodies We Borrow and Make Our Own',
        text: 'Looking closely at the songs that anchor my memory, I realize half of my personal soundtrack did not start with me at all. We inherit music the way we inherit turns of phrase. My earliest chapter begins with a crackly cassette of classical guitar my mother kept in the glove compartment of our old sedan; even now, nylon strings immediately conjure highway streetlights sliding across a foggy back window.\n\nIn my early twenties, my soundtrack turned loud and defensive, stuffed with rapid lyrics that kept silence at arm\'s length while I stumbled through uncertain jobs and bruised friendships. Those tracks feel like a photograph from an awkward haircut: I would not wear them today, yet I respect how fiercely they got me through. What surprises me most about the music I play now is how quietly it circles back toward my mother\'s patience. Last Sunday, cooking soup while rain ticked on the fire escape, I put on a stripped-down guitar record and caught myself humming the exact phrasing she loved thirty years ago. A life\'s soundtrack rarely moves in a straight line; more often, it works like a reprise, returning to old melodies once you are finally old enough to hear them.',
        craftNote: 'Elevates the prompt with a subtle structural idea (music as inheritance and reprise), returning to the opening image of classical guitar transformed by adulthood.',
      },
    ],
  },

  'x09-003': {
    id: 'x09-003',
    intro: 'Recommendation algorithms are eerily good at serving more of what you already liked last Tuesday, yet genuine changes in taste often arrive by accident: a misfiled library book, a song playing in a diner, or a friend pressing an odd DVD into your hand. Weigh both paths and remember one surprise that no feed could have predicted.',
    jaIntro: 'レコメンド機能は「昨日の好み」に似た作品を的確に届けてくれますが、感性を大きく揺さぶる出会いは、書店の棚の隅や街角で流れた曲など偶然から生まれることも多いものです。アルゴリズムと偶然の違いを比べ、予想外の出会いを振り返ってみましょう。',
    styles: ['Analytical', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Algorithmic Curation & Patterns',
          jaTheme: 'アルゴリズムの仕組みと傾向',
          items: [
            {
              term: 'recommendation feed',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An automated list of suggested songs, videos, or books shaped by past clicks.',
              example: 'My recommendation feed noticed I watched two baking clips and immediately flooded my screen with sourdough.',
            },
            {
              term: 'feedback loop',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A self-reinforcing cycle where past choices narrow future options more and more tightly.',
              example: 'Streaming playlists can create a cozy feedback loop where every Tuesday sounds identical to Monday.',
            },
            {
              term: 'tailored',
              pos: 'adj',
              depth: 'core',
              meaning: 'Adjusted specifically to match one user\'s measured preferences.',
              example: 'Tailored suggestions save time when you just want reliable study music.',
            },
            {
              term: 'smooth out friction',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Remove small inconveniences or surprises to keep engagement effortless.',
              example: 'Autoplay smooths out friction so completely that you rarely stop to ask what you actually want to hear.',
            },
            {
              term: 'narrow someone\'s taste',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gradually shrink the range of styles or ideas a person explores.',
              example: 'Relying solely on "Because you watched" rows can quietly narrow your taste without your noticing.',
            },
          ],
        },
        {
          theme: 'Chance Encounters & Serendipity',
          jaTheme: '偶然の出会いと寄り道',
          items: [
            {
              term: 'stumble across',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Discover something unexpectedly without actively searching for it.',
              example: 'I stumbled across my favorite essay collection while sheltering from rain in a used bookstore.',
            },
            {
              term: 'serendipity',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The happy accident of finding something valuable you did not know you were looking for.',
              example: 'Browsing library shelves alphabetically leaves room for serendipity that keyword search removes.',
            },
            {
              term: 'word of mouth',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Personal recommendations passed directly from one human being to another.',
              example: 'Half the best films I have seen this decade came through word of mouth from one quirky coworker.',
            },
            {
              term: 'left field',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'An unexpected, surprising direction far outside your usual habits.',
              example: 'A documentary about competitive origami came completely out of left field, yet I loved every minute.',
            },
            {
              term: 'browse aimlessly',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Wander through shelves, racks, or catalogs without a fixed target.',
              example: 'Twenty minutes spent browsing aimlessly at a record shop often yields better surprises than an hour online.',
            },
          ],
        },
        {
          theme: 'Taste, Identity & Surprise',
          jaTheme: '好みの変化と感性の広がり',
          items: [
            {
              term: 'taste profile',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A statistical summary of what a platform thinks you like based on past behavior.',
              example: 'An algorithm treats your past self as a fixed taste profile rather than someone capable of curiosity.',
            },
            {
              term: 'branch out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Try new genres, authors, or artistic traditions beyond familiar favorites.',
              example: 'Borrowing books from a neighborhood Little Free Library forced me to branch out into history and poetry.',
            },
            {
              term: 'expand one\'s palate',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Develop an appreciation for unfamiliar, subtler, or more challenging flavors in art or culture.',
              example: 'A patient mentor or adventurous radio host can expand your palate far faster than a similarity engine.',
            },
            {
              term: 'predictable comfort',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The safe, easy satisfaction of receiving more of what you already know you enjoy.',
              example: 'Feeds excel at predictable comfort, which is welcome on tired evenings yet dull over a whole year.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Algorithms excel at serving [what matches past habits], yet they rarely know how to introduce [surprise or friction].',
          note: 'Draws a crisp, fair analytical line without demonizing technology.',
        },
        {
          frame: 'Nothing in my watch history would have pointed toward [work], which is exactly why stumbling across it mattered.',
          note: 'Transitions smoothly from general comparison into your concrete example.',
        },
        {
          frame: 'The difference between a tailored feed and a human tip is that [key contrast].',
          note: 'Sharpens the conceptual distinction at the heart of taste.',
        },
      ],
      distinctions: [
        {
          pair: 'personalization vs. curation',
          difference: 'Personalization uses data about your past clicks to mirror your existing habits back to you; curation relies on a human editor\'s taste, context, and willingness to challenge you with something unfamiliar.',
        },
        {
          pair: 'novelty vs. discovery',
          difference: 'Novelty is simply something newly released or algorithmically rotated; discovery changes how you listen, read, or see by opening a door you did not know existed.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'Give Algorithms Fair Credit',
          prompt: 'Where has a recommendation feed genuinely helped you (finding obscure musicians, saving time, matching a workday mood)?',
        },
        {
          id: 'w2',
          label: 'Spot the Blind Spot',
          prompt: 'How does relying only on similarity feeds flatten curiosity or trap you inside yesterday\'s version of your taste?',
        },
        {
          id: 'w3',
          label: 'One Unpredictable Favorite',
          prompt: 'Name a specific book, film, album, or artist you love that came completely out of left field (a library display, radio station, friend, or accident). How did you find it?',
        },
        {
          id: 'w4',
          label: 'Your Ideal Mix Going Forward',
          prompt: 'How do you keep room for serendipity and human curation alongside convenient digital feeds?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'A Library Display Beat My Entire Streaming Queue',
        text: 'Recommendation feeds are honestly useful when I am tired. If I like one mellow jazz guitarist, my music app quickly finds ten more with a similar warm tone, which saves time during a busy week. The catch is that algorithms only look backward at what I already clicked. Over a few months, my playlists can start feeling like the same flavor served in slightly different cups.\n\nThe favorite book I would never have found online came from a rainy afternoon at my local public library. While waiting for the storm to pass, I picked up a thin green paperback sitting on a staff-picks table: a quirky history of how ordinary pencils are manufactured. Nothing in my reading history pointed toward industrial design, yet I read fifty pages standing near the window and checked it out immediately. Algorithms are great at predictable comfort, but wandering past a shelf chosen by a curious librarian still gives me the best surprises.',
        craftNote: 'Acknowledges what algorithms do well before grounding the contrast in a lively, specific moment of physical library serendipity.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'What My Watch History Could Never Guess About Me',
        text: 'A streaming algorithm knows a lot about my habits, yet it knows almost nothing about my moods. It sees that I watch dry historical documentaries and quiet mysteries, so it faithfully lines up rows of bleak rain-soaked thrillers every Friday night. That feedback loop is efficient, yet it quietly assumes I want to remain the exact same viewer forever.\n\nTwo summers ago, my barber was playing a lively 1960s Peruvian cumbia record while cutting my hair. The surf-style electric guitar mixed with bright hand percussion caught my ear immediately, and I asked him to write the band\'s name on the back of a receipt. That single out-of-left-field track sent me down a joyful rabbit hole of Latin American vinyl compilations that I still cook to every weekend. No taste profile built from my past clicks would have crossed that bridge. Accidental discovery works because it interrupts you gently, reminding you that your curiosity is wider than your data.',
        craftNote: 'Draws an insightful line between knowing habits and knowing moods, anchored by a memorable human scene (a song written on a barbershop receipt).',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Why Friction Is the Secret Ingredient of Taste',
        text: 'Recommendation engines are engineered to smooth out friction. Every "Up Next" queue tries to guess your tolerance so precisely that you never pause, hesitate, or feel mildly bewildered. In the short run, that seamlessness feels generous; I have found several genuinely brilliant independent musicians through algorithmic radio stations that would never have reached local airwaves twenty years ago.\n\nYet real taste rarely grows without small doses of productive friction. When an algorithm models you, it treats preference as a static pattern to be extrapolated rather than a living appetite that changes when challenged. Human curation works differently. A friend who lends you a strange Polish science-fiction novel, or a community radio host who follows a Bach cello suite with West African desert blues, is not predicting what you already like; they are making a quiet bet on who you might become if you stay curious for ten uncomfortable minutes.\n\nMy own proof is a three-hour black-and-white Japanese documentary about rice farmers that I wandered into only because my train was canceled and an independent cinema sat across the street. Left to my home screen, I would have skipped past its gray thumbnail in half a second. Forced to sit with an unfamiliar rhythm, I walked out seeing labor, seasons, and weather differently. Convenience belongs to algorithms, yet surprise still requires leaving the door slightly unlatched.',
        craftNote: 'Builds a sharp conceptual argument contrasting algorithmic extrapolation with human curation ("a quiet bet on who you might become"), without slipping into nostalgic Luddism.',
      },
    ],
  },

  // =========================================================================
  // t10-b: Reading, Criticism, Art & Rabbit Holes (7 prompts)
  // =========================================================================

  'c01-017': {
    id: 'c01-017',
    intro: 'Adult curiosity rarely looks like a school syllabus. It starts with a strange detail you noticed on a walk, a half-understood headline, or a skill you keep watching from the sidelines. Trace what has been pulling at your attention lately and why.',
    jaIntro: '大人になってからの好奇心は、学校のカリキュラムのようには進みません。通勤途中で見かけた不思議な建物、ニュースの片隅の疑問、ずっと気になっている手仕事など、最近心が引き寄せられているテーマをたどってみましょう。',
    styles: ['Conversational', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Sparking & Following Interest',
          jaTheme: '関心の芽生えと探究の入り口',
          items: [
            {
              term: 'pique one\'s curiosity',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Suddenly stir your interest enough to make you ask questions or look closer.',
              example: 'A single radio segment on urban beekeeping piqued my curiosity enough to borrow three books.',
            },
            {
              term: 'dig into',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Investigate a topic thoroughly out of genuine interest.',
              example: 'Lately I have been digging into how old railway towns shaped modern highway maps.',
            },
            {
              term: 'scratch the surface',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Understand only the most introductory piece of a much deeper subject.',
              example: 'After six months of baking sourdough, I feel like I have barely scratched the surface of fermentation.',
            },
            {
              term: 'fascinated by',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Deeply intrigued and eager to keep observing or learning about something.',
              example: 'I am fascinated by how interpreters listen and speak in two languages at the exact same second.',
            },
            {
              term: 'open-ended',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Inviting ongoing exploration without a single tidy final answer.',
              example: 'The best curiosities are open-ended: every answer uncovers two better questions.',
            },
          ],
        },
        {
          theme: 'Learning Habits & Deepening Understanding',
          jaTheme: '学び方と理解の深まり',
          items: [
            {
              term: 'wrap one\'s head around',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Gradually make sense of a tricky or unfamiliar idea.',
              example: 'I am still trying to wrap my head around how municipal water pipes stay pressurized uphill.',
            },
            {
              term: 'piece together',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Assemble understanding slowly from scattered clues, readings, or conversations.',
              example: 'By talking to retired shopkeepers, I began to piece together how the neighborhood looked in 1975.',
            },
            {
              term: 'blind spot',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An area of knowledge or everyday reality you simply never noticed before.',
              example: 'Reading about tree roots turned out to expose a huge blind spot in how I saw city parks.',
            },
            {
              term: 'layperson',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Someone outside a specialized profession who approaches a field with fresh eyes.',
              example: 'Even as a total layperson, I love essays that explain acoustics without talking down to the reader.',
            },
            {
              term: 'take for granted',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accept something familiar without stopping to wonder how it actually works.',
              example: 'Curiosity usually starts the moment you inspect an ordinary system you used to take for granted.',
            },
          ],
        },
        {
          theme: 'Why Curiosity Matters Now',
          jaTheme: '今の自分にとっての意味',
          items: [
            {
              term: 'for its own sake',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pursued purely for pleasure or wonder rather than for career payoff or grades.',
              example: 'Studying local bird calls for its own sake feels strangely liberating after years of exam prep.',
            },
            {
              term: 'demystify',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Make something confusing or intimidating feel clear and approachable.',
              example: 'Taking a basic repair workshop helped demystify bicycle gears I once refused to touch.',
            },
            {
              term: 'everyday wonder',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Quiet amazement triggered by ordinary objects, nature, or human habits.',
              example: 'Learning basic cloud names brought a surprising dose of everyday wonder to my morning walk.',
            },
            {
              term: 'beginner\'s mind',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An open, unhurried willingness to look at a subject without pretending to know it already.',
              example: 'Asking naive questions with a beginner\'s mind keeps work and life from feeling stale.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'For years I took [ordinary thing] for granted, until [small moment] suddenly piqued my curiosity.',
          note: 'Opens with an engaging shift from overlooking to noticing.',
        },
        {
          frame: 'I have no plans to turn [subject] into a career; what draws me to it is [deeper appeal].',
          note: 'Celebrates curiosity pursued for its own sake.',
        },
        {
          frame: 'The more I dig into [topic], the more I realize I have barely scratched the surface of [larger question].',
          note: 'Captures the humility and excitement of real inquiry.',
        },
      ],
      distinctions: [
        {
          pair: 'curiosity vs. ambition',
          difference: 'Curiosity asks "How does this work?" with no promise of reward; ambition aims at a specific outcome, credential, or status.',
        },
        {
          pair: 'information vs. understanding',
          difference: 'Information is a collection of facts you can look up in ten seconds; understanding connects those facts so you can notice patterns and explain them in plain words.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Trigger Moment',
          prompt: 'What specific subject, everyday mystery, or skill has caught your attention lately, and what single incident sparked it?',
        },
        {
          id: 'w2',
          label: 'What You Still Cannot Wrap Your Head Around',
          prompt: 'Which exact question inside this topic puzzles you most right now?',
        },
        {
          id: 'w3',
          label: 'How You Have Been Exploring It',
          prompt: 'Have you been reading library books, watching repair videos, testing things by hand, or asking people who work in the field?',
        },
        {
          id: 'w4',
          label: 'Why It Feels Worth Your Time',
          prompt: 'Even if this curiosity never pays a dime or shows up on a resume, how does following it change the way you see ordinary days?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Learning to Read the Trees on My Street',
        text: 'For years I walked under the same city trees every morning without knowing the name of a single one. They were simply green shade in July and wet leaves in November. Last autumn, a coworker pointed at a smooth gray trunk outside our office and casually mentioned it was a beech tree. That small remark piqued my curiosity.\n\nSince then, I have been digging into how urban trees survive surrounded by concrete, winter road salt, and tight sidewalk squares. I borrowed a pocket field guide from the library and started checking leaf shapes and bark patterns on my walk to the grocery store. I have barely scratched the surface, and I still mix up maples and oaks from half a block away. Even so, learning a few names for its own sake has made my daily commute feel far less routine.',
        craftNote: 'Anchors curiosity in one modest spark (a coworker naming a beech tree) and shows how a simple habit refreshes an ordinary daily route.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'How Invisible City Plumbing Keeps Working',
        text: 'Most adults know how to swipe a phone screen, yet very few of us understand the basic physical infrastructure holding up our apartment buildings. Lately I have been fascinated by municipal water and power systems: how clean water reaches a fourteenth-floor tap with steady pressure, and how an electrical grid balances sudden surges when half a city switches on air conditioners at six in the evening.\n\nMy interest started during a two-hour neighborhood outage last summer, when the sudden silence of the refrigerator exposed a giant blind spot in what I take for granted. As a complete layperson, I have been watching public utility tours online and reading short engineering explainers to piece together how substations and water towers actually communicate. Understanding these systems does not help my office job at all, yet demystifying the pipes and wires behind my walls gives me quiet respect for the people who maintain them overnight.',
        craftNote: 'Connects personal curiosity to civic awareness, turning an everyday outage into an engaging inquiry into hidden infrastructure.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'The Quiet Relief of Useless Questions',
        text: 'Somewhere around age twenty-five, curiosity often gets drafted into career strategy. You catch yourself wondering whether a book counts as "productive" before you even open chapter one. To break that cramped habit, I recently let myself chase a completely unprofitable question: why do certain street intersections feel comfortable to cross on foot while others, identical in width, make your shoulders tighten?\n\nDigging into small-scale urban design and pedestrian psychology has opened an unexpectedly rich world. I have been reading essays about sidewalk curb angles, storefront window spacing, and how the speed of turning cars quietly dictates whether neighbors stop to chat. What I love most about this open-ended inquiry is how immediately it tests itself against lived reality. Every errand becomes a miniature laboratory. I may never design a boulevard or sit on a planning board, yet approaching familiar blocks with a beginner\'s mind has returned something I missed from childhood: the pleasure of noticing that the built world was made by human choices, and can be questioned with patient eyes.',
        craftNote: 'Begins with a sharp psychological observation about adult "productive" reading, then connects urban-design curiosity to the broader pleasure of attentive noticing.',
      },
    ],
  },

  'c09-005': {
    id: 'c09-005',
    intro: 'A book or film rarely flips a person\'s worldview overnight like a light switch. More often, it loosens one old assumption, introduces a viewpoint you had never inhabited, or lingers quietly until a real-life moment brings it back.',
    jaIntro: '一冊の本や一本の映画が、一夜にして価値観を劇的に変えることは稀です。むしろ、当たり前だと思っていた前提を少し揺らし、別の立場から世界を見る窓を開いてくれることが多いのではないでしょうか。心に残った作品との出会いを振り返ってみましょう。',
    styles: ['Reflective', 'Analytical', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Shifting Assumptions & Perspective',
          jaTheme: '前提の揺らぎと視点の変化',
          items: [
            {
              term: 'challenge an assumption',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Push you to question an unspoken belief you previously accepted without examining.',
              example: 'That slim history book challenged my assumption that modern work hours were always normal.',
            },
            {
              term: 'reframe',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Present a familiar issue or memory inside a fresh context that changes its meaning.',
              example: 'The film reframed stubbornness not as strength, but as fear of admitting loss.',
            },
            {
              term: 'shift one\'s lens',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Alter the angle from which you interpret people, choices, or events.',
              example: 'Reading memoirs by hospital nurses permanently shifted my lens on routine clinic visits.',
            },
            {
              term: 'unsettle',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Gently disturb comfortable habits of thought in a productive, lasting way.',
              example: 'The best essays do not flatter you; they unsettle you just enough to look twice.',
            },
            {
              term: 'open a window onto',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Give clear, sympathetic access to a life or culture far from your own.',
              example: 'The novel opened a window onto the quiet daily negotiations of immigrant families.',
            },
          ],
        },
        {
          theme: 'Delayed Impact & Afterthought',
          jaTheme: '読み終えたあとに効いてくる余韻',
          items: [
            {
              term: 'sink in',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Be absorbed gradually rather than understood completely right away.',
              example: 'The final chapter seemed quiet at first, and its real weight took three days to sink in.',
            },
            {
              term: 'haunt',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Return insistently to memory because of emotional or moral power.',
              example: 'One understated conversation in that documentary still haunts me whenever I shop online.',
            },
            {
              term: 'stick in one\'s mind',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Remain vividly remembered long after other details fade.',
              example: 'I forgot half the plot, yet the main character\'s quiet apology stuck in my mind for years.',
            },
            {
              term: 'resonate',
              pos: 'verb',
              depth: 'core',
              meaning: 'Ring deeply true with your own lived experience or unspoken questions.',
              example: 'A book you shrugged off at nineteen can resonate sharply when you reread it at thirty.',
            },
            {
              term: 'leave someone with questions',
              pos: 'collocation',
              depth: 'core',
              meaning: 'End without neat moralizing, inviting the audience to keep thinking.',
              example: 'Rather than preaching a tidy lesson, the director left us with honest, uncomfortable questions.',
            },
          ],
        },
        {
          theme: 'Moral & Emotional Complexity',
          jaTheme: '白黒つかない人間味と葛藤',
          items: [
            {
              term: 'empathy',
              pos: 'noun',
              depth: 'core',
              meaning: 'The capacity to imagine another person\'s inner pressures from inside their shoes.',
              example: 'Fiction trains empathy precisely when it asks you to sit with flawed, prickly characters.',
            },
            {
              term: 'moral complexity',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A situation where decent people hold competing duties and no choice is purely clean.',
              example: 'Its moral complexity kept our book club debating past midnight.',
            },
            {
              term: 'blind loyalty',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Unquestioning support for a group or belief even when evidence points elsewhere.',
              example: 'The movie examined how easily pride and blind loyalty turn small errors into tragedies.',
            },
            {
              term: 'look twice',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Pause and re-examine something you used to dismiss hastily.',
              example: 'Her essays taught me to look twice at quick headlines before forming a rigid verdict.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Before encountering [work], I mostly assumed [old view]; afterward, I started noticing [new layer].',
          note: 'Maps a realistic, grounded mental shift rather than an exaggerated conversion.',
        },
        {
          frame: 'The film never lectured its audience; instead, it let [specific scene or character] do the quiet persuading.',
          note: 'Explains why subtle art moves minds more effectively than propaganda.',
        },
        {
          frame: 'Its real impact did not hit me on the final page, but weeks later when [real-life moment].',
          note: 'Demonstrates how art echoes inside ordinary daily life.',
        },
      ],
      distinctions: [
        {
          pair: 'persuade vs. unsettle',
          difference: 'Persuade tries to win you over to a specific conclusion; unsettle loosens a comfortable certainty and leaves you thinking for yourself.',
        },
        {
          pair: 'sympathy vs. empathy',
          difference: 'Sympathy feels sorrow or concern for someone from the outside; empathy steps inside their assumptions, pressures, and blind spots to see how the world looks from there.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Before-State',
          prompt: 'Which book or film stayed with you, and what simple assumption did you carry before encountering it?',
        },
        {
          id: 'w2',
          label: 'The Scene or Idea That Stuck',
          prompt: 'Which exact scene, chapter, or image refused to fade after you finished?',
        },
        {
          id: 'w3',
          label: 'How It Worked on You',
          prompt: 'Did the work persuade you directly, or did it unsettle you quietly by showing moral complexity without preaching?',
        },
        {
          id: 'w4',
          label: 'The Real-Life Echo',
          prompt: 'In what ordinary moment since then have you caught yourself looking twice because of that story or argument?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'A Documentary That Changed How I See Repair',
        text: 'Last year I watched a quiet documentary about community repair cafes, where volunteer mechanics and retired tailors help neighbors fix broken toasters, torn coats, and wobbly lamps for free. Before watching it, I rarely thought twice about throwing away a twenty-dollar kettle once the switch failed. Replacing cheap items simply felt normal.\n\nOne scene stuck in my mind. An older electrician spent forty minutes soldering a tiny wire inside a scratched radio that belonged to a college student\'s grandfather. When the speaker finally crackled back to life, both of them laughed like old friends. The movie never lectured viewers about waste or shopping habits. Instead, it reframed repair as a kind of care for objects and neighbors alike. Weeks later, when my desk lamp flickered out, I opened the base with a screwdriver instead of ordering a new one, and fixed a loose wire in ten minutes.',
        craftNote: 'Links a concrete scene from a documentary directly to a small, believable change in daily behavior without preaching.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'The Novel That Complicated My Idea of Forgiveness',
        text: 'A slim novel I read two winters ago about two estranged brothers completely challenged an assumption I had held for years: that every family conflict improves once people finally sit down and "talk everything out." Throughout the book, the younger brother travels across the country expecting one honest dinner to clear away ten years of silence.\n\nInstead, the author refuses that tidy Hollywood ending. Both brothers speak honestly, yet their memories of childhood do not match, and old resentments refuse to vanish on schedule. At first the quiet, unresolved final chapter frustrated me. Over the following week, though, its moral complexity began to sink in. Some relationships heal through slow, modest gestures over years rather than dramatic speeches, and sometimes accepting a sibling\'s limits is kinder than demanding a movie-style breakthrough. That book still lingers whenever I feel tempted to rush a difficult conversation.',
        craftNote: 'Articulates how a story challenged a comforting cliché about conflict resolution, tracing the delayed reaction from frustration to appreciation.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Reading a Trial From the Witness Chair, Not the Bench',
        text: 'Books rarely rewrite your convictions in a single sitting; more often, they quietly relocate the chair you sit in while judging other people. A collection of reported essays I read in my late twenties about public defenders did exactly that for me. Going in, I carried a tidy, abstract faith in clear rules: people make choices, rules draw clean lines, and outcomes follow fairly.\n\nWhat unsettled that neat geometry was not grand political theory, but clerical detail. The writer followed one ordinary Tuesday in a crowded county courthouse: missed bus transfers turning into arrest warrants, exhausted clerks juggling sixty folders before lunch, defendants pleading guilty to minor charges simply to get back to an evening shift before losing their job. Nobody in the essays looked like a mustache-twirling villain; almost everyone was overworked and operating inside narrow margins.\n\nMonths later, when a heated argument broke out online over a local news clip, I caught myself pausing before typing a quick verdict. Those essays did not hand me easy policy answers, yet they permanently shifted my lens away from snap certainty toward curiosity about what constraints sit just outside the camera frame.',
        craftNote: 'Uses an arresting opening image ("relocate the chair you sit in") and grounds an abstract shift in civic judgment inside gritty, ordinary courtroom details.',
      },
    ],
  },

  'c09-006': {
    id: 'c09-006',
    intro: 'Calling a beloved book or hit movie "overrated" is easy to do lazily and surprisingly hard to do fairly. Separate "this was not made for my taste" from "here is specifically why the praise feels out of proportion to the craft."',
    jaIntro: '世間で高く評価されている作品を「過大評価だ」と語ることは簡単ですが、説得力ある批評にするには工夫がいります。「単なる好みの違い」と「作品のつくりに対する具体的な違和感」を切り分けて書いてみましょう。',
    styles: ['Analytical', 'Persuasive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Hype, Reputation & Consensus',
          jaTheme: '評判・話題性・周囲の空気',
          items: [
            {
              term: 'overhyped',
              pos: 'adj',
              depth: 'core',
              meaning: 'Praised or promoted so aggressively that reality struggles to match expectations.',
              example: 'I might have enjoyed the thriller more if awards season had not left it wildly overhyped.',
            },
            {
              term: 'bandwagon',
              pos: 'noun',
              depth: 'core',
              meaning: 'A wave of popular enthusiasm that people join partly because everyone else already has.',
              example: 'Once a novel becomes a cultural bandwagon, few readers admit aloud that the second half drags.',
            },
            {
              term: 'sacred cow',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'A classic work or cultural figure treated as immune to honest criticism.',
              example: 'Questioning a beloved literary sacred cow at dinner usually invites spirited pushback.',
            },
            {
              term: 'reputation precedes it',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Arrive carrying so much fame that it is hard to judge the work with fresh eyes.',
              example: 'Its towering reputation precedes it, making every small flaw stand out twice as sharply.',
            },
            {
              term: 'emperor\'s new clothes',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'A situation where people praise something confusing or weak out of fear of looking unsophisticated.',
              example: 'Halfway through the three-hour art film, I wondered if we were all living an emperor\'s new clothes moment.',
            },
          ],
        },
        {
          theme: 'Naming Specific Craft Flaws',
          jaTheme: '表現や構成の弱点を言葉にする',
          items: [
            {
              term: 'style over substance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Impressive surface polish, cinematography, or cleverness masking thin ideas or hollow characters.',
              example: 'The glossy drama won praise for its costumes, yet underneath it felt like style over substance.',
            },
            {
              term: 'self-important',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Treating simple or obvious ideas as if they were profound philosophical breakthroughs.',
              example: 'What grated on me was the movie\'s self-important tone whenever a character delivered a basic cliché.',
            },
            {
              term: 'flat characters',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Figures who act like mouthpieces for a message rather than believable, contradictory humans.',
              example: 'The world-building was imaginative, but flat characters kept me emotionally distant.',
            },
            {
              term: 'fall flat',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fail to produce the intended laugh, shock, or emotional impact.',
              example: 'The big third-act twist fell completely flat because we barely knew the character\'s motives.',
            },
            {
              term: 'coast on nostalgia',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Rely on affectionate callbacks to older favorites rather than earning fresh emotion.',
              example: 'Too many blockbuster sequels coast on nostalgia while repeating beats from twenty years ago.',
            },
          ],
        },
        {
          theme: 'Fair-Minded Disagreement',
          jaTheme: '公平さを保った異論の立て方',
          items: [
            {
              term: 'give credit where it\'s due',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Acknowledge genuine strengths fairly even when your overall verdict is skeptical.',
              example: 'To give credit where it\'s due, the soundtrack and set design are genuinely inventive.',
            },
            {
              term: 'not click with',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Fail to connect emotionally or intellectually with a piece of art.',
              example: 'Sometimes a book is well written and simply does not click with you at that stage of life.',
            },
            {
              term: 'out of proportion',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Much louder or grander than the actual achievement justifies.',
              example: 'It is a solid popcorn movie, yet the breathless praise calling it a masterpiece feels out of proportion.',
            },
            {
              term: 'dissenting view',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A thoughtful opinion that runs against the popular majority.',
              example: 'Offering a calm dissenting view in a book club usually sparks better discussion than polite agreement.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'To give credit where it\'s due, [work] does [genuine strength] well; my real objection is [specific flaw].',
          note: 'Establishes credibility immediately so your critique sounds sharp rather than sour.',
        },
        {
          frame: 'Calling [work] overrated does not mean it is terrible, only that the praise feels out of proportion to [what is actually on screen/page].',
          note: 'Draws a crisp, fair boundary between "bad" and "overrated."',
        },
        {
          frame: 'What others celebrated as [praised quality] struck me instead as [your honest reading].',
          note: 'Engages directly with fans\' strongest argument rather than mocking them.',
        },
      ],
      distinctions: [
        {
          pair: 'overrated vs. bad',
          difference: 'A bad work fails at basic craft; an overrated work may be perfectly watchable or skillful, yet its reputation inflates it far beyond what it actually achieves.',
        },
        {
          pair: 'critique vs. cynicism',
          difference: 'Critique examines specific artistic choices honestly because you care about good work; cynicism sneers at popular favorites mainly to feel superior to the crowd.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Work and Its Reputation',
          prompt: 'Which widely praised book or film struck you as overrated, and what do admirers usually celebrate about it?',
        },
        {
          id: 'w2',
          label: 'One Honest Concession',
          prompt: 'Before criticizing, give credit where it\'s due: what one craft element did the work actually pull off well?',
        },
        {
          id: 'w3',
          label: 'Where the Illusion Broke',
          prompt: 'Point to one specific weak seam (thin characters, self-important dialogue, style over substance, unearned ending) that undermined the hype for you.',
        },
        {
          id: 'w4',
          label: 'Taste or Craft?',
          prompt: 'Be candid with yourself: how much of your reaction is a real craft flaw, and how much might simply be personal taste or timing?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'A Bestselling Advice Book That Could Have Been an Essay',
        text: 'The most overrated book I have read recently is a wildly popular self-improvement bestseller that stayed on bookstore front tables for three straight years. Almost everyone in my office praised it as life-changing, so I finally picked up a copy with high expectations.\n\nTo give credit where it\'s due, the author writes in a clear, friendly voice, and the main idea in chapter one about building tiny daily habits is genuinely useful. My frustration started around page sixty, when I realized the book had already said everything it knew. For the next two hundred pages, the same basic lesson kept returning wrapped in slightly different stories about Olympic athletes and corporate executives. Calling it overrated does not mean the advice is wrong; it simply means a sharp twenty-page magazine article was stretched into a full hardcover book.',
        craftNote: 'Models fair, levelheaded disagreement: gives genuine credit to chapter one before diagnosing structural padding with concrete specificity.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Beautiful Suits, Loud Music, Zero Real Humans',
        text: 'Every few years, a prestige puzzle-box thriller arrives in theaters and triggers an immediate bandwagon. Friends whisper that you have to watch it twice to appreciate its genius, and anyone who looks mildly confused risks seeming slow. I finally streamed one of those much-praised sci-fi hits last month, and forty minutes in I had an uncomfortable emperor\'s new clothes feeling.\n\nYes, the camera work was sleek, the minimalist concrete sets looked great, and the thundering brass score sounded expensive. Yet underneath the polish, the movie felt like pure style over substance. Nobody spoke like a person who had ever bought groceries or laughed at a bad joke; every character existed strictly to explain time-travel rules in solemn whispers while walking rapidly down hallways. When the big emotional twist arrived near the end, it fell completely flat for me because I still did not care about a single face on screen. Complexity is not the same thing as depth, no matter how loudly the soundtrack insists.',
        craftNote: 'Uses crisp comic observation ("walking rapidly down hallways") to defend a sharp critical distinction between complexity and genuine emotional depth.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Why Nostalgia Sometimes Masquerades as Mastery',
        text: 'Questioning a beloved cultural classic is risky because you are rarely arguing only with the text; you are arguing with the age a reader was when they first met it. That realization hit me when I finally read a famous coming-of-age novel that generations of critics have treated as a literary sacred cow.\n\nReading it for the first time in my thirties, I could immediately see why it mattered in its own decade: the voice is brisk, irreverent, and refreshingly impatient with adult hypocrisy. Yet the towering praise calling it timeless felt out of proportion to what is actually on the page. Once the novelty of the narrator\'s sarcastic tone wears off, the plot moves in repetitive circles, and almost every woman or working-class figure in the margins remains a flat caricature sketched solely to mirror the protagonist\'s mood.\n\nPerhaps the honest dissenting view is not that the book failed, but that consensus praise confuses historical freshness with lasting richness. Some works earn their reputation by breaking a stiff rule at the exact right moment in history, even when later writers do the same work with far wider human sympathy.',
        craftNote: 'Avoids contrarian snark by situating the book historically, distinguishing "historically fresh" from "lastingly rich" with poise and intellectual charity.',
      },
    ],
  },

  'c09-007': {
    id: 'c09-007',
    intro: 'Books live inside a character\'s unspoken thoughts, while films speak through light, faces, pacing, and sound. A memorable adaptation rarely copies every chapter word for word; it translates the spirit of one medium into the grammar of another.',
    jaIntro: '小説は登場人物の内面や言葉の余白で語り、映画は光や表情、間、音で語ります。優れた映像化は原作を逐一なぞるのではなく、別のメディアの文法へ大胆に翻訳するものです。印象に残った映画化作品を取り上げ、何がうまく機能し、何がこぼれ落ちたのかを考えてみましょう。',
    styles: ['Analytical', 'Conversational', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Translating Page to Screen',
          jaTheme: '小説から映像への翻訳作業',
          items: [
            {
              term: 'faithful to the spirit',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Preserving a book\'s emotional core and worldview even while altering specific scenes.',
              example: 'The director cut two minor subplots yet stayed remarkably faithful to the spirit of the novel.',
            },
            {
              term: 'source material',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The original novel, memoir, or comic on which a film or series is based.',
              example: 'Great adaptations treat the source material as a foundation rather than a rigid checklist.',
            },
            {
              term: 'condense',
              pos: 'verb',
              depth: 'core',
              meaning: 'Compress long stretches of plot or merge minor figures to fit film runtime.',
              example: 'The screenwriter wisely condensed three travel chapters into a single wordless train montage.',
            },
            {
              term: 'internal monologue',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A character\'s private thoughts on the page, notoriously hard to film naturally.',
              example: 'Rather than using clumsy voice-over for internal monologue, the actor let her posture convey doubt.',
            },
            {
              term: 'visual shorthand',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A quick image, prop, or framing choice that communicates paragraphs of backstory instantly.',
              example: 'One cracked teacup on the windowsill served as visual shorthand for years of quiet grief.',
            },
          ],
        },
        {
          theme: 'Casting, Atmosphere & Gains',
          jaTheme: 'キャスティングと映像ならではの強み',
          items: [
            {
              term: 'bring to life',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Give vivid physical presence, voice, and energy to a fictional world.',
              example: 'Hand-built sets and overcast daylight brought the coastal village to life effortlessly.',
            },
            {
              term: 'inspired casting',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Choosing an actor whose presence deepens or unexpectedly illuminates a role.',
              example: 'Casting a quietly comic actor as the stern detective turned out to be inspired casting.',
            },
            {
              term: 'stand on its own',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Work completely as a rewarding film even for viewers who never read the book.',
              example: 'The best screen adaptations stand on their own without needing footnotes from the paperback.',
            },
            {
              term: 'sensory texture',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Tactile sights, fabrics, ambient sounds, and weather that make a setting feel real.',
              example: 'Cinema added sensory texture that even the novel\'s sharpest paragraphs only hinted at.',
            },
          ],
        },
        {
          theme: 'Inevitable Losses & Compromises',
          jaTheme: '映像化で削られるものと妥協点',
          items: [
            {
              term: 'leave on the cutting-room floor',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Cut scenes, subplots, or nuances during editing for time or rhythm.',
              example: 'Fans missed the side characters left on the cutting-room floor, yet the sharper focus helped.',
            },
            {
              term: 'flatten',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Simplify a layered character or ambiguous ending into something safer and blander.',
              example: 'Weak adaptations flatten a prickly narrator into a conventionally likable hero.',
            },
            {
              term: 'trade-off',
              pos: 'noun',
              depth: 'core',
              meaning: 'A balanced exchange where gaining one strength requires giving up another.',
              example: 'Every two-hour adaptation accepts a trade-off between narrative richness and tight pacing.',
            },
            {
              term: 'voice-over',
              pos: 'noun',
              depth: 'core',
              meaning: 'Spoken narration layered over film scenes to supply thoughts or exposition.',
              example: 'Overusing voice-over often signals that a script failed to dramatize the book visually.',
            },
            {
              term: 'miss the mark',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fail to capture the intended tone, humor, or emotional point.',
              example: 'Adding a tidy happy epilogue missed the mark on the novel\'s bittersweet ending.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Rather than copying every chapter literally, the filmmakers stayed faithful to the spirit by [smart change].',
          note: 'Explains why creative deviation often makes a better film than strict literalism.',
        },
        {
          frame: 'Inevitably, the movie had to trade [element lost from the book] in order to gain [cinematic strength].',
          note: 'Frames comparison around medium trade-offs instead of "the book is always better."',
        },
        {
          frame: 'What worked best was [visual or performance choice], though [minor weakness] slightly missed the mark.',
          note: 'Delivers a balanced, attentive two-part verdict.',
        },
      ],
      distinctions: [
        {
          pair: 'faithful vs. literal',
          difference: 'A literal adaptation checks off every plot beat and line of dialogue mechanically; a faithful adaptation captures the book\'s emotional heartbeat and tone, even when it trims or reshapes scenes for cinema.',
        },
        {
          pair: 'adaptation vs. retelling',
          difference: 'An adaptation translates a story into a new medium (novel to film or stage); a retelling reimagines the story itself from a fresh era, setting, or point of view.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Pairing and Your Order',
          prompt: 'Which book-to-movie adaptation impressed you most, and did you read the book first or see the film first?',
        },
        {
          id: 'w2',
          label: 'One Smart Cut or Visual Translation',
          prompt: 'Identify one place where the movie condensed chapters, replaced internal monologue with visual shorthand, or changed a scene in a way that actually worked better on screen.',
        },
        {
          id: 'w3',
          label: 'What Got Lost in Translation',
          prompt: 'What subtle quality from the source material (a secondary character, dry narrator voice, or slow passage of time) could the film not fully keep?',
        },
        {
          id: 'w4',
          label: 'Do Both Stand Alone?',
          prompt: 'Would you recommend the movie to someone who never plans to read the novel, and why?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Why Cutting Three Chapters Saved the Movie',
        text: 'People love to say "the book is always better," yet one historical mystery adaptation I watched last year proved that movies can earn their own magic. I read the four-hundred-page novel first and adored its rainy harbor setting, though I worried a two-hour film would feel rushed.\n\nSurprisingly, the screenwriter made a smart trade-off. Instead of squeezing in every minor suspect, the film condensed three long subplots and focused tightly on the rivalry between the young inspector and an aging mapmaker. Where the book spent pages describing the inspector\'s private doubts, the actor showed that tension simply by hesitating at doorways and tapping his pen. I did miss the funny bakery owner who was left on the cutting-room floor, yet the movie stood on its own cleanly and captured the exact moody heart of the source material.',
        craftNote: 'Pushes back gently against the cliché "the book is always better" with clear, specific examples of smart condensation and acting.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Translating Inner Voice Into Light and Sound',
        text: 'The trickiest books to film are quiet, first-person novels where almost everything important happens inside the narrator\'s head. That is why my favorite adaptation is a low-budget drama based on a slim memoir about a family moving between rural towns in the 1980s. On the page, the book runs almost entirely on wistful internal monologue; on screen, reading those paragraphs aloud in endless voice-over would have put the theater to sleep.\n\nInstead, the director trusted visual shorthand and sound design. Years of financial stress appeared without a single speech: a mother quietly switching price tags in a pantry, the buzz of a cheap motel neon sign bleeding through thin curtains, a child counting coins on a laundromat floor. Inspired casting did the rest, letting pauses carry the ache that the author built with prose. If one thing slightly missed the mark, it was the final ten minutes, which smoothed over the book\'s rougher emotional ambivalence. Even with that soft landing, the film showed me how adaptation works best as translation, not photocopying.',
        craftNote: 'Diagnoses the exact structural challenge of filming first-person prose and lists crisp visual details that replaced voice-over.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Two Sisters, One Story, Different Truths',
        text: 'Reading a novel after falling in love with its film adaptation reverses the usual hierarchy and reveals something generous about both arts. Years ago, I saw a richly textured period drama about two sisters separated by class ambition, and I left the cinema convinced nothing could surpass its candlelight, brittle humor, and immaculate pacing. Months later, when I finally picked up the nineteenth-century novel behind it, I discovered two distinct works in conversation rather than an original and a copy.\n\nThe movie excelled at kinetic presence: in ninety seconds of overlapping dinner-table dialogue and sideways glances, the camera rendered social anxiety more viscerally than a page of narration could. Yet cinema\'s forward momentum inevitably flattened the book\'s sharpest weapon, an ironic narrator who quietly mocked the sisters\' self-deceptions even while pitying them. On screen, we mostly sat inside the sisters\' feelings; on the page, we stood half a step behind them, smiling and wincing at once.\n\nRather than ranking one above the other, that experience taught me why the best adaptations stay faithful to the spirit while accepting loss cleanly. A book lets you linger inside consciousness; a film lets you watch human bodies occupy a room. When both honor their own grammar, neither diminishes the other.',
        craftNote: 'Explores how viewing order reshapes critical judgment and articulates the distinct narrative strengths of prose versus cinema without clichés.',
      },
    ],
  },

  'c09-017': {
    id: 'c09-017',
    intro: 'Summarizing cleanly in your own words is one of the truest tests of comprehension: you strip away filler, name the core thread fairly, and then step back to say what struck, surprised, or stayed with you.',
    jaIntro: '読んだ短編やエッセイ、記事を自分の言葉で要約し、さらに感想を添える作業は、理解力と表現力の両方を磨いてくれます。まずは筆者の主張や筋を公平にまとめ、そのうえで自分の心に引っかかった一点を丁寧に言葉にしてみましょう。',
    styles: ['Analytical', 'Reflective', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Distilling the Core Thread',
          jaTheme: '要点をつかみ公平にまとめる',
          items: [
            {
              term: 'center on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Focus primarily around a central question, person, or event.',
              example: 'The magazine piece centers on a small town trying to save its last independent newspaper.',
            },
            {
              term: 'central argument',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The main claim or governing idea an essay or article builds toward.',
              example: 'Her central argument is that boredom protects creativity rather than threatening it.',
            },
            {
              term: 'boil down to',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reduce cleanly to its simplest, most essential point.',
              example: 'The author\'s critique boils down to one question: who benefits when convenience replaces skill?',
            },
            {
              term: 'weave together',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Blend personal anecdotes, reporting, or history into a unified narrative.',
              example: 'The essay weaves together family recipes and labor history without ever feeling scattered.',
            },
            {
              term: 'nuanced',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Showing careful attention to subtle differences rather than crude generalizations.',
              example: 'What set the article apart was its nuanced portrait of both teachers and stressed parents.',
            },
          ],
        },
        {
          theme: 'Responding & Pushing Back Thoughtfully',
          jaTheme: '読み手としての応答と問いかけ',
          items: [
            {
              term: 'ring true',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Feel genuinely accurate and recognizable based on lived experience.',
              example: 'His observation about how tired commutes drain evening hobbies rang true immediately.',
            },
            {
              term: 'strike a chord',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Touch a real emotional or personal response in the reader.',
              example: 'The quiet ending of the short story struck a chord because it avoided neat closure.',
            },
            {
              term: 'sticking point',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A specific claim or detail you still disagree with or question.',
              example: 'My one sticking point with the essay was its assumption that everyone works flexible office hours.',
            },
            {
              term: 'linger over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Pause and reread a particular sentence or idea because it feels unusually rich.',
              example: 'I found myself lingering over her final paragraph long after closing the browser tab.',
            },
            {
              term: 'takeaway',
              pos: 'noun',
              depth: 'core',
              meaning: 'The main practical or personal insight you carry away from reading something.',
              example: 'My biggest takeaway was how rarely we notice slow habits reshaping our week.',
            },
          ],
        },
        {
          theme: 'Evaluating Tone & Evidence',
          jaTheme: '文章の語り口と裏づけを見る',
          items: [
            {
              term: 'anecdote',
              pos: 'noun',
              depth: 'core',
              meaning: 'A brief, vivid real-life story used to illustrate a larger idea.',
              example: 'The writer opened with a funny anecdote about losing her library card in three different cities.',
            },
            {
              term: 'understated irony',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Quiet, dry humor that highlights a contradiction without winking too loudly.',
              example: 'The story\'s understated irony made the arrogant host look foolish without a harsh word.',
            },
            {
              term: 'gloss over',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Skip past an important difficulty or counterexample too quickly.',
              example: 'The article made a strong case for remote work, though it glossed over how lonely new hires can feel.',
            },
            {
              term: 'stay grounded',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep big ideas anchored in ordinary, believable human details.',
              example: 'Even when discussing economics, the columnist stays grounded in grocery receipts and rent.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'In short, the piece centers on [subject] and argues that [central point].',
          note: 'Delivers a crisp, faithful summary before shifting into personal response.',
        },
        {
          frame: 'While [specific point] rang true immediately, I found myself pushing back slightly on [sticking point].',
          note: 'Models active, independent reading rather than passive agreement.',
        },
        {
          frame: 'What stayed with me longer than the facts was [specific image, line, or question].',
          note: 'Bridges summary cleanly into genuine personal reflection.',
        },
      ],
      distinctions: [
        {
          pair: 'summarize vs. paraphrase',
          difference: 'Summarizing condenses an entire story or article into its essential spine in much fewer words; paraphrasing restates one specific passage in your own wording at roughly the same length.',
        },
        {
          pair: 'reaction vs. critique',
          difference: 'A reaction names how a piece made you feel or what memory it stirred; a critique examines how the writer\'s choices, evidence, or blind spots achieved (or weakened) that effect.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Two-Sentence Spine',
          prompt: 'What short story, essay, or article did you read recently, and how would you summarize its central thread in two crisp sentences for someone who has not read it?',
        },
        {
          id: 'w2',
          label: 'One Detail That Anchored It',
          prompt: 'Which concrete anecdote, scene, or piece of reporting made the piece stay grounded rather than vague?',
        },
        {
          id: 'w3',
          label: 'Where It Struck a Chord (or Glossed Over Something)',
          prompt: 'What single idea rang true to your own experience, and was there any sticking point where you wanted to push back?',
        },
        {
          id: 'w4',
          label: 'What Stayed With You',
          prompt: 'Days later, what question or small change in noticing remained after you closed the page?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'An Article About Why Public Benches Are Disappearing',
        text: 'Last weekend I read a short magazine article about why fewer city streets and train stations have simple wooden benches today. The writer\'s central argument boils down to this: cities often remove benches to prevent loitering or cut maintenance costs, yet doing so quietly makes public life harder for older residents, pregnant parents, and anyone simply tired after work.\n\nTo stay grounded, the author followed a seventy-four-year-old woman walking six blocks to her pharmacy, counting every spot where she could pause for two minutes. That simple detail rang true immediately. I realized I rarely think about street benches because my knees are fine, yet a neighborhood without places to sit sends a subtle message that you belong outside only while spending money in a cafe. Ever since reading the piece, I keep noticing which corners welcome people to rest and which ones rush them past.',
        craftNote: 'Delivers a crisp summary in paragraph one and moves naturally into a concrete personal realization in paragraph two.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'A Short Story About Borrowed Pride',
        text: 'Earlier this week I read a twelve-page short story about a retired piano teacher who agrees to tune an upright piano for a wealthy family on the edge of town. On the surface, very little happens: he spends an afternoon tightening strings, drinking lukewarm tea, and listening to the homeowner boast about her daughter\'s upcoming conservatory audition. Gradually, through understated irony, the story reveals that the daughter hates practicing and plays mostly to satisfy her mother\'s missed dream.\n\nWhat struck a chord for me was the ending. Instead of lecturing the mother or staging a dramatic confrontation, the old tuner gently leaves one slightly flat key in the upper register untouched, then compliments the girl on her quiet curiosity about jazz chords. He knows he cannot rescue a stranger\'s child in one afternoon, yet he offers one small sign that someone actually heard her. That restraint stayed with me longer than a louder moral ever could.',
        craftNote: 'Summarizes plot cleanly without over-explaining, then analyzes how understated action creates emotional weight.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Pushing Back on an Essay I Mostly Admired',
        text: 'The most memorable piece I read this month was a long personal essay about "digital minimalism" written by a journalist who spent a full year using a flip phone and checking email only twice a week at a library desk. She wove together candid journal entries about her first anxious month (feeling oddly phantom-buzzed in grocery lines) with a broader argument that constant connectivity fragments our sense of passing seasons.\n\nMuch of her diagnosis rang painfully true, especially her observation that we rarely let a dull ten-minute wait stay dull anymore. Yet I found myself lingering over one quiet sticking point. The writer worked as a salaried magazine columnist with reliable childcare and flexible deadlines, and the essay largely glossed over how easily opting out becomes a luxury for people whose bosses, elderly relatives, or hourly shifts do not permit forty-eight-hour silences.\n\nOddly, disagreeing with that blind spot made the piece more valuable to me, not less. It pushed me past an all-or-nothing fantasy of smashing my smartphone and toward smaller, realistic boundaries: leaving my phone charging in the kitchen after nine, and keeping one paperback in my coat pocket for subway delays.',
        craftNote: 'Demonstrates mature critical reading: summarizes charitably, locates a socio-economic blind spot without dismissing the author, and turns disagreement into personal insight.',
      },
    ],
  },

  'x09-001': {
    id: 'x09-001',
    intro: 'We spend far more time describing plots than describing stillness. Whether you choose a museum painting, a black-and-white photograph, a train station hall, or an everyday ceramic teapot, try slowing down to show how shape, light, proportion, and material create a feeling without words.',
    jaIntro: '物語の筋を説明することはあっても、絵画や写真、建築、あるいは日用品の造形がもたらす静かな感動を言葉にする機会は少ないものです。光や余白、素材、比率がどのように心を動かすのか、視線をゆっくりたどりながら描写してみましょう。',
    styles: ['Descriptive', 'Analytical', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Composition, Light & Space',
          jaTheme: '構図・光・空間のつくり',
          items: [
            {
              term: 'negative space',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The open, empty area around or between subjects that lets a composition breathe.',
              example: 'Nearly half the painting is pale negative space, making the lone wooden boat feel even smaller.',
            },
            {
              term: 'draw the eye',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Guide a viewer\'s gaze naturally toward a specific focal point.',
              example: 'A single slash of warm ochre light draws the eye straight toward the open window.',
            },
            {
              term: 'proportion',
              pos: 'noun',
              depth: 'core',
              meaning: 'The balanced relationship in size and scale between different parts of an object or building.',
              example: 'The tiny neighborhood chapel feels spacious because its ceiling height and narrow windows sit in calm proportion.',
            },
            {
              term: 'framing',
              pos: 'noun',
              depth: 'core',
              meaning: 'How boundaries, arches, or edges include and exclude details to shape meaning.',
              example: 'By framing only the hands and flour-dusted apron, the photograph turns ordinary baking into sculpture.',
            },
            {
              term: 'soft daylight',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Even, gentle natural light without harsh glare or heavy shadows.',
              example: 'North-facing skylights bathe the stone gallery in soft daylight all afternoon.',
            },
          ],
        },
        {
          theme: 'Material, Texture & Craft',
          jaTheme: '素材・質感・手仕事の痕跡',
          items: [
            {
              term: 'weathered',
              pos: 'adj',
              depth: 'core',
              meaning: 'Gently marked and softened by years of rain, sun, handling, or use.',
              example: 'Weathered cedar beams give the library reading room a warmth concrete rarely achieves.',
            },
            {
              term: 'tactile',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Inviting the sense of touch through visible grain, roughness, curve, or weight.',
              example: 'Even behind museum glass, the thick brushstrokes look vividly tactile.',
            },
            {
              term: 'form follows function',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'A design principle where an object\'s beauty grows directly out of how practically it works.',
              example: 'That steel pouring kettle proves how gracefully form follows function when every curve serves the hand.',
            },
            {
              term: 'patina',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The mellow sheen or color change that develops on wood, brass, or leather with age.',
              example: 'Decades of commuters resting palms on the brass handrail polished it to a bright golden patina.',
            },
            {
              term: 'uncluttered',
              pos: 'adj',
              depth: 'core',
              meaning: 'Free of unnecessary ornament so essential shapes stand out clearly.',
              example: 'Its uncluttered roofline lets the surrounding pine trees become part of the building.',
            },
          ],
        },
        {
          theme: 'Emotional Effect on the Viewer',
          jaTheme: '観る側の身体感覚と静かな余韻',
          items: [
            {
              term: 'stop someone in their tracks',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Make you halt unexpectedly because something demands immediate attention.',
              example: 'I was hurrying through the museum wing when a small charcoal portrait stopped me in my tracks.',
            },
            {
              term: 'quiet stillness',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A calm, unhurried silence created visually by light, color, or spatial balance.',
              example: 'Despite sitting beside a busy avenue, the sunken courtyard holds a pocket of quiet stillness.',
            },
            {
              term: 'inviting',
              pos: 'adj',
              depth: 'core',
              meaning: 'Welcoming people to enter, linger, or handle an object comfortably.',
              example: 'Low timber benches and warm brick make the public library immediately inviting.',
            },
            {
              term: 'reward a second look',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Reveal deeper details or subtle harmonies once you slow down past a first glance.',
              example: 'Good everyday design rarely shouts from across the room; it rewards a second look in daily use.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At first glance, [work or object] looks remarkably simple, yet [specific visual choice] quietly creates [emotional effect].',
          note: 'Connects visible design mechanics directly to inner feeling.',
        },
        {
          frame: 'Your eye moves first to [focal element], and only afterward notices [quieter secondary detail].',
          note: 'Guides the reader visually through a painting, photo, or room.',
        },
        {
          frame: 'What separates it from mere decoration is how [material, light, or proportion] serves [human experience].',
          note: 'Elevates visual description into thoughtful design criticism.',
        },
      ],
      distinctions: [
        {
          pair: 'ornate vs. austere',
          difference: 'Ornate describes rich, elaborate decoration and abundant surface detail; austere describes severe simplicity stripped down to bare essentials, where light and proportion carry all the weight.',
        },
        {
          pair: 'photogenic vs. livable',
          difference: 'A photogenic building or room looks striking in a glossy magazine shot; a livable space feels comfortable, acoustic, and generous when real human bodies inhabit it every day.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'Choose the Visual Subject',
          prompt: 'Which specific painting, photograph, building, room, or piece of everyday design stayed with you? Where did you encounter it?',
        },
        {
          id: 'w2',
          label: 'Trace the Eye\'s Path',
          prompt: 'Describe what grabs attention first, what sits in the margins or negative space, and how light or shadow shapes the scene.',
        },
        {
          id: 'w3',
          label: 'Name the Physical Material',
          prompt: 'What tactile textures, colors, or proportions make this piece feel alive (weathered wood, heavy clay, thin paper, cold stone, warm brass)?',
        },
        {
          id: 'w4',
          label: 'Connect Form to Feeling',
          prompt: 'How do those concrete visual choices produce the emotion (calm, awe, loneliness, hospitality, humor) you felt standing in front of it?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Sensory & Descriptive',
        title: 'The Everyday Ceramic Mug I Refuse to Replace',
        text: 'Most people think of museum paintings when they hear the word design, yet the piece of visual craft that stays with me daily sits beside my kettle: a handmade stoneware mug I bought at a small weekend market four years ago. At first glance, it looks very simple, coated in a pale gray glaze with faint brown specks like river sand.\n\nWhat makes it memorable is how carefully its form fits a human hand. The handle curves wide enough for three fingers without pinching, and the rim tapers slightly thinner where your lips meet warm coffee. Near the base, the potter left a narrow band of rough, unglazed clay that gives the mug a tactile grip on sleepy mornings. Nothing about it shouts for attention, yet every curve rewards a second look and quietly reminds me that useful everyday objects can also feel cared for.',
        craftNote: 'Shows that visual criticism works beautifully on an humble everyday object by naming exact physical details (tapered rim, unglazed clay ring, handle curve).',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'A Neighborhood Library Built Around Afternoon Light',
        text: 'Two summers ago I ducked out of a rainstorm into a small suburban public library and ended up staying three hours simply because the architecture felt so generous. Unlike older municipal buildings that announce their authority with heavy stone steps and echoing marble halls, this single-story library sits low among maple trees, wrapped in warm cedar slats and uncluttered glass walls.\n\nThe architect understood how soft daylight changes a person\'s posture. Rather than blasting the tables with harsh overhead bulbs, angled wooden roof beams bounce pale sky light gently across the ceiling so every book page stays easy to read without glare. Long reading tables face the garden instead of a blank wall, letting the trees serve as calm negative space whenever your eyes lift from a paragraph. It is not a flashy, photogenic landmark built for postcards; it is a deeply livable room that makes strangers lower their voices and exhale without a single sign asking for quiet.',
        craftNote: 'Explains architectural effect mechanically (angled roof beams, table orientation, natural glare control) rather than relying on vague praise like "beautiful building."',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'What a Black-and-White Train Platform Taught Me About Framing',
        text: 'In a quiet corner of a regional photography exhibit last autumn, a modest black-and-white print stopped me in my tracks. Taken from an overpass sometime in the 1960s, it showed nothing dramatic: a commuter platform just after winter rain, three dark umbrellas spaced unevenly along the wet concrete, and a single empty wooden bench near the lower left edge.\n\nStanding closer, I began to see how ruthlessly disciplined the framing was. Almost two-thirds of the rectangle belonged to dark, rain-slicked pavement reflecting faint streaks of station lamps. That vast negative space drew the eye immediately to the small bright gap between the three figures, turning an ordinary Tuesday wait into a quiet meditation on urban solitude. Nobody in the frame looked tragic; one man even tilted his hat slightly as though checking a pocket watch. Yet the contrast between sharp dark silhouettes and luminous gray mist held a delicate tension between company and aloneness.\n\nSince seeing that print, I have started looking differently at ordinary street corners after rain. Great visual art rarely invents a separate world; more often, it slices one rectangular window around a second we rush past every day and asks us to stay until the light shifts.',
        craftNote: 'Walks the reader through a photograph\'s exact spatial geometry (two-thirds dark pavement, three spaced umbrellas) and links formal framing to human meaning.',
      },
    ],
  },

  'x09-002': {
    id: 'x09-002',
    intro: 'Almost everyone has fallen down at least one delightfully weird rabbit hole: medieval pigments, subway font design, competitive chess openings, sourdough chemistry, or how lighthouses spin lenses without friction. The art is translating niche enthusiasm so an outsider suddenly sees why it is fascinating.',
    jaIntro: '中世の顔料、電車の書体、灯台のレンズ構造、パンの発酵科学など、誰の心の中にも「気づけば何時間も調べていたニッチな探究」があるものです。専門外の相手にも「なるほど、面白い！」と伝わるように、自分の夢中をわかりやすく案内してみましょう。',
    styles: ['Conversational', 'Analytical', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Falling Down the Rabbit Hole',
          jaTheme: '夢中になるきっかけと深掘り',
          items: [
            {
              term: 'go down a rabbit hole',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Follow one small question into hours of unexpectedly absorbing research.',
              example: 'Looking up one train sign sent me down a three-hour rabbit hole on twentieth-century typography.',
            },
            {
              term: 'niche',
              pos: 'adj',
              depth: 'core',
              meaning: 'Appealing to a small, specialized group of enthusiasts rather than the broad public.',
              example: 'Antique mechanical pencil mechanisms sound hopelessly niche until you see one taken apart.',
            },
            {
              term: 'quirky',
              pos: 'adj',
              depth: 'core',
              meaning: 'Charmingly odd, unexpected, or eccentric in its details.',
              example: 'History is full of quirky engineering workarounds that nobody teaches in survey textbooks.',
            },
            {
              term: 'geek out over',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Talk or learn about a specialized detail with unmistakable, joyful enthusiasm.',
              example: 'I could happily geek out over shipping-container logistics for an entire dinner party.',
            },
            {
              term: 'hidden world',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A rich layer of craft, history, or complexity sitting unnoticed inside everyday life.',
              example: 'Once you notice manhole covers, a whole hidden world of city foundry marks opens beneath your shoes.',
            },
          ],
        },
        {
          theme: 'Translating for a Beginner',
          jaTheme: '初心者にも届くかみ砕き方',
          items: [
            {
              term: 'in plain English',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Explained clearly without unnecessary jargon or technical showiness.',
              example: 'In plain English, the lens bends scattered candlelight into one narrow beam visible miles offshore.',
            },
            {
              term: 'jargon',
              pos: 'noun',
              depth: 'core',
              meaning: 'Specialized insider terms that confuse outsiders when left unexplained.',
              example: 'Good explainers translate heavy jargon into concrete pictures anyone can visualize.',
            },
            {
              term: 'surprising twist',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An unexpected fact or clever solution that grabs an outsider\'s imagination.',
              example: 'The surprising twist is that the "oldest" bridge in Paris is actually named New Bridge.',
            },
            {
              term: 'connect the dots',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Show how one small specialized detail links to bigger everyday history or science.',
              example: 'Once you connect the dots between canal boats and shipping pallets, modern supermarkets make sense.',
            },
            {
              term: 'hook an outsider',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Win the genuine curiosity of someone who previously cared nothing about your topic.',
              example: 'Starting with one vivid puzzle is the fastest way to hook an outsider.',
            },
          ],
        },
        {
          theme: 'Ingenuity, Craft & Why It Matters',
          jaTheme: '工夫の面白さと広がる視野',
          items: [
            {
              term: 'ingenious',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Cleverly invented to solve a tricky practical problem with elegance.',
              example: 'Japanese wooden joinery uses ingenious interlocking cuts that hold buildings steady without nails.',
            },
            {
              term: 'against all odds',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Succeeding despite daunting technical, natural, or historical obstacles.',
              example: 'Early ocean mapmakers charted treacherous coastlines with astonishing accuracy against all odds.',
            },
            {
              term: 'payoff',
              pos: 'noun',
              depth: 'core',
              meaning: 'The rewarding realization or new way of noticing you gain after learning something.',
              example: 'The payoff of learning basic cloud shapes is getting a free weather forecast every time you look up.',
            },
            {
              term: 'once you see it',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Describing a hidden pattern that permanently stays visible after someone points it out.',
              example: 'Once you see how grocery aisles place staples at the back wall, every store layout looks transparent.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'I know [niche topic] sounds dry on paper, yet stay with me for one minute because [surprising twist].',
          note: 'Disarms beginner skepticism with warmth and invites immediate curiosity.',
        },
        {
          frame: 'In plain English, the tricky problem was [obstacle], and people solved it by [ingenious solution].',
          note: 'Turns technical material into a crisp story of human problem-solving.',
        },
        {
          frame: 'Once you know this one detail, you can never look at [ordinary everyday object] quite the same way again.',
          note: 'Delivers a memorable payoff that connects niche knowledge to daily life.',
        },
      ],
      distinctions: [
        {
          pair: 'obsessive vs. enthusiastic',
          difference: 'Obsessive implies an intense, sometimes overwhelming fixation that crowds out balance or listener cues; enthusiastic conveys lively, infectious delight that welcomes others in.',
        },
        {
          pair: 'trivia vs. insight',
          difference: 'Trivia is an isolated fun fact you mention once at a quiz night; insight reveals a deeper principle or hidden mechanism that changes how you read the world around you.',
        },
      ],
    },
    worksheet: {
      archetype: 'Critique, Taste & Clear Explanation',
      jaArchetype: '批評・感性・明快な説明',
      steps: [
        {
          id: 'w1',
          label: 'The Bait for a Beginner',
          prompt: 'Which niche subject, puzzle, or craft obsession sent you down a rabbit hole, and what single surprising fact or question will hook someone who has never heard of it?',
        },
        {
          id: 'w2',
          label: 'Explain the Core Mechanism in Plain English',
          prompt: 'Drop the jargon: how does the trick, historical workaround, or scientific puzzle actually work in two concrete sentences?',
        },
        {
          id: 'w3',
          label: 'The Human Problem Behind It',
          prompt: 'Why did real people care enough to invent, argue over, or perfect this strange corner of knowledge?',
        },
        {
          id: 'w4',
          label: 'The "Once You See It" Payoff',
          prompt: 'Where will your reader suddenly notice this topic in ordinary daily life after reading your explanation?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Why Highway Signs Use Their Own Secret Alphabet',
        text: 'I know highway font design sounds dry on paper, yet stay with me for one minute because it directly affects how safely you drive at sixty miles an hour. Last winter I noticed that the letters on a new freeway exit sign looked cleaner and easier to read at dusk than an older sign nearby. One quick search sent me down a two-hour rabbit hole.\n\nIn plain English, ordinary book letters blur together when headlights hit reflective metal at night, creating a fuzzy white glow called halation. That glow can make a lowercase "e" look like an "o" from three hundred feet away. To solve this, specialized type designers created highway alphabets with slightly wider open loops inside letters and extra breathing room between characters so your brain recognizes city names a fraction of a second sooner. Once you notice those wide, friendly letter shapes, every road trip becomes a quiet gallery of clever practical design.',
        craftNote: 'Hooks a total beginner in sentence one, explains a technical phenomenon (halation) in plain concrete words, and closes with an immediate everyday payoff.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'How a Shipping Box Quietly Rearranged the Planet',
        text: 'At dinner parties, few phrases empty a room faster than "Let me tell you about standardized steel cargo boxes." Yet a few years ago, I stumbled across the history of the modern shipping container and could not stop geeking out over how one stubbornly boring rectangle reshaped the entire global economy.\n\nBefore the late 1950s, loading a cargo ship looked like packing a gigantic trunk by hand: barrels of coffee, sacks of flour, crates of sewing machines, all hoisted in nets and stacked slowly by crews over an entire week. The ingenious twist was realizing that ships, trucks, and trains did not need better cranes as much as they needed one single shared box size with matching corner locks. Suddenly, a sealed steel container could lift off a freighter, click onto a flatbed truck, and roll straight to a warehouse in hours instead of days.\n\nThe payoff of that rabbit hole is permanent: whenever I see colorful corrugated boxes stacked on a rail car or pick up affordable seasonal fruit in February, I am looking at the quiet victory of agreeing on exact corner latches.',
        craftNote: 'Uses playful self-awareness to lower the reader\'s guard, then turns logistics history into a crisp before-and-after story.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'The Floating Glass Giants Inside Old Lighthouses',
        text: 'Some of the cleverest engineering in history was invented to answer a deceptively simple problem: how do you make a small oil flame visible twenty miles across a stormy sea, and then rotate two tons of fragile glass all night without a motor? Falling down a late-night rabbit hole on nineteenth-century Fresnel lighthouse lenses turned out to be my favorite detour of the year.\n\nAn ordinary thick glass lens large enough to focus a lighthouse lamp would have been absurdly heavy and absorbed half its own light. French physicist Augustin-Jean Fresnel solved this by slicing the curved glass into stepped concentric rings, keeping the precise angle that bends stray light into a horizontal beam while discarding the useless bulk inside. That still left a second riddle: how to spin a chandelier-sized crystal cage smoothly with almost zero friction. Later engineers hit on an astonishing workaround: floating the entire multi-ton lens assembly inside a circular trough of liquid mercury, driven gently by a falling brass clockwork weight.\n\nToday, compact LED beacons have replaced those spinning prisms almost everywhere, and health rules rightly retired mercury baths. Yet visiting a coastal museum to see one preserved lens refracting afternoon sun feels strangely moving. A great rabbit hole rarely stays mere trivia; it reminds you how much quiet human stubbornness sits behind keeping a single light steady in the dark.',
        craftNote: 'Structures a rich technical explanation around two escalating puzzles (weight and friction), ending on a thoughtful human reflection rather than mere trivia.',
      },
    ],
  },

  // =========================================================================
  // t10-c: Culture, Media & Society (6 prompts)
  // =========================================================================

  'c09-010': {
    id: 'c09-010',
    intro: 'Streaming did not merely replace cable boxes with apps; it rewired our sense of patience, shared cultural calendars, and even how television stories are paced. Weigh what we gained in freedom against what quietly vanished when everyone stopped watching at the same hour.',
    jaIntro: '動画配信サービスは、テレビの視聴手段を便利にしただけではありません。「毎週決まった時間にみんなで観る」体験や物語のテンポ、家族や同僚との会話の形まで変えました。自由さと引き換えに何が得られ、何が失われたのかを考えてみましょう。',
    styles: ['Analytical', 'Conversational', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'On-Demand Habits & Choice Overload',
          jaTheme: 'オンデマンド視聴と選択の疲れ',
          items: [
            {
              term: 'on demand',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Available to start, pause, or replay at any moment the viewer chooses.',
              example: 'Watching dramas on demand feels liberating when your work schedule shifts every week.',
            },
            {
              term: 'decision fatigue',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Mental exhaustion caused by scrolling through too many options without picking one.',
              example: 'We spent forty minutes battling decision fatigue on the home screen and ended up rewatching an old sitcom.',
            },
            {
              term: 'appointment viewing',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Tuning in at a scheduled broadcast hour so everyone watches an episode together.',
              example: 'Live sports and a handful of weekly dramas are almost the last survivors of appointment viewing.',
            },
            {
              term: 'cut the cord',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Cancel traditional cable television in favor of internet streaming services.',
              example: 'Millions of households cut the cord to save money, only to end up juggling six separate apps.',
            },
            {
              term: 'backlog',
              pos: 'noun',
              depth: 'core',
              meaning: 'A piling-up list of recommended series waiting to be watched someday.',
              example: 'My streaming backlog now has forty acclaimed shows I will probably never find time to open.',
            },
          ],
        },
        {
          theme: 'Storytelling Format & Pacing Shifts',
          jaTheme: 'ドラマの構成と作り方の変化',
          items: [
            {
              term: 'season drop',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Releasing every episode of a new season on the same day.',
              example: 'A full season drop fuels weekend marathons, yet buzz often vanishes two weeks later.',
            },
            {
              term: 'filler episode',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A standalone installment that pauses the main plot to explore characters or comedy.',
              example: 'Tight eight-episode streaming seasons cut filler episodes, though sometimes I miss those playful detours.',
            },
            {
              term: 'global reach',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The ability for shows from smaller markets to find large international audiences easily.',
              example: 'Subtitled Korean, Spanish, and Nordic series gained remarkable global reach through streaming catalogs.',
            },
            {
              term: 'cancel prematurely',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'End a promising series after one or two seasons before its audience or plot matures.',
              example: 'Viewers hesitate to start new dramas when platforms routinely cancel prematurely based on first-month metrics.',
            },
            {
              term: 'background screen',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A show kept playing while viewers fold laundry or glance at their phones.',
              example: 'Critics complain that some streaming scripts over-explain plots for viewers treating TV as a background screen.',
            },
          ],
        },
        {
          theme: 'Shared Culture vs. Fragmented Viewing',
          jaTheme: '共通の話題と細分化された視聴',
          items: [
            {
              term: 'watercooler moment',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A shared cultural event everyone discusses at work or school the very next morning.',
              example: 'Weekly broadcasts built natural watercooler moments because nobody could rush three episodes ahead.',
            },
            {
              term: 'fragmented',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Split into dozens of separate niches with little overlap among audiences.',
              example: 'Television feels richer in variety yet far more fragmented than when four networks ruled the evening.',
            },
            {
              term: 'dodge spoilers',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Avoid learning major plot twists online before you have time to catch up.',
              example: 'After a big Friday release, anyone who works weekends has to dodge spoilers across social feeds.',
            },
            {
              term: 'catch up on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Watch missed episodes later at a convenient time so you can rejoin conversations.',
              example: 'Streaming makes it effortless for night-shift workers to catch up on weekend dramas.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Streaming handed viewers total control over [when and what to watch], yet that convenience came with a quieter cost: [trade-off].',
          note: 'Frames media change as a realistic trade-off rather than simple progress or decline.',
        },
        {
          frame: 'On the positive side, [concrete gain such as international series or niche genres]; at the same time, [drawback such as decision fatigue or lost shared rhythm].',
          note: 'Balances competing evidence inside one crisp analytical turn.',
        },
        {
          frame: 'What I miss most from older broadcast TV is not the commercials, but [specific social habit].',
          note: 'Distinguishes genuine cultural loss from rose-tinted nostalgia.',
        },
      ],
      distinctions: [
        {
          pair: 'convenience vs. anticipation',
          difference: 'Convenience removes waiting so you can watch anytime on demand; anticipation builds shared excitement and reflection during the days between weekly episodes.',
        },
        {
          pair: 'abundance vs. quality',
          difference: 'Abundance means endless rows of titles competing for clicks; quality depends on patient writing, creative risk, and room for shows to grow beyond an algorithmic formula.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your Main Verdict',
          prompt: 'Overall, do you think streaming made watching television better, thinner, or genuinely mixed? Pin down one specific shift that matters most to you.',
        },
        {
          id: 'w2',
          label: 'One Real Gain',
          prompt: 'Give concrete credit to streaming: international shows with subtitles, commercial-free documentaries, flexible schedules, or daring short-run stories.',
        },
        {
          id: 'w3',
          label: 'The Quiet Trade-Off',
          prompt: 'What did on-demand viewing weaken (shared watercooler conversations, decision fatigue, premature cancellations, or episodes blurring together)?',
        },
        {
          id: 'w4',
          label: 'Where You Remain Ambivalent',
          prompt: 'If you could redesign how a favorite series gets released tomorrow (all at once vs. weekly), which model would you choose and why?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'More Freedom, Harder Choices',
        text: 'Streaming services completely changed how my household watches television, mostly by giving us control over our evenings. Years ago, if I got stuck on a late train, I simply missed half of my favorite drama or waited months for reruns. Watching on demand lets me pause for dinner, turn on subtitles easily, and explore cooking shows and mysteries from countries that never appeared on local broadcast channels.\n\nAt the same time, endless choice created a strange new problem: decision fatigue. Some Friday nights my partner and I spend twenty-five minutes scrolling past rows of thumbnails, debating ratings, and feeling too tired to start anything new. I also notice that when a full season drops at once, friends rarely watch at the same speed, so we end up dodging spoilers instead of talking about episodes together. Overall, I would never trade away streaming\'s flexibility, though I now prefer shows that release one episode a week.',
        craftNote: 'Balances genuine appreciation for flexibility and global content with an everyday relatable portrait of scrolling fatigue.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'How the Eight-Episode Season Changed Storytelling',
        text: 'Most conversations about streaming focus on convenience or subscription fatigue, yet the biggest shift happened inside the stories themselves. Traditional broadcast television ran twenty-two episodes per year, which meant writers had time to linger: characters could take a detour to a county fair, resolve a minor workplace misunderstanding, or sit through an eccentric filler episode that quietly deepened their friendship.\n\nStreaming platforms pushed television toward tight, movie-like eight-episode seasons designed to be swallowed in a single weekend. That format produced visually ambitious series with sharper pacing and far greater global reach, allowing a Korean survival thriller or a quiet British spy drama to become an international hit overnight. Still, something subtly thinned out along the way. When every scene has to pull you straight toward the next autoplay countdown, scripts lose room to breathe, and platforms frequently cancel promising series prematurely if completion rates dip in week one. Television became sleeker, yet occasionally less companionable.',
        craftNote: 'Looks past viewing habits to analyze structural craft changes in television writing itself, weighing tighter cinematic ambition against lost breathing room.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'What Vanished With the Shared Clock',
        text: 'Nobody genuinely misses rigid broadcast schedules or loud mattress commercials interrupting a quiet scene every eleven minutes. Even so, watching streaming reshape television over the past decade has taught me that friction was doing quiet social work we barely noticed until it disappeared.\n\nUnder old appointment viewing, a mediocre sitcom or a great Sunday drama acted like a mild civic clock. Coworkers who disagreed on politics still spent Monday morning trading theories about the exact same cliffhanger, because nobody could race six hours ahead overnight. Streaming fragmented that shared clock into millions of private timelines. Ironically, as catalogs grew boundless, cultural memory grew shorter: a huge Friday season drop dominates online chatter for ten days and then sinks beneath next month\'s thumbnails like a stone in a pond.\n\nOf course, romanticizing the past ignores who broadcast TV left out. Viewers working night shifts, learning English with captions, or looking for stories outside mainstream studio tastes are unmistakably better served today. The challenge now is not retreating to cable, but recovering small habits of patience inside abundance: watching one episode deliberately, letting an ending sit overnight, and texting a friend when the credits roll.',
        craftNote: 'Weighs cultural fragmentation thoughtfully against real gains in inclusion and access, ending with practical personal agency rather than nostalgia.',
      },
    ],
  },

  'c09-011': {
    id: 'c09-011',
    intro: 'Movies are sometimes dismissed as harmless weekend escapism and sometimes blamed for every shift in public manners. The truth usually sits in quieter territory: cinema shapes the shorthand images, aspirations, and blind spots a society carries without always realizing where they came from.',
    jaIntro: '映画は「ただの娯楽」と軽く見られることもあれば、社会への影響を過剰に語られることもあります。実際には、人々の憧れや常識、他者へのまなざしを静かに形づくる鏡であり窓でもあります。映画と社会の双方向の関係を自分の視点で見つめてみましょう。',
    styles: ['Analytical', 'Persuasive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Cultural Imagination & Shared Myths',
          jaTheme: '集合的な想像力と共有イメージ',
          items: [
            {
              term: 'shape perceptions',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gradually influence how audiences picture a place, profession, or group of people.',
              example: 'Courtroom dramas quietly shape perceptions of how real trials work, even when actual law is far slower.',
            },
            {
              term: 'shared vocabulary',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Common references, jokes, and mental images that help people in a society communicate quickly.',
              example: 'Classic films give strangers a shared vocabulary of scenes and quotes across generations.',
            },
            {
              term: 'mirror and mold',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Both reflect existing social attitudes and nudge those attitudes slowly in new directions.',
              example: 'Cinema tends to mirror and mold public taste simultaneously rather than acting in one simple direction.',
            },
            {
              term: 'normalize',
              pos: 'verb',
              depth: 'core',
              meaning: 'Make an unfamiliar way of living, speaking, or feeling appear ordinary and accepted.',
              example: 'Seeing honest portrayals of therapy on screen helped normalize asking for mental-health help.',
            },
            {
              term: 'cultural export',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Films or media that carry one country\'s idioms, foods, and aesthetics around the world.',
              example: 'Animated features became an extraordinary cultural export that sparked global interest in Japanese neighborhoods.',
            },
          ],
        },
        {
          theme: 'Stereotypes, Distortion & Blind Spots',
          jaTheme: '固定観念と誇張のリスク',
          items: [
            {
              term: 'reinforce stereotypes',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Repeat narrow, lazy clichés until audiences mistake them for reality.',
              example: 'Lazy action movies still reinforce stereotypes about foreign cities as nothing more than shadowy backdrops.',
            },
            {
              term: 'glamorize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Make reckless, harmful, or exhausting lifestyles look effortlessly stylish and desirable.',
              example: 'Crime thrillers sometimes glamorize cruelty even when the script claims to condemn it.',
            },
            {
              term: 'skewed picture',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A distorted, exaggerated impression that leaves out ordinary reality.',
              example: 'Growing up solely on romantic comedies can hand teenagers a skewed picture of how real love works.',
            },
            {
              term: 'escapism',
              pos: 'noun',
              depth: 'core',
              meaning: 'Temporary imaginative relief from everyday stress, routine, or worry.',
              example: 'Harmless escapism has real value, though trouble starts when audiences mistake spectacle for history.',
            },
            {
              term: 'glossy illusion',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An artificially polished screen fantasy of wealth, beauty, or effortless living.',
              example: 'Massive sunlit apartments owned by struggling interns are cinema\'s favorite glossy illusion.',
            },
          ],
        },
        {
          theme: 'Empathy, Debate & Civic Spark',
          jaTheme: '共感と社会的議論のきっかけ',
          items: [
            {
              term: 'spark conversation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Open up honest public or family dialogue around an uncomfortable subject.',
              example: 'A single compassionate drama about aging parents can spark conversation families avoided for years.',
            },
            {
              term: 'humanize',
              pos: 'verb',
              depth: 'core',
              meaning: 'Turn distant statistics or headlines into recognizable, feeling individuals.',
              example: 'Documentaries humanize policy debates by placing ordinary workers\' faces beside abstract numbers.',
            },
            {
              term: 'leave a mark',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Shape public memory, humor, or sympathy in a lasting, unmistakable way.',
              example: 'Even a quiet independent film can leave a mark on how a town talks about aging or debt.',
            },
            {
              term: 'skeptical',
              pos: 'adj',
              depth: 'core',
              meaning: 'Questioning screen myths or exaggeration rather than absorbing movies passively.',
              example: 'Most adult viewers stay fairly skeptical of glamorous movie lifestyles even while enjoying the story.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Movies rarely change laws overnight; their quieter power lies in [shaping everyday assumptions or empathy].',
          note: 'Avoids exaggerated claims and locates cinema\'s realistic social influence.',
        },
        {
          frame: 'While cinema can humanize [distant experience], it can just as easily leave audiences with a skewed picture of [reality].',
          note: 'Holds both the generous and distorting effects in view together.',
        },
        {
          frame: 'It is easy to overstate movies\' control over audiences, because viewers [active counter-response].',
          note: 'Introduces a thoughtful counterargument respecting audience intelligence.',
        },
      ],
      distinctions: [
        {
          pair: 'influence vs. brainwashing',
          difference: 'Influence subtly nudges what feels familiar, stylish, or imaginable over years; brainwashing wrongly assumes audiences are passive sponges with no independent judgment.',
        },
        {
          pair: 'reflecting society vs. shaping society',
          difference: 'Reflecting means movies echo fears, slang, and values already circulating in public life; shaping means repeated stories gradually shift what future generations treat as normal.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Pin Down Your Core Claim',
          prompt: 'How strongly do movies actually affect society: are they a major shaper of values, a soft background mirror, or mainly shared entertainment whose power gets overstated?',
        },
        {
          id: 'w2',
          label: 'One Real-World Example',
          prompt: 'Think of one concrete area where films clearly shaped everyday assumptions (how people picture romance, a foreign city, a profession like law or medicine, or a social issue).',
        },
        {
          id: 'w3',
          label: 'The Opposite Side of the Coin',
          prompt: 'If you focused on cinema\'s positive civic power (empathy, sparking conversation), what distortion or glamorization should you also acknowledge - or vice versa?',
        },
        {
          id: 'w4',
          label: 'Give Audiences Credit',
          prompt: 'Where does a movie\'s influence stop and an active viewer\'s own judgment take over?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'How Films Quietly Teach Us to Picture Other Places',
        text: 'Movies may look like simple weekend entertainment, yet they quietly shape how we picture lives and places we have never visited. Growing up in a small town, almost everything I first imagined about New York, Paris, or high school life in another country came from films. When cinema works at its best, it humanizes strangers and opens a gentle sense of curiosity about the wider world.\n\nOf course, that same power can hand us a skewed picture. Romantic comedies convinced half my generation that grand airport speeches solve relationship problems better than honest everyday talks, and glossy movies often hide how ordinary people actually afford rent. Still, watching films with friends often sparks conversation we might not start on our own. Movies do not decide who we become, yet they supply many of the pictures we carry in our heads.',
        craftNote: 'Uses warm, accessible adult prose to connect personal viewing memory with both the widening and distorting effects of cinema.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Between Empathy and Glossy Illusion',
        text: 'Debates about movies often swing between two extremes: critics who blame cinema for every social ill, and fans who insist films are strictly harmless escapism. Both views miss how movies actually work on a culture. A two-hour story rarely rewires an adult\'s beliefs overnight; rather, hundreds of films watched over decades quietly build what feels normal, desirable, or invisible.\n\nOn the constructive side, cinema can normalize unfamiliar experiences faster than public pamphlets ever could. Thoughtful dramas about caregiving, grief, or living with disability give audiences a shared vocabulary that makes private struggles easier to discuss aloud. On the other hand, movies frequently glamorize reckless ambition or reinforce lazy stereotypes about entire countries and working-class jobs, simply because visual shorthand is faster than patient realism. Because audiences are active viewers, most people can tell fantasy from fact in the moment. Yet even skeptics absorb repeated background cues about whose lives count as exciting and whose stay in the shadows.',
        craftNote: 'Rejects both extreme positions early and builds a clear structural contrast between constructive normalization and quiet background distortion.',
      },
      {
        depth: 'Advanced',
        angle: 'Wry & Observational',
        title: 'A Mirror That Flatters, Distorts, and Occasionally Wakes Us Up',
        text: 'Anyone who claims movies have no real effect on society should listen to a real-life lawyer explain how hard it is to convince a jury that forensic lab results do not arrive in glowing blue graphics within twenty minutes. Cinema affects society less through explicit propaganda than through repetition of small, unexamined habits: how heroes walk away from arguments, how apartments look, and how neatly crises resolve before the closing credits.\n\nStill, commentators often overstate how obediently viewers absorb screen messages. Studios spend millions chasing public mood precisely because movies mirror and mold culture in a messy two-way loop; plenty of preaching blockbusters flop while modest, sharp films catch fire because they name an anxiety audiences already felt on the bus home. What cinema uniquely offers a crowded society is not instruction, but rehearsed empathy in the dark. Sitting beside two hundred strangers watching one flawed character navigate shame or courage does not fix public policy on Monday morning, yet it widens the circle of people a society finds imaginable as fully human. That is a modest power, and an irreplaceable one.',
        craftNote: 'Opens with an amusing, concrete cultural detail (the "CSI effect" on juries) and argues cleanly for cinema\'s modest, two-way power as "rehearsed empathy."',
      },
    ],
  },

  'c09-012': {
    id: 'c09-012',
    intro: 'In a culture flooded with short videos, podcasts, and constant alerts, asking how much books still shape culture invites an honest answer rather than automatic reverence. Consider what books still do better than faster media, and where their cultural reach has genuinely shrunk.',
    jaIntro: 'ショート動画やポッドキャスト、SNSがあふれる時代に、「本はどれほど文化を形づくっているのか」と問われると、ただ美化するだけでは不十分かもしれません。本にしかできない働きと、現代における限界の両方を率直に見つめてみましょう。',
    styles: ['Analytical', 'Persuasive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Deep Attention & Slow Thought',
          jaTheme: '深い集中と思考の持続',
          items: [
            {
              term: 'sustained attention',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The ability to stay with one complex idea or story across hours without jumping away.',
              example: 'Books quietly train sustained attention in ways ten-second video feeds actively work against.',
            },
            {
              term: 'long-form',
              pos: 'adj',
              depth: 'core',
              meaning: 'Extended, unhurried writing that allows nuance, evidence, and counterarguments to unfold.',
              example: 'Complex historical debates need long-form books rather than snappy headline summaries.',
            },
            {
              term: 'interiority',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Access to the private, unspoken thoughts, doubts, and shifts inside another mind.',
              example: 'No visual medium matches fiction\'s quiet interiority when tracing an unspoken regret.',
            },
            {
              term: 'slow down',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Deliberately resist speed and noise so deeper reflection can take place.',
              example: 'Opening a paperback before bed forces my mind to slow down after a day of rapid messaging.',
            },
            {
              term: 'outlast',
              pos: 'verb',
              depth: 'core',
              meaning: 'Continue shaping readers and ideas long after short-lived trends disappear.',
              example: 'A sharp book of essays can outlast the political arguments of its own decade by a century.',
            },
          ],
        },
        {
          theme: 'Cultural Memory & Ripple Effects',
          jaTheme: '文化の蓄積と波及力',
          items: [
            {
              term: 'upstream of',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Serving as the deeper source from which later movies, podcasts, and policies draw ideas.',
              example: 'Even when fewer people buy hardcovers, books still sit upstream of documentaries, classrooms, and law.',
            },
            {
              term: 'common reference point',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A shared text, fable, or phrase that helps a society debate complex questions together.',
              example: 'Classic dystopian novels remain a common reference point whenever people argue about surveillance.',
            },
            {
              term: 'preserve memory',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep voices, dialects, and lived testimony alive across generations.',
              example: 'Local memoirs and oral histories preserve memory that fast news cycles sweep aside.',
            },
            {
              term: 'cross borders',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Travel between languages and cultures through translation.',
              example: 'Translated novels cross borders quietly, carrying everyday human warmth far past political headlines.',
            },
            {
              term: 'intellectual backbone',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The underlying research, vocabulary, and conceptual frameworks supporting public debate.',
              example: 'Nonfiction books provide the intellectual backbone behind countless short articles and talks.',
            },
          ],
        },
        {
          theme: 'Honest Limits & Changing Reach',
          jaTheme: '現代における限界と役割の変化',
          items: [
            {
              term: 'niche audience',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A smaller, self-selected group of readers rather than the entire general public.',
              example: 'Honesty requires admitting that literary novels often speak to a niche audience today.',
            },
            {
              term: 'preach to the choir',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Persuade only people who already agree with your assumptions and buy similar books.',
              example: 'Political bestsellers often preach to the choir instead of bridging divided readers.',
            },
            {
              term: 'gatekeeper',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An institution or editor deciding which voices reach print and public prestige.',
              example: 'Historically, publishing gatekeepers left many working-class and minority stories off the shelves.',
            },
            {
              term: 'diminished reach',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Smaller mass-market share compared to earlier eras when print had fewer rivals.',
              example: 'Despite their diminished reach among casual viewers, books retain unusual depth of influence.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Even though books no longer hold a monopoly on entertainment, they still sit upstream of [films, schools, public language].',
          note: 'Explains indirect cultural influence realistically rather than pretending everyone reads every night.',
        },
        {
          frame: 'What print offers that faster formats struggle to match is [sustained attention / interiority / permanence].',
          note: 'Pinpoints the unique cognitive strength of the book medium.',
        },
        {
          frame: 'We should be honest about books\' limits, too: [counterargument such as niche reach or preaching to the choir].',
          note: 'Keeps admiration grounded and intellectually credible.',
        },
      ],
      distinctions: [
        {
          pair: 'literacy vs. reading culture',
          difference: 'Literacy is the functional ability to decode text for work and daily tasks; reading culture is a society\'s habit of turning voluntarily to books for reflection, pleasure, and shared inquiry.',
        },
        {
          pair: 'reach vs. depth',
          difference: 'Reach measures how many millions glance at a clip in twenty-four hours; depth measures how durably a work reorganizes thinking across decades.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'State Your Honest Assessment',
          prompt: 'Do books still shape culture deeply today, or has their influence quietly shifted to a smaller, more specialized role behind video and social media?',
        },
        {
          id: 'w2',
          label: 'Trace One Indirect Ripple',
          prompt: 'Think of one book (fiction, science, history, or children\'s literature) whose vocabulary, characters, or ideas leaked into everyday speech, films, or public norms.',
        },
        {
          id: 'w3',
          label: 'Address the Skeptic',
          prompt: 'What would a candid skeptic say about books\' real reach today (declining leisure reading, high prices, preaching to the choir, digital distraction)?',
        },
        {
          id: 'w4',
          label: 'What Books Still Protect',
          prompt: 'If a culture stopped reading long-form books entirely, what specific mental habit or civic skill would be hardest to replace?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Quieter Than Video, Deeper Than a Trend',
        text: 'At first glance, books might look less influential than they were fifty years ago, since millions of people spend their free evenings on phones and streaming apps. Still, I believe books remain surprisingly central to shaping culture, mostly because they feed almost everything else we watch and discuss.\n\nThink about how many hit movies, school lessons, and everyday phrases began on a printed page. Children\'s books teach whole generations their earliest jokes and sense of fairness, while clear nonfiction books give journalists and teachers the research behind major public debates. Books also protect sustained attention: sitting quietly with one author\'s voice for a week trains patience in a way thirty-second clips never can. Even if fewer people read every night, the ideas inside good books keep rippling outward.',
        craftNote: 'Offers a clear, grounded adult argument that respects modern media realities while pointing to books\' upstream role in films, classrooms, and childhood.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Reach Has Shrunk, Yet Depth Still Travels Upstream',
        text: 'It is easy to romanticize books and pretend a single novel still stops an entire country in its tracks. Honestly, books have a more diminished reach today than in the nineteenth or mid-twentieth century. Many widely praised titles reach a relatively niche audience, and political bestsellers often preach to the choir instead of changing minds across a divided society.\n\nYet measuring cultural power purely by daily clicks misses how ideas actually travel. Books still sit upstream of almost every faster medium. A rigorous work of history, urban planning, or biology might sell fifty thousand copies and still reshape university courses, podcast conversations, documentaries, and local laws over the next twenty years. Fiction does something equally hard to replace: it lets a reader inhabit another person\'s interiority for three hundred unhurried pages. Short videos win the afternoon; books still shape the mental furniture of the decade.',
        craftNote: 'Concedes declining mass reach candidly in paragraph one, then pivots sharply on the distinction between short-term reach and upstream depth.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'An Archive Against Collective Amnesia',
        text: 'Every fast communication medium biases a culture toward the present tense. News feeds reward whatever flared up twenty minutes ago; algorithms bury last month\'s outrage beneath this morning\'s spectacle. Against that constant current, books perform an understated civic task: they give a culture memory that refuses to scroll away.\n\nThat does not mean print is automatically noble or democratic. For centuries, publishing gatekeepers decided whose testimony counted as literature and whose dialects belonged in the margins, and today\'s book market still struggles with narrow tastes and shrinking leisure time. Even with those real flaws, a printed or digital book asks for an unusually respectful contract between writer and reader. It cannot autoplay while you brush your teeth, and it resists boiling a tangled human contradiction down to a slogan. You have to show up, turn the page, and sit with an argument long enough to see where your own certainty cracks.\n\nCulture is shaped not only by what goes viral, but by what outlasts noise. As long as people still write and read long-form books, a society keeps a quiet room where complex thoughts can survive until the next generation needs them.',
        craftNote: 'Frames books as a structural counterweight to present-tense media amnesia, balancing frank critique of publishing gatekeepers with a poised defense of slow reading.',
      },
    ],
  },

  'c09-013': {
    id: 'c09-013',
    intro: 'Discussions about diversity and representation on screen often turn noisy because people mean different things by the words: genuine storytelling richness, commercial box-checking, childhood belonging, or creative freedom. Sort through those layers carefully and articulate what kind of representation actually rings true to you.',
    jaIntro: '映画やドラマの多様性や表象をめぐる議論は、語る人によって「物語の豊かさ」「当事者の居場所」「表面的な数合わせへの違和感」など焦点が異なりがちです。どのような描かれ方が自然で説得力を持つのか、多角的に考えてみましょう。',
    styles: ['Analytical', 'Persuasive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Belonging, Visibility & Storytelling Depth',
          jaTheme: '可視化がもたらす共感と物語の広がり',
          items: [
            {
              term: 'representation',
              pos: 'noun',
              depth: 'core',
              meaning: 'The portrayal of varied backgrounds, identities, ages, and lived realities in stories and media.',
              example: 'Thoughtful representation lets audiences see a fuller range of ordinary human lives on screen.',
            },
            {
              term: 'see oneself reflected',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Recognize people with your own background, body, or family life treated as full protagonists.',
              example: 'For children especially, seeing yourself reflected as curious and capable quietly expands what feels possible.',
            },
            {
              term: 'three-dimensional',
              pos: 'adj',
              depth: 'core',
              meaning: 'Written with realistic flaws, humor, contradictions, and personal goals rather than one flat label.',
              example: 'Audiences respond warmly when characters from underrepresented backgrounds are genuinely three-dimensional.',
            },
            {
              term: 'fresh perspective',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A story angle, humor, or setting drawn from lived experience outside studio defaults.',
              example: 'Inviting diverse writers into the room brings fresh perspectives that revive tired genres.',
            },
            {
              term: 'break out of',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Escape narrow stereotypes or predictable background parts into richer lead roles.',
              example: 'Smart writing lets character actors break out of tired clichés and carry full dramas.',
            },
          ],
        },
        {
          theme: 'Authenticity vs. Box-Checking',
          jaTheme: '誠実な描写と表面的な演出の差',
          items: [
            {
              term: 'tokenism',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Including a minority character purely for appearances without giving them real depth or voice.',
              example: 'Viewers spot tokenism instantly when a character disappears the moment the trailer ends.',
            },
            {
              term: 'box-checking',
              pos: 'noun',
              depth: 'core',
              meaning: 'Treating diversity as a shallow corporate quota rather than a genuine artistic commitment.',
              example: 'When diversity feels like corporate box-checking, neither loyal fans nor critics feel respected.',
            },
            {
              term: 'lived texture',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Specific everyday details (food, family speech, neighborhood rituals) that make a culture feel real.',
              example: 'It was the lived texture of the kitchen scenes, not speeches about inclusion, that won audiences over.',
            },
            {
              term: 'heavy-handed messaging',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pausing a story to deliver obvious moral lectures instead of trusting character and drama.',
              example: 'Heavy-handed messaging often undercuts good intentions by making dialogue sound like a memo.',
            },
            {
              term: 'behind the camera',
              pos: 'collocation',
              depth: 'core',
              meaning: 'In creative leadership roles such as writing, directing, casting, and producing.',
              example: 'Meaningful variety on screen usually starts with diverse voices behind the camera.',
            },
          ],
        },
        {
          theme: 'Nuance, Debate & Universal Resonance',
          jaTheme: '個別性と普遍性のバランス',
          items: [
            {
              term: 'specific yet universal',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Deeply rooted in one particular culture while still touching shared human emotions everywhere.',
              example: 'A comedy about one immigrant bakery can feel intensely specific yet universal at the same time.',
            },
            {
              term: 'pigeonhole',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Confine an actor, writer, or character to one repetitive, narrow type of role.',
              example: 'Studios hurt their own stories when they pigeonhole talented actors into identical sidekick parts.',
            },
            {
              term: 'backlash',
              pos: 'noun',
              depth: 'core',
              meaning: 'A strong negative public reaction against a creative or cultural shift.',
              example: 'Online backlash often conflates bad screenwriting with the simple presence of a diverse cast.',
            },
            {
              term: 'artistic freedom',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A creator\'s right to tell specific, flawed, or unconventional stories without rigid formulas.',
              example: 'Healthy culture protects both wide representation and genuine artistic freedom.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Representation matters most not as a quota, but because [how it enriches stories or human belonging].',
          note: 'Reframes the debate around artistic vitality and empathy rather than slogans.',
        },
        {
          frame: 'Audiences rarely object to diverse stories when [condition: lived texture / real craft]; what rings hollow is [tokenism or box-checking].',
          note: 'Distinguishes authentic storytelling from cynical corporate gestures.',
        },
        {
          frame: 'Paradoxically, the more rooted a film is in one specific community, the more [universal effect].',
          note: 'Captures a core principle of world cinema and literature.',
        },
      ],
      distinctions: [
        {
          pair: 'representation vs. tokenism',
          difference: 'Representation portrays varied people as complex, flawed, ordinary human beings with real agency; tokenism inserts a face into the background purely to satisfy appearances.',
        },
        {
          pair: 'specific vs. narrow',
          difference: 'A specific story anchors itself honestly in one neighborhood, dialect, or family tradition and often moves readers everywhere; a narrow story assumes only one kind of person counts as normal.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Clarify What Matters Most to You',
          prompt: 'Why does on-screen diversity matter (or feel complicated) to you: childhood belonging, better storytelling, realism about modern cities, or something else?',
        },
        {
          id: 'w2',
          label: 'Contrast Good Craft With Tokenism',
          prompt: 'Think of one show or film where diverse casting or perspectives felt effortless and alive, versus one where it felt forced or shallow. What made the difference?',
        },
        {
          id: 'w3',
          label: 'Engage a Serious Skeptic',
          prompt: 'What reasonable worry do critics raise (heavy-handed lecturing, flattening characters into flawless symbols, or limiting creative freedom), and how do you answer it?',
        },
        {
          id: 'w4',
          label: 'One Unresolved Tension',
          prompt: 'Where do you see genuine gray area (for instance, historical accuracy versus modern casting, or letting minority characters also be messy villains)?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Why Seeing Ordinary People Like You Matters',
        text: 'Growing up, I rarely noticed how similar the main characters in popular movies looked until I finally watched a family drama centered on an immigrant grocery store like my aunt\'s. Suddenly, small details I knew well (reusing plastic butter tubs for leftovers, switching languages mid-sentence at dinner) were right there on the big screen, treated with warmth instead of as a punchline.\n\nThat experience taught me why representation matters so much, especially for younger viewers. When you only see people from your background as brief sidekicks or rigid stereotypes, it subtly suggests your stories belong in the margins. At the same time, diversity works best when characters are written as real, three-dimensional people with flaws and humor, not stiff role models. Seeing a wider mix of ages, accents, and families simply makes movies look more like the real neighborhoods we walk through every day.',
        craftNote: 'Anchors an abstract social topic in vivid, warm domestic specifics (reused butter tubs, switching languages mid-sentence) without lecturing.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Storytelling Craft, Not Corporate Box-Checking',
        text: 'Public arguments over diversity in movies often talk past each other because two very different practices share the same word. On one hand sits genuine creative inclusion: backing writers and directors from varied backgrounds so audiences get fresh stories rooted in lived texture. On the other hand sits cynical box-checking, where a studio pastes a diverse face onto a tired formula or drops in heavy-handed speeches without giving the character an actual personality.\n\nWhen audiences roll their eyes at the second version, they are usually reacting to weak writing and tokenism, not to diversity itself. In fact, some of the most beloved global hits of the past decade have been fiercely specific stories about families, classes, and regions that mainstream studios ignored for years. Giving underrepresented creators real authority behind the camera solves both problems at once: it broadens the cultural canvas and produces livelier, more surprising cinema for everyone.',
        craftNote: 'Cuts cleanly through polarized online noise by separating genuine creative inclusion from shallow corporate box-checking.',
      },
      {
        depth: 'Advanced',
        angle: 'Candid & Grounded',
        title: 'The Freedom to Be Flawed on Screen',
        text: 'There is an irony at the heart of modern representation debates that deserves honest attention. When a community has been absent from mainstream film for decades, its first prominent protagonists often carry an impossible diplomatic burden: they must be admirable, dignified, articulate, and beyond reproach. In trying to correct old caricatures, well-meaning studios sometimes swing toward a gentler distortion, flattening characters into spotless symbols who never make selfish, petty, or hilariously bad choices.\n\nReal equality on screen arrives not when every diverse character is heroic, but when there are enough stories that any single character is free to be gloriously imperfect. Think of how little pressure rests on yet another grumpy middle-aged detective: nobody assumes he speaks for all men everywhere. Broadening who gets to write, direct, and finance films matters precisely because abundance removes that burden. When audiences see twenty completely different stories from a community across comedy, horror, romance, and quiet realism, representation stops feeling like a civic test and returns to what art does best: letting specific human lives ring universally true.',
        craftNote: 'Takes the prompt one intellectual step deeper, identifying the subtle trap of "spotless symbols" and arguing that true maturity means abundance and the freedom to be flawed.',
      },
    ],
  },

  'c09-014': {
    id: 'c09-014',
    intro: 'For nearly two decades, capes and shared cinematic universes dominated the global box office - inspiring genuine delight in some viewers and deep fatigue in others. Step past simple love-it-or-hate-it reflexes and ask what this era gave cinema, what it crowded out, and why the tide may be shifting.',
    jaIntro: 'ここ十数年、スーパーヒーロー映画と壮大なユニバース作品は世界の映画興行を席巻してきました。熱い支持もあれば、マンネリや他ジャンル圧迫への嘆きも聞かれます。単なる好き嫌いを超え、この流行が映画界にもたらしたものと揺り戻しを語ってみましょう。',
    styles: ['Analytical', 'Conversational', 'Humorous'],
    lexicon: {
      groups: [
        {
          theme: 'Blockbuster Mechanics & Franchise Scale',
          jaTheme: '大作ビジネスとフランチャイズの構造',
          items: [
            {
              term: 'shared universe',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An interconnected series of films and shows whose characters cross over across stories.',
              example: 'Building a twenty-film shared universe turned moviegoing into something closer to following a sports season.',
            },
            {
              term: 'risk-averse',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Reluctant to invest in original, untested stories out of fear of losing money.',
              example: 'As budgets climbed past two hundred million dollars, major studios grew increasingly risk-averse.',
            },
            {
              term: 'intellectual property',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Pre-existing brands, characters, or franchises owned by studios and reused for built-in recognition.',
              example: 'Executives now greenlight familiar intellectual property far faster than original screenplays.',
            },
            {
              term: 'crowd out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Push smaller or mid-budget competitors off theater screens and out of marketing budgets.',
              example: 'Critics worry that massive franchises crowd out modest comedies and grown-up thrillers.',
            },
            {
              term: 'franchise fatigue',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Audience weariness from endless sequels, spin-offs, and required background viewing.',
              example: 'When enjoying a summer movie feels like doing homework, franchise fatigue sets in quickly.',
            },
          ],
        },
        {
          theme: 'Spectacle, Myth & Audience Joy',
          jaTheme: '現代神話・スペクタクル・映画館の熱気',
          items: [
            {
              term: 'modern mythology',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Recurring larger-than-life heroes and moral fables serving a role similar to ancient legends.',
              example: 'At their best, comic-book stories work like modern mythology about power, grief, and restraint.',
            },
            {
              term: 'communal spectacle',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A big-screen event designed to make an entire packed theater cheer or gasp together.',
              example: 'Opening-night applause reminded skeptics how rare true communal spectacle has become.',
            },
            {
              term: 'keep theaters alive',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Draw reliable ticket sales that help cinemas stay open during the streaming era.',
              example: 'Even theater owners who adore indie dramas admit tentpole releases help keep theaters alive.',
            },
            {
              term: 'winking humor',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Self-aware jokes poking fun at a genre\'s own absurdity, sometimes undercutting real stakes.',
              example: 'Constant winking humor kept early installments breezy, though it eventually drained dramatic tension.',
            },
          ],
        },
        {
          theme: 'Genre Cycles & Historical Perspective',
          jaTheme: '流行の周期と映画史の視点',
          items: [
            {
              term: 'oversaturation',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Flooding the market with so many similar titles that even fans grow numb.',
              example: 'Oversaturation, not the capes themselves, is what cooled audiences\' enthusiasm.',
            },
            {
              term: 'formulaic third act',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A predictable climax built around weightless digital battles and glowing sky beams.',
              example: 'Too many promising character setups collapsed into the same formulaic third act.',
            },
            {
              term: 'genre cycle',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The natural wave by which one popular movie style rises, dominates, and eventually gives way to another.',
              example: 'History shows every dominant genre cycle, from 1950s Westerns to 1980s action films, eventually ebbs.',
            },
            {
              term: 'homework',
              pos: 'noun',
              depth: 'core',
              meaning: 'Informal shorthand for having to watch six earlier shows just to understand one new movie.',
              example: 'A fun night at the movies should never feel like cramming for homework.',
            },
            {
              term: 'mid-budget film',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A moderately funded drama, comedy, or mystery that sits between tiny indies and giant blockbusters.',
              example: 'The real casualty of the blockbuster era was the disappearance of the smart mid-budget film.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My complaint is less with superhero movies themselves than with [the studio ecosystem around them].',
          note: 'Separates artistic taste cleanly from industry economics.',
        },
        {
          frame: 'Before declaring the genre dead or ruined, it helps to remember [historical parallel like Westerns or musicals].',
          note: 'Adds calm historical perspective to a heated pop-culture topic.',
        },
        {
          frame: 'When a superhero film actually takes [emotional risk / visual craft], it proves the genre can still [positive potential].',
          note: 'Acknowledges exceptions and refuses blanket dismissal.',
        },
      ],
      distinctions: [
        {
          pair: 'genre vs. formula',
          difference: 'A genre is an open playground of themes and visual possibilities (which can hold noir, comedy, or tragedy); a formula is a rigid corporate recipe repeated identically to minimize financial risk.',
        },
        {
          pair: 'escapism vs. spectacle',
          difference: 'Escapism invites emotional immersion in another world (even a quiet fantasy or romance); spectacle relies on sheer scale, volume, and visual effects to overwhelm the senses.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Where You Stand on the Cape Era',
          prompt: 'Are you a defender of superhero movies, worn out by franchise fatigue, or amused by watching another Hollywood cycle peak and fade?',
        },
        {
          id: 'w2',
          label: 'Give the Best Version Its Due',
          prompt: 'Even if you are tired of the trend, what did the strongest superhero films genuinely pull off (communal theater energy, mythic themes, visual invention)?',
        },
        {
          id: 'w3',
          label: 'Name the Real Cost',
          prompt: 'What suffered when studios bet almost everything on shared universes (mid-budget dramas, standalone stories, visual distinctiveness, or viewer patience)?',
        },
        {
          id: 'w4',
          label: 'What Comes Next?',
          prompt: 'Do you expect superhero films to shrink back into one genre among many, reinvent themselves, or give way to a new wave?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Still Grateful for One Loud, Happy Theater',
        text: 'It has become fashionable to complain about superhero movies, yet I still feel fond of what the best ones brought to movie theaters. A few years ago, I sat in a packed Friday-night screening where kids, college students, and grandparents gasped and cheered at the exact same second. In a world where most of us watch shows alone on laptops, that kind of communal spectacle is surprisingly rare.\n\nOf course, I also feel franchise fatigue now. When studios release four movies and three streaming series every year, keeping track of every timeline starts feeling like homework instead of fun, and too many endings look like identical computer-generated battles. Still, I do not want the genre to vanish completely. If studios make fewer superhero movies and treat each one like a real standalone story again, I will happily line up for popcorn.',
        craftNote: 'Defends the communal joy of theatergoing warmly while honestly acknowledging oversaturation and homework fatigue.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'The Missing Middle of the Multiplex',
        text: 'My frustration with the rise of superhero movies has very little to do with comic books themselves. Good directors have turned masked heroes into tense crime thrillers, stylish animated features, and moving family dramas. The real issue is economic: as studios became fiercely risk-averse, giant intellectual property franchises crowded out almost everything in the middle.\n\nTwenty years ago, a neighborhood multiplex routinely played a sharp courtroom drama, a romantic comedy, a weird science-fiction original, and a historical thriller alongside the summer blockbuster. Those mid-budget films largely vanished from cinemas once executives realized only massive global franchises guaranteed opening-weekend profits. Worse, constant winking humor and interconnected spin-offs trained even major hits to feel like two-hour advertisements for the next installment. The problem was never that audiences enjoyed capes; it was that one single flavor took over twelve of the fourteen screens.',
        craftNote: 'Shifts the debate from snobby taste policing to concrete industry economics, showing why the loss of mid-budget films hurts cinema as a whole.',
      },
      {
        depth: 'Advanced',
        angle: 'Quietly Humorous',
        title: 'Cowboys in Capes: Why Every Giant Genre Cycle Eventually Rests',
        text: 'Listening to film critics lament the dominance of superhero movies, you would think Hollywood invented repetitive blockbusters in 2008. Flip open a movie calendar from 1955, however, and you will find roughly the same panic aimed at Westerns: dozens of nearly identical dusty gunfights churning off studio lots every season, while serious commentators sighed that grown-up cinema had been buried under cowboy hats.\n\nViewed across a wider genre cycle, the superhero boom looks less like an artistic apocalypse and more like a classic industrial wave. For a decade, studios pulled off a genuinely impressive tightrope walk, turning niche comic lore into global modern mythology that kept neighborhood cinemas afloat during the rise of streaming. Then came the inevitable hangover of oversaturation: formulaic third acts, weightless sky beams, and plotlines requiring an encyclopedia to enter the theater.\n\nNow the tide is visibly turning, just as it did for Westerns and 1960s studio musicals. A handful of inventive directors will keep using superhero conventions to make sharp, weird, or haunting art, while everyone else moves on to the next shiny obsession. Cinema always survives its favorite fad, usually right around the moment audiences stop doing homework for fun.',
        craftNote: 'Uses an amusing, grounded historical parallel (1950s Westerns) to cool down cultural panic and deliver an observant, witty verdict.',
      },
    ],
  },

  'c09-015': {
    id: 'c09-015',
    intro: 'Celebrity used to live behind velvet ropes and magazine covers; today it sits right inside a teenager\'s pocket through influencers, vlogs, and constant lifestyle streams. Look beyond simple blame and examine both the quiet pressures and the real inspirations celebrity culture can create for young people.',
    jaIntro: 'かつてスターや有名人は雑誌やテレビの向こう側の存在でしたが、いまはSNSや動画を通じて若い世代の日常に入り込んでいます。見た目や成功像へのプレッシャーだけでなく、憧れやロールモデルとしての側面も含めて、セレブ文化の影響を冷静に考えてみましょう。',
    styles: ['Analytical', 'Persuasive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Parasocial Closeness & Modern Fame',
          jaTheme: '近すぎる距離感と現代の有名人像',
          items: [
            {
              term: 'parasocial relationship',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A one-sided sense of personal friendship with a public figure who does not actually know you.',
              example: 'Daily livestreams make a parasocial relationship feel far more intimate than old movie posters ever did.',
            },
            {
              term: 'curated image',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A carefully filtered, edited version of a person\'s life presented for public admiration.',
              example: 'Comparing your messy Tuesday morning to a celebrity\'s curated image is a guaranteed recipe for gloom.',
            },
            {
              term: 'influencer',
              pos: 'noun',
              depth: 'core',
              meaning: 'An online personality whose lifestyle, taste, or endorsements sway followers\' choices and purchases.',
              example: 'For many middle-schoolers, a relatable gaming influencer carries more weight than a Hollywood actor.',
            },
            {
              term: 'behind the scenes',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The hidden teams of stylists, editors, trainers, and sponsors supporting a polished public appearance.',
              example: 'Young fans rarely see the twenty professionals working behind the scenes to create one "effortless" photo.',
            },
            {
              term: 'blur the line',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Make the boundary between two distinct things (like friendship and advertising) hard to spot.',
              example: 'Sponsored morning routines blur the line between candid diary and commercial pitch.',
            },
          ],
        },
        {
          theme: 'Body Image, Status & Comparison',
          jaTheme: '外見・消費・比較のプレッシャー',
          items: [
            {
              term: 'unattainable standard',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An ideal of beauty, wealth, or youth that ordinary people cannot realistically match.',
              example: 'Retouched photos quietly set an unattainable standard before teenagers even learn how lighting works.',
            },
            {
              term: 'materialism',
              pos: 'noun',
              depth: 'core',
              meaning: 'Treating luxury purchases, logos, and visible status as the primary measure of personal worth.',
              example: 'Constant haul videos can nudge impressionable viewers toward anxious materialism.',
            },
            {
              term: 'measure oneself against',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Judge your own body, talent, or progress by comparing it to someone else\'s highlight reel.',
              example: 'Measuring yourself against a billionaire pop star\'s skincare shelf turns self-care into insecurity.',
            },
            {
              term: 'short-cut fame',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The tempting illusion that viral visibility matters more than patient skill or craft.',
              example: 'Reality clips can make short-cut fame look easier and more rewarding than learning a real trade.',
            },
          ],
        },
        {
          theme: 'Role Models, Agency & Media Literacy',
          jaTheme: 'ロールモデル・若者の判断力・メディアリテラシー',
          items: [
            {
              term: 'role model',
              pos: 'noun',
              depth: 'core',
              meaning: 'A public figure whose discipline, kindness, or openness inspires positive choices.',
              example: 'Athletes who talk candidly about setbacks can serve as genuinely healthy role models.',
            },
            {
              term: 'destigmatize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Reduce shame around a difficult subject by speaking about it openly and calmly.',
              example: 'Musicians speaking honestly about burnout helped destigmatize taking breaks for mental health.',
            },
            {
              term: 'media literacy',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The practical skill of recognizing editing, sponsorship, and business incentives behind public media.',
              example: 'Teaching teenagers basic media literacy works far better than simply lecturing them to log off.',
            },
            {
              term: 'take with a grain of salt',
              pos: 'idiom',
              depth: 'core',
              meaning: 'View an impressive claim or glamorous lifestyle with healthy skepticism.',
              example: 'Many young viewers are shrewder than adults assume and take luxury vlogs with a grain of salt.',
            },
            {
              term: 'outgrow',
              pos: 'verb',
              depth: 'core',
              meaning: 'Move naturally beyond an intense teenage admiration as personal identity stabilizes.',
              example: 'Most people look back fondly on the pop idols they admired at fourteen and eventually outgrew.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'What changed in recent years is not that teenagers admire famous people, but that [key shift: intimacy / constant ads / algorithms].',
          note: 'Grounds your analysis historically so it avoids "kids these days" lecturing.',
        },
        {
          frame: 'While celebrity culture can clearly fuel [harmful pressure], it would be unfair to ignore [genuine inspiration or openness].',
          note: 'Demonstrates balanced, fair-minded cultural judgment.',
        },
        {
          frame: 'Rather than treating young viewers as helpless sponges, it helps to focus on [media literacy / grounded mentors].',
          note: 'Ends with constructive nuance instead of panic.',
        },
      ],
      distinctions: [
        {
          pair: 'admiration vs. fixation',
          difference: 'Admiration draws healthy inspiration from a singer\'s craft, humor, or discipline while keeping your own life central; fixation ties your self-worth or mood tightly to a stranger\'s approval or gossip.',
        },
        {
          pair: 'relatable vs. authentic',
          difference: 'Relatable is often a deliberate branding style (casual hoodies, messy-bedroom filming) engineered to feel approachable; authentic reflects real consistency between public words and private action.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Name What Makes Modern Celebrity Different',
          prompt: 'How does today\'s influencer and social-media celebrity culture affect young people differently from older movie stars or rock bands?',
        },
        {
          id: 'w2',
          label: 'One Real Risk',
          prompt: 'Which concrete pressure worries you most (unattainable body ideals, hidden ads blurring into friendship, anxious materialism, or equating worth with follower counts)?',
        },
        {
          id: 'w3',
          label: 'One Constructive Counterexample',
          prompt: 'When has a public figure actually had a healthy impact on young fans (sparking interest in a craft, destigmatizing struggle, modeling discipline or generosity)?',
        },
        {
          id: 'w4',
          label: 'Give Young People Credit',
          prompt: 'How do everyday teens and young adults actually push back, joke about, or see through curated images - and what helps build that media literacy?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Reflective',
        title: 'Learning to See the Lighting Behind the Photo',
        text: 'Admiring famous singers or athletes is nothing new; my parents taped posters on their bedroom walls just like teenagers follow creators on phones today. What feels trickier now is how close and constant celebrity culture has become. When an influencer films a "casual morning routine" from a sunny bedroom, it blurs the line between a real friend sharing tips and a paid commercial.\n\nThat closeness can quietly hurt young people\'s confidence. It is easy to measure yourself against a celebrity\'s curated image and forget about the personal trainers, filters, and styling teams working behind the scenes. At the same time, fame is not entirely negative. Several athletes and musicians have used their platforms to talk honestly about failure and anxiety, helping destigmatize asking for support. To me, the goal is not banning celebrity culture, but helping young viewers build media literacy so they can enjoy entertainment without treating it as a scoreboard for their own lives.',
        craftNote: 'Avoids generational lecturing by linking posters of the past to phones today, then balances pressure and positive openness calmly.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'The Quiet Economics of "Relatable" Fame',
        text: 'Older Hollywood glamour at least announced that it was fantasy: nobody mistook a red-carpet gown for everyday life. Modern celebrity culture operates more subtly through parasocial relationships. Influencers chat directly into front-facing cameras while eating cereal, calling viewers "besties" before slipping a link for a ninety-dollar serum into the caption.\n\nFor adolescents still figuring out who they are, that blend of intimacy and salesmanship creates a double pressure. First, it turns taste and self-expression into anxious materialism, suggesting you are always one trending jacket away from belonging. Second, it makes short-cut fame look more glamorous than slow, unglamorous mastery in science, carpentry, or teaching. Still, adults often underestimate how sharp teenagers can be. Plenty of young viewers mock obvious sponsorships in comment sections and take luxury vlogs with a grain of salt. Celebrity culture hits hardest not when teens admire a talent, but when real-world community and steady adult mentors are too scarce to balance the screen.',
        craftNote: 'Draws an insightful contrast between old glamorous distance and new "relatable" parasocial marketing, then credits young audiences\' own skepticism.',
      },
      {
        depth: 'Advanced',
        angle: 'Candid & Grounded',
        title: 'Borrowed Mirrors on the Way to Becoming Yourself',
        text: 'Whenever commentators talk about celebrity culture and young people, they tend to assume teenagers are passive clay being stamped by glossy algorithms. Looking back honestly at my own adolescence, I remember something far messier and more human: we used musicians, writers, and eccentric actors as temporary mirrors while trying on possible versions of adulthood.\n\nThe damage happens when a mirror turns into a judge. Today\'s digital fame accelerates that shift because visibility itself is quantified in real time: likes, views, follower milestones, and flawless skin engineered by studio lighting masquerading as natural beauty. Growing up inside that constant scoreboard can make ordinary, unphotogenic progress feel invisible, nudging young people to curate themselves from the outside in rather than discovering what they genuinely enjoy when nobody is watching.\n\nYet sweeping moral panic misses half the story. For a lonely teenager in a small town, discovering an unconventional artist, a candid Paralympian, or a sharp comedian who thinks the way they do can be an actual lifeline. Celebrity culture is neither pure poison nor pure inspiration; it is a loud amplifier. Its healthiest antidote is not shame, but rich offline worlds (sports teams, workshops, messy friendships) where young people experience real competence that needs zero applause.',
        craftNote: 'Combines personal memory with sharp cultural diagnosis ("curate themselves from the outside in"), refusing moral panic while naming the exact psychological shift of quantified visibility.',
      },
    ],
  },

  // =========================================================================
  // t11-a: Public Questions & Civic Life (6 prompts)
  // =========================================================================

  'c10-001': {
    id: 'c10-001',
    intro: 'Almost everyone agrees that climate change matters, yet serious people disagree sharply over which levers actually move the needle: clean-energy infrastructure, carbon pricing, technological innovation, international cooperation, or everyday habits. Pin down what practical actions you think deserve top priority and what trade-offs they involve.',
    jaIntro: '気候変動が大きな課題であることには多くの人が同意しますが、本当に効果のある打ち手（送電網や公共交通、技術革新、規制や課税、日々の習慣など）については意見が分かれます。どの軸を優先すべきか、現実的な課題やコストも含めて自分の考えを整理してみましょう。',
    styles: ['Analytical', 'Persuasive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Systemic Levers & Infrastructure',
          jaTheme: '仕組み・インフラ・政策の打ち手',
          items: [
            {
              term: 'clean grid',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An electricity network powered mainly by low-carbon sources like solar, wind, hydro, or nuclear.',
              example: 'Building a reliable clean grid does far more than asking individuals to unplug phone chargers.',
            },
            {
              term: 'public transit',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Shared buses, commuter rail, and subways that reduce dependence on private cars.',
              example: 'When public transit is frequent and clean, commuters switch out of convenience rather than guilt.',
            },
            {
              term: 'incentive',
              pos: 'noun',
              depth: 'core',
              meaning: 'A financial rebate, tax credit, or policy nudge that makes a cleaner choice easier to afford.',
              example: 'Upfront incentives for heat pumps help middle-income households upgrade aging furnaces.',
            },
            {
              term: 'phase out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Gradually retire an older, polluting technology on a realistic timetable.',
              example: 'Utilities need clear timelines to phase out coal plants while keeping winter heating reliable.',
            },
            {
              term: 'move the needle',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Make a measurable, large-scale difference rather than a purely symbolic gesture.',
              example: 'Reforming cement and steel manufacturing moves the needle far more than banning plastic straws.',
            },
          ],
        },
        {
          theme: 'Trade-Offs, Costs & Fairness',
          jaTheme: '負担・コスト・公平性の問題',
          items: [
            {
              term: 'transition cost',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The financial, job, or infrastructure disruption caused while shifting away from fossil fuels.',
              example: 'Climate policies lose public trust when leaders ignore transition costs for rural drivers and factory towns.',
            },
            {
              term: 'unintended consequence',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An unforeseen negative side effect triggered by a well-meaning law or policy.',
              example: 'Abrupt fuel hikes without rebates can create the unintended consequence of hurting working families most.',
            },
            {
              term: 'practical trade-off',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A realistic choice balancing competing needs such as speed, affordability, and reliability.',
              example: 'Energy policy always involves practical trade-offs between cost, land use, and steady winter power.',
            },
            {
              term: 'greenwashing',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Eco-friendly branding or marketing claims that mask unchanged polluting practices.',
              example: 'Consumers grow cynical when obvious greenwashing replaces transparent emissions reporting.',
            },
            {
              term: 'burden',
              pos: 'noun',
              depth: 'core',
              meaning: 'A heavy financial or practical obligation that falls unevenly across groups or nations.',
              example: 'International talks often stall over how fairly to divide the burden between rich and developing economies.',
            },
          ],
        },
        {
          theme: 'Individual Habits & Civic Momentum',
          jaTheme: '個人の行動と地域の変化',
          items: [
            {
              term: 'drop in the bucket',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A tiny effort that feels insignificant compared to the overall scale of a problem.',
              example: 'One household composting scraps feels like a drop in the bucket, yet local habits shift city priorities.',
            },
            {
              term: 'make the default easy',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Design neighborhoods, products, and rules so the sustainable choice requires the least effort.',
              example: 'Successful environmental policy makes the default easy instead of relying on endless personal willpower.',
            },
            {
              term: 'adaptation',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Practical preparation for warmer summers, heavier floods, and extreme weather already underway.',
              example: 'Alongside cutting emissions, coastal cities must invest seriously in flood barriers and heat adaptation.',
            },
            {
              term: 'hold two ideas at once',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Accept two seemingly tense truths together without oversimplifying either one.',
              example: 'We need to hold two ideas at once: individual habits build norms, yet policy and engineering do the heavy lifting.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Rather than framing climate action solely around personal guilt, the highest-impact lever is [systemic action].',
          note: 'Moves cleanly past generic slogans into concrete policy or design reasoning.',
        },
        {
          frame: 'Any serious proposal has to reckon honestly with [transition cost or fairness concern]; otherwise, [realistic risk].',
          note: 'Anticipates counterarguments and demonstrates practical civic realism.',
        },
        {
          frame: 'Personal choices may look like a drop in the bucket alone, yet they still matter when they [specific civic link].',
          note: 'Reconciles individual agency with systemic scale thoughtfully.',
        },
      ],
      distinctions: [
        {
          pair: 'mitigation vs. adaptation',
          difference: 'Mitigation reduces the root causes of warming (cutting carbon emissions via clean energy and transit); adaptation protects people from physical impacts already arriving (shade trees, floodgates, stronger grids).',
        },
        {
          pair: 'symbolic gesture vs. structural change',
          difference: 'A symbolic gesture signals concern publicly (like paper straws or glossy pledges) with tiny measurable effect; structural change alters pricing, building codes, energy grids, or transit so emissions drop at scale.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Choose Your Primary Lever',
          prompt: 'Beyond "everyone should care," which single lever matters most to you (clean electricity, local public transit, industrial R&D, carbon pricing, or local adaptation)?',
        },
        {
          id: 'w2',
          label: 'Ground It in One Real Example',
          prompt: 'Name one concrete neighborhood upgrade, policy, or everyday shift you have actually seen work well (or fall short).',
        },
        {
          id: 'w3',
          label: 'Face the Strongest Practical Objection',
          prompt: 'What fair concern would a working family, rural commuter, or developing country raise against your preferred approach, and how should it be cushioned?',
        },
        {
          id: 'w4',
          label: 'Name Your Honest Uncertainty',
          prompt: 'Which piece of the climate challenge still feels genuinely unresolved or hard for you to judge?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Practical & Direct',
        title: 'Make the Cleaner Choice the Easiest Choice',
        text: 'For a long time, climate advice made me feel slightly tired because it focused almost entirely on personal guilt: shorter showers, reusable bags, remembering to rinse every yogurt cup. Small habits are respectful, yet on their own they feel like a drop in the bucket compared to power plants and daily traffic.\n\nWhat actually moves the needle, in my view, is making the cleaner option the easiest option in ordinary neighborhoods. Two years ago, my town painted sheltered bike lanes along the main avenue and added reliable buses every ten minutes. Nobody had to give angry speeches about saving the planet; commuters simply switched because riding the bus became faster and cheaper than finding downtown parking. If cities invest in public transit, better home insulation, and a clean grid, millions of busy people will lower emissions automatically without needing heroic willpower.',
        craftNote: 'Centers on one clear, workable thesis ("make the cleaner choice the easiest choice") backed by a believable local example.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Engineering First, Without Forgetting Working Families',
        text: 'If you ask where climate action actually succeeds, history points more strongly toward cheap clean engineering than toward moral lectures. Over the past decade, solar panels and grid batteries dropped dramatically in price because of sustained public research, manufacturing scale, and clear market incentives. Applying that same focus to clean steel, zero-carbon cement, nuclear power, and modern transmission lines will cut far more global emissions than symbolic corporate greenwashing ever could.\n\nStill, an engineering-only lens carries a real risk if it ignores transition costs. Telling a delivery driver or a rural homeowner to absorb sudden fuel hikes without affordable electric alternatives or upfront rebates triggers understandable resentment and stalls good laws at the ballot box. Durable climate policy has to hold two ideas at once: aggressive investment in clean infrastructure paired with visible, fair support for households whose budgets have zero room for shock.',
        craftNote: 'Balances technological optimism with candid political and economic realism about working-family transition costs.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Balancing Global Fairness With Local Adaptation',
        text: 'What makes climate change genuinely hard is not a lack of concern; it is the clash between long-term physics and uneven human circumstances. Wealthy nations built high living standards on a century of cheap coal and oil, while faster-growing economies are still trying to bring reliable air conditioning, paved roads, and hospital power to millions of families. Expecting every country to shoulder the same immediate burden ignores that history and guarantees diplomatic deadlock.\n\nBecause global cuts will almost certainly arrive more slowly than scientists hope, I have come to think useful action requires walking on two legs at once. On the mitigation side, rich countries owe the world affordable, open-licensed clean energy and honest carbon rules that do not quietly export heavy factories overseas. On the adaptation side, local towns need to stop treating heat waves and flash floods as freak exceptions: planting dense street canopies, upgrading stormwater drains, and designing cooling centers for elderly neighbors.\n\nThe part that still leaves me uncertain is speed. Democracies move patiently and clumsily, while physical tipping points keep their own clock. Even so, treating climate work as practical civic maintenance rather than apocalypse theater keeps people engaged long enough to build things that last.',
        craftNote: 'Tackles international equity and adaptation honestly, ending with candid uncertainty about democratic speed rather than a neat slogan.',
      },
    ],
  },

  'c10-002': {
    id: 'c10-002',
    intro: 'Social media turned every citizen into a potential publisher, yet the platforms themselves are far from neutral town squares. Look closely at how feeds reward certain voices, amplify outrage, or surface ignored local stories, and question how accurately online noise reflects real public opinion.',
    jaIntro: 'SNSは誰もが発信できる場を開きましたが、決して中立な広場ではありません。怒りや対立が拡散されやすい設計、一方で既存のメディアが見落とす声に光が当たる側面、そして「SNS上の声」と「実際の世論」のズレなど、自分なりの見方を掘り下げてみましょう。',
    styles: ['Analytical', 'Persuasive', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Algorithms, Amplification & Polarization',
          jaTheme: '拡散の仕組みと分断の加速',
          items: [
            {
              term: 'echo chamber',
              pos: 'noun',
              depth: 'core',
              meaning: 'An online circle where you mostly hear opinions that mirror and reinforce your own.',
              example: 'Inside a political echo chamber, moderate disagreement begins to look like betrayal.',
            },
            {
              term: 'outrage cycle',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The rapid wave of anger over a viral clip that spikes for forty-eight hours and vanishes.',
              example: 'Jumping straight into every daily outrage cycle leaves people exhausted and poorly informed.',
            },
            {
              term: 'engagement',
              pos: 'noun',
              depth: 'core',
              meaning: 'Clicks, angry replies, shares, and watch time that platforms optimize to sell ads.',
              example: 'Because feeds rank posts by engagement, a mocking insult routinely outruns a calm explanation.',
            },
            {
              term: 'polarize',
              pos: 'verb',
              depth: 'core',
              meaning: 'Push a group toward two rigid, hostile extremes while shrinking the middle ground.',
              example: 'Short, context-free video clips can polarize a neighborhood debate before anyone reads the actual proposal.',
            },
            {
              term: 'viral misinformation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'False or misleading claims that spread rapidly before fact-checkers can respond.',
              example: 'During severe storms, viral misinformation spreads twice as fast as official utility updates.',
            },
          ],
        },
        {
          theme: 'Grassroots Voice & Civic Visibility',
          jaTheme: '草の根の発信と可視化',
          items: [
            {
              term: 'give a voice to',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Allow overlooked communities or witnesses to share perspectives directly with the public.',
              example: 'Local video clips often give a voice to transit riders or nurses whom national outlets ignore.',
            },
            {
              term: 'bypass traditional gatekeepers',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Reach readers directly without needing approval from major editors or broadcast networks.',
              example: 'Independent local reporters can bypass traditional gatekeepers to document town-council votes.',
            },
            {
              term: 'grassroots',
              pos: 'adj',
              depth: 'core',
              meaning: 'Organized locally by ordinary residents rather than wealthy donors or political parties.',
              example: 'A grassroots neighborhood group raised money for a flooded library in forty-eight hours online.',
            },
            {
              term: 'mobilize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Coordinate volunteers, voters, or donors rapidly around an urgent public cause.',
              example: 'Community channels helped mobilize blood donors within minutes of the highway pileup.',
            },
          ],
        },
        {
          theme: 'Distortion vs. Real Offline Public Opinion',
          jaTheme: 'ネットの声と現実の世論のギャップ',
          items: [
            {
              term: 'vocal minority',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A small, highly active group whose loud posting makes them appear far larger than they are.',
              example: 'Journalists routinely mistake a vocal minority on social media for the actual mood of the country.',
            },
            {
              term: 'lose nuance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Strip away helpful context, qualifications, and human tone in favor of blunt slogans.',
              example: 'Complex housing policy tends to lose nuance the second it gets squeezed into a three-line post.',
            },
            {
              term: 'pile-on',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A sudden flood of public criticism targeting one person over a clumsy phrase or mistake.',
              example: 'Fear of an online pile-on pushes thoughtful experts out of public conversations altogether.',
            },
            {
              term: 'take a step back',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Pause and inspect a heated claim with calm distance before reacting or sharing.',
              example: 'Taking a step back for twenty minutes before reposting prevents half of our public misunderstandings.',
            },
            {
              term: 'distorting mirror',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A reflection that exaggerates extreme edges while shrinking calm everyday reality.',
              example: 'Social feeds act less like a neutral poll and more like a funhouse distorting mirror.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Social media does not merely reflect public opinion; its engagement design actively favors [outrage / speed / certainty].',
          note: 'Explains the platform mechanics behind tone rather than blaming human nature alone.',
        },
        {
          frame: 'Still, dismissing platforms as pure harm ignores how often they have helped ordinary people [concrete civic benefit].',
          note: 'Maintains intellectual fairness by acknowledging real democratic gains.',
        },
        {
          frame: 'The biggest trap is mistaking a vocal minority online for [how most neighbors actually think offline].',
          note: 'Draws a crisp, perceptive distinction between feed noise and offline reality.',
        },
      ],
      distinctions: [
        {
          pair: 'public opinion vs. trending noise',
          difference: 'Public opinion reflects the broad, often mixed and quiet views of millions of ordinary citizens; trending noise reflects what provokes fast clicks and arguments among the most active online users.',
        },
        {
          pair: 'misinformation vs. disagreement',
          difference: 'Misinformation spreads demonstrably false facts or doctored clips; legitimate disagreement involves honest citizens weighing the same true facts differently based on competing values.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Name the Core Mechanism',
          prompt: 'How do social platforms actually alter public opinion: through algorithmic outrage, echo chambers, fast mobilization, or flattening complex debates into short clips?',
        },
        {
          id: 'w2',
          label: 'Contrast One Benefit With One Harm',
          prompt: 'Cite one concrete case where social media strengthened civic life (local aid, exposing misconduct, organizing) and one where it clearly distorted or inflamed public debate.',
        },
        {
          id: 'w3',
          label: 'Test the Online vs. Offline Gap',
          prompt: 'Have you ever noticed a topic that felt furiously divided online yet turned out to be calm and reasonable when discussed face-to-face with coworkers or neighbors?',
        },
        {
          id: 'w4',
          label: 'Where Does Responsibility Sit?',
          prompt: 'Should healthier public discourse come mainly from platform redesign, better journalism, or slower personal habits as readers?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Loud Feeds, Quieter Neighbors',
        text: 'Social media has completely changed how quickly news and opinions travel, and I see both real benefits and clear drawbacks in my own daily life. On the bright side, local groups help neighbors organize blood drives, share updates during heavy storms, and give a voice to workers or small businesses that big television channels rarely interview.\n\nThe harder problem is how easily platforms reward anger. A calm, thoughtful post rarely gets shared as widely as a sarcastic attack or a fifteen-second clip taken out of context. Inside an echo chamber, it starts feeling like everyone outside your feed is unreasonable. Yet whenever I actually talk with coworkers or family members in person, most people hold much calmer, more mixed opinions than my phone suggests. Remembering that social media shows a vocal minority rather than the whole town has saved me a great deal of needless stress.',
        craftNote: 'Contrasts online anger cleanly against real-world neighborhood conversations in warm, clear adult English.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Why Platform Incentives Favor Heat Over Light',
        text: 'People often blame human stubbornness for toxic online debates, yet business design explains far more than personality does. Advertising-funded feeds survive by holding eyeballs on screens for extra minutes, and nothing spikes engagement faster than moral shock, ridicule, or tribal rivalry. As a result, public opinion does not simply pass through social media untouched; it gets filtered through an outrage cycle that routinely punishes hesitation.\n\nThat incentive structure hurts civic life in two quiet ways. First, complicated issues like housing costs or school funding lose nuance the second they are compressed into snappy slogans. Second, the fear of a sudden online pile-on drives thoughtful teachers, scientists, and moderate citizens out of public conversation, leaving the microphone to the loudest partisans. Still, we should not pretend older broadcast media was paradise: bypassing traditional gatekeepers has exposed genuine abuses and helped grassroots movements find allies rapidly. The task ahead is less about abandoning digital tools than redesigning incentives and learning, as readers, to pause before hitting repost.',
        craftNote: 'Identifies structural platform incentives clearly while refusing nostalgia for pre-internet gatekeepers.',
      },
      {
        depth: 'Advanced',
        angle: 'Wry & Observational',
        title: 'The Funhouse Mirror That Journalists Took Literally',
        text: 'One of the oddest habits of modern public life is watching television anchors, corporate executives, and elected officials treat a handful of viral posts as though a national referendum just closed. Social media\'s deepest influence on public opinion may not be changing individual voters\' minds directly; it is convincing powerful institutions that a distorting mirror is an accurate thermometer.\n\nWatch how the feedback loop turns. A tiny vocal minority sparks a noisy forty-eight-hour dispute online. Reporters, pressed for fast deadlines, summarize those posts as "mounting backlash." Politicians and brands scramble to react to the headline, and only then does the controversy ripple into ordinary households that had never seen the original clip. In that sense, platforms warp public opinion twice: first by magnifying the sharpest edges of the crowd, and second by training leaders to govern toward the loudest room rather than the widest one.\n\nNone of this erases social media\'s real civic gifts, from rapid mutual aid during disasters to independent local reporting. Yet healthy democratic judgment starts with restoring scale: recognizing a lively digital plaza for what it is, and walking outside regularly to remember how ordinary people actually sound when nobody is scoring points.',
        craftNote: 'Offers an original, sharp second-order argument: platforms skew public opinion largely because newsrooms and leaders mistake vocal online flare-ups for broad consensus.',
      },
    ],
  },

  'c10-003': {
    id: 'c10-003',
    intro: 'Civics posters often treat voting as a simple moral duty, yet millions of thoughtful, tired, or disillusioned adults still sit out elections. Explore both why casting a ballot remains meaningful and what real barriers or doubts lead people to stay home.',
    jaIntro: '投票は「大切な権利・義務」と語られますが、現実には迷いや諦め、忙しさなどさまざまな理由から棄権を選ぶ人も少なくありません。投票が持つ意味と、人が投票所から遠ざかる背景の両方を公平に見つめてみましょう。',
    styles: ['Analytical', 'Persuasive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Civic Participation & Local Impact',
          jaTheme: '市民参加と身近な選挙の重み',
          items: [
            {
              term: 'cast a ballot',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Submit your official vote in an election.',
              example: 'Casting a ballot in a city council race often affects your daily street far faster than a national speech.',
            },
            {
              term: 'voter turnout',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The percentage of eligible citizens who actually vote in a given election.',
              example: 'Low voter turnout in local elections allows tiny special-interest groups to decide school budgets.',
            },
            {
              term: 'hold leaders accountable',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep elected officials answerable to the public by replacing them when they fail.',
              example: 'Regular elections remain the cleanest peaceful tool citizens have to hold leaders accountable.',
            },
            {
              term: 'down-ballot race',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A local or regional election (mayor, school board, judge, transit measure) listed below top national offices.',
              example: 'Many people skip down-ballot races even though those choices directly shape parks, libraries, and rent.',
            },
            {
              term: 'civic habit',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A steady routine of taking part in community upkeep rather than waiting for an inspiring crisis.',
              example: 'Treating voting as a quiet civic habit takes the melodrama out of imperfect choices.',
            },
          ],
        },
        {
          theme: 'Disillusionment & Barriers to Abstention',
          jaTheme: '棄権の背景にある不信・障壁・迷い',
          items: [
            {
              term: 'abstain',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Deliberately choose not to vote, whether out of protest, doubt, or detachment.',
              example: 'Some citizens abstain not out of laziness, but because no candidate reflects their priorities.',
            },
            {
              term: 'disillusioned',
              pos: 'adj',
              depth: 'core',
              meaning: 'Disappointed after repeated broken promises or unresponsive leadership.',
              example: 'Years of stagnant wages left many working-class voters deeply disillusioned with both major parties.',
            },
            {
              term: 'lesser of two evils',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Choosing the less harmful option when neither candidate genuinely excites you.',
              example: 'Feeling trapped in a lesser-of-two-evils ballot wears down enthusiasm over time.',
            },
            {
              term: 'safe district',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A voting area so heavily tilted toward one party that the final outcome feels decided in advance.',
              example: 'Living in a safe district makes individual voters wonder whether standing in line changes anything.',
            },
            {
              term: 'practical hurdle',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A concrete obstacle such as inflexible shift hours, long lines, or confusing registration rules.',
              example: 'Weekend voting and clear mail-in guides remove practical hurdles for hourly workers and parents.',
            },
          ],
        },
        {
          theme: 'Scale, Duty & Democratic Realism',
          jaTheme: '一票の重みと現実的な民主主義観',
          items: [
            {
              term: 'drop in the ocean',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Something that appears mathematically tiny compared to millions of other ballots.',
              example: 'Mathematically one vote looks like a drop in the ocean, yet collective shifts are built out of drops.',
            },
            {
              term: 'signal',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Communicate to politicians which demographics and issues they cannot afford to ignore.',
              example: 'High turnout among young renters signals to city hall that housing affordability can no longer wait.',
            },
            {
              term: 'self-fulfilling prophecy',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A pessimistic expectation that ends up causing the very outcome it feared.',
              example: 'Assuming politicians ignore young people becomes a self-fulfilling prophecy when young turnout stays low.',
            },
            {
              term: 'public maintenance',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Unglamorous, regular care required to keep shared institutions functioning decently.',
              example: 'Voting works less like falling in love and more like unglamorous public maintenance.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Scolding non-voters rarely works because people abstain for concrete reasons, from [practical hurdle] to [deep disillusionment].',
          note: 'Opens with empathy and analytical honesty instead of preaching.',
        },
        {
          frame: 'Even when a single ballot feels mathematically tiny, voting still signals [collective priority] to anyone seeking office.',
          note: 'Answers the "my one vote does not count" objection calmly and persuasively.',
        },
        {
          frame: 'Rather than waiting for a flawless candidate, it helps to view voting as [realistic metaphor or civic practice].',
          note: 'Reframes participation around realistic adult expectations.',
        },
      ],
      distinctions: [
        {
          pair: 'apathy vs. disillusionment',
          difference: 'Apathy means genuine indifference to public affairs; disillusionment means caring enough to have hoped for better, then pulling back after feeling ignored or misled.',
        },
        {
          pair: 'endorsement vs. steering',
          difference: 'Treating a vote as a personal endorsement implies you approve of everything a candidate says; treating it as steering views a ballot as nudging public policy in a slightly safer or fairer direction.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Your Core View on Voting',
          prompt: 'Why does voting matter to you personally (or what makes you skeptical about how much elections alone accomplish)?',
        },
        {
          id: 'w2',
          label: 'Understand Abstention Without Scolding',
          prompt: 'What are the two most understandable reasons ordinary adults skip elections (shift schedules, safe districts, disillusionment, uninspiring choices, confusing ballots)?',
        },
        {
          id: 'w3',
          label: 'Zoom In Beyond National Headlines',
          prompt: 'How does the calculus look different in local down-ballot races (school boards, mayors, transit bonds, neighborhood housing) compared to national contests?',
        },
        {
          id: 'w4',
          label: 'One Constructive Shift',
          prompt: 'What would make voting feel more meaningful or accessible (easier voting days, clearer voter guides, better local choices, or pairing ballots with civic work)?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Why a Small Town Ballot Changed My Mind',
        text: 'When I first became old enough to vote, I honestly wondered whether one ballot in a country of millions could matter at all. Watching loud national campaigns on television made politics feel distant and discouraging, so I almost skipped my first local election.\n\nWhat changed my mind was a neighborhood vote on whether to keep our local public library open on Sundays and add two evening bus routes. That measure passed by fewer than four hundred votes. Seeing real changes on my own street made voting stop feeling abstract. Of course, I understand why busy workers or disillusioned citizens sometimes stay home, especially when candidates feel out of touch. Still, casting a ballot in down-ballot races showed me that when ordinary people show up together, local leaders actually pay attention.',
        craftNote: 'Grounds civic participation in one tangible local race (library hours and evening buses) rather than abstract patriotic lecturing.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Listening to Why People Stay Home',
        text: 'Every election season, well-meaning posters scold non-voters as lazy or ungrateful. That lectures past the real story. While genuine apathy exists, plenty of adults abstain out of quiet disillusionment or real practical hurdles. If you work two hourly shifts without paid leave, stand in line for ninety minutes in a safe district whose winner was predicted in March, and face a ballot that feels like the lesser of two evils, staying home is not irrational laziness; it is a symptom of an unresponsive system.\n\nRecognizing those frustrations does not mean voting is pointless, though. Politicians study voter turnout demographics closely: neighborhoods and age groups that reliably cast ballots get paved roads, clinic funding, and attentive replies, while groups that abstain become easy to overlook, turning cynicism into a self-fulfilling prophecy. If societies want higher participation, moral lecturing will not do it. Making election days accessible, simplifying registration, and offering real local choices earns voters back far better than guilt.',
        craftNote: 'Treats non-voters with adult respect, linking practical hurdles and disillusionment to structural remedies rather than shaming.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Voting as Public Maintenance, Not Soulmate Searching',
        text: 'Much of our disappointment with elections comes from asking a ballot to perform the wrong job. We often talk about voting as a form of moral self-expression, as though checking a box meant signing a personal endorsement of a politician\'s entire character. Measured against that romantic standard, almost every real ballot disappoints, and conscientious citizens naturally feel tempted to abstain to keep their hands clean.\n\nA steadier way to think about voting is as unglamorous public maintenance, closer to taking a city bus than finding a soulmate. A bus rarely drops you directly at your front door, yet you still take the route that carries you closer to home rather than standing still in the rain waiting for a private limousine. Casting a ballot does not purify politics or replace community organizing, journalism, or neighborhood advocacy. What it does is set the floor: it keeps power peacefully transferable, signals which concerns cannot be swept under the rug, and reminds officials that their lease on authority expires on a fixed calendar. Democracy survives less on occasional bursts of inspiration than on millions of ordinary people showing up for quiet maintenance.',
        craftNote: 'Uses a clear, memorable civic metaphor (bus route versus soulmate) to separate democratic steering from moral purity without lecturing.',
      },
    ],
  },

  'c10-005': {
    id: 'c10-005',
    intro: 'Marijuana legalization is a classic real-world policy question where genuine values collide: personal liberty, criminal-justice fairness, adolescent brain health, road safety, and commercial regulation. Lay out your actual position clearly while engaging the strongest objection from the opposite side.',
    jaIntro: '大麻の合法化をめぐる議論では、個人の自由や刑事司法の公平性、若年層への健康影響、交通安全、商業化のリスクなど複数の価値がぶつかり合います。反対側の最も説得力ある懸念にも目配りしながら、自分の立場と根拠を筋道立てて述べてみましょう。',
    styles: ['Analytical', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Legal Frameworks & Policy Options',
          jaTheme: '法制度と規制の選択肢',
          items: [
            {
              term: 'decriminalize',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Remove criminal penalties and jail time for personal possession without necessarily allowing commercial retail sales.',
              example: 'Some health researchers prefer to decriminalize personal use while stopping short of big commercial dispensaries.',
            },
            {
              term: 'regulate',
              pos: 'verb',
              depth: 'core',
              meaning: 'Place a product under formal government rules covering age limits, testing, labeling, and taxes.',
              example: 'Supporters argue it is safer to regulate potency and ingredients openly than leave the market underground.',
            },
            {
              term: 'black market',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Illegal, untaxed buying and selling outside safety oversight or age checks.',
              example: 'High retail taxes can accidentally push price-conscious buyers right back toward the black market.',
            },
            {
              term: 'criminal record',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An official history of arrest or conviction that can block jobs, housing, and loans for decades.',
              example: 'Many reformers focus first on preventing minor possession arrests from saddling young adults with a permanent criminal record.',
            },
            {
              term: 'enforcement',
              pos: 'noun',
              depth: 'core',
              meaning: 'The policing, court, and prison resources spent carrying out a law.',
              example: 'Critics of prohibition point out how unevenly drug enforcement has historically fallen across neighborhoods.',
            },
          ],
        },
        {
          theme: 'Public Health, Potency & Safety Risks',
          jaTheme: '公衆衛生・強度・安全面の懸念',
          items: [
            {
              term: 'potency',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The concentration or strength of active chemical compounds in a product.',
              example: 'Doctors worry that today\'s high-potency concentrates carry sharper anxiety and dependency risks than older strains.',
            },
            {
              term: 'impaired driving',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Operating a car while judgment, attention, or reaction time is slowed by a substance.',
              example: 'Unlike breathalyzers for alcohol, roadside testing for cannabis-impaired driving remains technically messy.',
            },
            {
              term: 'commercialization',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Turning a newly legal substance into a profit-driven industry with billboards, flavors, and heavy marketing.',
              example: 'Even voters who backed legalization sometimes feel uneasy about aggressive commercialization near schools.',
            },
            {
              term: 'harm reduction',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A practical health approach aimed at minimizing real-world damage rather than chasing total abstinence.',
              example: 'From a harm reduction standpoint, clear dosing labels and youth education outperform jail cells.',
            },
            {
              term: 'dependency',
              pos: 'noun',
              depth: 'core',
              meaning: 'A pattern of heavy daily use that becomes difficult to cut back despite negative effects on work or sleep.',
              example: 'Honest public health messaging should admit that daily high-dose cannabis can lead to real dependency.',
            },
          ],
        },
        {
          theme: 'Weighing Trade-Offs & Consistency',
          jaTheme: '一貫性と比較衡量の視点',
          items: [
            {
              term: 'double standard',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Treating two comparable things by completely different rules without a clear factual basis.',
              example: 'Legalization advocates often highlight the double standard between freely sold alcohol and banned cannabis.',
            },
            {
              term: 'mixed results',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Real-world evidence showing clear gains in some areas alongside unexpected problems in others.',
              example: 'Early states and countries that legalized retail cannabis have reported genuinely mixed results.',
            },
            {
              term: 'draw the line',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Decide where sensible public limits or safeguards must begin.',
              example: 'Supporting adult autonomy still requires deciding where to draw the line on ads, workplaces, and youth access.',
            },
            {
              term: 'guardrail',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A practical legal or health safeguard designed to prevent predictable harms.',
              example: 'Strict packaging rules, age verification, and potency caps act as sensible public-health guardrails.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'My stance comes down to weighing [core principle A] against [core concern B].',
          note: 'Frames a contested policy topic cleanly as a principled trade-off rather than a rant.',
        },
        {
          frame: 'Opponents make a fair point when they warn about [specific risk]; still, [why your proposed policy handles it better].',
          note: 'Engages the opposite viewpoint respectfully and concretely.',
        },
        {
          frame: 'It helps to separate [decriminalization] from [full commercial retail], because each carries very different consequences.',
          note: 'Adds sharp policy precision that lifts writing above simplistic yes/no camps.',
        },
      ],
      distinctions: [
        {
          pair: 'legalization vs. decriminalization',
          difference: 'Decriminalization stops arresting or jailing individuals for minor personal possession (treating it like a civil fine or health issue) while keeping commercial sales illegal; legalization creates a licensed, taxed, regulated retail market.',
        },
        {
          pair: 'harmless vs. manageable',
          difference: 'Calling a substance harmless ignores real risks like impaired driving, adolescent vulnerability, or dependency; calling it manageable argues that sensible rules and education handle those risks better than prison.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'State Your Exact Position',
          prompt: 'Where do you land across the real spectrum: strict prohibition, medical-only access, personal decriminalization, or full regulated adult legalization?',
        },
        {
          id: 'w2',
          label: 'Your Two Strongest Reasons',
          prompt: 'Which concrete factors drive your view most strongly (criminal-justice fairness, personal freedom, public-health caution, adolescent safety, tax and safety oversight, or alcohol comparison)?',
        },
        {
          id: 'w3',
          label: 'Answer the Best Counterargument',
          prompt: 'What is the most credible concern from people who disagree with you (high-potency commercialization, road safety, uneven policing, or underground black markets)?',
        },
        {
          id: 'w4',
          label: 'Name Essential Guardrails',
          prompt: 'Whatever legal framework you prefer, what two practical guardrails (age checks, ad bans, potency caps, medical support, or road-safety research) do you consider non-negotiable?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Practical & Direct',
        title: 'Regulate It Clearly Rather Than Using Jail Cells',
        text: 'In my view, marijuana should be legal for adults, provided it is regulated carefully like alcohol. I do not think cannabis is completely harmless, and I would never encourage teenagers to use it. Still, looking at the real trade-offs, treating adult possession as a crime causes far more lasting damage than it prevents.\n\nFirst, there is an obvious double standard when society allows liquor stores on every corner while giving people a permanent criminal record for a small amount of cannabis. A single arrest can ruin job prospects and housing applications for years. Second, keeping sales in the black market means buyers have zero idea how strong or clean a product actually is. Legalization lets communities enforce strict age checks, require clear potency labels, fund public education, and keep police focused on violent crime instead of minor possession.',
        craftNote: 'Presents a clear, reasoned pro-legalization stance without claiming cannabis is risk-free, grounding the case in proportionality and safety oversight.',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Why I Remain Cautious About Full Commercial Legalization',
        text: 'Although many of my friends see marijuana legalization as overdue progress, I remain skeptical of turning cannabis into a glossy retail industry. Too often, public debate treats today\'s legal products as if they were the mild plants of fifty years ago. In reality, modern commercial stores sell high-potency vapes, concentrates, and sweet edibles engineered for maximum strength, and doctors are seeing real rises in daily dependency and emergency visits among heavy young users.\n\nI also worry about impaired driving, since roadside testing for recent cannabis use is still far less reliable than a breathalyzer for alcohol. That does not mean I support harsh prison sentences for casual possession; locking people up for a joint was clearly excessive and unfair. Yet swinging straight from prohibition to neon billboards and corporate profit incentives risks repeating every public-health mistake we spent decades undoing with tobacco. Before expanding retail markets further, I would rather see countries stop at medical access and modest fines while studying long-term health outcomes honestly.',
        craftNote: 'Models a genuinely different, intellectually serious cautious stance (supporting fairer penalties while opposing commercial retail legalization), ensuring non-preachy viewpoint pluralism.',
      },
      {
        depth: 'Advanced',
        angle: 'Analytical',
        title: 'Separating Justice From Commercialization',
        text: 'Debates over legalizing marijuana routinely stall because two separate questions get tangled together: whether the state should punish adults for possessing a mild intoxicant, and whether profit-seeking corporations should be invited to market a habit-forming substance at scale. Looking at the mixed results across regions that legalized over the past decade, I find myself firmly in favor of ending criminal punishment and far more guarded about aggressive commercialization.\n\nThe case against prohibition is overwhelming on harm-reduction and fairness grounds. Arresting adults rarely stops use; it simply hands out lasting criminal records unevenly and drives buyers toward untested black-market supply. At the same time, watching profit-driven retail industries innovate toward ultra-high potency extracts and candy-like packaging shows why "legal" cannot simply mean "anything goes." Commercial markets earn most of their revenue from heavy daily customers, which puts business incentives directly at odds with public health.\n\nA sensible middle architecture would pair clear adult legality or decriminalization with strict public-health guardrails: plain packaging, bans on billboards and youth-targeted flavors, sensible potency caps, and taxes calibrated low enough to undercut illicit dealers without encouraging heavy use. Good drug policy aims neither for moral panic nor for a corporate gold rush, only for quieter, measurable reductions in real human harm.',
        craftNote: 'Demonstrates policy sophistication by untangling criminal-justice reform from corporate marketing incentives and proposing concrete, calibrated guardrails.',
      },
    ],
  },

  'c10-006': {
    id: 'c10-006',
    intro: 'Talking openly about anxiety, depression, and burnout is far more common than it was twenty years ago, yet honest community support involves more than warm slogans on social media. Consider what awareness genuinely improves, where it falls short, and what practical steps communities can take.',
    jaIntro: '不安やうつ、燃え尽き症候群について率直に語る空気は以前より広がりましたが、啓発のスローガンだけでは実際の支えには届きにくい面もあります。理解が広まることの意味と、地域や職場に求められる現実的な支援のかたちを考えてみましょう。',
    styles: ['Reflective', 'Persuasive', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Breaking Silence & Stigma',
          jaTheme: '沈黙をほどき偏見を和らげる',
          items: [
            {
              term: 'stigma',
              pos: 'noun',
              depth: 'core',
              meaning: 'Social shame or quiet judgment that discourages people from admitting struggle or seeking care.',
              example: 'Workplace stigma often pushes exhausted employees to hide burnout until they collapse completely.',
            },
            {
              term: 'early intervention',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Recognizing warning signs and offering support before a manageable strain turns into a severe crisis.',
              example: 'When families recognize early warning signs, early intervention can keep a rough season from spiraling.',
            },
            {
              term: 'suffer in silence',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Endure emotional pain alone out of embarrassment or fear of burdening others.',
              example: 'Generations of older men were taught to suffer in silence rather than admit feeling overwhelmed.',
            },
            {
              term: 'check in on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Reach out warmly and consistently to see how a friend, neighbor, or coworker is truly doing.',
              example: 'A quiet text to check in on a friend after a loss often matters more than grand advice.',
            },
            {
              term: 'safe space to speak',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A relationship or community where candor is met with calm listening rather than gossip or panic.',
              example: 'Good school counselors give teenagers a safe space to speak without immediately treating them as broken.',
            },
          ],
        },
        {
          theme: 'Practical Community Infrastructure',
          jaTheme: '掛け声を超えた現実的な支え',
          items: [
            {
              term: 'access to care',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The practical ability to see a qualified counselor or clinic affordably and without months of waiting.',
              example: 'Awareness campaigns ring hollow if affordable access to care still requires a six-month waitlist.',
            },
            {
              term: 'safety net',
              pos: 'noun',
              depth: 'core',
              meaning: 'The overlapping circle of clinics, hotlines, leave policies, and neighborhood ties that catch people in hardship.',
              example: 'Community centers, sports leagues, and local clinics quietly form an everyday mental-health safety net.',
            },
            {
              term: 'third place',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A welcoming public gathering spot outside home and work (library, park, cafe, club) that eases isolation.',
              example: 'Investing in free third places like libraries and parks fights loneliness before it ever reaches a clinic.',
            },
            {
              term: 'paid leave',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Time away from work without losing income so a worker can rest or seek medical treatment.',
              example: 'Poster reminders to "practice self-care" mean far less than genuine paid leave and sane workloads.',
            },
            {
              term: 'lip service',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Polite public praise for an idea without backing it up with real budget, time, or policy.',
              example: 'Employees spot lip service quickly when a company sends wellness emails while expecting midnight replies.',
            },
          ],
        },
        {
          theme: 'Precision & Balanced Language',
          jaTheme: '適切な言葉選びと過剰な診断の回避',
          items: [
            {
              term: 'burnout',
              pos: 'noun',
              depth: 'core',
              meaning: 'Deep physical and emotional exhaustion caused by prolonged, unmanageable stress or overwork.',
              example: 'Chronic burnout is frequently a workplace design problem disguised as a personal weakness.',
            },
            {
              term: 'clinical vs. everyday distress',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The useful boundary between diagnosable medical conditions and normal human grief, worry, or bad weeks.',
              example: 'Smart mental-health literacy respects the difference between clinical illness and ordinary everyday distress.',
            },
            {
              term: 'social isolation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Ongoing lack of regular, trusting human contact and neighborhood belonging.',
              example: 'Addressing social isolation among elderly residents and remote workers improves community health dramatically.',
            },
            {
              term: 'practical support',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Concrete help such as dropping off groceries, covering a shift, or driving someone to an appointment.',
              example: 'Often the kindest mental-health gesture is practical support rather than amateur therapy.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Awareness is an important first door, yet it only delivers real relief when paired with [concrete access or structural change].',
          note: 'Connects cultural openness directly to tangible community action.',
        },
        {
          frame: 'When employers or towns pay mere lip service to well-being while ignoring [workloads / isolation / waitlists], people understandably grow cynical.',
          note: 'Diagnoses the gap between slogans and lived support cleanly.',
        },
        {
          frame: 'Communities support mental health not only inside clinics, but through [ordinary third places and neighborly habits].',
          note: 'Broadens the conversation constructively beyond medical offices alone.',
        },
      ],
      distinctions: [
        {
          pair: 'awareness vs. access',
          difference: 'Awareness reduces embarrassment so people feel permitted to name what they are facing; access ensures there are actually affordable therapists, reasonable hours, and neighborhood supports waiting when they reach out.',
        },
        {
          pair: 'stress vs. clinical disorder',
          difference: 'Stress, sadness, and nervous stretches are normal signals of difficult seasons that often respond to rest, companionship, and lighter burdens; clinical disorders are persistent, impairing conditions that benefit from trained medical or psychological care.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Why Awareness Matters First',
          prompt: 'What real harm happens in families, schools, or workplaces when emotional struggle is treated as shameful or invisible?',
        },
        {
          id: 'w2',
          label: 'Move Beyond Slogans to Action',
          prompt: 'Name two concrete steps a town, school, or workplace could take that matter far more than awareness posters (shorter clinic waitlists, humane hours, neighborhood third places, peer check-ins).',
        },
        {
          id: 'w3',
          label: 'Name a Subtle Pitfall',
          prompt: 'Where can modern mental-health talk occasionally go sideways (corporate lip service, self-diagnosis on social media, or treating ordinary grief as a medical defect)?',
        },
        {
          id: 'w4',
          label: 'One Ordinary Neighborly Habit',
          prompt: 'Outside professional clinics, what small everyday habit actually helps people around you feel less alone?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'From Quiet Shame to Practical Help',
        text: 'Mental-health awareness matters first because silence makes heavy seasons twice as lonely. When I was younger, relatives talked openly about bad knees or high blood pressure, yet nobody knew what to say when someone struggled with months of anxiety or deep sadness. Because of that quiet stigma, people waited until they were completely exhausted before asking for help.\n\nOpening up the conversation is a real step forward, especially for early intervention. Still, talking alone is not enough. Communities can support residents in very practical ways: funding accessible local counselors without long waitlists, training teachers to notice quiet withdrawal early, and keeping free public spaces like parks and neighborhood libraries welcoming. Even on a personal level, dropping off soup or texting to check in on a friend during a tough month reminds them that they do not have to carry everything alone.',
        craftNote: 'Uses a clear everyday comparison (physical illness vs. emotional strain) and links cultural openness directly to concrete neighborhood habits.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Closing the Gap Between Wellness Slogans and Real Support',
        text: 'Most people today already know that mental health matters; you can scarcely open an email inbox in May without seeing a cheerful corporate banner reminding staff to "prioritize self-care." The real challenge now is not awareness in the abstract, but closing the gap between polite lip service and tangible access to care.\n\nWhen someone finally overcomes embarrassment and calls a clinic, only to discover a four-month waitlist or steep out-of-pocket fees, awareness campaigns start to feel bitter. Equally important is looking upstream at why so many residents feel frayed in the first place. Communities can do meaningful preventive work by strengthening local third places (recreation centers, adult hobby clubs, walkable squares) that counter social isolation, and employers can replace hollow meditation apps with sane staffing, predictable schedules, and genuine paid leave. Treating mental well-being as shared civic infrastructure works far better than shifting the entire burden onto tired individuals.',
        craftNote: 'Critiques shallow corporate wellness rhetoric sharply while proposing upstream structural fixes in both workplaces and cities.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Clearer Language, Steadier Rooms',
        text: 'We are living through an unusual cultural turn: after decades of treating depression and trauma as whispered family secrets, clinical vocabulary has poured into everyday conversation at remarkable speed. On balance, that shift has saved real lives. People who once suffered in silence now recognize severe symptoms sooner, ask doctors plain questions, and meet far less moral judgment from friends.\n\nYet mature community support also calls for a quieter kind of nuance. When every uncomfortable afternoon gets labeled with medical jargon online, two risks creep in at once: ordinary human sadness, grief, or loneliness can start feeling like personal pathology rather than a signal that our lives or neighborhoods need real change, while people facing severe, disabling psychiatric illness still struggle for serious long-term care and housing.\n\nThe healthiest communities hold both compassion and proportion steady. They guarantee affordable, dignified professional care for people in genuine clinical crisis, while building unglamorous everyday cushions for everyone else: reliable neighbors who bring groceries without asking for a dramatic confession, schools that leave teenagers room to sleep, and workplaces where saying "I have reached my limit this week" is answered with practical backup instead of a slogan.',
        craftNote: 'Demonstrates intellectual maturity by praising stigma reduction while thoughtfully examining over-medicalization and distinguishing clinical crisis care from everyday civic cushion.',
      },
    ],
  },

  'c10-007': {
    id: 'c10-007',
    intro: 'Conversations about gender equality often polarize into "everything is fixed" versus "nothing has changed." A closer look usually reveals both genuine historical gains and quieter, stubborn gaps hidden inside caregiving, pay, expectations, and everyday double standards.',
    jaIntro: 'ジェンダー平等について語るとき、「もう十分進んだ」と「何も変わっていない」の両極に振れがちですが、現実には教育や職場での確かな前進と、家事・育児の負担や無意識の役割期待といった見えにくい課題が同居しています。自分の目で見てきた変化と残る壁を率直に言葉にしてみましょう。',
    styles: ['Analytical', 'Persuasive', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Visible Progress & Formal Rights',
          jaTheme: '目に見える前進と制度面の変化',
          items: [
            {
              term: 'equal footing',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Competing, working, or participating under fair, comparable conditions and respect.',
              example: 'Opening university programs and professions placed women on far more equal footing than two generations ago.',
            },
            {
              term: 'parental leave',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Job-protected time off available to both mothers and fathers after a child\'s birth or adoption.',
              example: 'Shared parental leave makes caregiving normal for fathers and reduces hiring bias against young women.',
            },
            {
              term: 'break through',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Overcome long-standing barriers to enter leadership or fields previously closed off.',
              example: 'Seeing women break through into engineering, surgery, and city councils reshaped younger students\' ambitions.',
            },
            {
              term: 'legal safeguard',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A formal law protecting against workplace discrimination, harassment, or unequal pay.',
              example: 'Legal safeguards establish essential baselines, even though laws alone cannot rewrite every private habit.',
            },
          ],
        },
        {
          theme: 'Subtle Gaps & Unpaid Labor',
          jaTheme: '見えにくい格差と無償労働の偏り',
          items: [
            {
              term: 'unpaid care work',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Everyday child-rearing, elder care, cooking, and household management done outside paid jobs.',
              example: 'Even in two-income households, unpaid care work still lands disproportionately on women in many countries.',
            },
            {
              term: 'double standard',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Judging the exact same behavior harshly in one gender while praising or excusing it in another.',
              example: 'A workplace double standard often calls decisive men "assertive" and equally direct women "abrasive."',
            },
            {
              term: 'invisible load',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The ongoing mental tracking of groceries, appointments, gifts, and school forms inside a household.',
              example: 'Splitting chores evenly rarely fixes fairness if one partner still carries the entire invisible load of planning.',
            },
            {
              term: 'motherhood penalty',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The measurable drop in earnings and promotion speed women often face after having children.',
              example: 'Economists note that much of the remaining pay gap traces directly to the motherhood penalty rather than entry salaries.',
            },
            {
              term: 'glass ceiling',
              pos: 'idiom',
              depth: 'core',
              meaning: 'An unofficial, unspoken barrier limiting advancement into top leadership roles.',
              example: 'Entry-level hiring looks balanced in many firms, yet a stubborn glass ceiling still shows up on executive boards.',
            },
          ],
        },
        {
          theme: 'Broader Norms & Expectations on Everyone',
          jaTheme: '固定観念がすべての人に与える制約',
          items: [
            {
              term: 'rigid expectation',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A narrow cultural script dictating how men or women ought to feel, earn, or behave.',
              example: 'Rigid expectations hurt men too when fathers get quietly judged for leaving work early for a sick child.',
            },
            {
              term: 'workplace culture',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The unspoken norms around overtime, promotion, and availability that reward some lives over others.',
              example: 'Changing workplace culture around endless evening meetings helps both mothers and involved fathers.',
            },
            {
              term: 'uneven',
              pos: 'adj',
              depth: 'core',
              meaning: 'Moving quickly in some professions or cities while lagging sharply in others.',
              example: 'Progress toward gender equality remains visibly uneven across industries, classes, and regions.',
            },
            {
              term: 'freedom of choice',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Having genuine room to choose career ambition, family care, or a blend without quiet penalty.',
              example: 'Real equality means genuine freedom of choice rather than forcing everyone onto one identical life path.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Compared with my grandparents\' generation, progress in [education / law / careers] is unmistakable; the tougher gaps now live inside [everyday norms or care work].',
          note: 'Honors real historical progress while locating where friction persists.',
        },
        {
          frame: 'Equality is not only about opening boardrooms; it also means freeing [both women and men] from [rigid expectations].',
          note: 'Broadens the perspective constructively and invites shared goodwill.',
        },
        {
          frame: 'Laws can guarantee formal fairness on paper, yet daily reality only shifts when [practical policy or cultural habit] catches up.',
          note: 'Draws a crisp contrast between legal rules and lived habits.',
        },
      ],
      distinctions: [
        {
          pair: 'formal equality vs. lived equality',
          difference: 'Formal equality means laws and policies grant identical rights on paper; lived equality looks at whether everyday norms, caregiving burdens, and safety actually let people enjoy those rights freely.',
        },
        {
          pair: 'sameness vs. fairness',
          difference: 'Sameness assumes men and women must want identical careers or split every task 50/50 mechanically; fairness ensures neither gender faces unfair penalties, ceilings, or mockery for the choices they make.',
        },
      ],
    },
    worksheet: {
      archetype: 'Position, Nuance & Counterargument',
      jaArchetype: '立場・ニュアンス・反論の検討',
      steps: [
        {
          id: 'w1',
          label: 'Acknowledge Real Progress First',
          prompt: 'Comparing your generation to your parents\' or grandparents\' generation, what concrete improvements in gender equality have you seen with your own eyes?',
        },
        {
          id: 'w2',
          label: 'Name One Stubborn Gap',
          prompt: 'Where do you still notice quiet imbalance or double standards (unpaid caregiving, top leadership, workplace tone, safety, or men\'s freedom to parent and show vulnerability)?',
        },
        {
          id: 'w3',
          label: 'Consider a Nuanced Complication',
          prompt: 'How do you distinguish genuine unequal barriers from freely chosen differences in what individual men and women want out of life?',
        },
        {
          id: 'w4',
          label: 'One Practical Change That Helps Everyone',
          prompt: 'What single cultural or policy shift (such as shared parental leave, affordable childcare, or saner work hours) would make daily life fairer for both genders?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Two Generations of Change at One Dinner Table',
        text: 'When I compare my grandmother\'s twenties with my younger sister\'s, the progress in gender equality is impossible to miss. My grandmother had to quit her bank job the month she got married because that was simply the rule. Today my sister manages a civil-engineering team, travels for site inspections, and never once had to ask permission to open her own bank account.\n\nEven with those real gains, quieter challenges remain inside daily life. At family holidays, I still notice that the women in the room instinctively clear dishes and track everyone\'s birthdays while the men relax in the living room unless someone asks them directly. At work, young mothers often face subtle doubts about their commitment once a baby arrives. Real equality is not about pretending everyone has to want the same career; it is about making sure both careers and unpaid care work are respected and shared fairly.',
        craftNote: 'Grounds generational change in concrete family contrast (grandmother\'s bank rule vs. sister\'s engineering team, holiday dishes), keeping the voice warm and observant.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Why Shared Caregiving Unlocks the Remaining Gap',
        text: 'Public debates about gender equality often focus on hiring quotas or executive boards, yet much of the remaining divide actually begins around age thirty, right when households start juggling full-time jobs with young children or aging parents. In many fields, entry-level salaries and university graduation rates have become remarkably balanced. Then the motherhood penalty sets in: workplaces quietly reward employees who stay late on short notice, and cultural habits still expect women to absorb the invisible load of sick days and doctor visits.\n\nInterestingly, fixing that bottleneck helps men just as much as women. Rigid expectations still discourage many fathers from taking extended parental leave, leaving them stretched thin as breadwinners and missing precious early years with their kids. Countries and companies that make well-paid parental leave normal for fathers and end the cult of performative late-night office hours narrow pay gaps naturally, without lecturing anyone. Formal legal safeguards opened the front door; fairer caregiving norms finish the work inside the house.',
        craftNote: 'Locates the economic inflection point clearly (age thirty and caregiving norms) and frames shared leave as a win for both mothers and fathers.',
      },
      {
        depth: 'Advanced',
        angle: 'Reflective',
        title: 'Beyond Formal Rules: Listening to Both Sides of the Script',
        text: 'One reason gender equality remains contentious is that progress has been dramatically uneven, creating very different lived realities depending on class, industry, and age. In urban universities and creative offices, women now match or surpass men in degrees and early career footing, leading some observers to assume the old story is finished. Step into elder-care clinics, corporate boardrooms, or conversations among working mothers balancing night shifts and childcare, however, and persistent double standards come right back into focus.\n\nAt the same time, an honest look at gender today also notices where rigid scripts pinch boys and men. Declining educational engagement among young men, loneliness in middle age, and the lingering stigma against men showing grief or choosing caregiving careers are not distractions from equality; they are the other half of the same old bargain that split human traits into "hard" and "soft" halves.\n\nTrue equality looks less like identical statistical spreadsheets in every niche and more like genuine freedom of choice without quiet penalty. A society gets close when a woman can lead assertively without being called harsh, a man can pause his career to care for a newborn without raising eyebrows, and ordinary unpaid care carries dignity rather than invisibility.',
        craftNote: 'Holds genuine complexity with poise: names uneven progress by class, acknowledges pressures facing men and boys without undercutting women\'s barriers, and defines equality around freedom from quiet penalty.',
      },
    ],
  },

  // =========================================================================
  // t11-b: Technology, Ethics & Fairness (4 prompts)
  // =========================================================================

  'c10-004': {
    id: 'c10-004',
    intro: 'We tend to notice flashy new gadgets while overlooking how quietly technology reshapes the invisible texture of daily life: patience, distance, memory, boredom, and privacy. Look closely at what modern tools give us back and what they subtly charge in return.',
    jaIntro: 'テクノロジーの話題では新機能ばかりに注目しがちですが、本当に大きな変化は「待つ時間」「人との距離」「記憶のしかた」「退屈との付き合い方」といった暮らしの静かな手触りに表れます。便利さが与えてくれたものと、引き換えに変わったものを見つめてみましょう。',
    styles: ['Analytical', 'Reflective', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Convenience, Access & Quiet Gains',
          jaTheme: '利便性・アクセス・確かな恩恵',
          items: [
            {
              term: 'bridge distance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Keep families, friends, or collaborators close despite living miles or oceans apart.',
              example: 'Video calls bridge distance effortlessly when grandparents live three time zones away.',
            },
            {
              term: 'frictionless',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Designed to work instantly with almost no waiting, paperwork, or awkward effort.',
              example: 'Frictionless one-tap ordering saves time on groceries yet makes impulse spending dangerously easy.',
            },
            {
              term: 'accessibility',
              pos: 'noun',
              depth: 'core',
              meaning: 'Tools and designs that open reading, travel, or work to people with disabilities or barriers.',
              example: 'Live captions and screen readers quietly transformed everyday accessibility for millions of people.',
            },
            {
              term: 'at one\'s fingertips',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Available immediately with almost zero physical search or delay.',
              example: 'Having transit maps and translation tools at your fingertips turns solo travel far less intimidating.',
            },
            {
              term: 'quietly indispensable',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'So woven into ordinary routines that you barely notice relying on it until it breaks.',
              example: 'Shared family calendars and mobile banking have become quietly indispensable parts of modern life.',
            },
          ],
        },
        {
          theme: 'Hidden Costs on Attention & Rhythm',
          jaTheme: '注意力・時間感覚への見えない代償',
          items: [
            {
              term: 'always-on',
              pos: 'adj',
              depth: 'core',
              meaning: 'Expected to remain reachable and responsive across evenings, weekends, and holidays.',
              example: 'An always-on messaging culture blurs the peaceful boundary between office hours and dinner.',
            },
            {
              term: 'fragmented attention',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Focus broken into tiny pieces by constant pings, tabs, and notifications.',
              example: 'Fragmented attention makes reading twenty unbroken pages feel strangely harder than it used to.',
            },
            {
              term: 'outsource',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Hand over a human skill (like navigation, arithmetic, or memory) to a device.',
              example: 'Once I began to outsource city directions to GPS, I stopped noticing neighborhood landmarks.',
            },
            {
              term: 'erosion of boredom',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The disappearance of quiet idle minutes that once let the mind wander freely.',
              example: 'The erosion of boredom in waiting rooms leaves fewer unhurried pockets for daydreaming.',
            },
            {
              term: 'hidden trade-off',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An unexpected loss that arrives quietly bundled inside a welcome new convenience.',
              example: 'Every helpful tool carries a hidden trade-off that only becomes clear after five years of habit.',
            },
          ],
        },
        {
          theme: 'Agency & Intentional Design',
          jaTheme: '道具との距離感と主体的な使い方',
          items: [
            {
              term: 'tool vs. master',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The difference between steering technology deliberately and letting alerts steer your day.',
              example: 'Turning off non-human notifications helped keep my phone a useful tool rather than an anxious master.',
            },
            {
              term: 'neutral',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Without built-in bias or direction (a claim often challenged about profit-driven apps).',
              example: 'A hammer is fairly neutral, yet an app engineered to maximize screen time is definitely not.',
            },
            {
              term: 'set boundaries',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Create deliberate rules around when and where screens belong in daily life.',
              example: 'Leaving laptops off the kitchen table is a small way to set boundaries without rejecting technology.',
            },
            {
              term: 'double-check',
              pos: 'verb',
              depth: 'core',
              meaning: 'Pause and test whether a convenient habit is genuinely improving your day.',
              example: 'Once a year I double-check which apps actually serve my life and delete the noisy ones.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'We usually celebrate what a new technology saves us from ([old hassle]) before noticing what it quietly takes away ([subtle human habit]).',
          note: 'Frames technological change with philosophical calm rather than hype or panic.',
        },
        {
          frame: 'The question is rarely whether technology is "good" or "bad," but whether [specific design] serves [human agency or distraction].',
          note: 'Elevates the essay past binary pros-and-cons lists.',
        },
        {
          frame: 'For every way modern tools [bridge distance / widen access], they also ask us to guard [attention / stillness / local skill].',
          note: 'Holds real gratitude and real caution in balanced tension.',
        },
      ],
      distinctions: [
        {
          pair: 'efficiency vs. well-being',
          difference: 'Efficiency trims minutes and friction out of a task; well-being often depends on slow, slightly inefficient human moments like lingering over coffee or walking without a shortcut.',
        },
        {
          pair: 'connectivity vs. presence',
          difference: 'Connectivity keeps you instantly reachable by dozens of people across time zones; presence gives your undivided attention to the person or room right in front of you.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Question a Simple Assumption',
          prompt: 'Most people call technology either "pure progress" or "pure distraction." What hidden assumption in both clichés misses how tools actually reshape daily life?',
        },
        {
          id: 'w2',
          label: 'Draw One Sharp Distinction',
          prompt: 'Separate two linked ideas in your own life (such as efficiency vs. well-being, connectivity vs. presence, or useful tool vs. attention trap).',
        },
        {
          id: 'w3',
          label: 'Trace One Unnoticed Consequence',
          prompt: 'Pick one ordinary tool (GPS maps, smartphones, voice notes, online shopping) and trace a surprising secondary effect it quietly had on your memory, patience, or neighborhood.',
        },
        {
          id: 'w4',
          label: 'Your Own Working Philosophy',
          prompt: 'How do you decide which conveniences to welcome gladly and where to keep a little deliberate friction?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Grateful for Video Calls, Careful With Notifications',
        text: 'Technology has reshaped my daily life mostly by making hard practical tasks quieter and easier. Because my parents live in another city, weekly video calls bridge distance in a way old long-distance phone bills never allowed; my mother can hold up her garden tomatoes to the camera while we talk. Digital transit maps, medical portals, and live translation apps also put helpful tools at my fingertips that used to require stressful guesswork.\n\nThe hidden trade-off shows up in my attention. Because the same pocket device holds my alarm clock, bank account, work messages, and news feeds, my evenings easily slip into an always-on hum. Waiting five minutes for a kettle to boil used to be a peaceful pause; now my thumb reaches automatically for a screen. Lately I have learned that enjoying technology does not require letting it run every room. Keeping my phone out of the bedroom lets me keep the genuine gifts while protecting a quiet mind.',
        craftNote: 'Balances genuine appreciation for family connection and practical tools against a relatable habit of pocket distraction.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Why Frictionless Convenience Quietly Reshapes Our Skills',
        text: 'Every technology promises to remove friction, and most of the time we welcome the trade gladly. Nobody misses paper bank ledgers, blurry pay-phone connections, or waiting three weeks for a specialist\'s lab result by mail. For people with visual or hearing impairments, modern accessibility features like instant captions and voice navigation have expanded everyday independence dramatically.\n\nYet watching how tools change habits over ten years reveals a subtler cost: when we outsource small mental and social tasks, the surrounding muscle quietly shrinks. Since relying on turn-by-turn GPS, I notice far fewer street names, bakeries, and shortcuts in my own city; I follow a blue arrow instead of building a mental map. Similarly, one-click shopping and contactless pickup trim errands down to seconds while quietly erasing dozens of casual nods with local clerks and neighbors. Technology is rarely neutral, because every shortcut decides which small human interactions we treat as waste and which ones we protect.',
        craftNote: 'Looks beneath screen-time clichés to examine cognitive and civic side effects (lost mental maps and disappearing casual neighborhood encounters).',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Designing Room for Slowness Inside Fast Tools',
        text: 'Technologists love to repeat that tools are merely neutral instruments, like a carpenter\'s saw that depends wholly on the hand holding it. That proverb made sense for hammers and bicycles; it fits far less cleanly when a tool is updated weekly by thousands of engineers competing for your spare seconds. Modern digital life reshapes us not only through what it helps us accomplish, but through what it subtly makes feel intolerable: waiting in line without stimulation, sitting inside an unanswered question overnight, or being unreachable for an afternoon.\n\nStill, romanticizing an unplugged past feels dishonest. I rely daily on digital infrastructure that keeps hospitals coordinated, lets distant friends share grief in real time, and places free libraries inside small rural pockets. The deeper tension is not technology versus humanity; it is efficiency versus well-being. Efficiency compresses tasks cleanly, yet a meaningful life requires pockets that resist compression: lingering over dinner, wandering a new neighborhood without optimizing the route, letting boredom wander until an original thought surfaces.\n\nLiving well alongside fast tools means choosing deliberate friction where it counts. I welcome software that clears away tedious paperwork, while guarding a few stubbornly analog rituals (paper books, silent walks, phone-free meals) so speed stays my servant rather than setting the pace of my whole mind.',
        craftNote: 'Challenges the "neutral tool" cliché thoughtfully, contrasting efficiency against well-being and articulating a mature philosophy of deliberate friction.',
      },
    ],
  },

  'x10-004': {
    id: 'x10-004',
    intro: 'When software can generate a clean poem, illustration, or melody in five seconds, the old assumption that polished output automatically proves human struggle falls away. Ask yourself what you actually care about when you read a book, view a sketch, or hear a song: the finished artifact alone, or the living mind behind it.',
    jaIntro: '文章や絵、音楽を数秒で整えてしまう生成AIが身近になった今、「完成品の美しさ」だけでは測れない人間表現の価値が問い直されています。手仕事や不完全さ、誰かが責任を持って語った言葉には、どんな意味が残るのかを考えてみましょう。',
    styles: ['Philosophical', 'Analytical', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Authorship, Stakes & Human Presence',
          jaTheme: '書き手の責任・実体験・人間としての存在',
          items: [
            {
              term: 'lived experience',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Direct personal history, grief, joy, and risk that an actual mortal person has walked through.',
              example: 'A memoir moves us because a real human being paid for those sentences with lived experience.',
            },
            {
              term: 'accountability',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Standing behind your own words, claims, and judgments with your real name and conscience.',
              example: 'Authorship carries accountability: a person can apologize, reconsider, or mean a promise.',
            },
            {
              term: 'skin in the game',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Having real personal risk, pride, or vulnerability tied to what you create or say.',
              example: 'Art lands differently when you know the artist had emotional skin in the game.',
            },
            {
              term: 'intentionality',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The deliberate human choice to place one word, pause, or brushstroke here rather than elsewhere.',
              example: 'Readers respond to intentionality, asking why a writer chose this exact odd detail.',
            },
            {
              term: 'voice',
              pos: 'noun',
              depth: 'core',
              meaning: 'The unmistakable rhythm, humor, bias, and tenderness of one specific human temperament.',
              example: 'Automated prose can sound fluent yet oddly weightless because it borrows averages instead of owning a voice.',
            },
          ],
        },
        {
          theme: 'Craft, Effort & Productive Imperfection',
          jaTheme: '手仕事の過程・試行錯誤・不完全さの意味',
          items: [
            {
              term: 'process over product',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Valuing how making something transforms the maker, not solely the final exported file.',
              example: 'Writing a difficult letter teaches you what you actually think; outsourcing it skips process over product.',
            },
            {
              term: 'productive struggle',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The messy drafting, crossing out, and rethinking through which genuine clarity is earned.',
              example: 'Cutting productive struggle out of learning leaves fluent pages beside an unchanged mind.',
            },
            {
              term: 'handcrafted',
              pos: 'adj',
              depth: 'core',
              meaning: 'Shaped patiently by human hands, carrying small traces of personality and care.',
              example: 'Even in a world of flawless factory bowls, people still treasure a slightly uneven handcrafted cup.',
            },
            {
              term: 'imperfection',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small quirk, wobble, or raw seam that signals real human vulnerability rather than sterile polish.',
              example: 'A singer\'s slight crack on a high note is the exact imperfection that proves someone is really feeling it.',
            },
            {
              term: 'smooth average',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Polished, predictable style generated by blending millions of prior examples into a safe middle.',
              example: 'Generative text often slides toward a smooth average that rarely surprises or risks offending.',
            },
          ],
        },
        {
          theme: 'Historical Parallels & Practical Coexistence',
          jaTheme: '歴史的な先例とAI時代の共存',
          items: [
            {
              term: 'photography vs. painting',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A classic parallel showing how an automated realism tool pushed human art toward new meaning rather than killing it.',
              example: 'Just as photography freed painting from strict portraiture, AI may clarify what human writing is really for.',
            },
            {
              term: 'human chess',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An example of a skill where computers surpass humans yet audiences still care deeply about human contests.',
              example: 'Computers beat grandmasters decades ago, yet millions still watch human chess for nerves, courage, and error.',
            },
            {
              term: 'shortcut',
              pos: 'noun',
              depth: 'core',
              meaning: 'A fast workaround that saves labor on routine chores yet can hollow out meaningful work.',
              example: 'Using software as a shortcut for routine formatting feels sensible; using it for a condolence note feels hollow.',
            },
            {
              term: 'meaning-making',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The human act of wrestling raw experience into shape so another person can feel less alone.',
              example: 'Ultimately, writing is less about filling pages than about shared human meaning-making.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When a machine can imitate polish in seconds, we discover that polish was never [the sole reason art mattered].',
          note: 'Opens with an arresting philosophical reframing of the prompt.',
        },
        {
          frame: 'Just as [photography / chess engines / factory furniture] never erased human [painting / chess / pottery], AI exposes the difference between [output and authorship].',
          note: 'Grounds abstract speculation in calm historical precedent.',
        },
        {
          frame: 'If I let software draft [routine task], I lose little; if I let it write [personal or reflective work], I rob myself of [thinking / connection].',
          note: 'Draws a crisp, practical boundary between utility and craft.',
        },
      ],
      distinctions: [
        {
          pair: 'fluency vs. voice',
          difference: 'Fluency means smooth grammar, tidy structure, and zero awkward phrasing; voice carries a living person\'s timing, odd obsessions, restraint, and willingness to stand behind an honest claim.',
        },
        {
          pair: 'generating vs. creating',
          difference: 'Generating predicts plausible patterns rapidly from past data; creating involves choosing, risking, revising, and caring about what a work says to another mortal human being.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Test Your Own Instinct',
          prompt: 'Suppose a poem or condolence letter moves you deeply, and then you learn a prompt generated it in three seconds. Does your feeling change - and why?',
        },
        {
          id: 'w2',
          label: 'Separate Output From Meaning',
          prompt: 'What does a human writer, musician, or painter bring that even technically flawless software lacks (lived stakes, accountability, productive struggle, deliberate imperfection)?',
        },
        {
          id: 'w3',
          label: 'Use One Historical Parallel',
          prompt: 'How do earlier shifts (photography and painting, chess engines and grandmasters, factory dishes and studio ceramics) help predict what endures in human craft?',
        },
        {
          id: 'w4',
          label: 'Draw Your Practical Line',
          prompt: 'Where do you welcome AI as a helpful assistant, and where do you insist on messy human authorship?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Why I Would Never Outsource a Birthday Card',
        text: 'Generative AI can already produce tidy emails, bright illustrations, and pleasant background melodies in a few seconds. For routine chores like organizing messy meeting notes, that kind of speed can be genuinely useful. Yet the moment you look at art or personal writing, polish turns out not to be the real point.\n\nImagine receiving a heartfelt birthday letter from a close friend and finding out later that a chatbot wrote every warm line while they brushed their teeth. Even if the grammar was flawless, the warmth would vanish immediately. What makes human words matter is knowing someone sat down, thought of you, struggled slightly to say what they meant, and put their own time and honesty onto the page. Just as people still treasure a slightly crooked handcrafted mug beside cheap factory cups, human effort remains valuable because it is proof that a real person cared.',
        craftNote: 'Uses an unmistakable everyday test (the AI-written birthday card) to explain why human care and time are intrinsic to meaning, not mere production costs.',
      },
      {
        depth: 'Developing',
        angle: 'Wry & Observational',
        title: 'Why Millions Still Watch Humans Play Chess',
        text: 'Whenever people predict that fluent AI will render human writing or music obsolete, I think of chess. Ordinary laptop software has been able to crush the strongest human grandmaster for more than twenty years. Yet nobody buys stadium tickets to watch two supercomputers calculate silently against each other. Instead, human chess viewership has actually grown, because fans want to watch real minds sweat under clock pressure, take brave risks, miss a winning move by a hair, and recover from heartbreak.\n\nCreative craft operates on the exact same human wiring. When we read an essay or listen to a raw guitar recording, we are not merely downloading pleasant text or sound waves; we are meeting another mortal mind with skin in the game. Software excels at producing a smooth average, yet an average never stayed awake at three in the morning regretting a bad decision or fell awkwardly in love on a commuter train. Imperfection is not a defect waiting for an upgrade; it is the fingerprint that confirms someone alive is on the other end of the line.',
        craftNote: 'Uses the concrete chess-engine parallel with light wit to show that audiences value human risk, nerve, and lived stakes far beyond flawless execution.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Writing as Thinking, Not Printing',
        text: 'The deepest confusion in debates about AI authorship comes from treating writing, drawing, and composing purely as delivery mechanisms for finished files. If an essay were merely a parcel of information shipped from point A to point B, letting a fast engine assemble it would look like pure efficiency. Yet anyone who has wrestled with a stubborn paragraph knows that writing is not recording finished thoughts; writing is the painful, clarifying process by which half-formed intuitions become real thoughts in the first place.\n\nWhen we skip that productive struggle, we do not just change how texts get produced; we subtly hollow out the person who stopped thinking through friction. Authorship also carries moral accountability that statistical prediction cannot mimic. When a journalist signs an investigation, or a novelist risks an unpopular truth, a living person puts their reputation, conscience, and fallible memory on the table. A model can mimic remorse or tenderness syntactically, yet it has nothing to lose, nothing to remember, and no finite life giving urgency to its choices.\n\nIronically, fluent AI may do human craft a quiet favor, much as photography once liberated painting from merely copying royal portraits. Stripped of the routine burden of producing generic boilerplate, human creators are invited back to the only ground machines cannot inhabit: honest witness, stubborn curiosity, and the unhurried courage to mean what we say.',
        craftNote: 'Moves beyond nostalgia to articulate two foundational philosophical pillars of authorship: writing as cognitive formation and authorship as moral accountability.',
      },
    ],
  },

  'x10-005': {
    id: 'x10-005',
    intro: 'Easy moral choices pit clear right against obvious wrong. Real adult ethics mostly happen in the gray areas where two genuine virtues collide: sparing a friend\'s feelings versus telling the truth, staying loyal to a colleague versus protecting fairness, or saving money versus buying responsibly. Choose one realistic collision and walk honestly through how you weigh it.',
    jaIntro: '「明らかな善と悪」を選ぶ場面より、実際の暮らしで私たちを悩ませるのは「ふたつの正しさ」がぶつかる瞬間です。優しさと率直さ、仲間への忠誠と公平さ、暮らしの余裕と環境配慮など、日常のグレーゾーンをひとつ選び、自分なりの向き合い方を考えてみましょう。',
    styles: ['Philosophical', 'Reflective', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Competing Values & Tension',
          jaTheme: 'ぶつかり合う価値と葛藤',
          items: [
            {
              term: 'gray area',
              pos: 'noun',
              depth: 'core',
              meaning: 'A realistic situation with no spotless answer because legitimate principles pull opposite ways.',
              example: 'Editing a close friend\'s struggling business pitch sits squarely in an uncomfortable gray area.',
            },
            {
              term: 'at odds with',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Pulling in direct conflict against another genuine belief or duty.',
              example: 'My loyalty to a struggling coworker felt sharply at odds with fairness toward the rest of the team.',
            },
            {
              term: 'lesser harm',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The choice that minimizes real damage when every available option carries some cost.',
              example: 'In family caregiving, mature decisions often aim for the lesser harm rather than impossible perfection.',
            },
            {
              term: 'white lie',
              pos: 'noun',
              depth: 'core',
              meaning: 'A small, polite untruth told to spare awkwardness or protect someone\'s feelings.',
              example: 'A harmless white lie about a slightly burnt casserole differs sharply from hiding a major betrayal.',
            },
            {
              term: 'double bind',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A trap in which whichever action you choose disappoints one important responsibility.',
              example: 'Reporting an exhausted coworker\'s error puts a decent manager in a classic double bind.',
            },
          ],
        },
        {
          theme: 'Weighing Context & Consequences',
          jaTheme: '文脈・影響・動機の吟味',
          items: [
            {
              term: 'weigh against',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Compare two competing considerations carefully to decide which carries greater moral weight here.',
              example: 'I try to weigh blunt honesty against whether the other person can actually change the thing right now.',
            },
            {
              term: 'self-serving',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Disguising personal comfort or cowardice as a noble moral principle.',
              example: 'I have to check whether my "kindness" is genuine care or just a self-serving wish to avoid awkwardness.',
            },
            {
              term: 'proportional',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Matched sensibly to the real scale and stakes of a situation.',
              example: 'Ethical judgment gets clearer when our honesty is proportional to what is genuinely at stake.',
            },
            {
              term: 'rule of thumb',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A practical guiding principle drawn from experience rather than an inflexible mathematical law.',
              example: 'My rule of thumb on honesty is simple: speak up early when silence will cost the person more later.',
            },
            {
              term: 'draw a line',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Mark the exact point where compromise stops being kindness and turns into harm.',
              example: 'Everyone accepts small everyday compromises, yet integrity requires knowing where you draw a line.',
            },
          ],
        },
        {
          theme: 'Humility & Living With Imperfect Choices',
          jaTheme: '誠実さと不完全さを引き受ける姿勢',
          items: [
            {
              term: 'moral perfectionism',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The unrealistic belief that a decent person can walk through daily life with zero compromise.',
              example: 'Moral perfectionism over grocery shopping often ends in either quiet hypocrisy or total burnout.',
            },
            {
              term: 'good faith',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Acting with honest intention, humility, and willingness to own consequences if you misjudge.',
              example: 'Even when two friends disagree on a gray area, you can usually tell when someone acted in good faith.',
            },
            {
              term: 'sit with discomfort',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Accept the mild uneasiness of an imperfect choice instead of rationalizing it away.',
              example: 'Sitting with mild discomfort keeps us honest about trade-offs instead of pretending they vanished.',
            },
            {
              term: 'tact',
              pos: 'noun',
              depth: 'core',
              meaning: 'Sensitivity in timing and phrasing so a hard truth helps rather than humiliates.',
              example: 'Tact bridges honesty and kindness far better than either flattery or bluntness alone.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'When [value A] collides with [value B], my rule of thumb is to ask [practical diagnostic question].',
          note: 'Turns an abstract dilemma into clear, livable personal ethics.',
        },
        {
          frame: 'The hardest part is checking my own motive: am I choosing [value A] out of genuine care, or simply to avoid [personal discomfort]?',
          note: 'Adds rare psychological honesty to ethical writing.',
        },
        {
          frame: 'There is no spotless exit from this double bind, yet [specific approach] feels like the most honest lesser harm.',
          note: 'Acknowledges moral ambiguity cleanly without slipping into "anything goes" relativism.',
        },
      ],
      distinctions: [
        {
          pair: 'tact vs. dishonesty',
          difference: 'Tact chooses gentle timing, private rooms, and constructive phrasing so a real truth can be heard; dishonesty hides facts a person actually needs in order to protect your own comfort.',
        },
        {
          pair: 'compromise vs. hypocrisy',
          difference: 'Compromise openly admits real constraints (budget, time, competing duties) and tries to act as fairly as possible inside them; hypocrisy pretends to follow spotless rules while quietly breaking them in private.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Name the Exact Collision',
          prompt: 'Which two genuine values are colliding in your chosen scenario (kindness vs. honesty, loyalty vs. fairness, budget/convenience vs. sustainability, privacy vs. safety)?',
        },
        {
          id: 'w2',
          label: 'Anchor It in One Realistic Scene',
          prompt: 'Describe a specific everyday moment where this tension actually happens (a friend\'s shaky business idea, a struggling teammate, an affordable fast-delivery order during an exhausting week).',
        },
        {
          id: 'w3',
          label: 'Test Both Extremes',
          prompt: 'What goes wrong if you obey Value A blindly with zero regard for Value B - and what goes wrong in the opposite extreme?',
        },
        {
          id: 'w4',
          label: 'State Your Working Rule of Thumb',
          prompt: 'What honest question or boundary guides how you navigate this gray area in real life?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'When Kindness and Honesty Pull Against Each Other',
        text: 'One everyday ethical gray area I face regularly is choosing between kindness and blunt honesty when a friend asks for my opinion. If a coworker wears a new jacket they clearly love and asks how it looks, a small white lie costs nobody anything and keeps their day bright. Telling harsh truths simply to feel "brutally honest" is often just rudeness wearing a virtue badge.\n\nYet total avoidance causes real harm when the stakes rise. Last year a close friend asked me to read his resume before a big career switch, and the layout was confusing and full of typos. Saying "It looks awesome!" would have felt easier in the moment, yet my silence would have hurt his real chances. My rule of thumb now is simple: if a flaw cannot be fixed in five minutes and hurts nobody, kindness comes first; if honesty can genuinely protect someone I care about, I speak up gently and privately.',
        craftNote: 'Establishes a crystal-clear, humane rule of thumb rooted in two believable contrast moments (a new jacket vs. a job-application resume).',
      },
      {
        depth: 'Developing',
        angle: 'Candid & Grounded',
        title: 'Living Honestly Between Convenience and Sustainability',
        text: 'Almost every conscientious adult lives inside a daily gray area between environmental care and ordinary exhaustion. I care deeply about reducing plastic waste, supporting neighborhood grocers, and avoiding wasteful overnight shipping. Yet when I get home from a ten-hour shift with a cold and an empty refrigerator, clicking a cheap bulk delivery or grabbing pre-cut soup vegetables wrapped in plastic suddenly feels like survival rather than greed.\n\nFor a while, moral perfectionism pushed me into unhelpful cycles of guilt and excuse-making. What helped was trading all-or-nothing purity for a more proportional approach. I focus my energy on the bigger structural choices that repeat quietly all year (living near transit, eating less beef, repairing shoes, buying secondhand furniture) while forgiving myself for occasional imperfect Tuesday nights. Sitting with mild discomfort instead of pretending my habits are spotless keeps me honest without turning ethics into a luxury reserved for people with endless spare time.',
        craftNote: 'Treats everyday consumer ethics with candid self-awareness, replacing guilt-driven perfectionism with proportional, sustainable priorities.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Loyalty Versus Fairness Inside an Ordinary Workplace',
        text: 'Philosophical dilemmas in classrooms usually feature runaway trolleys; real moral knots usually arrive inside an ordinary conference room. A few years ago I found myself in a quiet double bind between loyalty to a generous colleague who had mentored me during my first year and fairness toward the newer team members quietly covering for his missed deadlines.\n\nBoth virtues were genuine, which is precisely what made the choice uncomfortable. Loyalty is not a minor tribal flaw; without mutual patience during personal rough patches, workplaces turn cold and mercenary. Yet loyalty turns corrosive the moment its real bill gets silently passed to junior coworkers who lack the status to complain. What complicated the decision further was checking my own motive: was I hesitating out of true compassion for my mentor, or out of a self-serving desire to stay liked and dodge an awkward conversation?\n\nIn the end, navigating the gray area meant refusing the false binary between silent cover-up and public betrayal. I spoke privately with my mentor first, candidly naming the exact strain on the younger staff and offering to help him ask management for temporary workload relief before the problem escalated. The conversation was stiff for a week, and neither of us left feeling triumphant. Still, real ethics rarely feel tidy; acting in good faith usually means absorbing your share of the awkwardness rather than outsourcing the harm.',
        craftNote: 'Elevates a relatable workplace knot into mature ethical inquiry: checks self-serving motives, avoids false binaries, and lands on a crisp closing principle.',
      },
    ],
  },

  'x10-006': {
    id: 'x10-006',
    intro: 'How we explain success shapes far more than personal pride: it quietly decides how generously a society funds schools, taxes windfalls, rewards initiative, and treats people who stumble. Weigh the tangled mix of effort, talent, luck, and birth circumstance, and trace what civic attitude ought to follow.',
    jaIntro: '成功の背景に「努力と選択」をどれだけ見て、「運や環境」をどれだけ見るかは、個人の謙虚さだけでなく、社会のセーフティネットや税制、挑戦への評価にも直結します。努力と運の比率、そしてそれが社会設計に与える意味を深く考えてみましょう。',
    styles: ['Philosophical', 'Analytical', 'Persuasive'],
    lexicon: {
      groups: [
        {
          theme: 'Luck, Starting Lines & Circumstance',
          jaTheme: '運・出発点・選べない環境',
          items: [
            {
              term: 'birth lottery',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The unchosen accidents of birthplace, family health, stability, and historical era you are born into.',
              example: 'Even before a child turns five, the birth lottery shapes safe water, vocabulary exposure, and schooling.',
            },
            {
              term: 'tailwind',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An invisible advantage (good timing, mentors, stability) that pushes you forward without your always feeling it.',
              example: 'Psychologists note that people feel headwinds vividly while rarely noticing their own tailwinds.',
            },
            {
              term: 'headwind',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An outside obstacle (illness, recession, local poverty) that forces you to work twice as hard for the same ground.',
              example: 'Graduating into a severe recession creates a ten-year career headwind unrelated to personal laziness.',
            },
            {
              term: 'level playing field',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Fair conditions where every person starts with comparable basic opportunity to test their effort.',
              example: 'Public libraries, clinics, and strong schools move a society closer to a level playing field.',
            },
            {
              term: 'self-made',
              pos: 'adj',
              depth: 'core',
              meaning: 'Described as achieving success solely through personal grit without inherited wealth or help.',
              example: 'Even famously self-made founders depended on public highways, courts, and dedicated teachers.',
            },
          ],
        },
        {
          theme: 'Effort, Agency & Accountability',
          jaTheme: '努力・主体性・個人の責任',
          items: [
            {
              term: 'agency',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A person\'s real capacity to make deliberate choices, build discipline, and steer their path.',
              example: 'Acknowledging luck should never erase human agency or make hard work feel pointless.',
            },
            {
              term: 'grit',
              pos: 'noun',
              depth: 'core',
              meaning: 'Steady determination and persistence through setbacks, boredom, and slow progress.',
              example: 'Opportunity opens a door, yet grit and daily preparation decide whether you can walk through it.',
            },
            {
              term: 'meritocracy',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A system claiming to reward ability and effort alone, often criticized when it overlooks inherited privilege.',
              example: 'Pure meritocracy sounds fair in theory, yet it can turn cruel when winners forget how much help they received.',
            },
            {
              term: 'earn one\'s keep',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Contribute honest work and effort fairly to your household or community.',
              example: 'Most people want a society that rewards those who earn their keep while catching those hit by sudden misfortune.',
            },
            {
              term: 'initiative',
              pos: 'noun',
              depth: 'core',
              meaning: 'The willingness to take practical risks, solve problems, and step forward without waiting to be told.',
              example: 'Healthy economies still need real rewards for initiative, craft, and bold problem-solving.',
            },
          ],
        },
        {
          theme: 'Civic Humility & Social Design',
          jaTheme: '謙虚さ・連帯・公正な社会のかたち',
          items: [
            {
              term: 'survivorship bias',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Listening only to visible winners while forgetting equally hardworking people whose timing failed.',
              example: 'Self-made memoirs often suffer from survivorship bias, omitting the ten smart competitors who missed one break.',
            },
            {
              term: 'second chance',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Fair institutional space to recover from bankruptcy, illness, or youthful error without permanent ruin.',
              example: 'Recognizing the role of luck makes a society far more willing to build dignified second chances.',
            },
            {
              term: 'cushion',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Soften the financial or personal shock of misfortune so one setback does not cause permanent ruin.',
              example: 'Reliable healthcare and retraining programs cushion families against sudden layoffs.',
            },
            {
              term: 'quiet gratitude',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Humble awareness of the teachers, public roads, timing, and health that helped your effort pay off.',
              example: 'Holding effort and luck together replaces arrogance among winners with quiet gratitude.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Effort and luck are not separate percentages sitting in neat jars; they multiply each other so that [how they interact].',
          note: 'Moves beyond simplistic "50% luck, 50% hard work" splits into sharper insight.',
        },
        {
          frame: 'When a society believes success is 100% earned, winners grow [arrogant/indifferent] and strugglers get treated with [shame]; yet believing effort counts for nothing creates [fatalism].',
          note: 'Shows why BOTH extremes harm human flourishing.',
        },
        {
          frame: 'The wisest civic rule is simple: treat your own successes with humility about luck, and still treat your own choices with [personal responsibility].',
          note: 'Offers a classic, memorable asymmetry for personal and civic ethics.',
        },
      ],
      distinctions: [
        {
          pair: 'fairness vs. equality',
          difference: 'Equality of outcome makes everyone end up with identical results regardless of effort; fairness ensures transparent rules, genuine baseline opportunity, and humane support when bad luck strikes.',
        },
        {
          pair: 'luck vs. privilege',
          difference: 'Luck includes unpredictable breaks or blows that can hit anyone (meeting a great mentor, sudden illness, market timing); privilege refers to durable, inherited structural advantages tied to wealth, family connections, or social standing.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Untangle Effort and Circumstance',
          prompt: 'Think of one real success you or someone close to you achieved: what part came unmistakably from grit and choice, and what quiet tailwinds (health, mentors, timing, birthplace) helped that effort pay off?',
        },
        {
          id: 'w2',
          label: 'Test Both Extremes',
          prompt: 'What happens to a society that credits 100% of outcomes to individual merit - and what happens to one that credits 100% to luck and circumstance?',
        },
        {
          id: 'w3',
          label: 'Trace the Civic Consequence',
          prompt: 'How should your belief about luck and effort shape real policies (schools, healthcare, progressive taxes, bankruptcy second chances, or rewards for innovation)?',
        },
        {
          id: 'w4',
          label: 'Your Own Tentative Principle',
          prompt: 'In one clear sentence, how should a fair society honor winners without arrogance and support strugglers without erasing agency?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Hard Work Matters Most When the Road Is Open',
        text: 'I believe success is almost always a mix of effort and luck, and neither side tells the whole story alone. My older brother worked grueling sixty-hour weeks to build a small neighborhood bakery, waking up at four in the morning for five straight years. Nobody handed him that business, and pretending his grit did not matter would be insulting.\n\nAt the same time, he is the first to mention his quiet tailwinds: he inherited good health, found an honest landlord who gave him a fair lease during a slow winter, and grew up in a country with reliable electricity and public schools. If a sudden medical crisis had hit him in year one, the exact same hard work could have ended in bankruptcy. Because of that, I think society should gladly let hardworking people enjoy their rewards while keeping strong schools, healthcare, and dignified second chances for anyone struck by bad luck.',
        craftNote: 'Uses one concrete family story (a neighborhood bakery) to show effort and tailwinds cooperating rather than canceling each other out.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Why Both Fatalism and Arrogant Meritocracy Fail',
        text: 'When people debate luck versus effort, they often fall into one of two unhelpful ditches. On one side sits harsh meritocracy: the smug belief that winners earned every penny purely through virtue and strugglers must simply have lacked discipline. That myth ignores survivorship bias, family wealth, and the sheer birth lottery of growing up near good schools and stable jobs. It breeds cold winners and humiliated strugglers.\n\nOn the other side sits fatalism: insisting that circumstance decides everything and personal agency barely counts. That view quietly harms the very people it hopes to defend, because telling young adults their choices make zero difference drains courage, craft, and accountability out of daily life. A fairer society holds both realities steady. It rewards genuine initiative, skill, and risk-taking so people have real incentive to build useful things, while asking fortunate winners to contribute generously toward public education, job retraining, and a steady dignity floor so one bad break never turns permanent.',
        craftNote: 'Critiques both harsh meritocracy and passive fatalism symmetrically, arriving at a constructive policy synthesis.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'The Healthy Asymmetry of Humility and Responsibility',
        text: 'Asking what percentage of success comes from effort versus luck is a little like asking whether the area of a rectangle comes more from its height or its width. Even the capacity for disciplined effort itself leans partly on unchosen soil: stable childhood sleep, a teacher who noticed you at age eleven, and the sheer fortune of being born in a peaceful decade where your particular temperament happens to be valued by the economy. Drop a brilliant software engineer into an eighteenth-century farming village, and their specific gift barely registers.\n\nYet recognizing how deeply luck runs through every resume does not flatten moral responsibility. Perhaps the wisest civic posture is a deliberate asymmetry. Looking backward at our own good fortune, we ought to emphasize luck and tailwinds, cultivating quiet gratitude rather than moral superiority. Looking forward at our own choices, we ought to emphasize agency, acting as though effort, honesty, and daily preparation genuinely steer what comes next.\n\nTranslated into public life, that mindset softens the crueler edges of competition without dulling ambition. It encourages a society that honors real achievement generously, taxes extraordinary windfalls without resentment, and treats people who stumble not as moral failures, but as neighbors who met a sharper headwind on a road none of us built alone.',
        craftNote: 'Introduces a striking mathematical image (height and width of a rectangle) and an elegant ethical asymmetry (luck looking backward, agency looking forward).',
      },
    ],
  },

  // =========================================================================
  // t11-c: Big Philosophical Questions (3 prompts)
  // =========================================================================

  'x10-001': {
    id: 'x10-001',
    intro: 'With hindsight, every risky choice that worked looks "brilliant" and every sensible choice that met bad luck looks "foolish." Separate the quality of a decision from the luck of its outcome, and ask when waiting for more certainty stops being prudence and quietly becomes its own decision.',
    jaIntro: '結果が出たあとから振り返れば、うまくいった選択は「賢明」、運悪く失敗した選択は「愚か」に見えてしまいます。結果の運・不運と意思決定そのものの質を切り分け、「確信を待ち続けること」自体が大きなコストになる瞬間を考えてみましょう。',
    styles: ['Philosophical', 'Analytical', 'Reflective'],
    lexicon: {
      groups: [
        {
          theme: 'Process vs. Outcome',
          jaTheme: '判断の質と結果の運を切り分ける',
          items: [
            {
              term: 'resulting',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The cognitive error of judging a decision\'s wisdom purely by whether it happened to turn out well.',
              example: 'Poker players warn against resulting: a reckless bet that wins by luck is still a bad bet.',
            },
            {
              term: 'hindsight',
              pos: 'noun',
              depth: 'core',
              meaning: 'Clear understanding available only after events have already unfolded.',
              example: 'In hindsight the housing crash looked obvious, yet in the moment honest experts disagreed.',
            },
            {
              term: 'sound process',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Gathering honest facts, testing blind spots, and weighing risks carefully before choosing.',
              example: 'You cannot guarantee the weather, yet you can judge a choice by whether it followed a sound process.',
            },
            {
              term: 'irreversible',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unable to be undone once chosen, calling for deeper caution before acting.',
              example: 'Moving quickly works on reversible tests, while irreversible vows deserve unhurried counsel.',
            },
            {
              term: 'hedge one\'s bets',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Protect yourself against uncertainty by avoiding risking everything on one fragile outcome.',
              example: 'Keeping six months of savings lets you hedge your bets before leaving a steady job.',
            },
          ],
        },
        {
          theme: 'The Hidden Price of Waiting',
          jaTheme: '決断を先送りするコスト',
          items: [
            {
              term: 'analysis paralysis',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Freezing in endless research and overthinking until opportunity slips past.',
              example: 'Six months of spreadsheets turned careful planning into classic analysis paralysis.',
            },
            {
              term: 'opportunity cost',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The real seasons, skills, or options quietly lost while you delay or choose something else.',
              example: 'Waiting three years for the "perfect" moment to move abroad carries a silent opportunity cost.',
            },
            {
              term: 'hold off on',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Delay taking action intentionally until better information or timing arrives.',
              example: 'Sometimes it is wise to hold off on signing a lease, yet delaying forever carries its own cost.',
            },
            {
              term: 'default choice',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The unspoken outcome you accept automatically whenever you refuse to decide actively.',
              example: 'Delaying a tough career conversation feels neutral, yet staying put is still a default choice.',
            },
            {
              term: 'diminishing returns',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The point where gathering extra data adds anxiety and delay without meaningfully improving accuracy.',
              example: 'After reading twenty apartment reviews, checking fifty more hits sharp diminishing returns.',
            },
          ],
        },
        {
          theme: 'Courage, Humility & Regret',
          jaTheme: '不確実さを受け止める知恵と覚悟',
          items: [
            {
              term: 'calculated risk',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A deliberate step taken with eyes open to both the upside and the worst realistic downside.',
              example: 'Leaving a safe department to test a new team was a calculated risk with six months of savings behind it.',
            },
            {
              term: 'downside',
              pos: 'noun',
              depth: 'core',
              meaning: 'The realistic worst-case loss if a decision goes sideways.',
              example: 'Checking whether you can survive the downside makes uncertainty far less paralyzing.',
            },
            {
              term: 'second-guess',
              pos: 'verb',
              depth: 'core',
              meaning: 'Repeatedly criticize your own past choice unfairly once new luck appears.',
              example: 'Keeping a brief decision journal stopped me from second-guessing sensible choices after bad weather.',
            },
            {
              term: 'course-correct',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Adjust direction calmly once action produces real-world feedback you could never guess from a desk.',
              example: 'Often the smartest path is starting modestly and trusting your ability to course-correct.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'A wise decision is not one guaranteed to succeed, but one that [sound-process standard] given what could reasonably be known at the time.',
          note: 'Draws the classic philosophical line between decision quality and outcome luck.',
        },
        {
          frame: 'Waiting for certainty stops being prudence and turns into costly avoidance the moment [specific threshold].',
          note: 'Directly answers the second half of the prompt with analytical sharpness.',
        },
        {
          frame: 'Before delaying another month, I ask whether this choice is [reversible] and whether I can live honestly with [the realistic downside].',
          note: 'Offers a memorable, grounded practical test.',
        },
      ],
      distinctions: [
        {
          pair: 'prudence vs. paralysis',
          difference: 'Prudence pauses intentionally to gather decisive missing facts or protect against catastrophic harm; paralysis keeps stalling long after extra information stops changing the odds, mainly to escape the fear of regret.',
        },
        {
          pair: 'recklessness vs. acting under uncertainty',
          difference: 'Recklessness ignores foreseeable dangers and hopes for miracles; acting under uncertainty faces incomplete facts honestly, caps the worst downside, and steps forward ready to course-correct.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Question the Hindsight Trap',
          prompt: 'Think of one sensible choice that met bad luck, or one foolish choice that worked out by sheer accident. What proves that outcome alone cannot measure wisdom?',
        },
        {
          id: 'w2',
          label: 'Define Your Test for a Wise Choice',
          prompt: 'If you cannot see the future, what two or three criteria make a decision genuinely wise in the moment (values alignment, downside protection, honest advice, reversibility)?',
        },
        {
          id: 'w3',
          label: 'Spot When Waiting Costs More Than Acting',
          prompt: 'When does gathering "just a little more information" stop helping and start draining years, courage, or opportunity?',
        },
        {
          id: 'w4',
          label: 'Your Working Compass',
          prompt: 'How do you forgive yourself and course-correct when a careful, good-faith decision still turns out poorly?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Judging the Map, Not Just the Weather',
        text: 'It is tempting to call any choice smart if it ends happily and foolish if it fails, yet real life is rarely that neat. Suppose you check the forecast, pack a raincoat, and drive safely, and still get hit by an unexpected hailstorm. That does not mean your preparation was foolish; it only means you cannot control the sky. To me, a decision is wise when you gather honest facts, ask someone you trust for a second opinion, and choose in line with your real values.\n\nWaiting for total certainty becomes costly when it quietly turns into fear. Several years ago, I delayed applying for a language program overseas for two whole winters because I kept waiting to feel 100% ready. Eventually I realized that not deciding was still a default choice: it kept me standing in the exact same spot while the window slowly closed. Once I checked that the downside was survivable, stepping forward taught me far more in one month than two years of worrying ever did.',
        craftNote: 'Uses a clear, relatable weather analogy and a concrete personal memory (delaying an overseas program) to show how hesitation becomes its own choice.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Separating Reversible Experiments From Permanent Bets',
        text: 'Game players have a sharp word for judging choices solely by their outcomes: resulting. If someone runs a red light and reaches the airport two minutes early, hindsight makes them feel clever, even though the choice was objectively reckless. Conversely, a thoughtful job change or small business can follow a completely sound process and still stumble because a sudden recession arrives six months later. Measuring wisdom requires evaluating the quality of reasoning before the cards flip: did I check my blind spots, protect against ruin, and act on the best available evidence?\n\nKnowing when to stop waiting gets far easier once you separate reversible choices from irreversible ones. Buying a house, marrying, or undergoing major surgery warrants slow caution because reversing course is painful. Yet most everyday crossroads (switching apartments, testing a new class, pitching a project) are reversible experiments. Waiting for total certainty on a reversible choice hits rapid diminishing returns and traps us in analysis paralysis. In uncertain terrain, modest action often generates the very information you can never uncover from a desk.',
        craftNote: 'Introduces crisp analytical tools (resulting, reversible vs. irreversible choices, diminishing returns) in brisk, accessible General American prose.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'The Illusion That Standing Still Is Safe',
        text: 'Our hesitation under uncertainty rests on a subtle emotional bias: we imagine that acting creates risk while waiting preserves safety. In truth, time never pauses while we deliberate. Staying in an unfulfilling job, postponing a candid conversation with an aging parent, or deferring a creative risk for five cautious years is not neutral; it is an active bet placed quietly on the status quo, carrying a steep opportunity cost that rarely shows up on a spreadsheet.\n\nBecause every major human choice (career, marriage, migration, loyalty) unfolds inside fog, wisdom cannot mean predicting outcomes accurately. It looks closer to craftsmanship under limits: naming what you truly cannot afford to lose, listening to one sharp dissenter rather than ten flattering friends, and checking whether you could still respect your reasoning if luck turned against you tomorrow. That standard frees you from endless second-guessing when storms arrive.\n\nWaiting for certainty costs more than acting the moment extra research stops improving your map and begins serving as armor against regret. Certainty is almost always a rear-view mirror. The real courage of adult judgment is making a calculated risk with open eyes, stepping into the fog while the season is still alive, and trusting your character to course-correct once the road answers back.',
        craftNote: 'Uncovers the psychological illusion of "safe inaction" and builds a cohesive, resonant closing image ("certainty is almost always a rear-view mirror").',
      },
    ],
  },

  'x10-002': {
    id: 'x10-002',
    intro: 'The hardest choices in shaping a life are not between good and bad; they are between two genuinely admirable ideals that tug in opposite directions, such as roots versus adventure, freedom versus duty, or deep mastery versus wide curiosity. Name the tension you feel most vividly and defend the balance you choose.',
    jaIntro: '「よい人生」を考えるとき本当に迷うのは、善と悪の選択ではなく、どちらも尊いふたつの理想（安定と冒険、自由と責任、深さと広さなど）が逆方向に引っ張り合うときです。自分の中で最も切実な対立軸を選び、どのバランスを大切にしたいのかを語ってみましょう。',
    styles: ['Philosophical', 'Reflective', 'Personal'],
    lexicon: {
      groups: [
        {
          theme: 'Competing Ideals & Creative Tension',
          jaTheme: '両立しにくいふたつの理想',
          items: [
            {
              term: 'pull in opposite directions',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Demand incompatible habits, schedules, or loyalties at the same time.',
              example: 'Desire for deep local roots and hunger for wide travel often pull in opposite directions.',
            },
            {
              term: 'depth vs. breadth',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Devoting years to mastering one craft deeply versus exploring many varied fields across a lifetime.',
              example: 'Every curious adult eventually negotiates their own balance of depth versus breadth.',
            },
            {
              term: 'rootedness',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'Quiet belonging built by staying in one neighborhood, community, or commitment over many seasons.',
              example: 'Rootedness feels dull at twenty and unexpectedly precious at thirty-five.',
            },
            {
              term: 'autonomy',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The freedom to direct your own calendar, choices, and creative path without heavy obligation.',
              example: 'Unchecked autonomy sounds thrilling until you notice how easily it turns into weightless solitude.',
            },
            {
              term: 'chosen duty',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Responsibility accepted willingly toward family, craft, or neighbors that gives life anchor and weight.',
              example: 'Far from crushing joy, chosen duty often gives ordinary mornings unmistakable purpose.',
            },
          ],
        },
        {
          theme: 'Seasonality, Trade-Offs & Rhythm',
          jaTheme: '人生の季節と動的なバランス',
          items: [
            {
              term: 'season of life',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A distinct chapter whose needs, energy, and priorities naturally differ from earlier or later years.',
              example: 'Perhaps the answer is not a static 50/50 split, but honoring which ideal fits this season of life.',
            },
            {
              term: 'anchor',
              pos: 'noun',
              depth: 'core',
              meaning: 'A steady routine, relationship, or financial base that makes selective boldness possible.',
              example: 'A reliable savings buffer acts as the quiet anchor that lets me take creative risks.',
            },
            {
              term: 'spread oneself thin',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Chase too many appealing paths at once until none receives real presence or care.',
              example: 'Chasing total breadth without limits left me spread thin across five half-finished hobbies.',
            },
            {
              term: 'stagnate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Grow overly cautious, repetitive, and dull from avoiding every unfamiliar challenge.',
              example: 'Security turns sour the day comfort begins to stagnate into quiet fear of change.',
            },
            {
              term: 'pendulum',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'A back-and-forth swing between two poles across different chapters rather than sitting frozen in the middle.',
              example: 'My balance between solitude and community moves like a gentle pendulum rather than a fixed rule.',
            },
          ],
        },
        {
          theme: 'Articulating a Good Life',
          jaTheme: '自分なりの「よい人生」の輪郭',
          items: [
            {
              term: 'worth the trade',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Valuable enough to accept openly what you must give up to keep it.',
              example: 'Missing occasional spontaneous trips feels worth the trade for watching my nieces grow up nearby.',
            },
            {
              term: 'unexamined',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Inherited from family or culture without ever asking whether it genuinely fits you.',
              example: 'Many adults chase an unexamined picture of security simply because their parents worried about money.',
            },
            {
              term: 'quietly sustainable',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Capable of nourishing you across decades without burning out your health or relationships.',
              example: 'I now prefer a quietly sustainable rhythm of steady work and small adventures over dramatic extremes.',
            },
            {
              term: 'regret-proof',
              pos: 'adj',
              depth: 'core',
              meaning: 'Unlikely to leave you wishing you had lived completely differently (an illusion worth questioning).',
              example: 'No life is completely regret-proof, because every honest commitment closes a dozen attractive doors.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Both [ideal A] and [ideal B] deserve admiration, which is why the hardest part of adulthood is [choosing a living balance].',
          note: 'Honors both poles fairly instead of setting up a weak straw man.',
        },
        {
          frame: 'Pushed too far, [ideal A] quietly turns into [shadow side], while unchecked [ideal B] risks [opposite shadow side].',
          note: 'Maps the exact philosophical tension with symmetry and poise.',
        },
        {
          frame: 'Rather than treating them as enemies, I have come to rely on [ideal A] as the quiet floor that makes [ideal B] possible.',
          note: 'Offers an integrative, mature resolution.',
        },
      ],
      distinctions: [
        {
          pair: 'security vs. stagnation',
          difference: 'Security builds a reliable base of health, trust, and savings that frees your mind from constant panic; stagnation clings to safety so tightly that curiosity and courage shrink.',
        },
        {
          pair: 'freedom vs. drift',
          difference: 'Freedom keeps real space for authentic choice and reinvention; drift avoids every commitment so long that nothing ever deepens into belonging or mastery.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Pick Your Core Tension',
          prompt: 'Which pair of worthy ideals tugs at you most honestly right now (security vs. adventure, freedom vs. duty, depth vs. breadth, ambition vs. contentment)?',
        },
        {
          id: 'w2',
          label: 'Trace Both Shadow Sides',
          prompt: 'When you push Ideal A too far, what quietly suffers - and what quietly breaks if you chase Ideal B exclusively?',
        },
        {
          id: 'w3',
          label: 'Check Your Season of Life',
          prompt: 'How has your preferred balance shifted over the past five or ten years, and what real experience moved the needle?',
        },
        {
          id: 'w4',
          label: 'Defend Your Chosen Balance',
          prompt: 'What concrete rhythm lets you honor your primary ideal while keeping a healthy door open to the other?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Personal & Warm',
        title: 'Security as the Launchpad for Small Adventures',
        text: 'Security and adventure often sound like complete opposites: one pictures a quiet home with steady paychecks, while the other pictures a dusty backpack and an open plane ticket. For a long time, I felt torn between them, worrying that choosing a stable job meant giving up curiosity forever.\n\nIn my thirties, I discovered that these two ideals actually support each other when balanced thoughtfully. Pure adventure without any anchor eventually turned tiring for me; constantly worrying about rent and temporary visas left little mental space to truly enjoy new places. On the other hand, pure security can slowly stagnate into dull routine if you stop testing unfamiliar waters. Today I choose steady roots about eighty percent of the year (a reliable neighborhood, modest savings, close friends nearby) so that the other twenty percent can stay genuinely adventurous through solo hikes, new classes, and unhurried travel. That uneven mix feels quietly sustainable and completely worth the trade.',
        craftNote: 'Rejects the false choice between steady home and bold exploration, defending a concrete 80/20 rhythm grounded in personal experience.',
      },
      {
        depth: 'Developing',
        angle: 'Reflective',
        title: 'Why Choosing Depth Eventually Freed My Curiosity',
        text: 'For most of my twenties, I defended breadth as the highest ideal of a good life. Why settle into one profession, one instrument, or one city when the world offered fifty fascinating shelves to sample? Whenever a hobby or job reached its awkward intermediate plateau, I politely moved on to something shiny and called it staying open-minded.\n\nEventually I noticed I had spread myself thin without ever feeling the quiet thrill of real competence. Breadth gives you lively dinner conversation and fresh connections across fields, yet only depth shows you what hides past the first two years of beginner frustration. Committing seriously to one primary craft (in my case, woodworking and furniture repair) did not shrink my world; surprisingly, it sharpened my eye for everything else, from tree species to architecture. I still read widely and dabble in terrible watercolor sketches on weekends, yet building one deep pillar at the center of my week turned wide curiosity from restless sampling into genuine joy.',
        craftNote: 'Traces an honest personal pivot from restless breadth toward anchored depth, honoring what both ideals give a human life.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'The Quiet Weight of Chosen Duty',
        text: 'Modern self-help literature overwhelmingly celebrates personal freedom: trimming obligations, optimizing calendars, keeping every door unlocked just in case a brighter option appears next Tuesday. Freedom is a real good, and anyone who grew up under suffocating expectations knows how vital breathing room can be. Yet pushed past its natural boundary, unchecked autonomy starts to feel strangely weightless, closer to drift than liberation.\n\nDuty has fallen slightly out of fashion because we confuse it with joyless obedience. Yet there is another kind of obligation: chosen duty, the deliberate decision to bind your schedule to an aging parent, a neighborhood school, a long marriage, or a slow multi-year project that refuses to run on your convenience. Those ties unmistakably narrow your autonomy. You cannot vanish to Lisbon on a whim when someone counts on your soup on Thursday night.\n\nStill, I have come to believe that a good life leans closer to chosen duty than to boundless freedom, provided you still guard small rooms of solitude so care never curdles into resentment. No choice is regret-proof; honoring one anchor always means waving goodbye to other lovely versions of yourself. Yet looking at the older people I most admire, their radiance rarely comes from having kept every option open; it comes from having loved a few concrete people and tasks deeply enough to let those ties shape their days.',
        craftNote: 'Makes a subtle, unfashionable, intellectually dignified case for "chosen duty" over boundless autonomy, without ever lecturing or dismissing freedom.',
      },
    ],
  },

  'x10-003': {
    id: 'x10-003',
    intro: 'We usually treat forgetting as a flaw of the aging brain and remembering as an unqualified gift. Push both extremes to their logical edge: what happens to character, grief, forgiveness, and growth if you could cleanly delete painful chapters - or if every tiny slight stayed as sharp as yesterday?',
    jaIntro: '私たちはふだん「忘れること」を欠陥のように扱い、「覚えていること」を無条件によいものと考えがちです。しかし、つらい記憶だけをきれいに消せる世界と、すべての日々を寸分違わず覚えてしまう世界を比べたとき、人間のアイデンティティをより大きく変えてしまうのはどちらでしょうか。',
    styles: ['Philosophical', 'Reflective', 'Literary'],
    lexicon: {
      groups: [
        {
          theme: 'Identity, Continuity & Scars',
          jaTheme: '自己の連続性と痛みが残す輪郭',
          items: [
            {
              term: 'selfhood',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The ongoing sense of being one continuous, recognizable person across changing years.',
              example: 'Our selfhood is woven out of both proud milestones and the humbling mistakes we survived.',
            },
            {
              term: 'edit out',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Remove an unwanted chapter cleanly as though cutting a scene from film.',
              example: 'If you edit out every heartbreak, you might accidentally erase the empathy that grew beside it.',
            },
            {
              term: 'scar tissue',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Figuratively, the toughened yet tender memory of past pain that quietly teaches caution and depth.',
              example: 'Emotional scar tissue aches occasionally, yet it also warns us before we step into the same fire twice.',
            },
            {
              term: 'hollow out',
              pos: 'phrasal verb',
              depth: 'nuanced',
              meaning: 'Remove the deep inner substance of something while leaving its outer shell intact.',
              example: 'Curating a spotless memory archive could quietly hollow out real human resilience.',
            },
            {
              term: 'hard-won wisdom',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Insight earned only by living through real mistakes, embarrassment, or loss.',
              example: 'Most hard-won wisdom comes tangled tightly around memories we once wished we could delete.',
            },
          ],
        },
        {
          theme: 'The Quiet Mercy of Forgetting',
          jaTheme: '忘却がもたらす慈悲と許し',
          items: [
            {
              term: 'total recall',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The ability (or curse) of remembering every detail, insult, and trivial hour with crystal accuracy.',
              example: 'Total recall sounds like a superpower until you realize trivial grudges would never soften.',
            },
            {
              term: 'soften the edges',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Gradually dull the raw sting of grief, shame, or anger over passing seasons.',
              example: 'Natural forgetting softens the edges of humiliation enough for us to walk back into the room.',
            },
            {
              term: 'merciful fade',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The gentle blurring of detail that makes forgiveness and fresh beginnings possible.',
              example: 'Marriages and friendships rely quietly on the merciful fade of minor bad moods.',
            },
            {
              term: 'drown in detail',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Lose the bigger pattern or meaning because every trivial fact shouts at equal volume.',
              example: 'Without selective forgetting, the mind would drown in detail like a closet that never discards receipts.',
            },
            {
              term: 'let go of',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Release emotional grip on a past injury so it stops dominating the present.',
              example: 'Forgiveness is infinitely harder when your brain replays an argument in crisp high definition.',
            },
          ],
        },
        {
          theme: 'Narrative Meaning & Time',
          jaTheme: '記憶の編集と物語としての時間',
          items: [
            {
              term: 'curate',
              pos: 'verb',
              depth: 'core',
              meaning: 'Select and arrange pieces intentionally to tell a coherent story.',
              example: 'Human memory is less a video camera and more a quiet editor that curates what endures.',
            },
            {
              term: 'outgrow a grudge',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Move peacefully past an old resentment as time shrinks its urgency.',
              example: 'Selective forgetting allows ordinary people to outgrow a grudge without needing heroic sainthood.',
            },
            {
              term: 'raw',
              pos: 'adj',
              depth: 'core',
              meaning: 'Painfully fresh, unhealed, and immediate in emotional force.',
              example: 'If bereavement stayed forever as raw as day one, no survivor could build a second chapter.',
            },
            {
              term: 'compression',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'The mind\'s gift of distilling a thousand ordinary days into a few luminous images and lessons.',
              example: 'Memory works through compression: forgetting ten thousand breakfasts leaves room to cherish one Sunday morning.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'At first glance, [option A] looks more dramatic, yet on closer inspection [option B] would reshape identity far more deeply because [reason].',
          note: 'Creates a classic philosophical turn that rewards careful reading.',
        },
        {
          frame: 'Memory is not merely a storage drive; it is [metaphor such as an editor / compass / story], which relies on forgetting just as much as keeping.',
          note: 'Challenges a hidden assumption about what memory actually does.',
        },
        {
          frame: 'Erase the pain, and you risk losing [growth/empathy]; keep every second intact, and you risk losing [forgiveness/perspective].',
          note: 'Balances both sides of the thought experiment with crisp symmetry.',
        },
      ],
      distinctions: [
        {
          pair: 'erasing vs. healing',
          difference: 'Erasing deletes the fact that an injury ever happened, stripping away whatever courage or boundary grew from surviving it; healing keeps the knowledge while releasing the sharp daily sting.',
        },
        {
          pair: 'memory vs. archive',
          difference: 'An archive saves every byte equally without caring what matters; human memory deliberately filters, blurs, and reshapes experience into meaning.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Question the Hidden Assumption',
          prompt: 'Most people assume "more memory is always better" or "less pain is always happier." Which assumption breaks down first when you picture living inside it?',
        },
        {
          id: 'w2',
          label: 'Trace Option A (Selective Erasure)',
          prompt: 'If people could cleanly edit out painful breakups, failures, or grief, what unexpected change would ripple into their wisdom, empathy, or repeat mistakes?',
        },
        {
          id: 'w3',
          label: 'Trace Option B (Total Recall)',
          prompt: 'If you remembered every careless remark, dull afternoon, and old grief with razor-sharp accuracy forever, what would happen to forgiveness, creativity, or daily focus?',
        },
        {
          id: 'w4',
          label: 'Decide Which Alters Identity More Deeply',
          prompt: 'Between curated erasure and relentless total recall, which one would make us less recognizably human - and why?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Reflective',
        title: 'Why Erasing Pain Would Erase Half of Who I Am',
        text: 'At first, selectively erasing painful memories sounds tempting, while remembering every single day sounds tiring but manageable. Thinking deeper, though, I believe deleting painful chapters would alter human identity far more profoundly.\n\nMost of my hard-won wisdom is tied directly to moments I hated living through: a failed exam that forced me to study differently, an awkward apology after losing my temper with a friend, and the quiet grief after losing my grandfather. Those memories hurt at the time, yet they shaped my patience, my caution, and the kindness I try to show other people today. If I could edit out every mistake or sorrow, I might feel lighter for a week, yet I would probably repeat the exact same errors and turn strangely shallow. Natural forgetting softens the edges gently on its own, allowing us to heal without pretending our hardest chapters never happened.',
        craftNote: 'Answers the comparison decisively with clear adult logic, showing how empathy and practical caution grow directly beside surviving pain.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'The Quiet Curse of Never Being Able to Forget',
        text: 'Selectively erasing painful memories would clearly distort personal history, yet total recall would transform human identity even more radically from the inside out. We imagine perfect memory as an upgraded library where every useful fact stays tidy on a shelf. In reality, forgetting is the engine that lets human minds think, forgive, and move forward.\n\nConsider how everyday relationships survive. Couples, siblings, and coworkers endure decades together largely because small impatient tones and petty disappointments experience a merciful fade over months. If every clipped word from five years ago replayed with the exact sting of this morning, outgrowing a grudge would require superhuman effort. Even grief depends on gentle blurring: if loss stayed as raw on year ten as on day two, nobody could risk loving anyone new. Worse still, drowning in trivial detail (every Tuesday grocery receipt, every traffic jam) would crowd out the mind\'s gift of compression, turning a living person into a cluttered security tape. Forgetting is not a bug in selfhood; it is the quiet sculptor that keeps identity livable.',
        craftNote: 'Takes the counterintuitive side (total recall as the deeper alteration) and builds an incisive argument around forgiveness, grief, and cognitive compression.',
      },
      {
        depth: 'Advanced',
        angle: 'Literary',
        title: 'Between the Airbrushed Self and the Unforgiving Archive',
        text: 'Both extremes reveal the same secret: human identity is not a hard drive, and it is not a highlight reel. It is a fragile editing table sitting between keeping and releasing.\n\nErase painful memories on demand, and you produce an airbrushed self: glossy, cheerful, and quietly unanchored. Painful chapters act like ballast inside a ship; throw every heavy memory overboard and the vessel rides higher yet capsizes in the first stiff wind. Someone who deleted every humiliation and bereavement would walk through rooms unable to recognize quiet sorrow in a friend\'s posture, because our deepest tenderness borrows directly from remembered bruises.\n\nYet total recall would break something even more elemental: the passage of time itself. To be human is to live inside seasons where yesterday recedes enough to make room for tomorrow. Without the merciful fade of detail, every past version of yourself (the embarrassed teenager, the angry ex-partner, the exhausted parent) would crowd the kitchen simultaneously at identical volume. You could never truly reinvent yourself, because the archive would always overrule your present.\n\nIf forced to name the deeper alteration, I lean toward total recall. Erasure would make us thinner and more naive, yet still recognizable as flawed creatures fleeing hurt; relentless perfection of memory would strip away forgiveness, proportion, and renewal, turning mortal consciousness into a museum with no exit door.',
        craftNote: 'Uses resonant extended metaphors (ballast in a ship, a museum with no exit door) to examine both halves symmetrically before landing a subtle, earned philosophical verdict.',
      },
    ],
  },

  // =========================================================================
  // t11-d: Thought Experiments & Civic Imagination (3 prompts)
  // =========================================================================

  'x10-007': {
    id: 'x10-007',
    intro: 'Utopian wish lists are easy to write because they stop before Tuesday morning arrives. Real civic imagination proposes one concrete, achievable law, norm, or local institution - and then plays honest devil\'s advocate against its own idea to spot what could backfire.',
    jaIntro: '理想論を描くだけなら簡単ですが、現実の社会提案では「良かれと思って作った仕組みが引き起こす予期せぬ副作用」まで見通す力が試されます。10年以内に実現できそうな法律・習慣・地域の仕組みをひとつ提案し、注意すべき落とし穴まで誠実にたどってみましょう。',
    styles: ['Analytical', 'Persuasive', 'Philosophical'],
    lexicon: {
      groups: [
        {
          theme: 'Designing Practical Public Proposals',
          jaTheme: '現実的な制度・仕組みの設計',
          items: [
            {
              term: 'pilot program',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A small-scale, time-limited trial used to test a policy before rolling it out widely.',
              example: 'Starting with a two-year pilot program in three neighborhoods lets planners fix glitches cheaply.',
            },
            {
              term: 'neighborhood institution',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A shared local resource such as a tool library, civic workshop, or evening community hall.',
              example: 'A simple neighborhood institution like a public tool library saves money and introduces strangers.',
            },
            {
              term: 'right to disconnect',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A workplace law or norm protecting employees from expected email replies outside work hours.',
              example: 'A practical right to disconnect restores quiet evenings without lowering weekday productivity.',
            },
            {
              term: 'public norm',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An accepted everyday standard of civic behavior upheld mainly through shared expectation rather than fines.',
              example: 'Sometimes a gentle public norm changes daily comfort faster than a complicated statute.',
            },
            {
              term: 'feasible',
              pos: 'adj',
              depth: 'core',
              meaning: 'Realistically workable within ordinary budgets, human habits, and local politics.',
              example: 'Keeping the proposal modest in cost makes it genuinely feasible inside a ten-year horizon.',
            },
          ],
        },
        {
          theme: 'Anticipating Unintended Side Effects',
          jaTheme: '副作用・抜け道・逆効果の予測',
          items: [
            {
              term: 'backfire',
              pos: 'verb',
              depth: 'core',
              meaning: 'Produce an unexpected outcome that works directly against the original good intention.',
              example: 'Well-meaning attendance fines can backfire by punishing hourly parents dealing with transit delays.',
            },
            {
              term: 'loophole',
              pos: 'noun',
              depth: 'core',
              meaning: 'An unintended gap in a rule that clever actors exploit to dodge its real purpose.',
              example: 'Unless you close obvious loopholes, firms simply reclassify full-time staff as "contractors."',
            },
            {
              term: 'perverse incentive',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A reward or penalty that accidentally encourages harmful or sneaky behavior.',
              example: 'Paying bonuses purely for raw ticket volume creates a perverse incentive to rush customers off the phone.',
            },
            {
              term: 'spillover effect',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An indirect ripple affecting neighboring streets, workers, or markets outside the target group.',
              example: 'Closing one avenue to cars can cause traffic spillover effects onto narrow residential side streets.',
            },
            {
              term: 'gaming the system',
              pos: 'idiom',
              depth: 'nuanced',
              meaning: 'Manipulating technical rules to win benefits while breaking the honest spirit of the policy.',
              example: 'Any subsidy program must ask early how organized players might try gaming the system.',
            },
          ],
        },
        {
          theme: 'Safeguards, Revision & Civic Humility',
          jaTheme: '安全装置と検証の仕組み',
          items: [
            {
              term: 'sunset clause',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A built-in expiration date requiring a law to be reviewed and actively renewed after testing.',
              example: 'Adding a five-year sunset clause forces lawmakers to check whether a rule still earns its keep.',
            },
            {
              term: 'safeguard',
              pos: 'noun',
              depth: 'core',
              meaning: 'A specific protective feature built into a policy ahead of time to limit predictable harm.',
              example: 'Privacy safeguards and clear appeal steps keep automated transit enforcement fair.',
            },
            {
              term: 'stress-test',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Challenge a promising idea against tough, cynical real-world edge cases before passing it.',
              example: 'Good reformers stress-test their favorite proposals as fiercely as their critics would.',
            },
            {
              term: 'second-order effect',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The delayed consequence that follows after people adapt their habits to a new rule.',
              example: 'First-order gains are easy to advertise; wise policy looks closely at second-order effects.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Over the next decade, one realistic reform that could quietly improve daily life is [concrete proposal].',
          note: 'Anchors the essay immediately in an achievable, grounded civic idea.',
        },
        {
          frame: 'Still, any honest proposal has to stress-test its own blind spots: once people adapt, [unintended side effect] could easily emerge.',
          note: 'Demonstrates intellectual maturity by playing devil\'s advocate against your own plan.',
        },
        {
          frame: 'To guard against that backfire, the policy would need [specific safeguard or pilot adjustment].',
          note: 'Closes the design loop cleanly with pragmatic problem-solving.',
        },
      ],
      distinctions: [
        {
          pair: 'first-order effect vs. second-order effect',
          difference: 'A first-order effect is the immediate intended result (banning late work emails gives staff quieter nights); a second-order effect is how human behavior adapts afterward (managers might move urgent messages to private text apps or favor contractors instead).',
        },
        {
          pair: 'reform vs. revolution',
          difference: 'Reform repairs or adds a specific, testable institution inside existing society while respecting limits; revolution promises to tear everything down at once, often sweeping away working safeguards alongside real flaws.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Pitch One Feasible Reform',
          prompt: 'What concrete law, public norm, or local institution (e.g., neighborhood tool libraries, a right-to-disconnect rule, car-free Sunday streets, transparent rent histories) could realistically exist within ten years?',
        },
        {
          id: 'w2',
          label: 'Picture the Everyday Payoff',
          prompt: 'How would an ordinary Tuesday or Saturday feel tangibly better for real residents once this reform settled in?',
        },
        {
          id: 'w3',
          label: 'Play Devil\'s Advocate Against Yourself',
          prompt: 'Trace two realistic unintended side effects, loopholes, or spillover effects that could surface once businesses, landlords, or neighbors adapt to your rule.',
        },
        {
          id: 'w4',
          label: 'Build In Safeguards',
          prompt: 'How would you tweak the design (pilot program, sunset clause, exemptions, local funding) to cushion those side effects honestly?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Practical & Direct',
        title: 'A Public Tool and Appliance Library on Every Branch Shelf',
        text: 'One realistic neighborhood institution I would love to see expand over the next decade is a "Library of Things" attached to ordinary public libraries. Most households own a power drill, a carpet cleaner, or a camping tent that sits in a dark closet for 360 days a year. Letting residents borrow well-maintained tools, sewing machines, and kitchen mixers with a regular library card would save families real money, shrink closet clutter, and cut waste.\n\nIf I stress-test my own idea, though, two practical side effects show up right away. First, broken or unreturned equipment could quickly drain tight library budgets and exhaust librarians who already juggle too many duties. Second, a small minority of borrowers might hoard high-demand seasonal items like pressure washers during spring weekends. To guard against those headaches, cities could start with a small pilot program, fund a part-time repair technician alongside retired volunteer mechanics, charge refundable deposits only on expensive tools, and keep borrowing windows short so everyone gets a fair turn.',
        craftNote: 'Pitches an achievable civic idea clearly and immediately tests it against real operational bottlenecks (staff workload, maintenance, seasonal hoarding).',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'A Practical Right to Disconnect, and Its Sneaky Loopholes',
        text: 'Over the next ten years, passing a clear workplace "right to disconnect" law for non-emergency salaried jobs could noticeably improve family dinners, sleep, and mental health. Under this norm, employers could schedule emails freely, yet workers would face zero penalty for ignoring messages between seven in the evening and eight the next morning.\n\nYet tracing the second-order effects reveals why good intentions alone are not enough. First, rigid rules could accidentally backfire on parents or night-owl workers who genuinely prefer answering three emails at nine o\'clock after their kids fall asleep in exchange for leaving the office at three. Second, strict legal bans often create sneaky loopholes: impatient bosses might shift after-hours pressure onto informal phone texts or quietly favor freelance contractors not covered by the statute. To prevent perverse incentives, the reform should protect employees\' right not to respond while still permitting voluntary flexible schedules, pair the rule with delayed-send email defaults, and include a three-year sunset review to measure whether burnout actually fell.',
        craftNote: 'Anticipates subtle workplace adaptations (flexible parents, informal text workarounds, contractor loopholes) and adjusts the policy design realistically.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'Car-Free Sunday Avenues and the Discipline of Second-Order Thinking',
        text: 'If I could introduce one modest, realistic urban reform over the next decade, it would be designating one major commercial avenue in every city district as a car-free "open street" every Sunday from eight in the morning until six in the evening, modeled loosely on Bogotá\'s weekly ciclovía. The first-order benefits are immediate and humane: children learn to ride bicycles safely without a park drive, older neighbors stroll at unhurried speeds, local cafes spill onto sunlit asphalt, and isolated apartment blocks briefly recover the feel of a shared village square.\n\nYet honest civic thinking begins precisely where enthusiasm wants to stop. What unintended consequences would surface by week twelve? First, traffic spillover effects could funnel impatient delivery vans and frustrated commuters onto quiet adjacent residential lanes, shifting noise and danger onto neighbors who never asked for it. Second, elderly or disabled residents living along the closed avenue could face real isolation if taxis, home-health aides, and wheelchair vans lose direct curb access. Third, rising foot traffic could gradually push up storefront rents, quietly pricing out the very family hardware shops and dry cleaners that gave the block character.\n\nNone of those second-order risks refutes the reform; they simply turn a romantic sketch into real public craft. Guardrails would mean dedicated slow-speed curb passes for disability and medical transport, temporary detour signs keeping cut-through traffic on arterial roads, and a two-year neighborhood pilot program reviewed publicly by local merchants and residents alike. Good reform does not assume human cities are tidy machines; it expects friction and builds the honest adjustments right into the blueprint.',
        craftNote: 'Traces three distinct second-order risks (traffic spillover, disability access, commercial rent pressure) with genuine civic empathy and concrete design safeguards.',
      },
    ],
  },

  'x10-008': {
    id: 'x10-008',
    intro: 'Every era feels completely natural to the people living inside it and hilariously baffling a century later. Step outside the 2020s for ten minutes and write crisp field notes for a future historian, rescuing one ordinary habit, gadget, or phrase from inevitable misinterpretation.',
    jaIntro: 'どの時代の人々にとっても「ごく普通」だった日常習慣は、100年後の歴史家から見れば奇妙な謎に映るものです。2020年代の当たり前の行動・道具・言い回しをひとつ選び、未来の学者が誤解しないようユーモアと観察眼を込めて解説してみましょう。',
    styles: ['Conversational', 'Humorous', 'Analytical'],
    lexicon: {
      groups: [
        {
          theme: 'Historical Misreading & Cultural Artifacts',
          jaTheme: '歴史家の誤読と日常の遺物',
          items: [
            {
              term: 'artifact',
              pos: 'noun',
              depth: 'core',
              meaning: 'An ordinary object or digital trace left behind that future scholars use to reconstruct daily life.',
              example: 'A drawer full of mismatched charging cables will confuse future archaeologists more than any textbook.',
            },
            {
              term: 'misread',
              pos: 'verb',
              depth: 'core',
              meaning: 'Interpret a past habit or phrase literally when its actual social meaning was ironic or subtle.',
              example: 'Future readers could easily misread "lol" as genuine belly laughter rather than a polite soft period.',
            },
            {
              term: 'take at face value',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Accept words or appearances literally without knowing the unspoken local conventions behind them.',
              example: 'If you take 2020s office emails at face value, you would assume everyone spent all week "circling back."',
            },
            {
              term: 'lost in translation',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Losing the real tone, humor, or emotional context once a phrase leaves its original decade.',
              example: 'Subtle texting punctuation carries delicate warmth that gets lost in translation without lived context.',
            },
            {
              term: 'footnote',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An explanatory note rescuing small real-world context that official history books leave out.',
              example: 'Consider this short essay a friendly footnote before your dissertation draws the wrong conclusion.',
            },
          ],
        },
        {
          theme: '2020s Everyday Habits & Quirks',
          jaTheme: '2020年代ならではの習慣と不思議な行動',
          items: [
            {
              term: 'doomscroll',
              pos: 'verb',
              depth: 'core',
              meaning: 'Keep swiping grim late-night headlines on a glowing phone despite feeling worse with every minute.',
              example: 'No, dear historian, we did not doomscroll because we enjoyed bad news; our thumbs simply outran our willpower.',
            },
            {
              term: 'performative',
              pos: 'adj',
              depth: 'nuanced',
              meaning: 'Done partly for an imagined camera or audience rather than solely for private enjoyment.',
              example: 'Photographing your lunch before lifting a fork was half memory-keeping and half performative ritual.',
            },
            {
              term: 'social cue',
              pos: 'collocation',
              depth: 'core',
              meaning: 'An unspoken signal showing politeness, warmth, impatience, or boundaries in daily interaction.',
              example: 'Wearing giant headphones with no music playing was a quiet social cue meaning "Please let me rest."',
            },
            {
              term: 'mute button',
              pos: 'collocation',
              depth: 'core',
              meaning: 'The tiny microphone icon that governed half of remote work and polite panic in the 2020s.',
              example: 'Our era\'s defining sentence was not a grand slogan, but "Sorry, I think you\'re still on mute."',
            },
            {
              term: 'background habit',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A small, automatic behavior everyone performs without noticing how strange it looks from outside.',
              example: 'Holding a glowing glass slab six inches from our nose on crowded trains became an invisible background habit.',
            },
          ],
        },
        {
          theme: 'Observational Voice & Tone',
          jaTheme: '観察眼・ユーモア・時代への優しさ',
          items: [
            {
              term: 'in our defense',
              pos: 'collocation',
              depth: 'core',
              meaning: 'A lighthearted phrase introducing fair human context before future readers judge us too harshly.',
              example: 'In our defense, tipping touchscreens swiveled toward us at every bakery counter before anyone agreed on the rules.',
            },
            {
              term: 'unspoken etiquette',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'The unwritten rules governing politeness, timing, and distance in a particular era.',
              example: 'Calling a close friend without texting first broke a fiercely guarded unspoken etiquette of the 2020s.',
            },
            {
              term: 'contradiction',
              pos: 'noun',
              depth: 'core',
              meaning: 'Two opposing habits existing comfortably side by side in the same ordinary person.',
              example: 'Future scholars should note the tender contradiction of people carrying pocket supercomputers mainly to watch cat clips.',
            },
            {
              term: 'stranger than fiction',
              pos: 'idiom',
              depth: 'core',
              meaning: 'So odd when described plainly to an outsider that it sounds invented.',
              example: 'Paying a stranger twenty dollars to deliver a lukewarm twelve-dollar burrito will look stranger than fiction.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'Dear historian of 2126: if you come across [habit/object/phrase], please do not take it at face value as [likely misreading].',
          note: 'Opens with an irresistible, conversational direct address to the future.',
        },
        {
          frame: 'From the outside, [2020s habit] must look absurdly [strange quality]; in practice, it served as [real human social cue].',
          note: 'Turns comic observation into genuine cultural insight.',
        },
        {
          frame: 'In our defense, we were simply [honest human vulnerability] while trying to adapt to [rapid shift].',
          note: 'Closes with warmth and perspective instead of pure mockery.',
        },
      ],
      distinctions: [
        {
          pair: 'satire vs. field notes',
          difference: 'Satire exaggerates a habit sharply to ridicule human folly; field notes observe oddities with affectionate humor and genuine curiosity so an outsider understands what real people felt inside them.',
        },
        {
          pair: 'literal meaning vs. pragmatic meaning',
          difference: 'Literal meaning is what dictionary words say ("No worries!" or "Let\'s grab coffee sometime!"); pragmatic meaning is the delicate social signal they actually transmit in lived conversation.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Pick One Everyday 2020s Artifact or Habit',
          prompt: 'Which ordinary detail of our decade would totally confuse a scholar in 2126 (wearing silent headphones in public, texting before calling, photographing meals, "I\'m fine" / "lol" punctuation, video-call waving, or paying extra to watch unboxing videos)?',
        },
        {
          id: 'w2',
          label: 'Predict the Historian\'s Wrong Theory',
          prompt: 'If a future scholar took this object or phrase strictly at face value from surviving archives, what hilariously wrong conclusion would they publish?',
        },
        {
          id: 'w3',
          label: 'Decode the Real Human Context',
          prompt: 'Explain the actual unspoken etiquette, stress, affection, or contradiction driving ordinary people to do this.',
        },
        {
          id: 'w4',
          label: 'One Gentle Note "In Our Defense"',
          prompt: 'Beneath the comedy, what tender or timeless human need (belonging, privacy, rest, politeness) will future humans probably still recognize?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Why We Waved Good-Bye to Our Own Cameras',
        text: 'Dear historian a century from now: if your archives preserve thousands of recorded video calls from the 2020s, you will notice a funny habit right before every screen goes black. Grown adults in serious business suits suddenly lift one hand, grin awkwardly, and wave like children boarding a school bus, even when they have just spent an hour discussing spreadsheets.\n\nPlease do not assume this was an ancient formal salute. In reality, early remote-work software created an awkward three-second delay between saying "Have a good afternoon" and finding the tiny red "Leave Meeting" button with a mouse cursor. Without a physical door to walk through or a hallway to nod down, our hands simply did not know how to close a conversation politely. Waving at a plastic webcam lens became our improvised social cue for warmth across cold glass. It looked slightly silly even to us, yet in our defense, we were just trying to remind each other that real people sat behind the little rectangles.',
        craftNote: 'Picks a universally recognizable 2020s quirk (the awkward Zoom wave) and unpacks its exact technical cause and tender human meaning clearly.',
      },
      {
        depth: 'Developing',
        angle: 'Quietly Humorous',
        title: 'Do Not Misread the Sacred Period at the End of a Text',
        text: 'If future linguists reconstruct 2020s English solely from saved text messages, I beg you to publish a warning footnote about punctuation. In formal print, a period simply ends a sentence. Inside casual messaging apps during our decade, however, placing a crisp period at the end of a short reply like "Sounds good." or "Fine." often functioned as an unmistakable signal of mild anger, cold distance, or impending doom.\n\nTo soften that bluntness, millions of otherwise dignified adults appended "haha" or "lol" to sentences that contained zero actual humor, writing things like "Missed my bus in the pouring rain lol" or "Sorry I forgot the milk haha." If you take those archives at face value, you might conclude that people in the 2020s laughed maniacally at every minor inconvenience. In truth, those three letters served as tiny acoustic cushions replacing the warm eyebrow raise and friendly voice tone that flat text stripped away. We were not hysterical; we were simply rebuilding human kindness out of lowercase letters on hurried screens.',
        craftNote: 'Delivers genuinely funny, sharp linguistic observation about digital pragmatics ("lol" as an acoustic cushion, periods as coldness) grounded in real lived speech.',
      },
      {
        depth: 'Advanced',
        angle: 'Wry & Observational',
        title: 'Notes on the Unplugged Earbuds and the Pocket Shield',
        text: 'Should a social historian in 2126 examine street photographs of the 2020s, one posture will repeat across every continent: crowds of pedestrians walking briskly past one another wearing sleek white earbuds, eyes tilted downward toward glowing palm-sized glass rectangles. The obvious textbook theory will be that we were intoxicated by constant audio entertainment or deeply hostile toward our neighbors.\n\nLook closer before publishing that chapter. Half the time, nothing was playing through those earbuds at all. In densely packed cities where work alerts, street advertisements, and algorithmically loud feeds pursued us into elevators and grocery aisles, visible headphones evolved into portable architecture: an unspoken etiquette signaling "I am briefly off-duty; please grant me ten quiet minutes." Similarly, staring down at an inert weather app while waiting at a crosswalk was often less addiction than mild shyness, a pocket shield sparing strangers the tiny vulnerability of making unscripted eye contact.\n\nThe tender contradiction of our decade is that we built the most connected communication grid in human history and immediately had to invent tiny polite disguises to carve out solitude inside it. Laugh gently at our glowing slabs if you like, future scholar, yet check your own century\'s habits closely: I suspect you have invented quieter shields of your own.',
        craftNote: 'Reframes a clichéd complaint ("everyone stares at phones with earbuds") as nuanced urban anthropology ("portable architecture"), closing with witty humility toward the future.',
      },
    ],
  },

  'x10-009': {
    id: 'x10-009',
    intro: 'Secrecy protects corruption, unfair pay, and hidden manipulation - yet privacy also protects kindness, fragile learning, and everyday peace. Pick one hidden layer of modern life, switch the glass completely clear for seven days, and trace honestly how Monday morning\'s shock would evolve by Sunday night.',
    jaIntro: '「隠されているもの」が不公平や不正を守ることもあれば、逆に適度なプライバシーが日常の優しさや平穏を支えていることもあります。個人の収入、SNSのアルゴリズム、心の中の建前など、現代社会の「見えない層」が7日間だけ完全に透明になったら、人々と社会はどう適応するでしょうか。',
    styles: ['Analytical', 'Philosophical', 'Conversational'],
    lexicon: {
      groups: [
        {
          theme: 'Exposure, Shock & Immediate Fallout',
          jaTheme: '可視化直後の衝撃と波紋',
          items: [
            {
              term: 'pull back the curtain',
              pos: 'idiom',
              depth: 'core',
              meaning: 'Reveal the hidden inner machinery, numbers, or motives operating behind a polished public surface.',
              example: 'Pulling back the curtain on corporate salaries for one week would rewrite ten thousand office conversations overnight.',
            },
            {
              term: 'awkward reckoning',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'An uncomfortable moment of sudden honesty when long-ignored imbalances can no longer be politely dodged.',
              example: 'Day two would bring an awkward reckoning in workplaces where loyalty paid less than loud negotiating.',
            },
            {
              term: 'polite fiction',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'A harmless shared pretense that keeps everyday gatherings smooth and kind.',
              example: 'Society runs quietly on small polite fictions like pretending you did not notice a host\'s burnt crust.',
            },
            {
              term: 'raw nerve',
              pos: 'idiom',
              depth: 'core',
              meaning: 'A sensitive topic (such as money, envy, or insecurity) that provokes immediate hurt when exposed.',
              example: 'Publishing private incomes touches a raw nerve between friends who never talked numbers aloud.',
            },
            {
              term: 'transparency',
              pos: 'noun',
              depth: 'core',
              meaning: 'Open visibility into decisions, numbers, or rules so outsiders can check fairness.',
              example: 'Transparency works brilliantly on powerful institutions and far more painfully on intimate friendships.',
            },
          ],
        },
        {
          theme: 'Adaptation, Workarounds & New Norms',
          jaTheme: '人々の適応・回避策・新しいルール',
          items: [
            {
              term: 'recalibrate',
              pos: 'verb',
              depth: 'nuanced',
              meaning: 'Adjust expectations, pricing, or behavior once hidden information suddenly becomes public.',
              example: 'By Thursday, companies would scramble to recalibrate pay bands before key employees walked out.',
            },
            {
              term: 'social lubricant',
              pos: 'collocation',
              depth: 'nuanced',
              meaning: 'Small courtesies, tact, and selective silence that prevent ordinary friction from exploding into fights.',
              example: 'Seven days without polite silence would teach everyone why tact is an essential social lubricant.',
            },
            {
              term: 'workaround',
              pos: 'noun',
              depth: 'core',
              meaning: 'A clever human or institutional habit invented quickly to cope with an uncomfortable new rule.',
              example: 'Whenever systems turn transparent overnight, clever actors invent a workaround by day three.',
            },
            {
              term: 'wear off',
              pos: 'phrasal verb',
              depth: 'core',
              meaning: 'Lose initial shock or novelty as people grow accustomed to a surprising new reality.',
              example: 'Surprisingly, half the gossip would wear off by Friday once people realized how ordinary most secrets are.',
            },
            {
              term: 'aftermath',
              pos: 'noun',
              depth: 'core',
              meaning: 'The lasting changes that linger once a temporary crisis or experiment concludes.',
              example: 'Even when the glass frosted over again on day eight, the aftermath would permanently alter public trust.',
            },
          ],
        },
        {
          theme: 'Power, Privacy & Human Grace',
          jaTheme: '権力への透明性と個人のプライバシー',
          items: [
            {
              term: 'asymmetry',
              pos: 'noun',
              depth: 'nuanced',
              meaning: 'An uneven imbalance in who holds hidden facts and who is kept guessing.',
              example: 'Pay secrecy thrives on information asymmetry that favors large employers over individual applicants.',
            },
            {
              term: 'unfiltered',
              pos: 'adj',
              depth: 'core',
              meaning: 'Exposed raw without editing, patience, or second thoughts.',
              example: 'Unfiltered passing thoughts are not even our truest beliefs; they are rough drafts the mind normally discards.',
            },
            {
              term: 'accountable',
              pos: 'adj',
              depth: 'core',
              meaning: 'Required to justify choices openly to the people affected by them.',
              example: 'Making platform ranking code visible for one week would hold ad-driven feeds sharply accountable.',
            },
            {
              term: 'grace period',
              pos: 'collocation',
              depth: 'core',
              meaning: 'Forgiving space allowed while people adjust to an abrupt shock.',
              example: 'Surviving a week of visible thoughts would require an immediate mutual grace period across every household.',
            },
          ],
        },
      ],
      patterns: [
        {
          frame: 'On Monday morning, making [hidden layer] visible would trigger [immediate shock]; yet by Friday, people would begin to [surprising adaptation].',
          note: 'Gives the thought experiment a vivid temporal arc across the seven days.',
        },
        {
          frame: 'The experiment exposes a crucial boundary: radical transparency strengthens fairness when aimed at [institutions/systems], yet turns corrosive when aimed at [private human interiors].',
          note: 'Distills the speculative scenario into a memorable philosophical insight.',
        },
        {
          frame: 'Even after the glass turns opaque again on day eight, one thing could never quite go back inside the box: [lasting aftermath].',
          note: 'Closes cleanly by showing what permanently shifts after the week ends.',
        },
      ],
      distinctions: [
        {
          pair: 'privacy vs. secrecy',
          difference: 'Privacy protects healthy personal space, unpolished rough thoughts, and ordinary vulnerability from public glare; secrecy deliberately hides unfair power, conflicts of interest, or harm from people with a right to know.',
        },
        {
          pair: 'passing thought vs. settled belief',
          difference: 'A passing thought is a momentary flicker of impatience, envy, or fatigue that your better judgment immediately discards; a settled belief is what you actually endorse and act on.',
        },
      ],
    },
    worksheet: {
      archetype: 'Philosophical Inquiry & Thought Experiment',
      jaArchetype: '哲学的探究と思考実験',
      steps: [
        {
          id: 'w1',
          label: 'Choose Your Hidden Layer',
          prompt: 'Which invisible layer turns completely transparent for seven days (private incomes and salaries, social-media ranking algorithms, unspoken polite thoughts, or true product supply chains)?',
        },
        {
          id: 'w2',
          label: 'Trace Day 1 vs. Day 5',
          prompt: 'What happens in the shocked first twenty-four hours, and what surprising calm, humor, or clever workaround emerges by Friday once the initial panic wears off?',
        },
        {
          id: 'w3',
          label: 'Spot Who Gains and Who Hurts',
          prompt: 'Who quietly benefits from this sudden visibility, and what valuable human kindness or privacy gets accidentally bruised?',
        },
        {
          id: 'w4',
          label: 'What Lingers on Day 8?',
          prompt: 'Once everything goes back to normal after seven days, what single permanent truth or reform would society refuse to unsee?',
        },
      ],
    },
    samples: [
      {
        depth: 'Foundational',
        angle: 'Conversational',
        title: 'Seven Days With Every Salary Floating Above Our Heads',
        text: 'If private incomes became completely visible for seven days, Monday morning at almost every office would turn awkwardly silent. For decades, salary secrecy has relied on polite discomfort: workers are quietly discouraged from comparing paychecks even when they sit at neighboring desks doing identical work. Pulling back the curtain on day one would immediately expose unfair gaps, triggering tense meetings and an awkward reckoning for managers who paid louder negotiators far more than steady teammates.\n\nOutside the office, though, transparency would touch a sharper raw nerve. Friends splitting a dinner check might suddenly feel uneasy, and neighbors might stop pretending everyone lives on the same budget. Interestingly, by Friday I think half the shock would wear off as people noticed how many flashy cars sat beside surprisingly modest incomes and big debts. On day eight, even after privacy returned, employers could never quite put pay fairness back in the dark, and workers would finally know what honest market value actually looks like.',
        craftNote: 'Follows a lively Monday-to-Day-8 progression, contrasting clear workplace fairness gains against awkward social friction among friends.',
      },
      {
        depth: 'Developing',
        angle: 'Analytical',
        title: 'Opening the Black Box of Platform Algorithms for One Week',
        text: 'Most transparency experiments picture embarrassing personal secrets, yet I would far rather watch platform algorithms turn crystal clear for seven days. Imagine opening any video feed, search bar, or shopping app and seeing plain-English labels beside every single card: "Shown because anger comments doubled watch time by 14 seconds," "Boosted because this brand paid $1.40 for your zip code," or "Hidden because the post linked outside our app."\n\nMonday and Tuesday would bring widespread embarrassment and furious viral screenshots as ordinary users realized how rarely "trending" meant genuinely popular and how often their quiet anxieties were being nudged for pennies of ad revenue. By Thursday, however, adaptation would kick in quickly. Savvy users would laugh at obvious bait instead of taking it personally, independent creators would stop blaming themselves for mysterious drop-offs, and platforms would scramble to recalibrate ranking rules before advertisers panicked. Even when the code closed again on day eight, the aftermath would endure: once a magic trick is explained in daylight, the audience never watches the magician quite as credulously again.',
        craftNote: 'Invents concrete, deadpan algorithmic labels ("Hidden because the post linked outside our app") and traces how seeing the mechanism breaks emotional manipulation.',
      },
      {
        depth: 'Advanced',
        angle: 'Philosophical',
        title: 'What Seven Days Without Polite Silence Would Teach Us',
        text: 'Of all the hidden layers of modern life, making unspoken polite thoughts visible for seven days would be both the funniest and the most humbling experiment. On Monday morning, almost every coffee shop, family breakfast, and staff meeting would grind to an immediate halt. Coworkers would discover that "Great idea!" frequently sits atop "Please let this meeting end before my parking meter expires," and relatives would witness fleeting flickers of boredom or petty envy crossing faces that genuinely love them.\n\nBy Wednesday, however, society would stumble onto a surprisingly merciful realization: unfiltered passing thoughts are not our secret true selves. They are merely noisy rough drafts that human brains toss onto the table all day long before our better judgment edits them into kindness. People would quickly invent a social workaround, retreating into quiet rooms or agreeing on an explicit grace period where nobody holds a half-second impatient thought against a friend who still showed up to help them move couches.\n\nWhen the glass mercifully frosted over again on day eight, we would appreciate a distinction our noisy culture often forgets: the gulf between secrecy and privacy. Secrecy hides institutional abuse and deserves harsh daylight; privacy protects the gentle social lubricant of polite fiction and gives imperfect people room to choose tenderness over their first raw impulse. Transparency is a magnificent disinfectant for power, yet love and daily civility still depend on keeping a soft curtain between first thought and spoken word.',
        craftNote: 'Turns a playful premise into a nuanced philosophical argument distinguishing passing rough thoughts from real character, and secrecy from humane privacy.',
      },
    ],
  },
}
