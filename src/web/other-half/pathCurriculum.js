// Optional Artico course. All examples are authored for this path. The original
// thirteen chapters are linked references, not prerequisites or deleted material.
const choices = (...items) => items.map(([line, feedback]) => ({ line, feedback }))
const contrast = (line, a, b) => ({ line, a: { setting: a[0], meaning: a[1] }, b: { setting: b[0], meaning: b[1] } })
const task = (setting, line, question, answer, options) => ({ setting, line, question, answer, options })

export const OTHER_HALF_PATH = [
  {
    id: '01', key: 'context',
    title: ['Read the situation', '場面から意図を読む', 'परिस्थितिबाट अर्थ बुझ्नुहोस्', '读懂场合', '상황에서 뜻 읽기'],
    skill: ['Use a clue outside the words.', '言葉の外にある手がかりを使う。', 'शब्दबाहिरको सङ्केत प्रयोग गर्नुहोस्।', '找出字面之外的线索。', '말 자체가 아닌 상황에서 단서를 찾습니다.'],
    takeaway: ['Ask what the listener is in a position to do.', '聞き手がその場で何をできるか考える。', 'सुन्ने व्यक्तिले त्यस अवस्थामा के गर्न सक्छन्, सोच्नुहोस्।', '想想听话的人在当时能做什么。', '듣는 사람이 그 자리에서 무엇을 할 수 있는지 생각해 보세요.'],
    example: contrast('It’s cold in here.',
      ['You opened the window. Your coworker rubs their hands, then looks at you.', 'It could be an indirect request to close the window. You opened it and can close it.'],
      ['You’re both standing in a walk-in fridge. Your coworker checks the temperature display.', 'It is more likely an observation. Nobody has turned the temperature down, and there is no obvious action for you to take.']),
    predict: task('You’re holding the TV remote. Your roommate is trying to make a call.', 'It’s a bit loud in here.', 'What are they most likely asking for?', 1, choices(
      ['End the call.', 'The call is theirs, and the immediate source of noise is the TV.'],
      ['Turn the TV down.', 'You have the remote and they’re on a call. Both details support that reading.'],
      ['Check whether the speakers are broken.', 'Nothing suggests a fault. Loudness alone is not evidence that something is broken.'])),
    transfer: task('Outside a bakery, a coworker checks the time and points to the long queue.', 'There’s another place round the corner.', 'Which reply fits the situation best?', 2, choices(
      ['How long has it been open?', 'That treats it as a fact about the shop. The time check suggests a decision is needed now.'],
      ['I haven’t heard of it.', 'That is a possible reply, but it leaves the queue and the time pressure unaddressed.'],
      ['Want to try that one instead?', 'It responds to the likely suggestion without claiming you know their intention for sure.'])),
    speak: 'Shall we try the bakery around the corner instead?',
    references: ['unspoken', '05'],
  },
  {
    id: '02', key: 'delivery',
    title: ['Notice the tone', '言い方から意図を読む', 'भन्ने शैली बुझ्नुहोस्', '听懂言外的语气', '말하는 방식 읽기'],
    skill: ['Use timing and tone without treating them as proof.', '間や口調を手がかりにし、決めつけない。', 'समय र स्वरलाई प्रमाण होइन, सङ्केत मान्नुहोस्।', '把停顿和语气当作线索，不当作证据。', '말투와 타이밍을 단서로 쓰되 단정하지 않습니다.'],
    takeaway: ['Delivery can challenge the literal reading. Check the situation too.', '言い方が字面と違って聞こえたら、場面も確かめる。', 'स्वर र शाब्दिक अर्थ नमिल्दा परिस्थिति पनि हेर्नुहोस्।', '语气和字面不合时，再看场合。', '말투가 글자 그대로의 뜻과 다르면 상황도 확인하세요.'],
    example: contrast('Great.',
      ['“They found us a table.” The reply comes quickly, with a bright lift.', 'The answer and the circumstances support genuine pleasure.'],
      ['“They gave our table away.” There is a pause; the answer sounds flat and drawn out.', 'Frustration is more plausible than praise here. The setback matters as much as the tone.']),
    predict: task('You just spilled coffee on your notes. Your friend waits a beat, sighs and answers in a flat voice.', 'Perfect.', 'What does the delivery most likely signal?', 2, choices(
      ['They are praising what happened.', 'That is the dictionary reading, but it conflicts with the spill and the sigh.'],
      ['They definitely blame you.', 'Frustration can be about the situation. The wording and tone don’t establish whom they blame.'],
      ['They are frustrated at the timing.', 'A setback, a sigh and the flat delivery all point away from literal praise.'])),
    transfer: task('A teammate says this brightly just before rushing into another meeting. No deadline has been discussed.', 'I’ll try to get to it.', 'What can you reasonably conclude?', 0, choices(
      ['They sound willing; the timing is unconfirmed.', 'A friendly tone can signal goodwill. It cannot turn “try” into a promised deadline.'],
      ['They promised it will be done today.', 'Nothing in the words gives a deadline, even though the tone is positive.'],
      ['Their friendly voice proves they’re joking.', 'A friendly delivery alone does not signal sarcasm. Take the wording seriously.'])),
    speak: 'Thanks. Is today realistic, or should I plan for tomorrow?',
    references: ['06', '07', '13'],
    delivery: true,
  },
  {
    id: '03', key: 'relationship',
    title: ['Match the relationship', '相手に合う言い方を選ぶ', 'सम्बन्धअनुसार भाषा छान्नुहोस्', '按关系选择表达', '관계에 맞춰 말하기'],
    skill: ['Make a request clear without assuming familiarity.', '親しさを決めつけず、お願いを明確にする。', 'नजिकको सम्बन्ध ठानेर नबोली, अनुरोध स्पष्ट पार्नुहोस्।', '不假定熟悉程度，也能把请求说清楚。', '친한 사이로 단정하지 않고 요청을 분명히 합니다.'],
    takeaway: ['Keep the need explicit; change how much choice or context you give.', '用件は明確にし、選択肢や背景の伝え方を調整する。', 'आवश्यकता स्पष्ट राख्नुहोस्; विकल्प वा सन्दर्भ बदल्नुहोस्।', '把需求说清，再调整语气和对方的选择空间。', '필요한 것은 분명히 하고, 선택권이나 설명을 조절하세요.'],
    example: contrast('Send me the file today.',
      ['A teammate asks for the file before the presentation. You agreed on today earlier.', 'A bare instruction may be efficient because the task and deadline are already shared.'],
      ['It is your first email to a colleague in another department; they have not heard of the task.', 'Without context or a choice, the same line can sound like an order. Explain the reason and ask about their timing.']),
    predict: task('You’re messaging an unfamiliar coworker. You need the final totals before a 3 p.m. meeting.', 'You need the numbers by 2:30.', 'Which message is both clear and considerate?', 2, choices(
      ['Send me those numbers now.', 'It imposes urgency and gives no reason or actual deadline.'],
      ['Could you send them when you can?', 'Polite, but the deadline is still hidden. They cannot plan around it.'],
      ['Could you send the totals by 2:30? They’re for our 3 p.m. meeting.', 'It states the action, deadline and reason without assuming they know the background.'])),
    transfer: task('A close friend offered to pick you up. The train is delayed, and you will be about ten minutes late.', 'You need them to wait.', 'What fits the relationship and makes the plan clear?', 1, choices(
      ['Await my arrival until further notice.', 'The register is distant and unnecessarily formal; no useful estimate is given.'],
      ['Train’s late. Can you wait ten minutes?', 'A familiar tone fits, and the time gives your friend a real choice.'],
      ['Sorry, I’m late.', 'An apology helps, but it leaves them to guess how long to wait or whether they should.'])),
    speak: 'I’m ten minutes behind. Is it okay if we meet at 6:10?',
    references: ['04', '08'],
  },
  {
    id: '04', key: 'unfamiliar',
    title: ['Decode unfamiliar language', '知らない表現を場面から読む', 'नयाँ अभिव्यक्तिको अर्थ अनुमान गर्नुहोस्', '猜懂陌生表达', '낯선 표현의 뜻 짐작하기'],
    skill: ['Infer enough to respond without copying the expression.', '真似をしなくても、返事に必要な意味をつかむ。', 'अभिव्यक्ति नक्कल नगरी जवाफ दिन पुग्ने अर्थ बुझ्नुहोस्।', '先懂到能回应，不必照着用。', '따라 쓰지 않아도 답할 만큼 뜻을 파악합니다.'],
    takeaway: ['Check what the phrase points to and how people react.', '何を指しているか、周りがどう反応するかを見る。', 'अभिव्यक्तिले के जनाउँछ र अरूले कस्तो प्रतिक्रिया दिन्छन् हेर्नुहोस्।', '留意它指什么，以及别人怎么反应。', '무엇을 가리키는지와 사람들의 반응을 살피세요.'],
    example: contrast('I’m down.',
      ['A friend asks, “Want dumplings after work?”', 'This is casual acceptance. What the line answers matters more than the person’s age or where they’re from.'],
      ['A friend quietly answers, “How are you feeling after the result?”', 'In this exchange, it more likely means feeling low. The preceding question is the clue.']),
    predict: task('Someone in a group chat suggests board games on Sunday. No time has been set.', 'I’m down.', 'What do you know from this reply?', 0, choices(
      ['They’re interested. The time still needs confirming.', 'It answers the invitation. It doesn’t say when they can actually come.'],
      ['They feel sad about Sunday.', 'That meaning is possible in another context, but the preceding message was an invitation.'],
      ['They’re free at any time that day.', 'Interest is not the same as availability all day. Confirm the time separately.'])),
    transfer: task('You ask a coworker to cover Saturday. You’ve not heard this expression before.', 'I’m tapped out.', 'Which response helps you plan without guessing their exact meaning?', 1, choices(
      ['How much money do you need?', 'The phrase can involve money, but no money came up in this exchange.'],
      ['No worries. Should I ask someone else?', 'That checks the practical outcome without assuming why they may be unable to help.'],
      ['Great, I’ll put you on the schedule.', 'There is no clear yes in their reply. Confirm before writing them in.'])),
    speak: 'Just checking: does that mean you can’t take Saturday?',
    references: ['01', '02', '09', '10', '11', '12'],
  },
  {
    id: '05', key: 'repair',
    title: ['Repair uncertainty', '曖昧なところを確かめる', 'अनिश्चित कुरा स्पष्ट पार्नुहोस्', '把不确定的地方问清楚', '헷갈리는 뜻 확인하기'],
    skill: ['Check one missing detail without making it awkward.', '気まずくならずに、不足している一点を確かめる。', 'असहज नबनाई छुटेको एउटा कुरा सोध्नुहोस्।', '自然地确认一个缺失的细节。', '어색하지 않게 빠진 한 가지를 확인합니다.'],
    takeaway: ['Offer your reading, then ask one question that changes your next action.', '自分の理解を伝えて、次の行動を左右する一点を尋ねる。', 'आफ्नो बुझाइ भन्नुहोस्, अनि अर्को कदम बदल्ने एउटा प्रश्न सोध्नुहोस्।', '先说你的理解，再问那个会改变下一步的问题。', '내가 이해한 뜻을 말한 뒤 다음 행동을 바꿀 질문 하나를 하세요.'],
    example: contrast('This Friday?',
      ['Someone says, “Let’s meet next Friday.” You need a date to book a room.', 'Your question checks which Friday they meant. The practical detail is the date on the booking.'],
      ['Someone asks, “What day works for you?” You look at your calendar.', 'Now the same words propose a date. There is no earlier Friday to interpret.']),
    predict: task('It’s Wednesday, May 6. You need to reserve a room for the meeting.', 'Let’s do next Friday.', 'Which reply fixes exactly what is unclear?', 0, choices(
      ['Do you mean Friday the 8th or the 15th?', 'You give the two plausible dates. They can answer without restating the entire plan.'],
      ['Sorry, could you say that louder?', 'The problem is the date, not the volume. A louder “next Friday” would leave both readings open.'],
      ['Great. I’ll book the 15th.', 'That guesses one meaning. If they meant the 8th, you will book the wrong date.'])),
    transfer: task('A teammate sends you a message before publishing. There are two older drafts, a blue one and a gray one.', 'Use the old design.', 'What is the quickest useful repair?', 2, choices(
      ['Got it. I’ll upload the blue draft.', 'That chooses a draft without establishing which one they meant.'],
      ['Could you send the whole project again?', 'That could work eventually, but it is more effort than the missing detail requires.'],
      ['The blue draft or the gray one?', 'You ask about the exact ambiguity. They can answer in one word.'])),
    speak: 'Just checking: do you want the blue version or the gray one?',
    references: ['habits', '05', '04'],
  },
  {
    id: '06', key: 'mixed',
    title: ['Make the next move', '場面に合う次の一言', 'अर्को उचित कदम छान्नुहोस्', '选好下一句话', '다음 한마디 고르기'],
    skill: ['Combine the clues and choose a response you can stand behind.', '手がかりを合わせ、無理のない返事を選ぶ。', 'सङ्केत जोडेर आफूलाई सहज लाग्ने जवाफ छान्नुहोस्।', '综合线索，选一句自己能负责的回应。', '단서를 모아 내 입장에서 무리 없는 답을 고릅니다.'],
    takeaway: ['Notice the clues, choose a plausible reading, and leave room to be corrected.', '手がかりを見つけ、妥当な意味を考え、訂正の余地を残す。', 'सङ्केत हेर्नुहोस्, मिल्ने अर्थ छान्नुहोस् र सच्याउने ठाउँ राख्नुहोस्।', '找线索、作合理判断，也给对方纠正的空间。', '단서를 보고 가능한 뜻을 고르되 수정할 여지를 남기세요.'],
    example: contrast('No rush.',
      ['A friend says they would love to see your trip photos sometime.', 'There is no deadline in this conversation. The phrase takes pressure off.'],
      ['A coworker uses the phrase after you have agreed to send an order count by three.', 'The friendly delivery can ease pressure without cancelling the commitment. Track what was actually agreed.']),
    predict: task('You are counting units for a coworker. You can finish the count by two.', 'No rush, but I have to place the order before three.', 'What response takes both the tone and the deadline seriously?', 1, choices(
      ['Great, I’ll send the count tomorrow.', '“No rush” softens the request, but the actual ordering deadline is still today.'],
      ['I’ll send the final count by two.', 'It gives a clear time and leaves an hour for your coworker to act.'],
      ['Should I drop everything and do it now?', 'It invents urgent pressure when you already have enough time to meet the real deadline.'])),
    transfer: task('You’re helping in a café. A guest looks at a meal you didn’t serve.', 'I’m not sure this is what I ordered.', 'Which reply acknowledges the problem without assuming who made a mistake?', 2, choices(
      ['That’s what the ticket says.', 'That may explain your side, but it doesn’t check what happened.'],
      ['I’ll replace it for free.', 'That commits you to a remedy before checking the order.'],
      ['Let me check. What did you order?', 'You respond to the concern, ask a useful question and don’t blame anyone.'])),
    speak: 'What did you ask for? I’ll check it against the order.',
    references: ['05', '07', '13', 'habits'],
  },
]

export const OTHER_HALF_STAGES = ['example', 'predict', 'transfer']
export const otherHalfLessonHref = (id, stage = 'example') =>
  '#/other-half/learn/' + id + (stage === 'example' ? '' : '?step=' + stage)

