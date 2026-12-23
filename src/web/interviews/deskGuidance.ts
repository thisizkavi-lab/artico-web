// Family order follows the interview bank. These are optional thinking prompts,
// not sample answers: the learner supplies every claim and example.
export function articoDeskGuidance(family: string | undefined, japanese: boolean): {label: string; description: string; freeformHint: string} {
  type Line = readonly [string, string, string];
  type Card = readonly [key: string, en: Line, ja: Line];
  const cards: readonly Card[] = [
    ["introduction",
      ["Introduce yourself", "Pick one detail you’d be happy to talk about next.", "What should the interviewer know about you first?"],
      ["自己紹介", "次に聞かれても話せることを、一つ選びましょう。", "まず、どんな自分を知ってほしいですか？"]],
    ["motivation",
      ["Why this opportunity?", "Connect something you want to do with something this opportunity offers.", "What made this one worth applying for?"],
      ["応募した理由", "自分のやりたいことと、ここでできることの接点を探しましょう。", "ここに応募しようと思った決め手は何ですか？"]],
    ["experience",
      ["A project you know well", "Separate your own contribution from the team’s work.", "What did you do yourself, and what did it change?"],
      ["携わった仕事や研究", "チームで達成したことと、自分が担ったことを分けましょう。", "あなたが手を動かしたのはどこですか？ その結果、何が変わりましたか？"]],
    ["behavioral",
      ["One real moment", "Start where you had a choice. Say what you did and what happened.", "Which moment do you remember most clearly?"],
      ["実際にあった場面", "判断が必要だった場面から、その後の行動と結果をたどりましょう。", "いちばん具体的に思い出せるのは、どんな場面ですか？"]],
    ["situational",
      ["Think through a choice", "Name the detail that could change your decision.", "What would you check before deciding what to do?"],
      ["もしもの場面での判断", "どの条件が変わると、自分の判断も変わるかを考えましょう。", "どう動くかを決める前に、何を確かめますか？"]],
    ["technical",
      ["Show your reasoning", "Separate what you know from what you would need to test.", "What do you know so far? How would you check your hunch?"],
      ["考えた道筋", "わかっていることと、検証しないとわからないことを分けましょう。", "今わかっているのはどこまでですか？ 自分の予想をどう確かめますか？"]],
    ["self-awareness",
      ["Something you’re working on", "Give a recent example of how you noticed or handled a habit.", "When did you last catch yourself doing it?"],
      ["自分の傾向と向き合う", "自分の癖に気づいた場面や、そのときの工夫を一つ選びましょう。", "最近「またこの癖が出た」と気づいたのはいつですか？"]],
    ["values and judgment",
      ["What matters in this decision?", "Name what is at stake for the people affected, then say what you would do first.", "Whose interests might pull you in different directions?"],
      ["判断で大切にすること", "関わる人それぞれにとって何が大事かを考え、最初の一手を決めましょう。", "誰にとっての何を優先するか、どこで迷いそうですか？"]],
    ["future plans",
      ["Where you’re headed", "Describe a direction and a next step. You needn’t predict the destination.", "What would you like to become able to do?"],
      ["これからの方向性", "めざす方向と次の一歩を伝えましょう。将来を言い切る必要はありません。", "これから、どんなことができるようになりたいですか？"]],
    ["practical matters",
      ["The direct answer", "Lead with the fact. Add a condition only if it matters.", "What is the shortest accurate answer you can give?"],
      ["条件を簡潔に伝える", "まず事実を伝え、必要なときだけ条件を添えましょう。", "正確さを保ったまま、ひと言で答えると？"]]
  ];
  const key = (family || "").trim().toLowerCase().replace(/&/g,"and");
  const id = /^([0-9])(?:$|[-_:])/.exec(key);
  const card = id ? cards[Number(id[1])] : cards.find(([name]) => name === key);
  const fallback: Line = japanese
    ? ["自分の言葉で答える", "使えそうな問いだけ選びましょう。順番も自由です。", "この質問に、自分ならどう答えますか？"]
    : ["An outline of your own", "Use only the prompts that help, in any order.", "What would you say if someone asked you this now?"];
  const [label, description, freeformHint] = card ? card[japanese ? 2 : 1] : fallback;
  return {label, description, freeformHint};
}
