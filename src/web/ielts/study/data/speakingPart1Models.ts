import type { SpeakingPart1Topic } from '../types'

export const SPEAKING_PART1_TOPICS: SpeakingPart1Topic[] = [
  {
    id: 'p1-languages',
    topic: 'Languages & Accents',
    questions: [
      {
        id: 'p1-languages-q1',
        question: 'Which languages do you speak, and how did you pick them up?',
        strategyHint: 'Give a direct answer first, then contrast how each language entered your life.',
        model: {
          audioId: 'sp1-languages-q1',
          text: "I speak two languages fluently, my native language and English, plus just enough conversational Spanish to get by on holiday. School gave me the bare bones of English grammar, though my speaking only really clicked once I started listening to radio interviews and chatting with international classmates.",
          annotations: [
            {
              phrase: 'just enough conversational Spanish to get by',
              tag: 'lr',
              note: 'Precise, understated phrasing for modest proficiency instead of generic "a little bit".',
            },
            {
              phrase: 'only really clicked once I started',
              tag: 'gra',
              note: 'Natural time clause with "once" paired with idiomatic spoken verb "clicked" for a sudden breakthrough.',
            },
          ],
          phrases: [
            { phrase: 'get by on holiday', note: 'Manage basic everyday situations while travelling.' },
            { phrase: 'the bare bones of', note: 'The essential foundation without deeper detail.' },
            { phrase: 'only really clicked', note: 'Suddenly started making intuitive sense.' },
          ],
        },
      },
      {
        id: 'p1-languages-q2',
        question: 'Do you find it easy or tricky to understand unfamiliar regional accents in English?',
        strategyHint: 'Acknowledge the initial adjustment period, then explain what helps your ear adapt.',
        model: {
          audioId: 'sp1-languages-q2',
          text: "At first it can throw me a bit, especially when someone speaks quickly and clips the ends of words. Usually, though, it only takes ten minutes of listening before my ear adjusts to the rhythm. Once I catch the vowel patterns, the rest falls into place fairly smoothly.",
          annotations: [
            {
              phrase: 'clips the ends of words',
              tag: 'lr',
              note: 'Accurate everyday description of fast connected speech without sounding overly technical.',
            },
            {
              phrase: 'Usually, though,',
              tag: 'pr',
              note: 'Parenthetical "though" invites a short rise-fall cadence that signals an effortless pivot.',
            },
          ],
          phrases: [
            { phrase: 'throw me a bit', note: 'Briefly confuse or unsettle me.' },
            { phrase: 'my ear adjusts to', note: 'I gradually get used to hearing an unfamiliar accent.' },
            { phrase: 'falls into place', note: 'Starts becoming clear and easy to follow.' },
          ],
        },
      },
      {
        id: 'p1-languages-q3',
        question: 'Were foreign languages taught well when you were at school?',
        strategyHint: 'Give a balanced verdict in sentence one, then point to one concrete classroom habit.',
        model: {
          audioId: 'sp1-languages-q3',
          text: "Honestly, it was a bit hit-and-miss. We got plenty of practice filling in verb tables and reading short passages, so everyone could pass written tests. What was missing was real spontaneous conversation, which meant most of us froze the first time we had to order coffee abroad.",
          annotations: [
            {
              phrase: 'Honestly, it was a bit hit-and-miss.',
              tag: 'fc',
              note: 'Natural conversational opening that sets an immediate, nuanced stance without hesitation.',
            },
            {
              phrase: 'What was missing was real spontaneous conversation,',
              tag: 'gra',
              note: 'Spoken wh-cleft puts clear emphasis on the core weakness of school classes.',
            },
          ],
          phrases: [
            { phrase: 'a bit hit-and-miss', note: 'Inconsistent in quality; some parts worked well, others did not.' },
            { phrase: 'filling in verb tables', note: 'Doing mechanical grammar exercises.' },
            { phrase: 'froze the first time', note: 'Suddenly went blank under real-life pressure.' },
          ],
        },
      },
      {
        id: 'p1-languages-q4',
        question: 'If you had a free year to learn another language, which one would you choose?',
        strategyHint: 'Name one language right away and tie your choice to a vivid personal motivation.',
        model: {
          audioId: 'sp1-languages-q4',
          text: "I'd probably go for Japanese, partly because I love how differently it frames politeness and context. I know the writing system takes serious patience, so I wouldn't expect miracles in twelve months. Even so, being able to hold relaxed conversations in small neighbourhood shops would feel hugely rewarding.",
          annotations: [
            {
              phrase: 'frames politeness and context',
              tag: 'lr',
              note: 'Sharp lexical choice showing genuine curiosity about how language reflects social nuance.',
            },
            {
              phrase: 'Even so,',
              tag: 'pr',
              note: 'Clean two-syllable stress shift that signals a realistic concession turning back to enthusiasm.',
            },
          ],
          phrases: [
            { phrase: "I'd probably go for", note: 'Natural spoken way to announce a hypothetical choice.' },
            { phrase: 'takes serious patience', note: 'Requires steady, long-term effort.' },
            { phrase: 'expect miracles', note: 'Hope for unrealistically fast progress.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-films',
    topic: 'Films & Documentaries',
    questions: [
      {
        id: 'p1-films-q1',
        question: 'Do you prefer watching films at the cinema or at home?',
        strategyHint: 'Split by mood or film type so your answer sounds realistic rather than black-and-white.',
        model: {
          audioId: 'sp1-films-q1',
          text: "Most weeknights I'm happy enough watching at home, mainly because I can pause to make tea and skip the commute. For visually sweeping films, though, nothing really beats a dark cinema screen. Leaving your phone in your pocket for two hours forces you to stay completely immersed.",
          annotations: [
            {
              phrase: 'For visually sweeping films, though,',
              tag: 'pr',
              note: 'Contrastive stress on "visually sweeping" paired with a light pause before the verdict.',
            },
            {
              phrase: 'Leaving your phone in your pocket for two hours',
              tag: 'gra',
              note: 'Gerund phrase acting cleanly as the subject for concise spoken reflection.',
            },
          ],
          phrases: [
            { phrase: 'happy enough watching', note: 'Perfectly content with a simple option.' },
            { phrase: 'visually sweeping', note: 'Rich in wide cinematography and big-screen scale.' },
            { phrase: 'nothing really beats', note: 'Natural conversational way to express a clear favourite.' },
          ],
        },
      },
      {
        id: 'p1-films-q2',
        question: 'What kind of documentaries tend to hold your attention?',
        strategyHint: 'Name a specific style or subject angle and contrast it with what bores you.',
        model: {
          audioId: 'sp1-films-q2',
          text: "I'm drawn to character-driven documentaries that follow ordinary people doing unusual work, like craftspeople or field scientists. Heavy voice-overs telling me what to feel usually switch me off quite quickly. I much prefer films that step back and let quiet scenes speak for themselves.",
          annotations: [
            {
              phrase: 'character-driven documentaries',
              tag: 'lr',
              note: 'Accurate, natural media term that narrows a broad topic immediately.',
            },
            {
              phrase: 'step back and let quiet scenes speak for themselves',
              tag: 'fc',
              note: 'Smooth figurative phrasing that develops the preference naturally without sounding rehearsed.',
            },
          ],
          phrases: [
            { phrase: 'drawn to', note: 'Naturally attracted to or interested in.' },
            { phrase: 'switch me off', note: 'Cause me to lose interest quickly.' },
            { phrase: 'speak for themselves', note: 'Convey meaning clearly without extra explanation.' },
          ],
        },
      },
      {
        id: 'p1-films-q3',
        question: 'Are there any films from your childhood that you still revisit?',
        strategyHint: 'Name a type of film or specific feeling, then note what changes when you rewatch as an adult.',
        model: {
          audioId: 'sp1-films-q3',
          text: "Yes, a couple of hand-drawn animated films I watched endlessly as a kid still hold up remarkably well. Whenever I put one on during a quiet winter evening, I pick up on gentle jokes and bittersweet moments that went straight over my head at nine years old.",
          annotations: [
            {
              phrase: 'still hold up remarkably well',
              tag: 'lr',
              note: 'Idiomatic everyday phrase meaning a film remains impressive years later.',
            },
            {
              phrase: 'Whenever I put one on',
              tag: 'gra',
              note: 'Flexible habitual clause framing a recurring contrast between past and present viewing.',
            },
          ],
          phrases: [
            { phrase: 'hold up remarkably well', note: 'Still feel fresh and well-made years later.' },
            { phrase: 'pick up on', note: 'Notice subtle details you missed before.' },
            { phrase: 'went straight over my head', note: 'Was too subtle or mature to understand at the time.' },
          ],
        },
      },
      {
        id: 'p1-films-q4',
        question: 'Do you usually check reviews before choosing something to watch?',
        strategyHint: 'Explain your quick filter habit and mention why you avoid reading too much.',
        model: {
          audioId: 'sp1-films-q4',
          text: "I usually glance at a quick rating just to make sure a film isn't a complete waste of two hours, yet I steer clear of detailed reviews. Reading long breakdowns tends to spoil the pacing before you even press play. I'd rather take a trusted friend's recommendation any day.",
          annotations: [
            {
              phrase: 'steer clear of detailed reviews',
              tag: 'lr',
              note: 'Natural colloquial verb phrase meaning deliberately avoid.',
            },
            {
              phrase: "I'd rather take a trusted friend's recommendation any day.",
              tag: 'pr',
              note: 'Falling emphasis on "trusted friend" and relaxed tail "any day" rounds off the turn cleanly.',
            },
          ],
          phrases: [
            { phrase: 'glance at a quick rating', note: 'Do a brief check without reading deeply.' },
            { phrase: 'steer clear of', note: 'Deliberately avoid something.' },
            { phrase: 'spoil the pacing', note: 'Ruin the natural build-up and surprises of a story.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-pets',
    topic: 'Pets & Animals',
    questions: [
      {
        id: 'p1-pets-q1',
        question: 'Did you grow up with any pets at home?',
        strategyHint: 'Answer directly and share one small, vivid habit of the pet or your family.',
        model: {
          audioId: 'sp1-pets-q1',
          text: "We did, actually. When I was about seven, my parents adopted a scruffy rescue terrier who basically ran the household for twelve years. Looking after him taught me early on that having a dog isn't just fun walks in sunshine; it also means getting out in pouring rain before school.",
          annotations: [
            {
              phrase: 'We did, actually.',
              tag: 'fc',
              note: 'Brief, natural elliptical confirmation that mirrors real conversation.',
            },
            {
              phrase: 'basically ran the household',
              tag: 'lr',
              note: 'Playful, warm phrasing that brings the family memory to life immediately.',
            },
          ],
          phrases: [
            { phrase: 'ran the household', note: 'Playfully dominated family routines and attention.' },
            { phrase: 'taught me early on', note: 'Gave me an important lesson at a young age.' },
            { phrase: 'pouring rain', note: 'Natural strong collocation for very heavy rain.' },
          ],
        },
      },
      {
        id: 'p1-pets-q2',
        question: 'What kind of animals are most common as pets where you live?',
        strategyHint: 'Mention the top one or two choices and link them to local housing or lifestyle.',
        model: {
          audioId: 'sp1-pets-q2',
          text: "Dogs and indoor cats are easily the most popular, especially small breeds that cope well with apartment living. Lately, though, I've noticed far more people keeping rescue greyhounds and even ornamental fish tanks. I think busy work schedules push a lot of city dwellers toward lower-maintenance companions.",
          annotations: [
            {
              phrase: 'cope well with apartment living',
              tag: 'lr',
              note: 'Clear, natural collocation explaining why housing shapes pet choices.',
            },
            {
              phrase: 'Lately, though,',
              tag: 'pr',
              note: 'Short time pivot with crisp pausing keeps the shift to a newer trend effortless.',
            },
          ],
          phrases: [
            { phrase: 'easily the most popular', note: 'Clearly the top choice by a wide margin.' },
            { phrase: 'cope well with', note: 'Adapt comfortably to a limiting condition.' },
            { phrase: 'lower-maintenance companions', note: 'Pets that need less daily time and space.' },
          ],
        },
      },
      {
        id: 'p1-pets-q3',
        question: 'Do you think keeping a pet in a small city flat is fair to the animal?',
        strategyHint: 'Avoid an extreme yes or no; show how it depends on the species and the owner.',
        model: {
          audioId: 'sp1-pets-q3',
          text: "It really comes down to matching the animal to the space and the owner's routine. An older cat or a calm small dog can be perfectly content in a flat if someone makes time for daily exercise. Keeping a high-energy working breed cooped up all day, though, feels pretty unfair.",
          annotations: [
            {
              phrase: 'It really comes down to matching',
              tag: 'fc',
              note: 'Conversational framing device that introduces a balanced, thoughtful judgement.',
            },
            {
              phrase: 'cooped up all day',
              tag: 'lr',
              note: 'Apt idiomatic expression for being confined indoors with too little room.',
            },
          ],
          phrases: [
            { phrase: 'comes down to', note: 'Ultimately depends on one key factor.' },
            { phrase: 'perfectly content', note: 'Completely comfortable and relaxed.' },
            { phrase: 'cooped up', note: 'Confined in a small indoor space for too long.' },
          ],
        },
      },
      {
        id: 'p1-pets-q4',
        question: 'Do you enjoy visiting wildlife reserves or aquariums when you travel?',
        strategyHint: 'State your preference clearly and explain the difference between enclosures and open habitats.',
        model: {
          audioId: 'sp1-pets-q4',
          text: "I love open reserves and coastal bird sanctuaries, where you actually have to slow down and spot animals on their own terms. Traditional cramped zoos don't really appeal to me anymore. Watching seals along a rocky shoreline feels far more memorable than seeing anything behind thick glass.",
          annotations: [
            {
              phrase: 'where you actually have to slow down',
              tag: 'gra',
              note: 'Non-defining relative clause smoothly expanding why open reserves feel different.',
            },
            {
              phrase: 'spot animals on their own terms',
              tag: 'lr',
              note: 'Evocative, natural expression capturing the authenticity of seeing wildlife undisturbed.',
            },
          ],
          phrases: [
            { phrase: 'on their own terms', note: 'In their natural environment without forced display.' },
            { phrase: "don't really appeal to me", note: 'Polite, natural way to say you dislike something.' },
            { phrase: 'far more memorable', note: 'Much more likely to stay in your mind.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-clothes',
    topic: 'Clothing & Personal Style',
    questions: [
      {
        id: 'p1-clothes-q1',
        question: 'How would you describe the clothes you wear on a typical day?',
        strategyHint: 'Give a two-word summary first, then add one practical reason behind your choices.',
        model: {
          audioId: 'sp1-clothes-q1',
          text: "I'd say my everyday style is fairly understated and practical. Most days I reach for dark trousers, a plain cotton shirt, and comfortable trainers I can walk miles in. I like outfits that look put-together without making me spend twenty minutes deciding what matches each morning.",
          annotations: [
            {
              phrase: 'fairly understated and practical',
              tag: 'lr',
              note: 'Exact, unforced adjectives that immediately paint a clear picture of personal style.',
            },
            {
              phrase: 'trainers I can walk miles in',
              tag: 'gra',
              note: 'Natural zero-relative clause with stranded preposition, typical of fluent spoken English.',
            },
          ],
          phrases: [
            { phrase: 'understated and practical', note: 'Simple, calm, and easy to wear.' },
            { phrase: 'reach for', note: 'Habitually pick out from your wardrobe.' },
            { phrase: 'look put-together', note: 'Appear neat and intentional without being overdressed.' },
          ],
        },
      },
      {
        id: 'p1-clothes-q2',
        question: 'Has your personal style changed much since you were a teenager?',
        strategyHint: 'Contrast what mattered back then with what guides your choices now.',
        model: {
          audioId: 'sp1-clothes-q2',
          text: "Massively, yes. As a teenager I chased loud logos and whatever trends my friends were wearing, even when the fabrics felt awful. These days I care much more about a clean cut and breathable materials, so my wardrobe is smaller, calmer, and honestly a lot more wearable.",
          annotations: [
            {
              phrase: 'Massively, yes.',
              tag: 'pr',
              note: 'Punchy stressed adverb followed by a brief beat creates lively, natural emphasis.',
            },
            {
              phrase: 'smaller, calmer, and honestly a lot more wearable',
              tag: 'fc',
              note: 'Rhythmic three-part list softened with conversational "honestly" lands the contrast cleanly.',
            },
          ],
          phrases: [
            { phrase: 'chased loud logos', note: 'Bought branded clothes mainly to follow trends.' },
            { phrase: 'a clean cut', note: 'Well-shaped tailoring that fits neatly.' },
            { phrase: 'a lot more wearable', note: 'Much easier to put on and combine day to day.' },
          ],
        },
      },
      {
        id: 'p1-clothes-q3',
        question: 'Do you prefer buying fewer pieces that last, or updating your wardrobe every season?',
        strategyHint: 'Take a clear side and give one tangible example like coats, boots, or knitwear.',
        model: {
          audioId: 'sp1-clothes-q3',
          text: "Definitely fewer pieces that last. I used to pick up cheap jumpers every winter only to watch them lose their shape after three washes. Now I'd much rather save up for one sturdy wool coat or well-made pair of boots that I can wear happily for five winters.",
          annotations: [
            {
              phrase: 'only to watch them lose their shape',
              tag: 'gra',
              note: 'Natural "only to + infinitive" structure expresses a disappointing result concisely.',
            },
            {
              phrase: 'save up for one sturdy wool coat',
              tag: 'lr',
              note: 'Concrete everyday example with natural collocation ("sturdy wool coat") grounds the opinion.',
            },
          ],
          phrases: [
            { phrase: 'lose their shape', note: 'Stretch out or warp after washing.' },
            { phrase: 'save up for', note: 'Set money aside over time for a better purchase.' },
            { phrase: 'well-made', note: 'Crafted with durable stitching and quality fabric.' },
          ],
        },
      },
      {
        id: 'p1-clothes-q4',
        question: 'Are there any occasions when you actually enjoy dressing up formally?',
        strategyHint: 'Pick one realistic event and explain the psychological shift formal clothes create.',
        model: {
          audioId: 'sp1-clothes-q4',
          text: "I do enjoy it for close friends' weddings or milestone family dinners, as long as it's only a few times a year. Putting on something tailored changes your posture and marks the day as special. If I had to wear a formal suit every weekday, though, the novelty would wear off fast.",
          annotations: [
            {
              phrase: 'marks the day as special',
              tag: 'lr',
              note: 'Clean, idiomatic way to express how clothing signals a memorable occasion.',
            },
            {
              phrase: 'If I had to wear a formal suit every weekday, though,',
              tag: 'gra',
              note: 'Second conditional adds an easy hypothetical qualification at the end of the reply.',
            },
          ],
          phrases: [
            { phrase: 'milestone family dinners', note: 'Gatherings celebrating major life events.' },
            { phrase: 'changes your posture', note: 'Makes you stand and carry yourself more attentively.' },
            { phrase: 'the novelty would wear off', note: 'The initial excitement would fade quickly.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-art',
    topic: 'Art, Colours & Museums',
    questions: [
      {
        id: 'p1-art-q1',
        question: 'Are you drawn to any particular colours when you decorate a room or pick everyday things?',
        strategyHint: 'Name a clear palette and explain how those shades make a space feel.',
        model: {
          audioId: 'sp1-art-q1',
          text: "I gravitate toward earthy, muted tones like sage green, warm terracotta, and deep navy. Bright neon shades feel a bit jarring to live with day after day, whereas softer natural colours take the edge off a busy room. Even my notebooks and coffee mugs somehow end up in that exact palette.",
          annotations: [
            {
              phrase: 'gravitate toward earthy, muted tones',
              tag: 'lr',
              note: 'Natural verb collocation paired with accurate colour vocabulary.',
            },
            {
              phrase: 'take the edge off a busy room',
              tag: 'fc',
              note: 'Effortless idiomatic expression explaining the calming effect without stiff adjectives.',
            },
          ],
          phrases: [
            { phrase: 'gravitate toward', note: 'Naturally tend to choose without overthinking.' },
            { phrase: 'a bit jarring', note: 'Slightly harsh or visually uncomfortable.' },
            { phrase: 'take the edge off', note: 'Soften the harshness or visual noise of something.' },
          ],
        },
      },
      {
        id: 'p1-art-q2',
        question: 'Do you ever go to art galleries or small exhibitions in your free time?',
        strategyHint: 'Give a realistic frequency and describe how you like to browse rather than claiming to be an expert.',
        model: {
          audioId: 'sp1-art-q2',
          text: "Every couple of months, yes, especially small free exhibitions I can dip into for forty minutes on a Sunday afternoon. Huge blockbuster galleries can leave me feeling museum-fatigued halfway through. I'd much rather look slowly at twelve strong photographs than sprint past two hundred famous paintings.",
          annotations: [
            {
              phrase: 'dip into for forty minutes',
              tag: 'lr',
              note: 'Casual, natural phrasal verb for visiting briefly without pressure.',
            },
            {
              phrase: 'look slowly at twelve strong photographs than sprint past',
              tag: 'pr',
              note: 'Sharp stress contrast between "look slowly" and "sprint past" highlights the humour and preference.',
            },
          ],
          phrases: [
            { phrase: 'dip into', note: 'Spend a short, unhurried spell enjoying something.' },
            { phrase: 'museum-fatigued', note: 'Mentally tired from taking in too many exhibits at once.' },
            { phrase: 'sprint past', note: 'Rush through without stopping to appreciate details.' },
          ],
        },
      },
      {
        id: 'p1-art-q3',
        question: 'Did you enjoy drawing or making things in art classes at school?',
        strategyHint: 'Be honest about your skill level and point to one tactile activity you liked or disliked.',
        model: {
          audioId: 'sp1-art-q3',
          text: "I loved the hands-on parts like clay modelling and collage, even though my freehand drawing was pretty hopeless. Whenever the teacher asked us to sketch a realistic still life, my apples ended up looking oddly geometric. Still, having an hour each week without right-or-wrong answers was a huge relief.",
          annotations: [
            {
              phrase: 'even though my freehand drawing was pretty hopeless',
              tag: 'gra',
              note: 'Concessive clause with warm self-deprecating tone keeps the spoken register authentic.',
            },
            {
              phrase: 'without right-or-wrong answers',
              tag: 'lr',
              note: 'Concise compound modifier contrasting art with exam-heavy school subjects.',
            },
          ],
          phrases: [
            { phrase: 'hands-on parts', note: 'Practical activities involving making physical things.' },
            { phrase: 'pretty hopeless', note: 'Light-hearted way of admitting you were not skilled at something.' },
            { phrase: 'a huge relief', note: 'A welcome break from pressure.' },
          ],
        },
      },
      {
        id: 'p1-art-q4',
        question: 'Do you think street art and murals make a neighbourhood feel more alive?',
        strategyHint: 'Affirm the value of thoughtful murals, then draw a quick line between art and messy tags.',
        model: {
          audioId: 'sp1-art-q4',
          text: "When it's done thoughtfully, yes, a bold mural on a blank brick wall can transform an otherwise dreary street corner. There's a big difference, though, between commissioned artwork that reflects local history and hurried spray-painted tags. Good street art gives passers-by a small pause in the middle of a commute.",
          annotations: [
            {
              phrase: 'transform an otherwise dreary street corner',
              tag: 'lr',
              note: 'Vivid, natural phrase using "otherwise" to imply what the street would look like without art.',
            },
            {
              phrase: "There's a big difference, though, between",
              tag: 'fc',
              note: 'Smooth spoken distinction that elevates a short Part 1 answer with nuance.',
            },
          ],
          phrases: [
            { phrase: 'an otherwise dreary', note: 'Dull or lifeless if it were not for one brightening feature.' },
            { phrase: 'commissioned artwork', note: 'Art formally requested and approved for a public wall.' },
            { phrase: 'a small pause', note: 'A brief moment of calm attention during a busy day.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-gifts',
    topic: 'Gifts & Birthdays',
    questions: [
      {
        id: 'p1-gifts-q1',
        question: 'How do you usually spend your birthday these days?',
        strategyHint: 'Contrast low-key current habits with big parties and give one concrete detail.',
        model: {
          audioId: 'sp1-gifts-q1',
          text: "I keep things pretty low-key now compared with when I was younger. Instead of throwing a big noisy party, I usually book a table at a good neighbourhood restaurant with four or five close friends. That way we can actually hear each other talk and stretch the evening out properly.",
          annotations: [
            {
              phrase: 'keep things pretty low-key',
              tag: 'lr',
              note: 'Natural everyday phrasing for celebrating quietly without fuss.',
            },
            {
              phrase: 'stretch the evening out properly',
              tag: 'fc',
              note: 'Relaxed spoken phrasal verb capturing an unhurried dinner with friends.',
            },
          ],
          phrases: [
            { phrase: 'keep things low-key', note: 'Keep an event quiet, simple, and relaxed.' },
            { phrase: 'throwing a big party', note: 'Organising a large social gathering.' },
            { phrase: 'stretch the evening out', note: 'Take your time and enjoy the night without rushing.' },
          ],
        },
      },
      {
        id: 'p1-gifts-q2',
        question: 'Do you find it easy to choose gifts for friends and family?',
        strategyHint: 'Mention a small habit that makes picking gifts easier, or admit who is hardest to buy for.',
        model: {
          audioId: 'sp1-gifts-q2',
          text: "It used to stress me out until I started keeping a running note on my phone whenever someone mentions something in passing. If a friend admires a quirky coffee grinder in April, I don't have to panic two days before their birthday in November. My dad is still impossible to shop for, though.",
          annotations: [
            {
              phrase: 'keeping a running note on my phone',
              tag: 'lr',
              note: 'Specific, idiomatic modern habit that sounds completely authentic.',
            },
            {
              phrase: 'My dad is still impossible to shop for, though.',
              tag: 'pr',
              note: 'Playful tag-on sentence with rising-falling intonation gives the reply human warmth.',
            },
          ],
          phrases: [
            { phrase: 'keeping a running note', note: 'Updating one ongoing list whenever ideas come up.' },
            { phrase: 'mentions something in passing', note: 'Says something casually during another conversation.' },
            { phrase: 'impossible to shop for', note: 'Very difficult to find a suitable gift for.' },
          ],
        },
      },
      {
        id: 'p1-gifts-q3',
        question: 'Would you rather receive a practical gift or a total surprise?',
        strategyHint: 'Pick the middle ground or lean one way while showing why thoughtfulness beats price.',
        model: {
          audioId: 'sp1-gifts-q3',
          text: "I lean toward something practical with a slight twist, like a really well-made umbrella or a jar of spice blend I wouldn't normally splurge on myself. Total surprises are lovely in theory, yet I always feel mildly guilty if an ornament ends up gathering dust at the back of a cupboard.",
          annotations: [
            {
              phrase: "wouldn't normally splurge on myself",
              tag: 'lr',
              note: 'Natural spoken verb "splurge" captures a modest luxury without exaggeration.',
            },
            {
              phrase: 'if an ornament ends up gathering dust',
              tag: 'gra',
              note: 'Smooth conditional with "end up + -ing" illustrates an unwanted outcome vividly.',
            },
          ],
          phrases: [
            { phrase: 'with a slight twist', note: 'Useful yet slightly special or unexpected.' },
            { phrase: 'splurge on', note: 'Spend a bit more than usual as a treat.' },
            { phrase: 'gathering dust', note: 'Sitting unused for a long time.' },
          ],
        },
      },
      {
        id: 'p1-gifts-q4',
        question: 'Is there a small gift you received years ago that you still keep?',
        strategyHint: 'Describe one modest object and the memory attached to it.',
        model: {
          audioId: 'sp1-gifts-q4',
          text: "Yes, a tiny brass bookmark my grandmother slipped into a paperback before I left for university. It can't have cost more than a few pounds, yet I've moved it from book to book for nearly eight years now. Every time I open a chapter, it quietly reminds me of her.",
          annotations: [
            {
              phrase: "It can't have cost more than a few pounds,",
              tag: 'gra',
              note: 'Past modal of deduction ("can\'t have + past participle") used naturally in casual speech.',
            },
            {
              phrase: 'quietly reminds me of her',
              tag: 'pr',
              note: 'Softening the pace on "quietly reminds me" matches the sentimental close naturally.',
            },
          ],
          phrases: [
            { phrase: 'slipped into', note: 'Placed gently and quietly inside something.' },
            { phrase: 'moved it from book to book', note: 'Kept reusing the same bookmark over many years.' },
            { phrase: 'quietly reminds me of', note: 'Brings back a warm memory in an understated way.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-weekends',
    topic: 'Weekends & Short Breaks',
    questions: [
      {
        id: 'p1-weekends-q1',
        question: 'What does a genuinely restful weekend look like for you?',
        strategyHint: 'Pair one slow morning ritual with one light outdoor or social activity.',
        model: {
          audioId: 'sp1-weekends-q1',
          text: "For me, it starts with waking up without an alarm and lingering over coffee instead of checking emails straightaway. I like getting outside for a long walk in the afternoon, then cooking something slow on Sunday evening. If I pack too many errands into Saturday, Monday arrives before I've actually unwound.",
          annotations: [
            {
              phrase: 'lingering over coffee',
              tag: 'lr',
              note: 'Evocative everyday verb that conveys unhurried comfort in three words.',
            },
            {
              phrase: "before I've actually unwound",
              tag: 'gra',
              note: 'Present perfect inside a time clause accurately shows incomplete recovery.',
            },
          ],
          phrases: [
            { phrase: 'lingering over coffee', note: 'Taking your time enjoying a drink without rushing.' },
            { phrase: 'pack too many errands into', note: 'Overload your free time with chores.' },
            { phrase: 'actually unwound', note: 'Truly relaxed after a demanding week.' },
          ],
        },
      },
      {
        id: 'p1-weekends-q2',
        question: 'Do you tend to plan your weekends ahead of time or leave them open?',
        strategyHint: 'Describe a realistic balance such as one fixed anchor plus unstructured hours.',
        model: {
          audioId: 'sp1-weekends-q2',
          text: "I prefer a loose framework, usually one solid plan like meeting a friend for brunch and the rest left completely open. If every hour is scheduled, the weekend starts feeling suspiciously like another workweek. Leaving half of Sunday unplanned gives room for spontaneous detours or an afternoon nap.",
          annotations: [
            {
              phrase: 'starts feeling suspiciously like another workweek',
              tag: 'fc',
              note: 'Light, dry humour keeps the spoken tone relaxed and personable.',
            },
            {
              phrase: 'gives room for spontaneous detours',
              tag: 'lr',
              note: 'Natural phrasing capturing unplanned small adventures.',
            },
          ],
          phrases: [
            { phrase: 'a loose framework', note: 'A flexible outline rather than a strict timetable.' },
            { phrase: 'left completely open', note: 'Kept free of appointments or obligations.' },
            { phrase: 'spontaneous detours', note: 'Unplanned stops or changes of direction.' },
          ],
        },
      },
      {
        id: 'p1-weekends-q3',
        question: 'Have your weekend habits changed much over the past few years?',
        strategyHint: 'Use a clean "used to ... whereas now" shift with concrete activities.',
        model: {
          audioId: 'sp1-weekends-q3',
          text: "Quite a bit, yes. A few years ago I'd stay out late on Friday nights and sleep half of Saturday away. Now I'd far rather catch an early morning train to the coast or meet people for lunch while there's still daylight. I get way more out of the same forty-eight hours.",
          annotations: [
            {
              phrase: "A few years ago I'd stay out late",
              tag: 'gra',
              note: 'Natural spoken "would" for past habitual behaviour without overusing "used to".',
            },
            {
              phrase: 'I get way more out of the same forty-eight hours.',
              tag: 'pr',
              note: 'Stressing "way more" and "same" lands a crisp, conversational contrast.',
            },
          ],
          phrases: [
            { phrase: 'sleep half of Saturday away', note: 'Spend most of the morning and early afternoon asleep.' },
            { phrase: 'while there is still daylight', note: 'During the brighter hours of the day.' },
            { phrase: 'get more out of', note: 'Enjoy greater value or satisfaction from the same time.' },
          ],
        },
      },
      {
        id: 'p1-weekends-q4',
        question: 'If you have a long weekend, do you prefer leaving town or staying put?',
        strategyHint: 'Weigh the refresh of a short getaway against the hassle of holiday traffic.',
        model: {
          audioId: 'sp1-weekends-q4',
          text: "Usually I love getting out of town for two nights, even if it's only a small market town an hour away by rail. A change of scenery resets my head far better than staying on the sofa. The only catch is holiday traffic, so I try to travel slightly off-peak.",
          annotations: [
            {
              phrase: 'resets my head',
              tag: 'lr',
              note: 'Natural spoken idiom for clearing mental fatigue.',
            },
            {
              phrase: 'The only catch is holiday traffic,',
              tag: 'fc',
              note: 'Effortless conversational qualifier introducing a minor drawback without sounding negative.',
            },
          ],
          phrases: [
            { phrase: 'a change of scenery', note: 'Spending time in a different place to feel refreshed.' },
            { phrase: 'resets my head', note: 'Clears work stress and refreshes perspective.' },
            { phrase: 'travel slightly off-peak', note: 'Leave earlier or later than the busiest rush.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-handwriting',
    topic: 'Handwriting & Typing',
    questions: [
      {
        id: 'p1-handwriting-q1',
        question: 'How often do you still write things by hand rather than typing them?',
        strategyHint: 'Name two everyday contexts where pen and paper still beat a keyboard.',
        model: {
          audioId: 'sp1-handwriting-q1',
          text: "Probably every day, though mostly for short, personal things like shopping lists, margin notes, and quick to-do checklists. Anything longer than a paragraph goes straight onto a laptop because editing is ten times faster. Still, there's something satisfying about physically crossing a finished task off paper.",
          annotations: [
            {
              phrase: 'Anything longer than a paragraph goes straight onto a laptop',
              tag: 'fc',
              note: 'Crisp, practical rule of thumb that makes the answer feel lived-in.',
            },
            {
              phrase: 'physically crossing a finished task off paper',
              tag: 'lr',
              note: 'Concrete tactile detail showing why handwriting still survives in daily life.',
            },
          ],
          phrases: [
            { phrase: 'margin notes', note: 'Brief thoughts scribbled next to printed text.' },
            { phrase: 'goes straight onto', note: 'Is immediately typed or saved directly on a device.' },
            { phrase: 'crossing a task off', note: 'Drawing a line through a completed item on a list.' },
          ],
        },
      },
      {
        id: 'p1-handwriting-q2',
        question: 'Do you think your handwriting has got neater or messier as an adult?',
        strategyHint: 'Answer candidly with a touch of humour and explain what caused the shift.',
        model: {
          audioId: 'sp1-handwriting-q2',
          text: "Definitely messier, I'm afraid. Back in secondary school I wrote pages of timed essays every week, so my hand stayed in decent practice. Nowadays I type so much that whenever I sign a birthday card, the first two lines look tidy and the last line turns into a rushed scrawl.",
          annotations: [
            {
              phrase: "Definitely messier, I'm afraid.",
              tag: 'pr',
              note: 'Warm falling tone on "I\'m afraid" softens the admission with natural British-style understatement.',
            },
            {
              phrase: 'turns into a rushed scrawl',
              tag: 'lr',
              note: 'Exact, vivid word "scrawl" beats generic "bad handwriting".',
            },
          ],
          phrases: [
            { phrase: 'stayed in decent practice', note: 'Remained steady through regular daily use.' },
            { phrase: 'a rushed scrawl', note: 'Hasty, untidy handwriting.' },
            { phrase: "I'm afraid", note: 'Polite, light-hearted spoken softener.' },
          ],
        },
      },
      {
        id: 'p1-handwriting-q3',
        question: "When you're learning something new, do handwritten notes help you remember it better?",
        strategyHint: 'Link slower writing speed to deeper mental processing.',
        model: {
          audioId: 'sp1-handwriting-q3',
          text: "They really do. When I type in a workshop, I end up transcribing almost word for word without properly digesting any of it. Writing by hand slows me down enough that I have to boil ideas down into my own phrases, and that extra friction makes them stick.",
          annotations: [
            {
              phrase: 'transcribing almost word for word',
              tag: 'lr',
              note: 'Precise phrase contrasting passive copying with active learning.',
            },
            {
              phrase: 'boil ideas down into my own phrases',
              tag: 'fc',
              note: 'Clear, natural phrasal verb that explains the memory mechanism effortlessly.',
            },
          ],
          phrases: [
            { phrase: 'word for word', note: 'Copying every single word exactly as spoken.' },
            { phrase: 'boil ideas down', note: 'Reduce complex information to its essential core.' },
            { phrase: 'makes them stick', note: 'Helps facts or concepts stay in long-term memory.' },
          ],
        },
      },
      {
        id: 'p1-handwriting-q4',
        question: 'Should primary schools still spend time teaching cursive handwriting?',
        strategyHint: 'Give a moderate view: keep basic legibility and motor skills without obsessing over perfection.',
        model: {
          audioId: 'sp1-handwriting-q4',
          text: "I think schools should still teach clear, comfortable handwriting, because forming letters helps young children build fine motor control and read older handwritten documents. That said, spending hours drilling ornate loops feels outdated now. Once kids can write legibly without cramping, typing deserves equal attention.",
          annotations: [
            {
              phrase: 'That said,',
              tag: 'pr',
              note: 'Crisp conversational pivot with a brief pause before introducing the modern caveat.',
            },
            {
              phrase: 'Once kids can write legibly without cramping,',
              tag: 'gra',
              note: 'Subordinate clause sets a practical threshold rather than an absolute rule.',
            },
          ],
          phrases: [
            { phrase: 'fine motor control', note: 'Small, precise hand and finger coordination.' },
            { phrase: 'drilling ornate loops', note: 'Practising overly decorative handwriting styles repeatedly.' },
            { phrase: 'deserves equal attention', note: 'Should be given comparable classroom priority.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-science',
    topic: 'Science & Space',
    questions: [
      {
        id: 'p1-science-q1',
        question: 'Were you curious about science subjects when you were growing up?',
        strategyHint: 'Distinguish between textbook formulas and hands-on curiosity.',
        model: {
          audioId: 'sp1-science-q1',
          text: "I was fascinated by biology and earth science, partly because I could see them working in real life on walks or in the garden. Physics formulas gave me a harder time until a teacher demonstrated them with simple lab experiments. Seeing a principle happen in front of you changes everything.",
          annotations: [
            {
              phrase: 'gave me a harder time',
              tag: 'lr',
              note: 'Relaxed spoken phrasing for struggling with a subject without sounding overly dramatic.',
            },
            {
              phrase: 'Seeing a principle happen in front of you',
              tag: 'gra',
              note: 'Gerund subject smoothly delivers a general takeaway at the close of the answer.',
            },
          ],
          phrases: [
            { phrase: 'fascinated by', note: 'Deeply intrigued and absorbed by a topic.' },
            { phrase: 'gave me a harder time', note: 'Proved more challenging for me to grasp.' },
            { phrase: 'in front of you', note: 'Visibly demonstrated right before your eyes.' },
          ],
        },
      },
      {
        id: 'p1-science-q2',
        question: 'Do you follow news about space exploration or astronomy at all?',
        strategyHint: 'Be honest about your level of interest and cite one kind of event that catches your eye.',
        model: {
          audioId: 'sp1-science-q2',
          text: "I wouldn't call myself a hardcore space enthusiast, though major milestones always pull me in. Whenever a deep-space telescope releases a crisp new image or a lunar probe lands safely, I end up reading articles for an hour. There's something humbling about how vast everything out there is.",
          annotations: [
            {
              phrase: "I wouldn't call myself a hardcore space enthusiast,",
              tag: 'fc',
              note: 'Natural disclaimer that avoids exaggerating interest while opening the door to a real example.',
            },
            {
              phrase: 'something humbling about how vast',
              tag: 'lr',
              note: 'Precise emotional adjective "humbling" captures awe without sounding melodramatic.',
            },
          ],
          phrases: [
            { phrase: 'pull me in', note: 'Catch and hold my attention immediately.' },
            { phrase: 'major milestones', note: 'Significant breakthrough moments in a long project.' },
            { phrase: 'something humbling about', note: 'A quiet sense of perspective and smallness.' },
          ],
        },
      },
      {
        id: 'p1-science-q3',
        question: 'How do you usually come across science stories in everyday life?',
        strategyHint: 'Mention one or two real media channels and explain why clear explanations matter to you.',
        model: {
          audioId: 'sp1-science-q3',
          text: "Mostly through short audio explainers and well-edited science newsletters while I'm commuting to work on the train. I really appreciate journalists who translate dense research papers into plain English without oversimplifying the caveats. Sensational headlines promising miracle overnight cures usually make me scroll right past.",
          annotations: [
            {
              phrase: 'translate dense research papers into plain English',
              tag: 'lr',
              note: 'Crisp, idiomatic description of good science communication.',
            },
            {
              phrase: 'without oversimplifying the caveats',
              tag: 'pr',
              note: 'Clear stress on "oversimplifying" and "caveats" underlines critical thinking naturally.',
            },
          ],
          phrases: [
            { phrase: 'into plain English', note: 'Into clear, everyday language anyone can follow.' },
            { phrase: 'oversimplifying the caveats', note: 'Leaving out the important limits of a study.' },
            { phrase: 'scroll right past', note: 'Ignore an online story without clicking.' },
          ],
        },
      },
      {
        id: 'p1-science-q4',
        question: 'If commercial space travel ever became affordable and safe, would you want to go?',
        strategyHint: 'Give a genuine human reaction balancing wonder with physical nerves.',
        model: {
          audioId: 'sp1-science-q4',
          text: "Part of me would love to look down at the curve of the Earth just once, even for ten minutes of weightlessness. That said, I get slightly uneasy on turbulent domestic flights, so strapping myself onto a rocket might test my nerve. I'd probably wait until a few million people went first.",
          annotations: [
            {
              phrase: 'might test my nerve',
              tag: 'lr',
              note: 'Understated idiomatic phrase meaning push my courage to its limit.',
            },
            {
              phrase: "I'd probably wait until a few million people went first.",
              tag: 'fc',
              note: 'Wry closing joke lands the answer with relaxed, natural personality.',
            },
          ],
          phrases: [
            { phrase: 'the curve of the Earth', note: 'The visible horizon of the planet from orbit.' },
            { phrase: 'test my nerve', note: 'Challenge my courage and composure.' },
            { phrase: 'slightly uneasy', note: 'Mildly anxious or uncomfortable.' },
          ],
        },
      },
    ],
  },
  {
    id: 'p1-teachers',
    topic: 'School Subjects & Teachers',
    questions: [
      {
        id: 'p1-teachers-q1',
        question: 'Which school subject did you look forward to most during the week?',
        strategyHint: 'Name the subject right away and point to the specific classroom activity you enjoyed.',
        model: {
          audioId: 'sp1-teachers-q1',
          text: "Geography was easily my favourite, mostly because it sat right at the crossroads of science and everyday human life. One week we'd be studying river erosion and the next we'd be debating why coastal cities grow the way they do. It never felt trapped inside a textbook.",
          annotations: [
            {
              phrase: 'sat right at the crossroads of',
              tag: 'lr',
              note: 'Fresh spatial metaphor showing how the subject bridged two disciplines.',
            },
            {
              phrase: "One week we'd be studying river erosion and the next we'd be debating",
              tag: 'gra',
              note: 'Parallel past-continuous "would" clauses create brisk, rhythmic spoken variety.',
            },
          ],
          phrases: [
            { phrase: 'at the crossroads of', note: 'Where two distinct fields meet and overlap.' },
            { phrase: 'grow the way they do', note: 'Develop in their particular pattern.' },
            { phrase: 'trapped inside a textbook', note: 'Disconnected from real-world observation.' },
          ],
        },
      },
      {
        id: 'p1-teachers-q2',
        question: 'Was there a subject you struggled with at school that you appreciate more now?',
        strategyHint: 'Name the difficult subject and explain what changed your perspective in adulthood.',
        model: {
          audioId: 'sp1-teachers-q2',
          text: "Statistics, without question. At sixteen it felt like an endless blur of dry formulas and probability tables I couldn't connect to anything real. Nowadays, whenever I read news polls or compare project data at work, I actually wish I'd paid closer attention back then.",
          annotations: [
            {
              phrase: 'Statistics, without question.',
              tag: 'pr',
              note: 'Direct one-word opener plus emphatic tag sets crisp conversational pacing.',
            },
            {
              phrase: "I actually wish I'd paid closer attention back then.",
              tag: 'gra',
              note: 'Past-regret "wish + past perfect" flows completely naturally in speech.',
            },
          ],
          phrases: [
            { phrase: 'without question', note: 'Unmistakably; without hesitation.' },
            { phrase: 'an endless blur of', note: 'A confusing mass of hard-to-distinguish details.' },
            { phrase: 'paid closer attention', note: 'Focused more carefully at the time.' },
          ],
        },
      },
      {
        id: 'p1-teachers-q3',
        question: 'What kind of teacher usually gets the best response from students?',
        strategyHint: 'Highlight one human quality paired with one clear teaching habit.',
        model: {
          audioId: 'sp1-teachers-q3',
          text: "In my experience, it's teachers who stay genuinely curious about their subject without talking down to the room. Students pick up immediately on whether someone actually wants them to understand or is just racing through a syllabus. Setting high expectations while making mistakes feel safe is a rare combination.",
          annotations: [
            {
              phrase: 'without talking down to the room',
              tag: 'lr',
              note: 'Idiomatic expression for avoiding a patronising tone toward learners.',
            },
            {
              phrase: 'making mistakes feel safe',
              tag: 'fc',
              note: 'Concise, insightful summary of an effective classroom climate.',
            },
          ],
          phrases: [
            { phrase: 'talking down to', note: 'Speaking in a condescending way.' },
            { phrase: 'racing through a syllabus', note: 'Rushing through required material without checking understanding.' },
            { phrase: 'a rare combination', note: 'Two valuable qualities that seldom appear together.' },
          ],
        },
      },
      {
        id: 'p1-teachers-q4',
        question: 'Would you ever consider teaching a skill or subject yourself one day?',
        strategyHint: 'Give a realistic "yes, in a specific setting" rather than a vague maybe.',
        model: {
          audioId: 'sp1-teachers-q4',
          text: "I'd love to run small practical workshops someday, maybe mentoring younger colleagues or teaching writing basics to adults. Managing a noisy room of thirty teenagers all day probably isn't my calling, honestly. Still, watching someone's face light up when a tricky concept finally makes sense must be hard to beat.",
          annotations: [
            {
              phrase: "probably isn't my calling, honestly.",
              tag: 'fc',
              note: 'Candid self-knowledge with natural spoken qualifier "honestly" makes the reply genuine.',
            },
            {
              phrase: "watching someone's face light up",
              tag: 'lr',
              note: 'Warm, concrete image describing the reward of helping someone learn.',
            },
          ],
          phrases: [
            { phrase: "isn't my calling", note: 'Is not the vocation I am naturally suited for.' },
            { phrase: 'face light up', note: 'Suddenly show bright understanding or delight.' },
            { phrase: 'hard to beat', note: 'Difficult to top in terms of satisfaction.' },
          ],
        },
      },
    ],
  },
]
