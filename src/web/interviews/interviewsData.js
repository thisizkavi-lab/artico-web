// Canonical Artico Interviews pathways, 10 question families, guidelines, and local store.
// Preserves exact attempt IDs (pathway:family) and localStorage key from the approved prototype.

export const INTERVIEWS_STORAGE_KEY = "artico.interviews.four-rehearsals.review.v2"
export const LEGACY_JOBS_STORAGE_KEY = "artico.jobs.career.v1"

const FAMILY_GUIDELINES = [
  [
    "Give them a useful starting point, not your whole history.",
    "Right now, I…",
    "That brought me to…"
  ],
  [
    "Name what brings you to this specific opportunity.",
    "What drew me here was…",
    "That fits what I want to learn about…"
  ],
  [
    "Show the part you did and what you can actually show.",
    "My part was…",
    "What I saw afterward was…"
  ],
  [
    "Give one real moment and the decision you made in it.",
    "At the time, I noticed…",
    "What I did next was…"
  ],
  [
    "Start with what you’d do, then say what could change it.",
    "First, I’d check…",
    "If that wasn’t possible, I’d…"
  ],
  [
    "Explain your reasoning in terms the listener can follow.",
    "I’d start with…",
    "That depends on…"
  ],
  [
    "Name something specific you are learning to do better.",
    "I’m working on…",
    "One thing I’ve changed is…"
  ],
  [
    "Name what is at risk and what you would do about it.",
    "Before I act, I’d check…",
    "I wouldn’t assume that…"
  ],
  [
    "Give a direction with a realistic first step.",
    "I’d like to work toward…",
    "A first step would be…"
  ],
  [
    "Separate what you can commit to from what needs confirming.",
    "I can commit to…",
    "Before I agree, I’d check…"
  ]
]

const PATHWAY_INDEX = {
  "research": 0,
  "job": 1,
  "phd": 2,
  "award": 3
}

const FAMILY_PROMPTS_BY_PATHWAY = [
  [
    [
      "What work or study are you doing now?",
      "Which one project gives a quick sense of your work?",
      "What would you like to do more of in this role?"
    ],
    [
      "What kind of work do you do now or have you done recently?",
      "Which detail from your experience matters to this team?",
      "What connects that experience to this role?"
    ],
    [
      "What first question or observation caught your attention?",
      "What did you do to explore it?",
      "What about it would you like to understand better?"
    ],
    [
      "What are you studying or working on now?",
      "Which one experience helps explain why you’re here?",
      "What would you like to be able to do next?"
    ]
  ],
  [
    [
      "Which piece of the actual work drew you to this role?",
      "What have you already done that connects to it?",
      "What would you like to learn or take on here?"
    ],
    [
      "Which day-to-day part of the work interests you?",
      "What have you done that makes you want more of it?",
      "Why does this role fit your next step?"
    ],
    [
      "Which question or method makes this group different for you?",
      "What from your own work connects to it?",
      "What would you hope to learn from this group?"
    ],
    [
      "What about this award made you apply?",
      "What have you already done toward that goal?",
      "What would receiving it help you do next?"
    ]
  ],
  [
    [
      "Which project are you actually proud of, and why?",
      "What did you personally build, decide, or check?",
      "What can you show about the result? What remains unknown?"
    ],
    [
      "What wasn’t working as well as it could?",
      "What did you change yourself?",
      "What did you notice afterward?"
    ],
    [
      "Which research decision did you actually make?",
      "What observation or trade-off shaped your choice?",
      "What did the decision help you find out?"
    ],
    [
      "What did someone in your community need?",
      "What did you personally do?",
      "What changed, or what did you learn from them?"
    ]
  ],
  [
    [
      "What were you and the other person disagreeing about?",
      "What did you do to understand or test the two views?",
      "What happened next?"
    ],
    [
      "Who needed to hand off what, and what went wrong?",
      "What did you say or do when you noticed?",
      "What happened afterward?"
    ],
    [
      "What were two possible readings of the result?",
      "What did you do to resolve or check the difference?",
      "Where did you agree, and what remained open?"
    ],
    [
      "What did the group expect to happen?",
      "What did you do when that plan stopped working?",
      "What did you or the group learn?"
    ]
  ],
  [
    [
      "Which deadline blocks whom, and by when?",
      "What would you do or communicate first?",
      "What could make you change the order?"
    ],
    [
      "What would you ask to find out which need is urgent?",
      "What could you do for each person now?",
      "When would you ask someone else to help?"
    ],
    [
      "What would you check first about the failed method?",
      "What useful evidence could you still bring to the meeting?",
      "What would make you change the plan or ask for help?"
    ],
    [
      "Which exam or event details would you confirm first?",
      "Who would you contact before committing?",
      "What would you do if neither date can move?"
    ]
  ],
  [
    [
      "What would you line up to make the two runs comparable?",
      "How would you check whether the predictions differ item by item?",
      "What would those checks tell you to look at next?"
    ],
    [
      "What would you count as a booking mistake?",
      "What comparable groups or periods would you use?",
      "What might account for fewer mistakes even if the change didn’t help?"
    ],
    [
      "What different result would the two explanations predict?",
      "What could you compare to see that difference?",
      "What would make you drop your preferred explanation?"
    ],
    [
      "What one idea should the listener leave with?",
      "What everyday example would show it?",
      "Where does the example stop matching the real idea?"
    ]
  ],
  [
    [
      "What specific skill or habit are you improving?",
      "When did you notice it getting in the way?",
      "What are you trying now, and what still needs work?"
    ],
    [
      "What skill are you working on now?",
      "What made you pick that skill?",
      "What real change would tell you you’re improving?"
    ],
    [
      "Which part can you handle independently today?",
      "Where do you still want guidance, and why?",
      "What could you do next to need less help?"
    ],
    [
      "What part of being a student has been difficult for you?",
      "What did you actually try to change?",
      "What helped, and what is still difficult?"
    ]
  ],
  [
    [
      "What would you verify before calling it a mistake?",
      "Who could be affected if it goes uncorrected?",
      "How would you flag it without assuming blame?"
    ],
    [
      "What would you check before the report reaches the customer?",
      "Who needs to know, and how soon?",
      "What would you say without guessing who caused it?"
    ],
    [
      "What would you check about the inconvenient result?",
      "What claim would you narrow if the result stands?",
      "How would you share the decision with the people involved?"
    ],
    [
      "What do you know about who did the work?",
      "How would you respond without making it harder for them?",
      "What would make you raise the issue with someone else?"
    ]
  ],
  [
    [
      "What kind of work would you like to be doing in five years?",
      "What is one smaller milestone?",
      "What part of that direction are you still exploring?"
    ],
    [
      "What responsibility would you like to take on next?",
      "What could you do this year to get ready?",
      "How would you know you are ready for more?"
    ],
    [
      "What research question would you keep working on?",
      "What makes that question worth answering?",
      "What is a tractable first step, not a whole project?"
    ],
    [
      "What direction would you like to take after your studies?",
      "What first step can you reasonably take?",
      "What part of that plan is still open?"
    ]
  ],
  [
    [
      "What starting date can you genuinely commit to?",
      "What range or condition are you prepared to discuss?",
      "What about the role or package would you need to confirm?"
    ],
    [
      "When can you reliably be available?",
      "Which days or hours are fixed for you?",
      "What about the scheduling would you need them to confirm?"
    ],
    [
      "When could you realistically join?",
      "Which funding details would affect your decision?",
      "Which terms would you need confirmed before accepting?"
    ],
    [
      "What constraint could affect your ability to take part?",
      "What commitments can you share and stand behind?",
      "What would you want to confirm about the award?"
    ]
  ]
]

const GUIDED_GUIDELINES = {
  "research": [
    "Show the difference between what you did and what the result proves.",
    [
      "What project are you proud of, and why?",
      "What was yours to build, check, or decide?",
      "What did the evidence show, and what didn’t it show?"
    ],
    [
      "My part was…",
      "What we can say is…"
    ]
  ],
  "job": [
    "Let them picture how you handled one real problem.",
    [
      "Who needed help, and what went wrong?",
      "What did you actually do first?",
      "What changed, or what did you learn?"
    ],
    [
      "What I did first was…",
      "What happened next was…"
    ]
  ],
  "phd": [
    "Make the change in your thinking easy to follow.",
    [
      "What did you expect to find?",
      "What did you see that made you reconsider?",
      "What do you think now, and what is still uncertain?"
    ],
    [
      "I had expected…",
      "What made me reconsider was…"
    ]
  ],
  "award": [
    "Explain what would change without promising more than you can do.",
    [
      "What is possible under your current plan?",
      "What detail would receiving the award actually change?",
      "What would you do first if that became possible?"
    ],
    [
      "Without the award, I can still…",
      "The award would let me…"
    ]
  ]
}

export const INTERVIEW_CURRICULUM_BANK = {
  "rooms": [
    "Software engineering job",
    "PhD admission",
    "Research fellowship",
    "Scholarship"
  ],
  "lessons": [
    {
      "n": "Introduction",
      "q": "Tell me about yourself.",
      "why": "Who are you, in the context of this opportunity?",
      "how": "Start with what you do now. Pick one experience that makes this next step make sense. Stop there; the rest can come up later.",
      "weak": "I’m motivated and I work hard.",
      "ex": "I handle customer support at a small software company. I wrote a tool to spot repeat billing errors, and I’d like to spend more of my time building fixes like that.",
      "notice": "Instead of listing traits, the speaker gives us something specific we can ask about.",
      "f": "What would you like the other person to remember about you?",
      "p": [
        [
          "Tell me about yourself.",
          "What part of that work did you enjoy enough to do again?"
        ],
        [
          "What brought you to this research area?",
          "What question from that experience is still on your mind?"
        ],
        [
          "Introduce yourself and the work you want to pursue.",
          "What part of that work are you ready to lead?"
        ],
        [
          "Tell us about yourself.",
          "Which experience best explains why you’re here today?"
        ]
      ]
    },
    {
      "n": "Motivation",
      "q": "Why did you apply?",
      "why": "Why this opportunity, rather than another?",
      "how": "Name something real about the opportunity. Connect it to something you have already chosen to do. If there’s a gap, say what you hope to learn.",
      "weak": "It’s a great programme with a great reputation.",
      "ex": "Your students teach their own discussion sections. I’ve tutored one person at a time, but I’ve never taught a room. That’s the part I want to try.",
      "notice": "The reason points to a feature of this particular programme. It could not be pasted into every application.",
      "f": "What would you still want to check before saying yes?",
      "p": [
        [
          "Why did you apply for this role?",
          "Which part of the role would you miss if it disappeared?"
        ],
        [
          "Why this group rather than a different lab?",
          "Which part of our work would you question or extend?"
        ],
        [
          "Why pursue this project through this fellowship?",
          "Which part could you do without the fellowship?"
        ],
        [
          "Why did you apply for this award?",
          "Why is this the right time for that support?"
        ]
      ]
    },
    {
      "n": "Experience",
      "q": "Walk me through a project you’re proud of.",
      "why": "What have you actually done?",
      "how": "Choose one piece of work. Say what belonged to you, what belonged to others, and what you saw change.",
      "weak": "We fixed check-in and it went much faster.",
      "ex": "When a booking was missing, the whole check-in line stopped. I suggested a separate desk for those cases. My teammate looked up the bookings while I kept the main line moving.",
      "notice": "We can picture the old problem and separate two people’s contributions. We still don’t know how much faster it was.",
      "f": "Could someone name your action without taking credit away from your team?",
      "p": [
        [
          "Walk me through a project you’re proud of.",
          "What was your contribution?"
        ],
        [
          "Tell me about a project in which you made a research decision.",
          "Which decision was yours, and which came from your supervisor?"
        ],
        [
          "Describe work that shows you can deliver this project.",
          "What did someone else make possible?"
        ],
        [
          "Tell us about something you have done for your community.",
          "How do you know it helped?"
        ]
      ]
    },
    {
      "n": "Behavioral",
      "q": "Tell me about a time you disagreed with someone.",
      "why": "How did you act when something difficult actually happened?",
      "how": "Choose one real moment, not your usual philosophy. Tell us what the other person cared about and what you did next.",
      "weak": "I always try to communicate and keep an open mind.",
      "ex": "My teammate wanted to cut our rehearsal. I wanted one more run because our handoff had failed twice. We tried just the handoff for five minutes and left the rest alone.",
      "notice": "Both sides make sense. The small compromise is a real action, not a claim about character.",
      "f": "What would you do differently?",
      "p": [
        [
          "Tell me about a time you disagreed with someone.",
          "What happened afterward?"
        ],
        [
          "Tell me about a disagreement over a result.",
          "What changed your mind, or theirs?"
        ],
        [
          "Tell me about a collaboration that went wrong.",
          "What did your partner say about your response?"
        ],
        [
          "When did a group plan not work as you expected?",
          "What would you do differently?"
        ]
      ]
    },
    {
      "n": "Situational",
      "q": "What would you do if two deadlines conflicted?",
      "why": "How would you act under a new constraint?",
      "how": "Say what you need to know first. Choose a first action and explain what new information would change it.",
      "weak": "I would prioritise both tasks and manage my time.",
      "ex": "I’d check which deadline blocks someone else. If tomorrow’s report is holding up payroll, I’d finish that first and tell the other team when they can expect their draft.",
      "notice": "The answer names a decision rule, not just a virtue. If the facts change, the decision can change too.",
      "f": "Did you explain what could change your first decision?",
      "p": [
        [
          "What would you do if two deadlines conflicted?",
          "What if both teams say their deadline is urgent?"
        ],
        [
          "Your main method fails a week before a progress meeting. What now?",
          "What would make you stop troubleshooting it?"
        ],
        [
          "A collaborator drops out halfway through the project. What now?",
          "Which part would you protect first?"
        ],
        [
          "An exam and a required scholarship event overlap. What do you do?",
          "Who would need to hear from you first, and why?"
        ]
      ]
    },
    {
      "n": "Technical",
      "q": "How would you solve this problem?",
      "why": "Can you use what you know on a problem you haven’t rehearsed?",
      "how": "Clarify the task, work through one small case, and explain how you would check your answer. If you don’t know, mark the limit honestly.",
      "weak": "I’d use the most accurate algorithm.",
      "ex": "Before I remove duplicate bookings, I’d ask whether the same surname is enough to count as a match. Two guests can share a name. I’d start with the booking ID and test a cancellation followed by a rebooking.",
      "notice": "The speaker checks the meaning of the problem before deciding how to solve it.",
      "f": "Where is the first place your answer might break?",
      "p": [
        [
          "Two appointments meet at exactly 10:00. Do their times overlap?",
          "What assumption did you make about the end time?"
        ],
        [
          "Two explanations fit the same observation. How would you choose between them?",
          "What result would make you change your preferred explanation?"
        ],
        [
          "How would you test whether your approach improves on current practice?",
          "What comparison would be unfair?"
        ],
        [
          "Explain a difficult idea from your field to someone new to it.",
          "Where does your analogy stop working?"
        ]
      ]
    },
    {
      "n": "Self-awareness",
      "q": "What is something you’re working to improve?",
      "why": "Can you see a real limitation and act on it?",
      "how": "Choose a specific habit. Describe one change you made and how you can tell whether it helps. You don’t need to pretend you have fixed it.",
      "weak": "I’m a perfectionist because I care so much.",
      "ex": "I used to send meeting notes that were too long. Now the first line says what decision we need. People still ask questions, but fewer ask me what I want them to do.",
      "notice": "The answer gives us a visible change and a modest sign of progress, not a compliment in disguise.",
      "f": "What would improvement look like to someone other than you?",
      "p": [
        [
          "What are you working to improve?",
          "Who would notice if you improved?"
        ],
        [
          "Where do you still need supervision?",
          "What have you tried independently so far?"
        ],
        [
          "What capability do you still need to lead this work?",
          "What is the first way you’ll practice it?"
        ],
        [
          "What has been difficult for you as a student?",
          "What are you doing about it now?"
        ]
      ]
    },
    {
      "n": "Values and judgment",
      "q": "What if you discovered a colleague’s mistake?",
      "why": "What guides your choices when more than one thing matters?",
      "how": "Name what is at stake, who is affected, and a proportionate next step. Don’t promise discretion if someone could be harmed.",
      "weak": "I would always support my colleague.",
      "ex": "I’d first check whether I had read the numbers correctly. If the error could affect a decision today, I’d flag that the figure needs checking before it’s used, then work with my colleague on the correction.",
      "notice": "The answer protects the decision without turning an unconfirmed mistake into an accusation.",
      "f": "Which two responsibilities did you have to balance?",
      "p": [
        [
          "What would you do if you discovered a colleague’s mistake?",
          "What if it had already reached the customer?"
        ],
        [
          "You find a result that weakens your main claim. What do you do?",
          "How would you explain it to a co-author who disagrees?"
        ],
        [
          "A project partner wants to announce results before you finish checking them. What do you say?",
          "What would you be willing to release now?"
        ],
        [
          "A teammate quietly claims credit for someone else’s work. What do you do?",
          "How would you avoid making things worse for that person?"
        ]
      ]
    },
    {
      "n": "Future plans",
      "q": "What do you hope to achieve in five years?",
      "why": "What direction are you choosing, and why is this a useful next step?",
      "how": "Describe a direction you can explain, then a nearer milestone. You can be ambitious without pretending to know your exact job title five years from now.",
      "weak": "I want to be successful and have a positive impact.",
      "ex": "I want to become someone who can turn an unclear customer problem into a reliable tool. My next milestone is smaller: own one fix from the first support ticket through to checking whether it worked.",
      "notice": "The far goal has a near test. We know what progress would actually look like.",
      "f": "What is the smallest real sign you are moving in that direction?",
      "p": [
        [
          "What do you hope to achieve in five years?",
          "What would be a good first six months?"
        ],
        [
          "What question would you like to work on over the next few years?",
          "What could you learn in the first term?"
        ],
        [
          "What would a successful year of this fellowship produce?",
          "What would still count as progress if your hypothesis is wrong?"
        ],
        [
          "What would you like to do after your studies?",
          "What first step would the award make possible?"
        ]
      ]
    },
    {
      "n": "Practical matters",
      "q": "When can you start? What are your salary expectations?",
      "why": "Do the conditions work for both sides?",
      "how": "Separate facts from flexibility. State the constraint, offer what you can commit to, and ask for any detail you need before agreeing.",
      "weak": "Anything works for me.",
      "ex": "I could start after my current contract ends on the 30th. I can do the morning shifts; before I commit to evenings, how often would the schedule change?",
      "notice": "A clear boundary gives both people better information. Agreeing to something impossible is not a strong answer.",
      "f": "Did you leave with one fewer assumption about the opportunity?",
      "p": [
        [
          "When can you start, and what salary range are you looking for?",
          "Which part is firm, and which depends on the role?"
        ],
        [
          "When could you join, and what funding arrangements would you need to understand?",
          "What would you need confirmed before accepting?"
        ],
        [
          "Can you commit the time and travel this fellowship requires?",
          "Which dates are fixed for you?"
        ],
        [
          "What are your funding needs and other commitments?",
          "What should we clarify about the conditions of the award?"
        ]
      ]
    }
  ],
  "examples": [
    [
      "I work in support. I wrote a small tool to spot repeat billing errors. I’d like to fix those problems in the product, not just in the tickets.",
      "I plotted the same movement recordings two ways and got different answers about when people stopped. I want to understand which measurements survive a change in method.",
      "I design surveys with local libraries. I want to lead a project that asks who we miss if we survey only people who already visit.",
      "I’m an engineering student who repairs bikes at a neighborhood workshop. Teaching a younger volunteer made me realize I’d like to teach as well as build."
    ],
    [
      "Your engineers take turns handling support. I’ve seen repeat billing errors from the support side; I want to learn how to prevent them in the product.",
      "Your group studies how people move through crowds. I’m interested in two routes that look identical until an exit closes. Could we distinguish them before then?",
      "I can analyze our visitor surveys now. Reaching people who don’t visit requires off-site interviews, which is what I’d use the fellowship time for.",
      "My course has a field placement this spring. The award could cover travel, so I could accept the placement instead of replacing it with a classroom module."
    ],
    [
      "When a payment timed out, our system sometimes charged twice. I wrote the test that reproduced it. A teammate changed the retry logic; my test then passed.",
      "My supervisor proposed comparing two methods. I chose to keep a third sample blind until we’d picked a method. It exposed a disagreement we hadn’t seen.",
      "I organized interviews at two libraries and handled consent and scheduling. The library staff, not me, knew how to reach visitors who seldom attended events.",
      "A few students kept missing our free math sessions. I moved one session to lunch after asking what got in the way. Two students came back; I don’t know if the new time was the only reason."
    ],
    [
      "A teammate wanted to ship Friday. I worried the payment fix hadn’t been tested after a timeout. We ran that case and held the change when it failed.",
      "A labmate thought an outlier was a data-entry error. I thought it might be real. We checked the original record; it came from a different instrument.",
      "I sent a partner a polished survey when she expected to help choose the questions. She said she’d felt cut out. We dropped two of my questions and rewrote the invitation together.",
      "Our group picked an evening meeting two classmates couldn’t attend. I’d mistaken silence for agreement. Next time I’d ask what times are impossible before proposing one."
    ],
    [
      "I’d find out who is blocked by each deadline, then propose an order to both owners. If both are urgent, I’d ask what we can safely deliver first.",
      "I’d bring the failed result to the meeting, with a quick check that separates an instrument error from a bad assumption. Then I’d change plans based on that result.",
      "I’d protect the smallest question we can still answer without that partner. Before cutting anything, I’d check if their contribution can be replaced in the time we have.",
      "I’d check which dates are fixed, then contact the organizer and the exam office before either deadline. I wouldn’t assume an exception is automatic."
    ],
    [
      "If the first appointment ends at ten and the next starts at ten, that instant is free. If the room needs ten minutes to reset, the bookings still conflict. Which rule does this system use?",
      "Both explanations fit what we’ve seen. I’d find a condition where they predict different outcomes and decide in advance which result would count against my explanation.",
      "I’d give both methods the same unseen cases and the same time limit. Our tool on familiar cases versus theirs on unfamiliar ones isn’t a fair comparison.",
      "Think of a measurement as a blurry photo. More photos can reduce random blur, but they won’t fix a camera pointed at the wrong thing. The analogy breaks down because measurements can also change what we observe."
    ],
    [
      "I used to send long incident summaries. Now the first line has the decision and owner. A teammate can tell me when that still isn’t clear.",
      "I’m comfortable collecting observations, but want supervision when picking a statistical model. I’ve started writing down the assumptions before asking my adviser to challenge them.",
      "I need more practice estimating recruitment. I’ll run the first two interviews myself and revise the schedule with the coordinator before promising a date.",
      "I used to hide confusion in seminars. Now I write down the first step I can’t follow and ask about it after class. I’m still learning to ask during the discussion."
    ],
    [
      "I’d check I’d read the figure correctly. If a customer was about to rely on it, I’d flag the uncertainty promptly, then help trace the error.",
      "I’d keep the inconvenient result and check how it was produced. If it held up, we’d narrow the claim. A disagreement doesn’t make the observation disappear.",
      "I’d share what we’ve verified and label what we haven’t. If the unchecked result is the whole headline, I’d ask the partner to delay announcing it.",
      "First I’d check the facts with the person whose work was claimed. I’d ask how they want to handle it and help correct the credit without forcing a public confrontation."
    ],
    [
      "I’d like to own a problem from the first user report through to checking the fix. In six months I’d aim to do that for one small feature, with someone reviewing my decisions.",
      "I want to know why two groups of walkers choose different paths at the same junction. First I’d check whether the difference survives measuring both in the same way.",
      "By the end of the year I want to know when the method fails. A negative result still helps if it tells us which cases not to use it for.",
      "After graduation I’d like to teach science where laboratories are scarce. My next step is one workshop where students test an idea with materials they can obtain."
    ],
    [
      "I can start after my contract ends on the 30th. Before I name a salary range, could you tell me the level and the budget?",
      "I could join in October. Before accepting, I’d want to confirm which costs are covered, for how long, and whether teaching is part of the funding.",
      "I can commit two days a week during term and full days in July. Is the field visit fixed for June, or can the team choose its dates?",
      "I can attend the monthly meetings. My tuition funding is confirmed for this term only, so I’d need to understand when the award can be renewed and how it works with other funding."
    ]
  ],
  "newProbes": [
    [
      "Which part of your background would change how you work on this team?",
      "What question from a different field would you bring to this group?",
      "What responsibility would stretch you most in this fellowship?",
      "What have you learned about how you respond to a new environment?"
    ],
    [
      "If the first six months were mostly maintenance, what would still attract you?",
      "What would you do if this group couldn’t support your first choice of project?",
      "Which part of this fellowship would you want to confirm before accepting?",
      "What would you still hope to do if you didn’t receive the award?"
    ],
    [
      "Suppose someone else made a change the same week. What can you still say you contributed?",
      "If someone repeated your method but got the opposite result, what would you check first?",
      "What did you notice that could have changed the team’s next decision?",
      "If people already had another place to get help, what evidence would tell you this work added something?"
    ],
    [
      "If the colleague remembered the exchange differently, what could you both check?",
      "What did the other person see that you hadn’t considered?",
      "How would you repair the disagreement if there wasn’t time for another meeting?",
      "Who else was affected, and what would you do differently for them?"
    ],
    [
      "What new information would make you reverse your order?",
      "If the first option failed, what’s a small reversible next step?",
      "What would you do if the person who can decide is unavailable?",
      "What would you do first if your plan used twice the time you thought?"
    ],
    [
      "What case would convince you your approach is wrong?",
      "What observation could separate your explanation from a simpler one?",
      "Which assumption would you test before spending the full budget?",
      "How would you show someone unfamiliar with this that it works?"
    ],
    [
      "What might a teammate notice when this starts improving?",
      "When has the new habit still not worked?",
      "What would you ask your supervisor to look for in your next project?",
      "How would you check whether the change is actually helping you?"
    ],
    [
      "How would your response change if people had already acted on the mistake?",
      "How would you handle the same issue if you were the junior member?",
      "What would you document before anyone made a decision?",
      "What would you do if two commitments pointed in opposite directions?"
    ],
    [
      "What could you do this month to test whether that direction fits?",
      "If your interests changed in year one, what would remain useful?",
      "How would you tell whether you are ready to work independently?",
      "What milestone would you hope to reach by next year?"
    ],
    [
      "If the schedule changes month to month, what would you need confirmed in writing?",
      "What practical constraint could affect whether you accept?",
      "Which part of the timeline would you need to verify before deciding?",
      "What would you ask about the award before making a commitment?"
    ]
  ],
  "fit": [
    [
      "How does the team help a new engineer when a task gets stuck?",
      "A new engineer pairs with someone twice a week. If a task is blocked for more than a day, we usually change the plan together."
    ],
    [
      "Can you give an example of how a recent student changed the direction of a project?",
      "One student started out building a model and found we needed better measurements. We cut the original scope so they could work with another lab for a term."
    ],
    [
      "Which decisions can I make independently, and which require approval?",
      "You would choose the first experiment within the agreed budget. Changes to the sample or timeline would need the supervisor’s sign-off."
    ],
    [
      "What would you expect me to take part in during the semester, and how much time does it take?",
      "We ask scholars to attend a monthly meeting and two events each semester. We share the dates before term starts."
    ]
  ]
}

export const INTERVIEW_PATHWAYS = [
  {
    "id": "research",
    "name": "Research-engineering job",
    "art": "academic",
    "brief": "Show what you checked, not just what improved.",
    "title": "When the number is real, but the claim isn’t",
    "deck": "You’ve picked a project. The team wants to know what you did, how someone could check it, and whether you can say what the result *doesn’t* show.",
    "clip": [
      {
        "id": "RE01.Q",
        "speaker": "Interviewer",
        "text": "Tell me about a project you’re proud of."
      },
      {
        "id": "RE01.P",
        "speaker": "Nari",
        "text": "Two runs of the same model gave different scores, and we couldn’t explain why. We were about to use those scores to choose what to work on next."
      },
      {
        "id": "RE01.M",
        "speaker": "Nari",
        "text": "I wrote a check that compared the saved test-set versions. It found that three of our six runs had used a different set. A teammate confirmed that in the run logs."
      },
      {
        "id": "RE01.E",
        "speaker": "Nari",
        "text": "We reran the evaluations on one shared test set. Now we could compare those scores on that test. That’s not the same as showing that the model got better."
      }
    ],
    "tags": [
      "Problem",
      "My part",
      "What we know"
    ],
    "details": [
      "The answer names a decision that an unreliable comparison would affect.",
      "You can tell which piece Nari built and which check a teammate did. “We” is honest when the work was shared.",
      "The team fixed its comparison. It did not improve or validate the model."
    ],
    "prep": "Choose a real project where something didn’t agree: two measurements, two tools, two reports, or two people trying to reproduce a result. A class project counts. If there’s no number, give a check someone could repeat. Don’t import Nari’s numbers or job title.",
    "facts": [
      "What was at risk?",
      "What did you personally do?",
      "How could someone check it?",
      "What did that not establish?"
    ],
    "phrases": [
      "The problem was that…",
      "My part was…",
      "We checked this against…",
      "On that test we could say…, but not…"
    ],
    "fresh": "Tell me about a time you made a research result easier to trust.",
    "probe": "This time the two runs used the same saved settings and test set, but the scores still disagree. The release discussion starts in an hour. What would you check first, and what would you tell the team?",
    "reply": "“I’d compare the model’s predictions for the same test items. If the predictions match, I’d check whether the scoring code treats them the same way. If they differ, I’d check what actually ran rather than trust the saved settings alone. If neither run saved the predictions, I’d log them in a paired rerun. In the meeting I’d say the difference is unresolved, so don’t use it as evidence to release.”",
    "why": "The first check separates two plausible causes. The release advice doesn’t get ahead of the evidence. Other first checks are fine if you can say what they would distinguish.",
    "fitq": "Can you tell me about a time two evaluation metrics disagreed? Who decided whether the change was ready?",
    "fitr": "The project lead owns the decision, but the engineer can block it if the evaluation can’t be repeated. Last month we kept the old model for one release until we agreed on the test.",
    "checks": [
      "Could someone restate my answer in one sentence?",
      "What was my part?",
      "Can a listener tell what the check proved and what it didn’t?",
      "Did my next check separate plausible causes?"
    ]
  },
  {
    "id": "job",
    "name": "General job interview",
    "art": "interviews",
    "brief": "Explain what you did when two needs competed.",
    "title": "Tell the truth about a difficult moment",
    "deck": "This fictional opportunity is a service-operations job with an English-speaking team. The question can work for retail, student work, volunteer work, or office support. The skill is showing what you did when two real needs competed.",
    "clip": [
      {
        "id": "GJ01.Q",
        "speaker": "Interviewer",
        "text": "Tell me about a time something went wrong while you were helping someone."
      },
      {
        "id": "GJ01.P",
        "speaker": "Mei",
        "text": "A customer came in with a booking we couldn’t find. There were five people behind them, and I didn’t have access to the booking system."
      },
      {
        "id": "GJ01.M",
        "speaker": "Mei",
        "text": "I told the customer what I could check, then asked the supervisor to look up the receipt. While she did that, I sent the next two customers to the open desk."
      },
      {
        "id": "GJ01.E",
        "speaker": "Mei",
        "text": "The receipt turned out to be for the next day. The supervisor explained the options, and I updated the customer. I didn’t fix the booking. I made sure the customer wasn’t left waiting without knowing what was happening."
      }
    ],
    "tags": [
      "Pressure",
      "My decision",
      "What happened"
    ],
    "details": [
      "One customer needs help; the queue still needs to move. Mei doesn’t pretend to have authority she lacks.",
      "Confirm who can act, keep the customer informed, then use capacity that is actually available.",
      "The last sentence says what Mei achieved, not what the interviewer is meant to admire about her."
    ],
    "prep": "Pick a problem from work, school, or everyday responsibility. Write **who needed what → what I could do → what I did → what happened**. Include one thing outside your authority if it mattered.",
    "facts": [
      "Who needed help?",
      "What could you actually do?",
      "What did you do first?",
      "What happened afterward?"
    ],
    "phrases": [
      "I could…, but I couldn’t…",
      "I told them… while I checked…",
      "I asked… to handle…",
      "I know… happened; I don’t know…"
    ],
    "fresh": "Describe a situation where two people needed your help at the same time.",
    "probe": "Suppose the second desk is closed and the supervisor won’t be available for 20 minutes. What do you say to the customer right now?",
    "reply": "“I can see you’ve come in for your booking. I can check the receipt, but the person who can change it will be back in about 20 minutes. Would you prefer to wait here, or come back then?” To the interviewer: “I’d only offer a callback if we actually offer that service. I wouldn’t promise that the booking can be changed.”",
    "why": "It changes with the facts. No invented second desk, instant supervisor, or authority to promise an outcome.",
    "fitq": "When somebody needs a decision I’m not allowed to make, what can I offer while I wait for the supervisor?",
    "fitr": "You can offer a written time estimate and a callback only if the customer agrees. We have an on-call manager for urgent issues.",
    "checks": [
      "Could someone restate my answer in one sentence?",
      "What did I do first?",
      "Was I specific about what happened afterward?",
      "Did the new plan respect what I could actually do?"
    ]
  },
  {
    "id": "phd",
    "name": "PhD admission",
    "art": "reading",
    "brief": "Show how you’d test two explanations.",
    "title": "Show how you’d decide between two explanations",
    "deck": "The point isn’t to describe a flawless project. It’s to show what you contributed, how you think when the evidence is weak, and what training you want from the group.",
    "clip": [
      {
        "id": "PH01.Q",
        "speaker": "Faculty",
        "text": "Tell us about a result that made you reconsider your explanation."
      },
      {
        "id": "PH01.P",
        "speaker": "Jia",
        "text": "In a small study of people walking past each other in a corridor, you could see lanes form. I thought people might be copying the direction of the person ahead."
      },
      {
        "id": "PH01.M",
        "speaker": "Jia",
        "text": "I traced people’s paths from the recordings. In a few sequences, they turned only when someone was close enough to cross their path. That made me think simple collision avoidance might also produce lanes."
      },
      {
        "id": "PH01.E",
        "speaker": "Jia",
        "text": "Our recordings couldn’t separate those explanations. I’d compare both predictions on the same starting movements and look for cases where they disagree. If neither explains those cases, I’d change the model rather than choose the better-looking animation."
      }
    ],
    "tags": [
      "First explanation",
      "My observation",
      "What I’d test"
    ],
    "details": [
      "A specific idea you could be wrong about, not “I was interested in crowds.”",
      "Jia did the tracing. The observation suggests another explanation; it doesn’t settle the mechanism.",
      "Same starting information, two competing predictions, compare what differs. Nice fit to old footage isn’t enough."
    ],
    "prep": "Pick a class project, thesis, experiment, or close reading where a result changed your mind. Use the question that really bothered you, not a prestigious term.",
    "facts": [
      "What did you expect?",
      "What did you observe or measure?",
      "What other explanation fits?",
      "What result would separate them?"
    ],
    "phrases": [
      "I went in expecting…",
      "That wasn’t the only explanation, because…",
      "If… is right, we should see…",
      "This can tell us…, but not…"
    ],
    "fresh": "What finding made you doubt your first idea?",
    "probe": "Assume you can’t collect new recordings this year, and both models reproduce the lane pattern. What could you still learn from the recordings you already have?",
    "reply": "“I’d look for clips that differ in when people turn, not whether lanes form. We might have cases where the person ahead turns well before there’s anybody to avoid. I’d check if the person behind turns earlier in those cases, and compare that with both models on clips we didn’t use to set them up. If the recordings have no clear cases, or the timing isn’t good enough, I’d report that they don’t distinguish the mechanisms. I’d still know what a better recording needs to capture.”",
    "why": "Jia works within the restriction and gives a conditional test. It’s honest to say a data set cannot answer the question.",
    "fitq": "Can you tell me about a time a student’s original research question didn’t pan out? How did they decide what to test next?",
    "fitr": "One student brought in a result from a small pilot. We agreed which claim they could rule out and which direction still interested them before changing the project.",
    "checks": [
      "Could someone restate my answer in one sentence?",
      "What was my own observation?",
      "Did I separate what I know from my explanation?",
      "Would my check help rule something out?"
    ]
  },
  {
    "id": "award",
    "name": "Scholarship panel",
    "art": "writing",
    "brief": "Show what funding would change in your plan.",
    "title": "Explain what the award would actually change",
    "deck": "This fictional award supports study. The panel is asking about a change in your plan, not asking you to compete over who has had the hardest life. Use only personal details you want to share.",
    "clip": [
      {
        "id": "SC01.Q",
        "speaker": "Panelist",
        "text": "What would this scholarship let you do that your current plan doesn’t?"
      },
      {
        "id": "SC01.P",
        "speaker": "Arun",
        "text": "I can keep studying on my present budget, but I take two weekend shifts to cover it. The education placement I’ve been offered runs on Saturdays."
      },
      {
        "id": "SC01.M",
        "speaker": "Arun",
        "text": "The award would let me drop one shift and take that placement. I’ve already been helping at a local science group. We had good attendance at our first session, but several students couldn’t come back. I asked two of them what got in the way, and they said the time clashed with work."
      },
      {
        "id": "SC01.E",
        "speaker": "Arun",
        "text": "I want to use the placement to learn how to make sessions people can actually return to. My first step is a three-session trial with the group, if they agree. I’d check who comes back and ask what would make it easier to attend. I can promise to do that work, not promise a big impact before we’ve tried it."
      }
    ],
    "tags": [
      "Current plan",
      "What changes",
      "What I’d try first"
    ],
    "details": [
      "What is still possible without funding? What specifically can’t fit?",
      "One concrete choice becomes possible. The candidate also has some real experience, not just an intention.",
      "A modest trial, a named partner whose agreement is conditional, and a measure connected to the goal."
    ],
    "prep": "Write **my current plan → what support changes → one relevant thing I’ve already done → first realistic action and how I’ll check it**. Separate a confirmed fact from a hope. Don’t disclose exact finances if a truthful, specific description of the constraint is sufficient for this practice; check what your real application asks.",
    "facts": [
      "What can you do now?",
      "What would the award change?",
      "What have you already done?",
      "What could you start and check?"
    ],
    "phrases": [
      "Without the award, I can still…",
      "It would make… possible, because…",
      "I’ve already…",
      "My first step would be…",
      "That part still depends on…"
    ],
    "fresh": "What would you be able to do differently next term if we supported you?",
    "probe": "Suppose we can only support the first term, and the placement won’t start until the second. What can you still commit to?",
    "reply": "“I can’t commit to the second-term placement until I know how I could cover the shifts then. In the first term I can use the freed time to speak with the group and run a small trial, if they agree. I’d use that evidence to make a better second-term plan. I wouldn’t describe the placement as confirmed.”",
    "why": "The candidate changes the plan instead of defending a promise the new facts don’t support.",
    "fitq": "What would you expect me to report after the first term if the timetable changes?",
    "fitr": "We’d ask for a short account of what you tried, what changed, and your updated plan. We’d rather hear about changes early than see an original promise repeated.",
    "checks": [
      "Could someone restate my answer in one sentence?",
      "Did I say what funding changes?",
      "Did I name a plausible first step?",
      "Did I separate commitments from things I still need to confirm?"
    ]
  }
]

export const QUESTION_GROUPS = [
  [
    "Start the conversation",
    [
      0,
      1
    ]
  ],
  [
    "Talk about your work",
    [
      2,
      3,
      4,
      5
    ]
  ],
  [
    "Decide whether it fits",
    [
      6,
      7,
      8,
      9
    ]
  ]
]

export const JOB_FAMILY_QUESTIONS = [
  [
    "Tell me about yourself.",
    "Which part of your experience would help you most here?"
  ],
  [
    "What made you apply for this role?",
    "Which part of the day-to-day work has your attention?"
  ],
  [
    "Walk me through something you helped improve.",
    "What was yours, and what happened afterward?"
  ],
  [
    "When did a handoff go wrong?",
    "How did you tell the next person what they needed to know?"
  ],
  [
    "What would you do if two people asked you for urgent help at once?",
    "Both say they can’t wait. What would you ask first?"
  ],
  [
    "How would you check whether a new process makes fewer booking mistakes?",
    "There were fewer bookings that week. What would you compare?"
  ],
  [
    "What skill are you working to improve?",
    "What would tell you your change is working?"
  ],
  [
    "What would you do if a customer was about to see a mistake in a report?",
    "How would you correct it without making assumptions about your colleague?"
  ],
  [
    "What would you like to take on in the next year?",
    "What could you learn first if the bigger project isn’t available?"
  ],
  [
    "What kind of schedule can you commit to?",
    "Which part is firm, and what would you need to confirm?"
  ]
]

export const CLOSING_INTERVIEW_QUESTION = "Do you have any questions for us?"

const LESSON_PROMPT_INDEX = {
  "research": 0,
  "phd": 1,
  "award": 3
}

export const DEFAULT_REHEARSAL_CHECKS = [
  "Could someone restate my answer?",
  "Did I use a real detail?",
  "Did I stay inside what I know?",
  "Did I answer the actual follow-up?"
]

export const EMPTY_INTERVIEWS_STORE = {
  attempts: {},
  phrases: [],
  pathway: "research",
}

export function createEmptyAttempt() {
  return { stage: "read", part: "take", notes: [], cues: [], ticks: {}, version: 0 }
}

export function resolveActiveNotes(attempt) {
  if (!attempt) return []
  if (attempt.deskMode === "custom" && Array.isArray(attempt.deskCustomNotes)) {
    return attempt.deskCustomNotes
  }
  return attempt.builderNotes?.some((n) => typeof n === "string" && n.trim())
    ? attempt.builderNotes
    : attempt.notes || []
}

export function getGuideline(pathwayId, family) {
  if (family == null) {
    const [aim, notes, phrases] = GUIDED_GUIDELINES[pathwayId] || GUIDED_GUIDELINES.job
    return { aim, notes, phrases }
  }
  if (family === "5-overlap" && pathwayId === "research") {
    return {
      aim: "Say whether they overlap under your rule, then explain any exception.",
      notes: [
        "Do adjoining appointments overlap under the rule you’re using?",
        "Does the first booking include the end time?",
        "Could a rule like needing time to reset the room change the answer?",
      ],
      phrases: ["Under that rule, they…", "I’d change my answer if…"],
    }
  }
  const idx = Number(family)
  const [aim, ...phrases] = FAMILY_GUIDELINES[idx] || FAMILY_GUIDELINES[0]
  const notes = FAMILY_PROMPTS_BY_PATHWAY[idx]?.[PATHWAY_INDEX[pathwayId] ?? 1] || []
  if (idx === 2 && pathwayId === "job") {
    return {
      aim: "A small change at work, school, home or a club is enough. Say what you noticed afterward, even if it didn’t help.",
      notes,
      phrases: ["I noticed… so I…", "What happened afterward was…"],
    }
  }
  if (idx === 5 && pathwayId === "award") {
    return {
      aim: "Give one plain explanation and show where your example stops working.",
      notes,
      phrases: ["The simplest way to think about it is…", "The comparison stops working when…"],
    }
  }
  if (idx === 5 && pathwayId === "research") {
    return {
      aim: "Separate a change in the model’s predictions from a change in how they were scored.",
      notes,
      phrases: ["I’d first line up…", "If the outputs match, I’d check…"],
    }
  }
  return { aim, notes, phrases }
}

export function getGuidedQuestion(pathway) {
  return {
    ...pathway,
    q: pathway.clip[0].text,
    ask: pathway.probe,
    familyLabel: "Guided rehearsal",
  }
}

export function getFamilyQuestion(pathway, family) {
  const idx = family === "5-overlap" ? 5 : Number(family)
  const lesson = INTERVIEW_CURRICULUM_BANK.lessons[idx] || INTERVIEW_CURRICULUM_BANK.lessons[0]
  const promptIdx = LESSON_PROMPT_INDEX[pathway.id]
  const [q, ask] =
    pathway.id === "research" && idx === 5 && family !== "5-overlap"
      ? [
          "Two runs with the same settings give different scores. What would you check first?",
          "The scores are different, but predictions match for every item. What would you check next?",
        ]
      : pathway.id === "job"
        ? JOB_FAMILY_QUESTIONS[idx]
        : lesson.p[promptIdx]
  return {
    ...pathway,
    q,
    ask,
    title: lesson.n,
    deck: lesson.why,
    prep: lesson.how,
    fresh: q,
    familyLabel: "Question practice",
    checks: DEFAULT_REHEARSAL_CHECKS,
    bank: true,
    reply: null,
  }
}

export function insertPhraseAtCaret(text, caret, phrase) {
  const pos = Math.max(0, Math.min(text.length, caret))
  const before = text.slice(0, pos)
  const after = text.slice(pos)
  const clean = phrase.replace(/[.…]+$/u, "").trimEnd()
  const left = before && !/\s$/u.test(before) ? " " : ""
  const right = after && /^\s/u.test(after) ? "" : " "
  const chunk = left + clean + right
  return { value: before + chunk + after, caret: pos + chunk.length }
}

export function attemptStorageKey(pathwayId, family) {
  const normalized =
    pathwayId === "research" && String(family) === "5"
      ? "5-scores"
      : family === "5-overlap"
        ? "5"
        : family
  return pathwayId + ":" + (normalized ?? "guided")
}

let cachedStore = null
let canPersist = true

export function readStoredInterviews() {
  if (typeof window === "undefined") return null
  try {
    const parsed = JSON.parse(window.localStorage.getItem(INTERVIEWS_STORAGE_KEY))
    return parsed?.attempts && Array.isArray(parsed.phrases) ? parsed : null
  } catch {
    return null
  }
}

export function loadInterviewsStore() {
  if (cachedStore) return { store: cachedStore, canSave: canPersist }
  if (typeof window === "undefined") return { store: EMPTY_INTERVIEWS_STORE, canSave: true }
  try {
    const existing = readStoredInterviews()
    return { store: existing || EMPTY_INTERVIEWS_STORE, canSave: true }
  } catch {
    canPersist = false
    return { store: EMPTY_INTERVIEWS_STORE, canSave: false }
  }
}

export function commitInterviewsStore(updater, fallbackCurrent) {
  let base = cachedStore || fallbackCurrent || EMPTY_INTERVIEWS_STORE
  if (canPersist && typeof window !== "undefined") {
    try {
      base = readStoredInterviews() || base
    } catch {
      canPersist = false
    }
  }
  const next = updater(base)
  cachedStore = next
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(INTERVIEWS_STORAGE_KEY, JSON.stringify(next))
      canPersist = true
    } catch {
      canPersist = false
    }
  }
  return { store: next, canSave: canPersist }
}
