/**
 * Artico IELTS Practice Bank: Speaking (Part 1 Interview + Part 3 Abstract Discussion)
 * Complements the six existing Part 2 Cue Card workshops with examiner-audio Part 1 & Part 3 sets.
 */

export const expandedSpeakingTasks = [
  {
    id: 's-p1-routine-interview',
    skill: 'speaking',
    part: 'Part 1',
    track: 'shared',
    title: 'Part 1 Interview: Daily rhythm, commute & neighbourhood',
    kind: 'speaking',
    minutes: 5,
    label: 'Part 1 Examiner-Led Interview · 3 questions · British examiner audio',
    audio: 'audio/ielts/practice/p-s-examiner-part1.m4a',
    prompt:
      'Play the British examiner audio and pause after each question to deliver a natural 2-to-4 sentence answer (direct reply + reason + one concrete everyday detail). Avoid rehearsed filler openers.',
    bullets: [
      'Q1: Do you prefer quiet mornings or quiet evenings?',
      'Q2: Has your daily commute changed much over the past few years?',
      'Q3: What is one feature of your local neighbourhood that visitors usually notice first?',
    ],
    followUp:
      'Contrast check: Try answering Q1 a second time from the opposite preference (morning vs. evening) to confirm you can respond flexibly rather than reciting a fixed script.',
    objectives: [
      'Answer directly in sentence 1 without memorised warm-up clichés.',
      'Control present simple vs. present perfect accurately on Q2 ("has changed").',
      'Record locally and inspect clause-boundary pauses and final consonant clarity.',
    ],
    review:
      'Part 1 assesses everyday conversational fluency, not academic speeches. Listen back to your recording: did you answer the actual question asked, keep a comfortable pace, and end sentences with natural falling intonation?',
  },
  {
    id: 's-p3-tech-discussion',
    skill: 'speaking',
    part: 'Part 3',
    track: 'shared',
    title: 'Part 3 Abstract Discussion: Remote work, automation & retraining',
    kind: 'speaking',
    minutes: 6,
    label: 'Part 3 Two-Way Probing · 3 abstract questions · Australian examiner audio',
    audio: 'audio/ielts/practice/p-s-examiner-part3-tech.m4a',
    prompt:
      'Play the Australian examiner audio and pause after each abstract question. Answer at a general societal level (35 to 55 seconds per turn) using a direct claim, causal mechanism, representative illustration, and reasonable qualification.',
    bullets: [
      'Q1 (Explain): Why do some employers remain reluctant to allow full-time remote work even when digital tools make it technically possible?',
      'Q2 (Evaluate): Do you think automated tools are more likely to remove boring routine tasks or weaken valuable human skills over the next decade?',
      'Q3 (Policy / Solve): How might governments help older workers adapt when industries adopt new software rapidly?',
    ],
    followUp:
      'Probing challenge: Imagine the examiner immediately asks "Do you think that applies equally to smaller family businesses?" Respond spontaneously without pausing mid-clause.',
    objectives: [
      'Shift decisively from personal anecdotes to general societal analysis.',
      'Use natural hedging ("tends to", "in many sectors", "provided that") rather than sweeping absolutes.',
      'Demonstrate grammatical range via concessions ("that said", "whereas") and conditionals.',
    ],
    review:
      'Review against all four May 2023+ Speaking criteria: Fluency & Coherence (idea-selection pauses rather than vocabulary searches), Lexical Resource (precise workplace collocations), Grammatical Range & Accuracy (complex clauses used naturally), and Pronunciation (clear stress on contrasting arguments).',
  },
]
