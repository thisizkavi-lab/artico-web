/**
 * Artico IELTS v2: Speaking Curriculum (6 Deep Study Units: s-01 to s-06).
 *
 * Covers the complete 11-14 minute live human-examiner interview across Academic
 * and General Training: scoring reality, Part 1 3-sentence control, Part 2
 * 60-second keyword planning, Part 2 full 2-minute delivery and rounding-off,
 * Part 3 societal reframing across all six analytical functions, and prosody /
 * paraphrase under real-time clock pressure.
 *
 * Audio assets use relative paths `audio/ielts/v2/<id>.m4a` (no leading slash).
 */

export const SPEAKING_LESSONS = [
  {
    id: 's-01',
    number: '01',
    skill: 'speaking',
    track: 'shared',
    partLabel: 'Exam Reality',
    title: 'Inside the 11-14 Minute Speaking Room & Live Scoring Reality',
    minutes: 8,
    lead: 'Speaking is a live, recorded conversation with a certified human examiner. Knowing how the four rubric criteria interact stops you from wasting energy on accent myths or rehearsed scripts.',
    sections: [
      {
        heading: 'What actually happens across the 11 to 14 minutes',
        paragraphs: [
          'The IELTS Speaking test is identical for Academic and General Training candidates. Whether you sit face to face in a quiet test room or over a supervised centre video call, a certified examiner conducts and records the entire interview in three timed stages: Part 1 (4 to 5 minutes of familiar everyday topics), Part 2 (1 minute of preparation plus a 1 to 2 minute long turn and one or two brief rounding-off questions), and Part 3 (4 to 5 minutes of abstract two-way discussion).',
          'Before Part 1 begins, the examiner checks your passport or ID and asks your full name. Those administrative seconds are not graded. Assessment starts the moment the first Part 1 frame opens ("Now let us talk about where you live..." or "Do you work or are you a student?").',
        ],
      },
      {
        heading: 'How the four criteria calculate your band',
        paragraphs: [
          'Examiners award whole-band marks across four equally weighted criteria (25% each): Fluency & Coherence (FC), Lexical Resource (LR), Grammatical Range & Accuracy (GRA), and Pronunciation (PR). Every criterion is evaluated across the full interview rather than averaged part by part, though Part 2 tests sustained narrative control and Part 3 pushes your abstract language ceiling.',
          'Pay close attention to the internal rounding rule: inside Speaking, a single lagging criterion pulls the final score downward on a .25 or .75 average. Scores of 7, 7, 7, and 6 average 6.75 and report as Band 6.5. Scores of 8, 8, 7, and 7 average 7.5 and report as Band 7.5. Fixing your lowest criterion is therefore the fastest route to a higher band.',
        ],
      },
      {
        heading: 'Why examiners spot memorised scripts within ten seconds',
        paragraphs: [
          'Certified examiners hear hundreds of candidates every month. When a candidate switches suddenly from hesitant everyday speech during the ID check into a fast, flat, essay-like recital in Part 1 or Part 2, the examiner recognises rehearsed speech immediately and steers follow-up questions away from the memorised lane.',
          'Memorised idioms stuffed into unnatural places ("every coin has two sides", "over the moon" used for buying groceries) also lock Lexical Resource at Band 6 because they fail the official test of natural appropriateness. Clear, specific, conversational English beats theatrical vocabulary every time.',
        ],
      },
    ],
    table: {
      headers: ['Criterion (25% each)', 'Band 6.0 Ceiling Habit', 'Band 8.0+ Live Performance'],
      rows: [
        [
          'Fluency & Coherence (FC)',
          'Frequent fillers ("actually", "like", "um"), circling back to the opening idea, or stalling mid-clause to hunt for words.',
          'Sustains natural conversational rhythm with rare self-correction; brief pauses are for selecting ideas rather than grammar.',
        ],
        [
          'Lexical Resource (LR)',
          'Everyday wording paired with awkward collocations ("foods", forced textbook idioms) or freezing when an exact word slips.',
          'Precise, natural spoken collocations and phrasal verbs ("rein that in", "take in the atmosphere") plus effortless paraphrase.',
        ],
        [
          'Grammatical Range & Accuracy (GRA)',
          'Chains simple clauses with "and / because / so" and drops articles or verb endings whenever sentences get longer.',
          'Controls past, present perfect, conditionals, and complex time clauses flexibly; the majority of utterances are error-free.',
        ],
        [
          'Pronunciation (PR)',
          'Flat syllable-timed delivery or mid-phrase pauses that make the listener work harder to track key meaning.',
          'Clear thought-group chunking, accurate word stress, contrastive stress, and natural intonation. Any intelligible accent works.',
        ],
      ],
    },
    methodSteps: [
      'Treat the ID check as a calm voice warm-up; speak at your natural conversational volume and pace from the first sentence.',
      'Listen to the first three words of every examiner prompt so your opening verb tense matches the exact question asked.',
      'Replace forced textbook idioms with exact everyday verbs and natural collocations.',
      'Audit recordings against all four criteria separately so one Band 6 habit cannot drag down three Band 7 strengths.',
    ],
    workedLab: {
      kind: 'speaking-model',
      title: 'Band 6.0 vs. Band 8.0 Live Comparison Across All Four Criteria',
      instruction: 'Play the audio to hear two candidates answer the exact same examiner prompt ("When you visit somewhere new, do you tend to take a lot of photographs, or do you prefer to leave your phone in your pocket?"), then compare the transcript differences below.',
      audio: 'audio/ielts/v2/ss-s01-compare.m4a',
      audioTitle: 'Band 6.0 vs. Band 8.0 Side-by-Side Audio Comparison',
      accentLabel: 'British examiner + Band 6.0 and Band 8.0 candidate models · ~1:15',
      prompt: 'When you visit somewhere new, do you tend to take a lot of photographs, or do you prefer to leave your phone in your pocket?',
      band6Sample:
        'Well, actually, taking photographs is very important for me when I go to a new place. Because, um, memories can fade away very fast, so I take many pictures of, like, buildings and foods and streets. Actually, last year I went to Lisbon and I took maybe three hundred photos on my phone. Sometimes my friend said I look at screen too much, which is maybe true, um, because every coin has two sides. So yeah, I definitely take a lot of photos.\n\n[Rubric audit: FC 6 repeated fillers & circular ending · LR 6 awkward plural "foods" & forced cliché "every coin has two sides" · GRA 6 dropped article "at screen" · PR 6 flat rhythm & mid-phrase hesitations.]',
      band8Sample:
        'I used to snap photos of almost everything, to be honest, but over the last couple of years I have tried to rein that in. These days I will take half a dozen deliberate shots of the light or an unusual doorway, and then tuck my phone away so I actually take in the atmosphere. I found that whenever I spent a trip framing pictures, I barely remembered what the street sounded or smelled like afterwards.\n\n[Rubric audit: FC 8 effortless flow across a clear past-to-present shift · LR 8 natural idioms ("rein that in", "deliberate shots", "tuck my phone away", "framing pictures") · GRA 8 clean "used to" + present perfect + "whenever" clause · PR 8 clear contrastive stress ("USED to" vs "THESE days").]',
      criteriaBreakdown: [
        {
          code: 'FC',
          criterion: 'Fluency & Coherence',
          band6Score: 6,
          band8Score: 8,
          band6Note: 'Relies on repeated fillers ("actually", "um", "like", "so yeah") and circles back to the opening point.',
          band8Note: 'Flows smoothly across a past-vs-present shift with pauses strictly at natural clause boundaries.',
        },
        {
          code: 'LR',
          criterion: 'Lexical Resource',
          band6Score: 6,
          band8Score: 8,
          band6Note: 'Basic adjectives paired with an unnatural idiom ("every coin has two sides") and an awkward plural ("foods").',
          band8Note: 'Natural spoken collocations ("rein that in", "deliberate shots", "tuck my phone away", "take in the atmosphere").',
        },
        {
          code: 'GRA',
          criterion: 'Grammatical Range & Accuracy',
          band6Score: 6,
          band8Score: 8,
          band6Note: 'Drops an article ("look at screen") and chains short statements with "and / because / so".',
          band8Note: 'Controls "used to", present perfect ("have tried"), habitual "will", and complex time clauses cleanly.',
        },
        {
          code: 'PR',
          criterion: 'Pronunciation',
          band6Score: 6,
          band8Score: 8,
          band6Note: 'Generally clear words, but flat syllable-timed rhythm and mid-phrase pauses force extra listener effort.',
          band8Note: 'Clean thought-group chunking and audible contrastive stress on key meaning shifts.',
        },
      ],
      audioScript: [
        { speaker: 'Examiner', text: 'When you visit somewhere new, do you tend to take a lot of photographs, or do you prefer to leave your phone in your pocket?' },
        { speaker: 'Candidate A', text: 'Well, actually, taking photographs is very important for me when I go to a new place. Because, um, memories can fade away very fast, so I take many pictures of, like, buildings and foods and streets. Actually, last year I went to Lisbon and I took maybe three hundred photos on my phone. Sometimes my friend said I look at screen too much, which is maybe true, um, because every coin has two sides. So yeah, I definitely take a lot of photos.' },
        { speaker: 'Candidate B', text: 'I used to snap photos of almost everything, to be honest, but over the last couple of years I have tried to rein that in. These days I will take half a dozen deliberate shots of the light or an unusual doorway, and then tuck my phone away so I actually take in the atmosphere. I found that whenever I spent a trip framing pictures, I barely remembered what the street sounded or smelled like afterwards.' },
      ],
    },
    check: {
      prompt: 'A Speaking candidate receives FC 7, LR 7, GRA 7, and PR 6. What is their official Speaking band score?',
      options: ['7.0', '6.5', '6.75', '6.0'],
      answer: 1,
      why: 'Inside Speaking (and Writing), four criteria scores average 27 / 4 = 6.75 and map downward to Band 6.5. Only the final four-skill overall average rounds .75 upward.',
    },
  },
  {
    id: 's-02',
    number: '02',
    skill: 'speaking',
    track: 'shared',
    partLabel: 'Part 1',
    title: 'Part 1 Precision: Crisp, Natural 3-Sentence Answers',
    minutes: 7,
    lead: 'Part 1 is a brisk 4-to-5-minute warm-up covering 10 to 12 familiar questions. Answers that are too short starve the examiner of language; mini-speeches sound rehearsed and invite interruptions.',
    sections: [
      {
        heading: 'The 3-sentence Part 1 sweet spot (15 to 25 seconds)',
        paragraphs: [
          'In Part 1, the examiner moves across three short topic frames: first your work, study, or home, followed by two everyday topics such as music, handwriting, or weekend errands. You do not need abstract philosophy here. You need crisp, natural, unforced conversation.',
          'The cleanest way to hit the right length every single time is a three-move rhythm: (1) give a direct answer in your first breath, (2) add one concrete reason or specific everyday detail, and (3) close with a brief contrast, habit shift, or mild qualifier.',
        ],
        bullets: [
          'Sentence 1 - Direct Answer: Answer the exact question straight away using natural paraphrasing instead of repeating the prompt word for word.',
          'Sentence 2 - Concrete Reason or Detail: Anchor the reply in one real habit, time of day, or concrete example so it sounds genuinely spoken.',
          'Sentence 3 - Brief Contrast or Qualifier: Add a short "That said...", "Even so...", or "Unless..." turn. That final move naturally generates complex grammar and contrastive intonation.',
        ],
      },
      {
        heading: 'Two Part 1 habits that silently cap scores at Band 6',
        paragraphs: [
          'Habit 1 is the one-line dead end ("Yes, I like listening to music because it is relaxing."). The examiner is forced to prompt "Why?" repeatedly, and you never show tense variety or natural collocation.',
          'Habit 2 is the over-prepared monologue. If you try to deliver a 60-second speech in Part 1, the examiner has to cut in to protect the test clock. Worse, rambling beyond three or four sentences usually causes self-repetition and drifting off topic.',
        ],
      },
      {
        heading: 'Matching the tense hidden inside the question',
        paragraphs: [
          'Listen closely to the first two words of every Part 1 prompt. "Did you..." calls for clean past simple or "used to". "Have you ever..." calls for present perfect shifting into past simple for the specific memory. "Would you like to..." invites conditional language ("I would love to, provided I had the time..."). Catching that grammar cue in the first half-second raises Grammatical Range & Accuracy automatically.',
        ],
      },
    ],
    methodSteps: [
      'Spot the question verb ("Do you...", "Did you...", "Have you ever...", "Would you...") and match that tense in sentence 1.',
      'State your direct answer cleanly without memorised warm-up clichés ("Well, to be frank, that is a fascinating question...").',
      'Support it with one concrete everyday detail (a time of week, a venue, or a specific habit).',
      'Close with a brief contrast or qualifier ("That said...", "Even so...") and stop cleanly on a falling tone.',
    ],
    workedLab: {
      kind: 'speaking-model',
      title: 'Part 1 Three-Sentence Clinic: Music, Instruments & Live Concerts',
      instruction: 'Play the audio to hear three Band 8.0 Part 1 turns on music and live venues, then compare the Band 6 dead-end / rambling traps against the crisp 3-sentence models (Direct Answer -> Concrete Reason/Detail -> Brief Contrast).',
      audio: 'audio/ielts/v2/ss-s02-part1.m4a',
      audioTitle: 'Part 1 Crisp 3-Sentence Models (Music & Live Venues)',
      accentLabel: 'Australian examiner + Band 8.0 candidate · 3 Part 1 turns · ~1:25',
      band6Sample:
        'Q1 (What kind of music during the week?):\n"I usually listen to pop and jazz because it makes me feel happy and relaxed." [Too short: 15 words, forces an examiner "Why?" follow-up.]\n\nQ2 (Did you ever learn an instrument?):\n"Well, learning an instrument is very beneficial for children\'s brain development. When I was eight my mother bought a keyboard and I went to a teacher every Wednesday, and I practiced scales, and we had a concert in December..." [Rambling opener + chained "and" clauses.]\n\nQ3 (Live concerts vs. headphones?):\n"I prefer headphones at home because concert tickets are too expensive and stadiums are very crowded." [Flat single-sentence answer with zero nuance.]',
      band8Sample:
        'Q1 (What kind of music during the week?):\n[Direct] On weekdays I mostly stick to instrumental acoustic playlists or mellow jazz. [Detail] Anything with heavy lyrics tends to pull my attention away whenever I am answering emails or writing reports. [Contrast] That said, once Friday evening rolls around, I usually switch to upbeat funk or indie tracks while I tidy up.\n\nQ2 (Did you ever learn an instrument?):\n[Direct] I took piano lessons for about three years in primary school, though I cannot claim I was particularly dedicated. [Detail] I loved picking out short film themes by ear, but the moment my teacher assigned long classical scales, my motivation vanished. [Contrast] Even so, having that basic grounding still helps me read rhythm when I sing along to songs.\n\nQ3 (Live concerts vs. headphones?):\n[Direct] Day to day, headphones win hands down because I can control the volume and hear subtle background instruments clearly. [Detail] Still, nothing really matches the energy of a small acoustic venue where the crowd actually listens instead of filming the whole set. [Contrast] I would choose an intimate gig over a massive stadium show any day.',
      examples: [
        {
          id: 's02-ex1',
          question: 'What kind of music do you usually listen to during the week?',
          band8: 'On weekdays I mostly stick to instrumental acoustic playlists or mellow jazz. Anything with heavy lyrics tends to pull my attention away whenever I am answering emails or writing reports. That said, once Friday evening rolls around, I usually switch to upbeat funk or indie tracks while I tidy up.',
          parts: {
            direct: 'On weekdays I mostly stick to instrumental acoustic playlists or mellow jazz.',
            detail: 'Anything with heavy lyrics tends to pull my attention away whenever I am answering emails or writing reports.',
            contrast: 'That said, once Friday evening rolls around, I usually switch to upbeat funk or indie tracks while I tidy up.',
          },
        },
        {
          id: 's02-ex2',
          question: 'Did you ever learn to play a musical instrument when you were younger?',
          band8: 'I took piano lessons for about three years in primary school, though I cannot claim I was particularly dedicated. I loved picking out short film themes by ear, but the moment my teacher assigned long classical scales, my motivation vanished. Even so, having that basic grounding still helps me read rhythm when I sing along to songs.',
          parts: {
            direct: 'I took piano lessons for about three years in primary school, though I cannot claim I was particularly dedicated.',
            detail: 'I loved picking out short film themes by ear, but the moment my teacher assigned long classical scales, my motivation vanished.',
            contrast: 'Even so, having that basic grounding still helps me read rhythm when I sing along to songs.',
          },
        },
        {
          id: 's02-ex3',
          question: 'Do you prefer listening to music at live concerts or through headphones at home?',
          band8: 'Day to day, headphones win hands down because I can control the volume and hear subtle background instruments clearly. Still, nothing really matches the energy of a small acoustic venue where the crowd actually listens instead of filming the whole set. I would choose an intimate gig over a massive stadium show any day.',
          parts: {
            direct: 'Day to day, headphones win hands down because I can control the volume and hear subtle background instruments clearly.',
            detail: 'Still, nothing really matches the energy of a small acoustic venue where the crowd actually listens instead of filming the whole set.',
            contrast: 'I would choose an intimate gig over a massive stadium show any day.',
          },
        },
      ],
      audioScript: [
        { speaker: 'Examiner', text: 'Let us talk about music. What kind of music do you usually listen to during the week?' },
        { speaker: 'Candidate', text: 'On weekdays I mostly stick to instrumental acoustic playlists or mellow jazz. Anything with heavy lyrics tends to pull my attention away whenever I am answering emails or writing reports. That said, once Friday evening rolls around, I usually switch to upbeat funk or indie tracks while I tidy up.' },
        { speaker: 'Examiner', text: 'Did you ever learn to play a musical instrument when you were younger?' },
        { speaker: 'Candidate', text: 'I took piano lessons for about three years in primary school, though I cannot claim I was particularly dedicated. I loved picking out short film themes by ear, but the moment my teacher assigned long classical scales, my motivation vanished. Even so, having that basic grounding still helps me read rhythm when I sing along to songs.' },
        { speaker: 'Examiner', text: 'Do you prefer listening to music at live concerts or through headphones at home?' },
        { speaker: 'Candidate', text: 'Day to day, headphones win hands down because I can control the volume and hear subtle background instruments clearly. Still, nothing really matches the energy of a small acoustic venue where the crowd actually listens instead of filming the whole set. I would choose an intimate gig over a massive stadium show any day.' },
      ],
    },
    check: {
      prompt: 'What is the main advantage of adding a brief contrast or qualifier as the third sentence of a Part 1 reply?',
      options: [
        'It stretches your answer past one minute so the examiner skips remaining questions',
        'It naturally produces complex clauses, tense shifts, and contrastive stress without sounding rehearsed',
        'It lets you avoid answering the examiner\'s direct question',
        'It allows you to reuse one memorised sentence across every topic',
      ],
      answer: 1,
      why: 'A short contrast ("That said...", "Even so...", "Unless...") gives you natural complex syntax, authentic nuance, and expressive intonation while keeping your reply comfortably around 20 seconds.',
    },
  },
  {
    id: 's-03',
    number: '03',
    skill: 'speaking',
    track: 'shared',
    partLabel: 'Part 2',
    title: 'Part 2 Planning: Using the 60-Second Prep Clock Wisely',
    minutes: 8,
    lead: 'Running out of ideas at the 55-second mark is almost always a planning failure, not a vocabulary failure. Learn how to turn 60 seconds and a small notepad into a reliable 2-minute roadmap.',
    sections: [
      {
        heading: 'Why writing full sentences during prep ruins delivery',
        paragraphs: [
          'In Part 2, the examiner hands you a cue card, a small piece of paper, and a pencil, then gives you exactly one minute to prepare. Most Band 6 candidates panic and try to write out three full opening sentences word for word.',
          'When the minute ends, those three written sentences take only 18 seconds to read aloud. Worse, reading off paper flattens your eye contact and intonation, and the moment your notes run dry, your fluency collapses into awkward silence while you invent a second half from scratch.',
        ],
      },
      {
        heading: 'The 4-zone keyword map (12 to 18 words maximum)',
        paragraphs: [
          'Spend the first 10 seconds picking a real, vivid memory or concrete example rather than hunting for an impressive story. An ordinary object or modest day that you actually remember clearly always generates richer detail than an invented epic.',
          'Use the remaining 50 seconds to divide the notepad into four quick zones that naturally span two full minutes: Past Context (how it entered your life), Core Story & Sensory Detail (what it looks/feels like or what happened), One Specific Incident (a single concrete moment that carries the second minute), and Present Reflection (why it still matters today). Jot sharp nouns, strong verbs, and two exact collocations rather than complete sentences.',
        ],
        bullets: [
          'Zone 1 - Past Context (0:00-0:25): When, where, and who was involved. Anchors past tenses immediately.',
          'Zone 2 - Core Picture (0:25-0:55): Two concrete sensory or practical details instead of vague adjectives ("very nice").',
          'Zone 3 - One Concrete Incident (0:55-1:35): A single real mini-story or memorable occasion. This single zone eliminates the 60-second wall.',
          'Zone 4 - Present Reflection (1:35-2:00): What it means now or how you would feel without it. Unlocks present perfect and conditionals.',
        ],
      },
      {
        heading: 'You do not need to tick the bullets in rigid order',
        paragraphs: [
          'Many learners treat the three cue-card bullets like a stiff checklist ("First, what it is. Second, who made it. Third, how she uses it."). That creates choppy transitions. The card reads "You should say" as a helpful prompt: staying squarely on the core topic and weaving the details into one coherent arc scores much higher for Fluency & Coherence.',
        ],
      },
    ],
    table: {
      headers: ['Prep Zone', 'Target Window', 'What to Jot (Keywords Only)', 'Grammar It Unlocks'],
      rows: [
        ['1. Past Context', '0:00-0:25', 'Cedar sewing box / Uncle Gordon (joiner) / 1994 wedding', 'Past simple + past perfect background'],
        ['2. Core Story & Detail', '0:25-0:55', 'Dovetail joints - zero nails / worn brass clasp / 3 tiers', 'Relative clauses + concrete descriptive nouns'],
        ['3. Specific Incident', '0:55-1:35', '2019 house move scare / mended interview coat button', 'Narrative past continuous + direct contrast'],
        ['4. Present Reflection', '1:35-2:00', 'Outlasts flat-pack furniture / tangible family craft', 'Present perfect + second conditional'],
      ],
    },
    methodSteps: [
      'Commit to one genuine, specific memory inside the first 10 seconds; never waste half your prep minute debating between three ideas.',
      'Draw a quick cross on your notepad to create four zones: Past Context, Core Detail, Specific Incident, and Reflection.',
      'Write 3 to 4 crisp keyword triggers per zone (nouns and strong verbs only, never full sentences).',
      'Glance down only between zones while speaking so your voice stays conversational and expressive.',
    ],
    workedLab: {
      kind: 'speaking-prep',
      title: 'Interactive 60-Second Prep Clock & Keyword Scratchpad',
      instruction: 'Start the real 60-second timer below and map out 12 to 18 trigger keywords across Past Context -> Core Story -> Specific Incident -> Reflection. Avoid writing full sentences, then compare your notes with the Band 8 model map.',
      cueTopic: 'Describe a handmade gift or family object that means a great deal to someone close to you.',
      bullets: [
        'what the object is and what it looks like',
        'who made it or where it came from',
        'how the person uses or looks after it',
        'and explain why it carries such strong personal value.',
      ],
      sampleNotes: [
        'PAST: cedar sewing box, Uncle Gordon (retired joiner), 1994 wedding gift',
        'CORE: dovetail joints (zero nails), worn brass clasp, three folding tiers, faint timber smell',
        'INCIDENT: 2019 house move (box briefly mislaid in van), later mended my interview coat button at kitchen table',
        'REFLECTION: built to outlast flat-pack furniture, tangible link to family craft, would rescue first in a storm',
      ],
      badNotes: {
        label: 'Band 6 Trap: Full-Sentence Script (runs out at 0:25)',
        text: 'Today I would like to talk about a wooden box that my grandfather made for my mother. It is brown and very beautiful and old. She keeps her letters inside it because it reminds her of him...',
        whyItFails: 'Burns 45 seconds writing three basic sentences, leaves zero concrete scene for minute two, and flattens intonation into reading aloud.',
      },
    },
    check: {
      prompt: 'During the 60-second Part 2 preparation window, which note-taking habit best prevents running out of material at the 1-minute mark?',
      options: [
        'Writing a polished 50-word introduction word for word so you start confidently',
        'Jotting 12 to 18 short keyword triggers across past context, core detail, one specific incident, and reflection',
        'Listing ten rare synonyms from memory before reading the cue card',
        'Copying the exact bullet points from the cue card onto your paper',
      ],
      answer: 1,
      why: 'Short keyword triggers across four timeline zones (especially including one concrete incident) give you natural fuel for the entire two minutes while protecting eye contact and spontaneous intonation.',
    },
  },
  {
    id: 's-04',
    number: '04',
    skill: 'speaking',
    track: 'shared',
    partLabel: 'Part 2',
    title: 'Part 2 Delivery: Sustaining 2 Full Minutes & Rounding-Off Replies',
    minutes: 9,
    lead: 'A strong Part 2 talk sounds like an engaging two-minute story told to an attentive listener, not a hurried summary that collapses at 50 seconds. Learn how pacing, signposting, and brief rounding-off replies work together.',
    sections: [
      {
        heading: 'Why being stopped at 2:00 is a positive sign',
        paragraphs: [
          'Examiners time Part 2 with a stopwatch and are required to stop every candidate once two full minutes have elapsed ("Thank you..."). Many test-takers panic when the examiner raises a hand or speaks over their final sentence, assuming they talked too much or went off track.',
          'In reality, being stopped cleanly at 2:00 confirms that you sustained fluent connected speech across the full window. Finishing at 50 seconds forces the examiner to gesture for you to keep going, which adds stress and exposes thin development. Aim to pace your four story zones so you enter your Reflection stage naturally around 1:35 to 1:55.',
        ],
      },
      {
        heading: 'Pacing a full 2-minute monologue without rushing',
        paragraphs: [
          'Nervous candidates often sprint at 190 words per minute, burn through all four zones in 70 seconds, and then repeat themselves awkwardly for the final 45 seconds. Speaking at a steady, conversational 145 to 155 words per minute produces roughly 255 to 290 words across 1 minute 45 seconds to 1 minute 55 seconds.',
          'Use quiet, natural spoken signposts to shift cleanly from one beat to the next: "To put it in context...", "What stayed with me most, though...", and "Looking back...". Each signpost opens a fresh grammatical frame without sounding like a written essay.',
        ],
      },
      {
        heading: 'Handling the 1 or 2 rounding-off questions smoothly',
        paragraphs: [
          'Immediately after your long turn, the examiner usually asks one or two brief rounding-off questions tied to your talk (such as "Would you recommend that place to friends?" or "Do you still visit places like that often?").',
          'Keep rounding-off replies brief and conversational: one or two natural sentences (8 to 15 seconds) are all that is needed. Do not start a second speech; the examiner is transitioning smoothly into Part 3.',
        ],
      },
    ],
    methodSteps: [
      'Open cleanly with the scene ("I would like to talk about...") instead of reciting cue-card bullet labels aloud.',
      'Hold a calm 150 wpm speaking pace; pause briefly between thought groups so listeners absorb concrete details.',
      'Spend at least 35 seconds zoomed in on one vivid turning point or sensory moment during minute two.',
      'When the examiner says "Thank you" and asks a rounding-off question, reply in 1 to 2 crisp sentences and stop cleanly.',
    ],
    workedLab: {
      kind: 'speaking-model',
      title: 'Full 1:47 Band 8.0 Part 2 Model Monologue + Rounding-Off Replies',
      instruction: 'Listen to the complete 267-word Band 8.0 monologue on a coastal maritime museum (paced naturally at ~150 wpm for 1 minute 47 seconds), followed by two crisp rounding-off replies.',
      audio: 'audio/ielts/v2/ss-s04-part2-full.m4a',
      audioTitle: 'Full 2-Minute Part 2 Band 8.0 Model + Rounding-Off Replies',
      accentLabel: 'Clear British/Irish Band 8.0 candidate + examiner · ~2:10',
      modelTranscript:
        'I would like to talk about a small maritime and lighthouse museum I stumbled across about two years ago on the southern coast of Ireland. I had actually driven out there hoping to walk the cliff trail, but a sideways October drizzle ruled that out within ten minutes, so I ducked into an old whitewashed signal house right beside the harbour wall just to stay dry. From the outside it looked modest enough, barely three rooms wide, yet the moment I stepped indoors it completely drew me in. Instead of glossy touchscreens or loud introductory videos, the curator had arranged original salt-stained gear along bare stone benches: heavy wool oilskins, hand-drawn coastal charts, brass compasses, and a towering glass Fresnel lens that still caught the grey harbour light whenever you walked past it. What stayed with me most, though, was a narrow glass cabinet holding the handwritten logbooks of nineteenth- and twentieth-century lighthouse keepers. One page was opened to a February storm in 1954, where the clockwork mechanism that rotated the main beam had jammed in freezing gales. In remarkably steady cursive, the duty keeper recorded cranking the heavy iron gear by hand in twenty-minute shifts for eleven straight hours until a supply boat could clear the reef. Standing there reading his matter-of-fact notes, with rain drumming against the thick stone walls outside, gave me goosebumps in a way huge national galleries rarely do. Looking back, I still remember it so vividly because it honoured ordinary quiet reliability rather than famous battles or royalty, and it reminded me how much unseen human effort keeps coastal life safe.',
      roundingOff:
        'Q1 ("Would you recommend that museum to someone who is not normally interested in history?"): "Definitely, especially if they dislike huge crowded museums. You can walk through the whole building in forty minutes, and the storm logbooks feel more like real adventure stories than textbook history." | Q2 ("Do you tend to visit small local museums often when you travel?"): "I make a point of seeking them out now, actually. Ever since that afternoon, I have found that tiny volunteer-run collections often tell you far more about a town than the headline tourist stops."',
      cueCard: {
        topic: 'Describe a museum, gallery, or historical exhibition that left a strong impression on you.',
        leadIn: 'You should say:',
        bullets: [
          'where it was and when you visited it',
          'what kinds of displays or exhibits you saw there',
          'what surprised or fascinated you most about it',
        ],
        finalLine: 'and explain why you still remember it so clearly.',
        prepNotes: [
          'North Head Maritime & Lighthouse Museum - wet Tuesday in October (Cork coast)',
          'stone signal house / wool oilskins / brass compasses / glass Fresnel lens',
          '1954 February gale logbook - keeper cranked main lamp gear by hand for 11 hours',
          'no flashy screens - honoured quiet reliability and unseen coastal labour',
        ],
        modelTranscript:
          'I would like to talk about a small maritime and lighthouse museum I stumbled across about two years ago on the southern coast of Ireland. I had actually driven out there hoping to walk the cliff trail, but a sideways October drizzle ruled that out within ten minutes, so I ducked into an old whitewashed signal house right beside the harbour wall just to stay dry. From the outside it looked modest enough, barely three rooms wide, yet the moment I stepped indoors it completely drew me in. Instead of glossy touchscreens or loud introductory videos, the curator had arranged original salt-stained gear along bare stone benches: heavy wool oilskins, hand-drawn coastal charts, brass compasses, and a towering glass Fresnel lens that still caught the grey harbour light whenever you walked past it. What stayed with me most, though, was a narrow glass cabinet holding the handwritten logbooks of nineteenth- and twentieth-century lighthouse keepers. One page was opened to a February storm in 1954, where the clockwork mechanism that rotated the main beam had jammed in freezing gales. In remarkably steady cursive, the duty keeper recorded cranking the heavy iron gear by hand in twenty-minute shifts for eleven straight hours until a supply boat could clear the reef. Standing there reading his matter-of-fact notes, with rain drumming against the thick stone walls outside, gave me goosebumps in a way huge national galleries rarely do. Looking back, I still remember it so vividly because it honoured ordinary quiet reliability rather than famous battles or royalty, and it reminded me how much unseen human effort keeps coastal life safe.',
        wordCount: 267,
        estimatedDurationSec: 107,
        roundingOffReplies: [
          {
            question: 'Would you recommend that museum to someone who is not normally interested in history?',
            band8Reply: 'Definitely, especially if they dislike huge crowded museums. You can walk through the whole building in forty minutes, and the storm logbooks feel more like real adventure stories than textbook history.',
            note: 'Two crisp sentences (~11 seconds) answering directly without launching a second speech.',
          },
          {
            question: 'Do you tend to visit small local museums often when you travel?',
            band8Reply: 'I make a point of seeking them out now, actually. Ever since that afternoon, I have found that tiny volunteer-run collections often tell you far more about a town than the headline tourist stops.',
            note: 'Connects naturally back to the talk using present perfect ("I have found") and finishes cleanly.',
          },
        ],
      },
      audioScript: [
        { speaker: 'Candidate', text: 'I would like to talk about a small maritime and lighthouse museum I stumbled across about two years ago on the southern coast of Ireland. I had actually driven out there hoping to walk the cliff trail, but a sideways October drizzle ruled that out within ten minutes, so I ducked into an old whitewashed signal house right beside the harbour wall just to stay dry. From the outside it looked modest enough, barely three rooms wide, yet the moment I stepped indoors it completely drew me in. Instead of glossy touchscreens or loud introductory videos, the curator had arranged original salt-stained gear along bare stone benches: heavy wool oilskins, hand-drawn coastal charts, brass compasses, and a towering glass Fresnel lens that still caught the grey harbour light whenever you walked past it. What stayed with me most, though, was a narrow glass cabinet holding the handwritten logbooks of nineteenth- and twentieth-century lighthouse keepers. One page was opened to a February storm in 1954, where the clockwork mechanism that rotated the main beam had jammed in freezing gales. In remarkably steady cursive, the duty keeper recorded cranking the heavy iron gear by hand in twenty-minute shifts for eleven straight hours until a supply boat could clear the reef. Standing there reading his matter-of-fact notes, with rain drumming against the thick stone walls outside, gave me goosebumps in a way huge national galleries rarely do. Looking back, I still remember it so vividly because it honoured ordinary quiet reliability rather than famous battles or royalty, and it reminded me how much unseen human effort keeps coastal life safe.' },
        { speaker: 'Examiner', text: 'Thank you. Would you recommend that museum to someone who is not normally interested in history?' },
        { speaker: 'Candidate', text: 'Definitely, especially if they dislike huge crowded museums. You can walk through the whole building in forty minutes, and the storm logbooks feel more like real adventure stories than textbook history.' },
        { speaker: 'Examiner', text: 'Do you tend to visit small local museums often when you travel?' },
        { speaker: 'Candidate', text: 'I make a point of seeking them out now, actually. Ever since that afternoon, I have found that tiny volunteer-run collections often tell you far more about a town than the headline tourist stops.' },
      ],
    },
    check: {
      prompt: 'If the Speaking examiner raises a hand and says "Thank you" at the 2-minute mark of your Part 2 monologue, what does that indicate?',
      options: [
        'You talked off topic and lost Fluency marks',
        'You exceeded a strict word cap and received a penalty',
        'Your two-minute window is complete; sustaining speech cleanly until the examiner stops you is completely normal and positive',
        'You forgot to answer one of the bullet points in order',
      ],
      answer: 2,
      why: 'Examiners are strictly required to stop Part 2 at two minutes to preserve test timing. Reaching the 2-minute mark smoothly shows strong sustained Fluency & Coherence.',
    },
  },
  {
    id: 's-05',
    number: '05',
    skill: 'speaking',
    track: 'shared',
    partLabel: 'Part 3',
    title: 'Part 3 Analysis: Stepping Up From Personal Stories to Societal Thinking',
    minutes: 9,
    lead: 'Part 3 is where Band 7 and Band 8 are won. The examiner stops asking about your personal life and probes how trends, trade-offs, and policies play out across wider society.',
    sections: [
      {
        heading: 'Breaking the Part 1/Part 2 personal-story habit',
        paragraphs: [
          'The single commonest ceiling in Part 3 is continuing to answer in the first person ("Yes, I love museums because last summer my uncle took me to one..."). A brief real-world illustration is fine as supporting evidence, but the main claim of every Part 3 answer should step back to general groups, institutions, generations, or cities.',
          'Think of Part 3 as a thoughtful 40-to-55-second mini-analysis built on three clean moves: (1) open with a hedged general claim ("In many cities...", "By and large..."), (2) explain the underlying mechanism or trade-off ("Mainly because...", "What tends to happen is..."), and (3) qualify or contrast another group ("Having said that, smaller towns often face...").',
        ],
      },
      {
        heading: 'The 6 analytical functions examiners rotate in Part 3',
        paragraphs: [
          'Across any Part 3 topic, examiner prompts nearly always test six core analytical functions: Past & Present comparison, Future projection, Pros & Cons evaluation, Causes & Effects analysis, realistic Solutions, and Demographic contrasts (younger vs. older groups, urban vs. rural communities).',
          'Recognising the function inside the examiner\'s prompt lets you deploy the matching grammatical engine immediately: "used to / whereas now" for Past & Present, modal hedging ("is likely to / may well") for Future, concession clauses ("While ... / On the flip side...") for Pros & Cons, and conditionals ("Unless councils fund...") for Solutions.',
        ],
      },
      {
        heading: 'Hedging beats sweeping absolutes',
        paragraphs: [
          'Band 6 speakers frequently overstate claims ("All teenagers hate history", "Governments never care about art"). Band 8 speakers qualify claims with natural conversational hedges ("tend to", "in a lot of cases", "up to a point", "provided that"). Hedging sounds balanced and protects you when the examiner probes with a counter-question.',
        ],
      },
    ],
    table: {
      headers: ['Part 3 Analytical Function', 'Examiner Cue Words', 'Natural Band 8 Spoken Engine'],
      rows: [
        ['Past & Present', '"changed compared with...", "thirty years ago"', '"Thirty years ago, most institutions..., whereas nowadays..."'],
        ['Future', '"could eventually...", "in twenty years"', '"I doubt X will vanish completely, though it is likely to reshape..."'],
        ['Pros & Cons', '"advantages and drawbacks", "worth the cost"', '"On the plus side... The practical downside, however, is..."'],
        ['Causes & Effects', '"why do...", "what impact does..."', '"A large part of it comes down to... As a result, ..."'],
        ['Solutions', '"what practical steps...", "how could..."', '"Publicity rarely works unless... A more durable step is..."'],
        ['Demographics', '"older vs younger", "urban vs rural"', '"Older visitors often connect with..., whereas teenagers tend to..."'],
      ],
    },
    methodSteps: [
      'Spot which of the 6 Part 3 analytical functions the examiner just triggered.',
      'Open at a societal level (groups, councils, institutions, generations) instead of starting with "I" or "my friend".',
      'Explain one clear cause, trade-off, or policy mechanism in two linked sentences.',
      'Close with a realistic hedge or counter-angle ("Having said that...", "Up to a point...") ready for follow-up probing.',
    ],
    workedLab: {
      kind: 'speaking-reframe',
      title: 'Personal -> Societal Reframing Across All 6 Part 3 Functions',
      instruction: 'Play the audio to hear Band 8.0 Part 3 replies on museums and cultural heritage, then open each of the six analytical functions below to compare a Band 6 personal anecdote against a Band 8 societal reframing.',
      audio: 'audio/ielts/v2/ss-s05-part3.m4a',
      audioTitle: 'Part 3 Societal Analysis Models (Heritage & Public Culture)',
      accentLabel: 'Canadian examiner + Band 8.0 candidate · 3 spoken turns · ~2:15',
      reframes: [
        {
          fn: 'Past & Present',
          question: 'How has the way museums present history changed compared with thirty years ago?',
          band6: 'When I went to a museum as a kid, it was really boring because there were only old pots behind glass. Now when I visit with my friends, we like taking pictures in the bright rooms.',
          band8: 'Thirty years ago, most museums treated visitors as passive observers walking quietly past glass cases and dense wall labels. Nowadays, curators put far more emphasis on storytelling and interactivity, combining physical artefacts with audio accounts, reconstructed rooms, and hands-on workshops. That shift has opened collections up to families who previously felt intimidated by formal galleries, even if a few purists worry that spectacle can occasionally overshadow scholarship.',
        },
        {
          fn: 'Future',
          question: 'Do you think virtual-reality archives could eventually replace physical museums altogether?',
          band6: 'No, I do not think so, because I get headaches from VR headsets and I prefer walking outside on Sunday afternoons.',
          band8: 'I doubt they will replace physical venues completely, though they are likely to reshape what people expect from them. Digital reconstructions are brilliant for reaching classrooms thousands of miles away or letting researchers examine fragile manuscripts without damaging them. Yet standing in front of an authentic object carries a sense of scale and shared civic space that a headset still struggles to replicate, so the two formats will probably complement rather than cancel each other out.',
        },
        {
          fn: 'Pros & Cons',
          question: 'What are the advantages and drawbacks of charging admission fees at national galleries?',
          band6: 'If tickets are expensive, I cannot go very often because I am on a budget. But I guess the museum needs money to pay electricity bills.',
          band8: 'On the plus side, ticket revenue gives institutions predictable income for conservation work and rotating exhibitions without leaving them entirely vulnerable to annual budget cuts. The practical downside, however, is that entry fees create a quiet barrier for lower-income families and casual passers-by who might otherwise drop in for twenty minutes. That is why hybrid models, where permanent collections remain free while blockbuster touring shows charge a fee, often strike the healthiest balance.',
        },
        {
          fn: 'Causes & Effects',
          question: 'Why do historic buildings often fall into neglect even inside wealthy cities?',
          band6: 'In my neighbourhood there is an old cinema that closed and nobody fixes it because repairing old houses costs too much money.',
          band8: 'A large part of it comes down to a mismatch between preservation rules and commercial economics. Restoring heritage brickwork or leaded windows demands specialist tradespeople and strict compliance checks, which makes refurbishment far slower and costlier than erecting a modern block. As a result, private owners sometimes leave listed properties empty for years while waiting for land values to rise, which gradually drains foot traffic and street life from the surrounding block.',
        },
        {
          fn: 'Solutions',
          question: 'What practical steps can authorities take to keep regional crafts and heritage skills alive?',
          band6: 'The government should advertise traditional crafts on social media and tell young people to learn them so they do not disappear.',
          band8: 'Publicity campaigns rarely work on their own unless artisans can actually make a sustainable living. A more durable approach is to fund paid studio apprenticeships alongside small grants for workshop rent, since studio overheads are usually what push newcomers out in the first three years. Councils can also connect local makers with public architecture projects and school design courses, turning traditional craft into a viable modern livelihood rather than a museum curiosity.',
        },
        {
          fn: 'Demographics',
          question: 'Why might older visitors and teenagers respond differently to the same historical exhibition?',
          band6: 'Old people remember the past so they like old things, while teenagers just look at their phones and get bored easily.',
          band8: 'It largely depends on whether the period feels like lived memory or distant background. Older visitors often connect emotionally with everyday objects from their own youth or their parents\' era, so they linger over small domestic details and compare them against how life felt firsthand. Teenagers, by contrast, usually approach the same rooms with less personal nostalgia and tend to engage more strongly when an exhibition links past dilemmas to current social or environmental questions they already care about.',
        },
      ],
      audioScript: [
        { speaker: 'Examiner', text: 'How has the way museums present history changed compared with thirty years ago?' },
        { speaker: 'Candidate', text: 'Thirty years ago, most museums treated visitors as passive observers walking quietly past glass cases and dense wall labels. Nowadays, curators put far more emphasis on storytelling and interactivity, combining physical artefacts with audio accounts, reconstructed rooms, and hands-on workshops. That shift has opened collections up to families who previously felt intimidated by formal galleries, even if a few purists worry that spectacle can occasionally overshadow scholarship.' },
        { speaker: 'Examiner', text: 'Do you think virtual-reality archives could eventually replace physical museums altogether?' },
        { speaker: 'Candidate', text: 'I doubt they will replace physical venues completely, though they are likely to reshape what people expect from them. Digital reconstructions are brilliant for reaching classrooms thousands of miles away or letting researchers examine fragile manuscripts without damaging them. Yet standing in front of an authentic object carries a sense of scale and shared civic space that a headset still struggles to replicate, so the two formats will probably complement rather than cancel each other out.' },
        { speaker: 'Examiner', text: 'What are the advantages and drawbacks of charging admission fees at national galleries?' },
        { speaker: 'Candidate', text: 'On the plus side, ticket revenue gives institutions predictable income for conservation work and rotating exhibitions without leaving them entirely vulnerable to annual budget cuts. The practical downside, however, is that entry fees create a quiet barrier for lower-income families and casual passers-by who might otherwise drop in for twenty minutes. That is why hybrid models, where permanent collections remain free while blockbuster touring shows charge a fee, often strike the healthiest balance.' },
      ],
    },
    check: {
      prompt: 'When an examiner asks in Part 3, "Why do historic buildings often fall into neglect even inside wealthy cities?", which opening puts you on a Band 8 track immediately?',
      options: [
        'In my street there is a broken building that I walk past every Tuesday on my way to work.',
        'A large part of it comes down to a mismatch between strict preservation rules and commercial redevelopment costs.',
        'Historic buildings are definitely always neglected everywhere because governments never care about culture.',
        'Firstly, money. Secondly, time. Thirdly, lack of interest from modern citizens.',
      ],
      answer: 1,
      why: 'Option B immediately establishes a societal, analytical lens with hedged phrasing ("A large part of it") and precise economic collocations, avoiding personal-anecdote drift, sweeping absolutes, and robotic listing.',
    },
  },
  {
    id: 's-06',
    number: '06',
    skill: 'speaking',
    track: 'shared',
    partLabel: 'Delivery',
    title: 'Fluency, Stress, Chunking & Paraphrase Under Pressure',
    minutes: 8,
    lead: 'High Speaking scores are not built on speaking fast or never forgetting a word. They are built on rhythmic thought-group chunking, clear contrastive stress, calm thinking frames, and smooth paraphrase.',
    sections: [
      {
        heading: 'Thought-group chunking: where to pause so listeners relax',
        paragraphs: [
          'Band 8+ speakers do not run twenty words together in one breathless line, nor do they stall randomly before nouns while hunting for words. They group speech into short meaningful phrases called thought groups (usually 4 to 9 words) and place crisp micro-pauses strictly at grammatical boundaries.',
          'Compare pausing mid-phrase ("The main reason I like... natural light in... old apartments") against pausing cleanly between thought groups ("The main reason I love old apartments / is the way natural light / shifts across the rooms / throughout the afternoon."). Even at a calm pace, clean chunking raises both Fluency & Coherence and Pronunciation simultaneously.',
        ],
      },
      {
        heading: 'Contrastive stress: making your argument audible',
        paragraphs: [
          'English is a stress-timed language. Instead of giving every syllable equal weight, skilled speakers punch the one or two words carrying new or contrasting information while letting grammar words ("of", "to", "have", "that") stay light and quick.',
          'When you contrast two ideas in Part 1 or Part 3 ("It is not the SIZE of the room that matters / it is the ACOUSTICS"), stressing the contrasting words guides the examiner straight to your point and eliminates flat, monotonous delivery.',
        ],
      },
      {
        heading: 'Natural thinking frames vs. stalling fillers',
        paragraphs: [
          'Every thoughtful speaker occasionally needs two seconds to organise an opinion on a tough Part 3 question. The official Band 8 descriptor explicitly permits content-related hesitation (pausing briefly to decide what to say) while penalising language-related hesitation (repeated "uh / um / like" stalls while searching for grammar).',
          'Keep two or three quiet, honest thinking frames ready ("I have not really weighed that up before, though...", "Off the top of my head, I would say...", "It probably comes down to two things...") and never reuse the same opener twice in one interview.',
        ],
      },
      {
        heading: 'Graceful paraphrase when a specific word vanishes',
        paragraphs: [
          'Under test-room pressure, even fluent speakers occasionally blank on an exact noun such as "thermostat", "scaffolding", or "acoustic panels". Freezing in silence for four seconds hurts Fluency & Coherence.',
          'Instead, describe its function smoothly in one clean relative clause ("the little wall control that regulates the room temperature", "the temporary metal framework crews put up during exterior repairs"). In IELTS, smooth paraphrase under pressure is explicitly rewarded inside Lexical Resource at Band 7 and Band 8.',
        ],
      },
    ],
    table: {
      headers: ['Pressure Moment', 'Band 6 Stall / Panic Habit', 'Band 8 Smooth Recovery'],
      rows: [
        [
          'Tough Part 3 prompt',
          '"Well, that is a very fascinating question. Um, let me think carefully..."',
          '"I have not really looked at it from that angle before, though off the top of my head..."',
        ],
        [
          'Forgetting "thermostat"',
          '"We adjust the, uh... heat machine... sorry, I forgot the word..."',
          '"We adjust the little wall control that regulates the room temperature automatically."',
        ],
        [
          'Forgetting "scaffolding"',
          '"The building had... um... metal sticks all around the wall..."',
          '"Half the facade was hidden behind that temporary metal framework crews put up during exterior repairs."',
        ],
        [
          'Forgetting "pedestrianised"',
          '"They made the road... no cars... car-closed street..."',
          '"The council turned the whole market lane into a car-free walkway lined with benches."',
        ],
      ],
    },
    methodSteps: [
      'Chunk longer sentences into 4-to-9 word thought groups with crisp micro-pauses strictly at clause boundaries (marked with / below).',
      'Punch contrasting meaning words ("FURNITURE" vs "DAYLIGHT"; "SCHOOLS" vs "STADIUMS") while keeping small grammar words light.',
      'Use one calm content-thinking frame when a Part 3 prompt surprises you, then launch straight into your main claim.',
      'If a specific noun vanishes mid-sentence, paraphrase its function smoothly ("the [category] that [does X]") without apologising.',
    ],
    workedLab: {
      kind: 'speaking-model',
      title: 'Thought-Group Slashes, Contrastive Stress & Live Paraphrase Drill',
      instruction: 'Play the audio to hear natural chunking slashes (/), contrastive stress words (CAPS), calm thinking frames, and live word-search paraphrase on everyday architecture and indoor environments.',
      audio: 'audio/ielts/v2/ss-s06-prosody.m4a',
      audioTitle: 'Prosody, Chunking & Live Paraphrase Demonstration',
      accentLabel: 'Scottish/British voice coach + candidate drills · ~1:50',
      band6Sample:
        'Unchunked flat delivery + panic freeze:\n"Although modern glass towers look striking from the street many of them trap heat in July and echo loudly inside. And when they repaired the old library there were, um, metal sticks around the wall... sorry, I forgot the English word... and they closed the road to cars so it was a car-closed street."',
      band8Sample:
        'Chunked thought groups (/) + contrastive stress (CAPS) + graceful paraphrase:\n"Although modern glass towers / look STRIKING from the STREET, / many of them trap HEAT in July / and ECHO loudly inside. / What makes a workspace genuinely CALM / is rarely expensive FURNITURE; / it is good DAYLIGHT / and decent sound INSULATION.\n\nAnd during the library renovation, / half the facade was hidden behind / that temporary METAL FRAMEWORK crews put up during exterior repairs, / while the council turned the market lane / into a CAR-FREE WALKWAY lined with benches."',
      modelTranscript:
        'Contrastive stress shift drill on one Part 3 sentence:\n1. "COUNCILS should renovate older schools before building new stadiums." -> stresses WHO holds responsibility.\n2. "Councils should RENOVATE older schools before building new stadiums." -> contrasts repairing vs demolishing.\n3. "Councils should renovate older SCHOOLS before building new STADIUMS." -> highlights the public-budget priority trade-off.',
      audioScript: [
        { speaker: 'Coach', text: 'First, listen to natural thought-group chunking and contrastive stress on indoor architecture.' },
        { speaker: 'Speaker', text: 'Although modern glass towers look striking from the street, many of them trap heat in July and echo loudly inside. What makes a workspace genuinely calm is rarely expensive furniture; it is good daylight and decent sound insulation.' },
        { speaker: 'Coach', text: 'Now listen to how stress placement shifts meaning in a single Part 3 sentence.' },
        { speaker: 'Speaker', text: 'Councils should renovate older schools before building new stadiums. Councils should renovate older schools before building new stadiums.' },
        { speaker: 'Coach', text: 'Finally, listen to graceful paraphrase when an exact noun slips under pressure.' },
        { speaker: 'Speaker', text: 'Half the facade was hidden behind that temporary metal framework crews put up during exterior repairs, and the council also turned the whole market lane into a car-free walkway lined with benches.' },
      ],
    },
    check: {
      prompt: 'During Part 2, you forget the exact English word "scaffolding". Which recovery best protects both Fluency & Coherence and Lexical Resource?',
      options: [
        'Stop talking for five seconds until the exact word comes back to you',
        'Apologise to the examiner and ask them to supply the word for you',
        'Keep your rhythm steady and say "that temporary metal framework crews put up during exterior repairs"',
        'Skip the rest of your story and say "That is all I have to say"',
      ],
      answer: 2,
      why: 'Smooth circumlocution (explaining function clearly without breaking rhythm) protects Fluency and actively satisfies the Band 7-8 Lexical Resource descriptor for effective paraphrase.',
    },
  },
]
