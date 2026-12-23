import type { ArticoUnifiedText } from "./unifiedCurriculum"

export type ArticoQuestionLens = Readonly<{
  course: "jobs" | "academia"
  module: number
  stem: string
  intent: ArticoUnifiedText
  variants: readonly [string, string]
  contrast: string
  contrastReason: ArticoUnifiedText
  evidence: readonly ArticoUnifiedText[]
  followup: string
  followupReason: ArticoUnifiedText
}>

// Original Artico formative examples; independent source basis and limitations in Research/pilot-2026-12-22.
export const articoQuestionLenses:readonly ArticoQuestionLens[]=[
  {
    "course": "jobs",
    "module": 1,
    "stem": "What weekly working hours can you commit to?",
    "intent": {
      "en": "They need to understand your realistic availability, not your enthusiasm for the job.",
      "ja": "仕事への熱意ではなく、実際にどの時間帯に働けるかを知りたい質問です。"
    },
    "variants": [
      "Which hours could you reliably work each week?",
      "What regular working hours are you available for?"
    ],
    "contrast": "When could you start?",
    "contrastReason": {
      "en": "This asks when employment could begin. Weekly availability and a start date are different things.",
      "ja": "これは勤務開始日を聞いています。毎週働ける時間帯とは別の情報です。"
    },
    "evidence": [
      {
        "en": "State the days or hours you can reliably commit to.",
        "ja": "確実に働ける曜日や時間帯を伝える。"
      },
      {
        "en": "Name any relevant practical limit you want them to know.",
        "ja": "必要に応じて、働ける時間の条件も伝える。"
      }
    ],
    "followup": "Could you sometimes cover a Sunday if we knew a week ahead?",
    "followupReason": {
      "en": "Give your actual answer to the revised schedule; don’t promise flexibility you cannot provide.",
      "ja": "変更された勤務条件について、実際に可能か答えましょう。無理な約束は不要です。"
    }
  },
  {
    "course": "jobs",
    "module": 2,
    "stem": "Tell me about yourself.",
    "intent": {
      "en": "Give the listener a short, relevant introduction to what you do and the background that matters here.",
      "ja": "今どんなことをしているか、今回の面接に関係する経歴を短く伝える質問です。"
    },
    "variants": [
      "Could you introduce yourself briefly?",
      "Could you tell us a little about yourself?"
    ],
    "contrast": "Why did you apply for this specific role?",
    "contrastReason": {
      "en": "The new question asks for a reason for choosing this opportunity, not a general introduction.",
      "ja": "今度は自己紹介ではなく、この仕事を選んだ理由を聞いています。"
    },
    "evidence": [
      {
        "en": "Choose one concrete part of your background that the listener can picture.",
        "ja": "聞き手が具体的に想像できる経歴を一つ選ぶ。"
      },
      {
        "en": "Leave a useful opening for the next question rather than reciting your CV.",
        "ja": "職歴をすべて読み上げず、次の質問につながる話にする。"
      }
    ],
    "followup": "You mentioned a previous role. What did that involve on a typical day?",
    "followupReason": {
      "en": "Give a concrete picture of your work instead of restarting your introduction.",
      "ja": "自己紹介を最初から繰り返さず、普段の業務を具体的に話しましょう。"
    }
  },
  {
    "course": "jobs",
    "module": 3,
    "stem": "What made you apply for this role?",
    "intent": {
      "en": "Explain why this opportunity makes sense for you now. The reason can be practical, personal or professional.",
      "ja": "今この仕事を選ぶ理由を説明します。生活上の事情、個人的な関心、仕事上の目標など、理由はさまざまです。"
    },
    "variants": [
      "What drew you to this particular position?",
      "Why did you decide to apply for this job?"
    ],
    "contrast": "What would you like to be doing five years from now?",
    "contrastReason": {
      "en": "This asks about your longer-term direction, which may support but cannot replace your reason for applying now.",
      "ja": "こちらは長期的な方向性を聞いています。今回応募した理由とは必ずしも同じではありません。"
    },
    "evidence": [
      {
        "en": "Name something specific about the opportunity.",
        "ja": "この仕事ならではの具体的な点を挙げる。"
      },
      {
        "en": "Connect that to a reason you can honestly stand behind.",
        "ja": "自分が正直に説明できる理由とつなげる。"
      }
    ],
    "followup": "What about this role would still appeal to you on an ordinary day?",
    "followupReason": {
      "en": "Move from a broad preference to the actual day-to-day work.",
      "ja": "抽象的な希望から、日々の具体的な業務に話を移しましょう。"
    }
  },
  {
    "course": "jobs",
    "module": 4,
    "stem": "Walk me through something you helped improve.",
    "intent": {
      "en": "Choose a real change you contributed to. Explain your role and how the work changed, without taking credit for everything.",
      "ja": "自分が関わった実際の改善を選び、自分の役割と変化について説明します。すべての成果を自分のものにする必要はありません。"
    },
    "variants": [
      "Tell me about an improvement you contributed to.",
      "Describe something that became better with your help."
    ],
    "contrast": "How do you know your contribution caused the improvement?",
    "contrastReason": {
      "en": "The follow-up asks for evidence of cause, not simply what you did or what changed. You may not know the cause with certainty.",
      "ja": "何をしたか、何が変わったかではなく、改善の原因を示す根拠を聞いています。確実に分からないこともあります。"
    },
    "evidence": [
      {
        "en": "Separate what you did from what other people did.",
        "ja": "自分がしたことと、ほかの人がしたことを分ける。"
      },
      {
        "en": "Describe the change and what you actually observed or measured.",
        "ja": "何が変わり、実際に何を観察または測定したかを伝える。"
      }
    ],
    "followup": "What part of that improvement was specifically yours?",
    "followupReason": {
      "en": "Narrow the answer to your contribution. Credit the team for the rest.",
      "ja": "自分の貢献に絞り、ほかの部分はチームの貢献として伝えましょう。"
    }
  },
  {
    "course": "jobs",
    "module": 5,
    "stem": "Tell me about a time you disagreed with someone.",
    "intent": {
      "en": "Explain a real disagreement, including the other person's view and how you handled the difference.",
      "ja": "実際の意見の違いについて、相手の考えと自分がどう対応したかを説明します。"
    },
    "variants": [
      "Describe a time when you and another person had different views.",
      "Can you give me an example of a disagreement in which you personally took a different view?"
    ],
    "contrast": "Tell me about a time you received difficult feedback.",
    "contrastReason": {
      "en": "This asks how you reacted to critique of your own work. A disagreement might be involved, but isn't required.",
      "ja": "自分の仕事への指摘にどう対応したかを聞いています。意見の対立があったとは限りません。"
    },
    "evidence": [
      {
        "en": "Explain both views fairly.",
        "ja": "両方の意見を公平に説明する。"
      },
      {
        "en": "Describe what you said or did, and what happened afterward.",
        "ja": "自分が何を言ったか、何をしたか、その後どうなったかを話す。"
      }
    ],
    "followup": "Was there anything you changed your mind about?",
    "followupReason": {
      "en": "Say whether your view changed and what persuaded you. It is fine if it did not.",
      "ja": "考えが変わったか、そうなら何が理由かを伝えます。変わらなかった場合も正直に話しましょう。"
    }
  },
  {
    "course": "jobs",
    "module": 6,
    "stem": "What would you do if two people asked you for urgent help at once?",
    "intent": {
      "en": "Work through an unfamiliar hypothetical situation and make a reasoned initial choice.",
      "ja": "仮定の状況で考え、理由のある最初の判断を示す質問です。"
    },
    "variants": [
      "Suppose two people need your help urgently at the same time. How would you respond?",
      "How would you handle two simultaneous urgent requests for your help?"
    ],
    "contrast": "Tell me about a time two urgent requests competed for your attention.",
    "contrastReason": {
      "en": "This asks about something that actually happened. A hypothetical plan is not evidence of past action.",
      "ja": "こちらは実際に起きた経験を求めています。仮定の対処方法だけでは過去の行動の根拠になりません。"
    },
    "evidence": [
      {
        "en": "Identify which missing detail changes your priority.",
        "ja": "優先順位を変える重要な情報を考える。"
      },
      {
        "en": "State your first action and how you would communicate it.",
        "ja": "最初の行動と、それをどう相手に伝えるかを説明する。"
      }
    ],
    "followup": "What if one request involves an immediate safety risk?",
    "followupReason": {
      "en": "Change the priority if the new fact changes the consequences.",
      "ja": "新しい事実によって結果が変わるなら、優先順位も見直しましょう。"
    }
  },
  {
    "course": "jobs",
    "module": 7,
    "stem": "How would you check whether a new process makes fewer booking mistakes?",
    "intent": {
      "en": "Propose a way to evaluate whether the process actually improves booking accuracy.",
      "ja": "新しい手順によって予約の正確さが改善したかを確かめる方法を考える質問です。"
    },
    "variants": [
      "How could you tell whether the new booking process reduces errors?",
      "How would you compare booking accuracy under the old and new processes?"
    ],
    "contrast": "What would you change if booking errors continued?",
    "contrastReason": {
      "en": "This asks for an improvement after a disappointing result, not how you would establish whether the result occurred.",
      "ja": "期待した改善が得られなかった場合、何を変えるかを聞いています。改善の確認方法とは別です。"
    },
    "evidence": [
      {
        "en": "Choose a fair comparison, not just an appealing number.",
        "ja": "見栄えのよい数字だけでなく、公平な比較方法を考える。"
      },
      {
        "en": "Explain what the comparison can and cannot tell you.",
        "ja": "比較によって分かることと分からないことを説明する。"
      }
    ],
    "followup": "What if there were half as many bookings after the change?",
    "followupReason": {
      "en": "Consider the booking volume before interpreting the number of mistakes.",
      "ja": "ミスの件数を解釈する前に、予約の総数を考慮しましょう。"
    }
  },
  {
    "course": "jobs",
    "module": 8,
    "stem": "You spot an error in a report that has not yet been sent to the customer. What do you do?",
    "intent": {
      "en": "Explain the action you would take before incorrect information reaches the customer.",
      "ja": "誤った情報が顧客に届く前に、どんな行動を取るかを説明する質問です。"
    },
    "variants": [
      "You notice an error just before a report reaches a customer. What do you do?",
      "How would you respond if you spotted a mistake in a report that a customer was about to receive?"
    ],
    "contrast": "What would you do if the customer had already received the report?",
    "contrastReason": {
      "en": "The changed condition matters: preventing release and correcting a released error require different actions.",
      "ja": "条件が変わっています。送信前の防止と、送信後の訂正では取るべき行動が異なります。"
    },
    "evidence": [
      {
        "en": "Identify what can still be prevented.",
        "ja": "今から防げることを考える。"
      },
      {
        "en": "Say whom you would inform and what you would verify.",
        "ja": "誰に伝え、何を確認するかを説明する。"
      }
    ],
    "followup": "What if you cannot tell whether the error changes the conclusion?",
    "followupReason": {
      "en": "Say what is uncertain, protect the recipient from relying on an unchecked claim and explain your next check.",
      "ja": "不明な点を伝え、確認できていない主張を相手が使わないようにし、次に何を確かめるかを説明します。"
    }
  },
  {
    "course": "jobs",
    "module": 9,
    "stem": "What responsibilities would you like to take on over the next year?",
    "intent": {
      "en": "Explain the responsibilities or learning you hope to pursue over the coming year.",
      "ja": "これから一年で取り組みたい仕事や学びたいことを説明する質問です。"
    },
    "variants": [
      "What responsibilities would you like to grow into over the next twelve months?",
      "What new responsibilities would you hope to take on during the coming year?"
    ],
    "contrast": "What would you like to know about this role?",
    "contrastReason": {
      "en": "This invites you to ask about the opportunity. Your aspirations and what you want to find out are different.",
      "ja": "こちらは、仕事について自分が何を知りたいかを聞いています。今後の希望とは異なる情報です。"
    },
    "evidence": [
      {
        "en": "Name a realistic direction and why it matters to you.",
        "ja": "現実的な方向性と、その理由を考える。"
      },
      {
        "en": "Connect it to what you have learned about the role; ask when you are unsure.",
        "ja": "分かっている業務内容と結び付け、不明な点は聞く。"
      }
    ],
    "followup": "Which part of that responsibility would you need support with?",
    "followupReason": {
      "en": "Describe the part you can handle and the support you would need.",
      "ja": "自分でできる部分と、支援が必要な部分を分けて説明しましょう。"
    }
  },
  {
    "course": "jobs",
    "module": 10,
    "stem": "Walk me through a project you’re proud of.",
    "intent": {
      "en": "Talk about one personally meaningful project. Explain what you did and why the project matters to you.",
      "ja": "自分にとって意味のあるプロジェクトを一つ選び、何をしたか、なぜ大切なのかを話す質問です。"
    },
    "variants": [
      "Tell me about a project you feel particularly proud of.",
      "Which project you worked on makes you proud? Walk me through it."
    ],
    "contrast": "Tell me about a project that did not go as planned.",
    "contrastReason": {
      "en": "This asks about a problem or unexpected outcome. The same project may be relevant, but you must explain what didn't go as planned.",
      "ja": "こちらは予定どおりにいかなかった経験です。同じプロジェクトでも、うまくいかなかった部分を説明する必要があります。"
    },
    "evidence": [
      {
        "en": "Choose a real project and state your own role.",
        "ja": "実際のプロジェクトを選び、自分の役割を伝える。"
      },
      {
        "en": "Explain why you are proud of it, not just why it was impressive.",
        "ja": "単に立派な成果ではなく、自分が誇りに思う理由を説明する。"
      }
    ],
    "followup": "What would you do differently if you started it again?",
    "followupReason": {
      "en": "Reflect on a new hypothetical choice; do not simply repeat what you did.",
      "ja": "やり直す場合の新しい判断について考え、実際にしたことを繰り返さないようにしましょう。"
    }
  },
  {
    "course": "academia",
    "module": 1,
    "stem": "Why did you apply for this award?",
    "intent": {
      "en": "Explain why this particular award is relevant to your plans, circumstances or purpose.",
      "ja": "この奨学金や賞が、自分の計画や状況、目的にどう関係しているかを説明します。"
    },
    "variants": [
      "What made you choose to apply for this scholarship?",
      "What attracted you to this particular award?"
    ],
    "contrast": "How much funding would you need to carry out your plan?",
    "contrastReason": {
      "en": "This asks about practical financial needs, not your overall motivation for applying. You may need specific figures or constraints.",
      "ja": "応募理由ではなく、必要な資金についての質問です。具体的な金額や条件が必要かもしれません。"
    },
    "evidence": [
      {
        "en": "Read the award's actual purpose and eligibility criteria.",
        "ja": "奨学金や賞の目的と応募条件を確認する。"
      },
      {
        "en": "Connect a real reason to what its support would make possible.",
        "ja": "支援によって何が可能になるかを、自分の実際の理由と結び付ける。"
      }
    ],
    "followup": "What would you be able to do with this support that you could not do now?",
    "followupReason": {
      "en": "Explain the practical change the funding would create, without inventing an impact.",
      "ja": "支援で実際に何が変わるかを説明し、根拠のない成果を約束しないようにしましょう。"
    }
  },
  {
    "course": "academia",
    "module": 2,
    "stem": "Tell us about yourself.",
    "intent": {
      "en": "Introduce the parts of your background and current interests that are relevant to this conversation.",
      "ja": "今回の面接に関係する経歴や現在の関心を短く紹介する質問です。"
    },
    "variants": [
      "Could you introduce yourself briefly?",
      "Could you tell us a little about yourself?"
    ],
    "contrast": "What brought you to this research area?",
    "contrastReason": {
      "en": "Now the focus is on the origin of your interest in a specific subject. It needs a different emphasis than a broad introduction.",
      "ja": "今回は特定の研究分野に興味を持ったきっかけが中心です。幅広い自己紹介とは重点が違います。"
    },
    "evidence": [
      {
        "en": "Choose a useful starting point from your actual background.",
        "ja": "実際の経歴から、相手にとって有用な話の出発点を選ぶ。"
      },
      {
        "en": "Choose one interest, project or responsibility worth discussing further.",
        "ja": "次に詳しく話せそうな関心、プロジェクト、役割を一つ選ぶ。"
      }
    ],
    "followup": "Which experience most influenced what you want to do next?",
    "followupReason": {
      "en": "Explain the link between an experience and your direction.",
      "ja": "経験が今後の方向性にどうつながったかを説明しましょう。"
    }
  },
  {
    "course": "academia",
    "module": 3,
    "stem": "Why this group rather than a different lab?",
    "intent": {
      "en": "Give a specific, truthful reason for this research group relative to alternatives you considered.",
      "ja": "ほかの研究室もある中で、このグループを選ぶ具体的で正直な理由を説明します。"
    },
    "variants": [
      "What about this group suits your research interests in a way another lab might not?",
      "Why are you particularly interested in working with this group rather than elsewhere?"
    ],
    "contrast": "Why did you become interested in this field in the first place?",
    "contrastReason": {
      "en": "This asks how your broader subject interest began, not why this particular group is the best fit now.",
      "ja": "研究分野全体に興味を持ったきっかけの質問です。今このグループを選ぶ理由とは違います。"
    },
    "evidence": [
      {
        "en": "Name a real question, method or research direction here that matters to you.",
        "ja": "ここで扱う研究課題、手法、方向性のうち関心のあるものを挙げる。"
      },
      {
        "en": "Explain the relevant difference from alternatives without dismissing them.",
        "ja": "ほかの選択肢を否定せず、今回重要な違いを説明する。"
      }
    ],
    "followup": "What would you want to learn from the people in this lab?",
    "followupReason": {
      "en": "Be specific about the opportunity to learn rather than repeating prestige or fit.",
      "ja": "知名度や相性を繰り返さず、具体的に何を学びたいかを話しましょう。"
    }
  },
  {
    "course": "academia",
    "module": 4,
    "stem": "Tell me about a research decision you made and why.",
    "intent": {
      "en": "Describe one research choice you actually made and the reasoning or evidence behind it.",
      "ja": "自分が実際に行った研究上の判断を一つ選び、その理由や根拠を説明します。"
    },
    "variants": [
      "What was one research decision you made on a project, and why?",
      "Describe a research decision you personally made and how you reached it."
    ],
    "contrast": "What did the team ultimately discover?",
    "contrastReason": {
      "en": "The team's result is a different demand from your individual decision and reasoning. You may need both, but not in place of each other.",
      "ja": "チームの成果と自分の判断・理由は異なる情報です。どちらも必要な場合がありますが、置き換えることはできません。"
    },
    "evidence": [
      {
        "en": "Distinguish your own decision from your supervisor's and colleagues' decisions.",
        "ja": "自分の判断と、指導者や同僚の判断を区別する。"
      },
      {
        "en": "Explain what evidence you used and what remained uncertain.",
        "ja": "判断に用いた根拠と、残っていた不確かさを説明する。"
      }
    ],
    "followup": "What might have led you to a different decision?",
    "followupReason": {
      "en": "Explain the condition or evidence that could change your reasoning; it is not a request to repeat the method.",
      "ja": "別の手法を選ぶことにつながる条件や根拠を説明します。手法そのものを繰り返す質問ではありません。"
    }
  },
  {
    "course": "academia",
    "module": 5,
    "stem": "Tell me about a disagreement you had over a result.",
    "intent": {
      "en": "Describe a real difference of interpretation or opinion about a result, including how you discussed or investigated it.",
      "ja": "実際の結果について解釈や意見が異なった場面と、それについてどう話し合い、調べたかを説明します。"
    },
    "variants": [
      "Describe a time when you and another person interpreted a result differently.",
      "Can you give an example of a disagreement you had about a finding?"
    ],
    "contrast": "What new evidence would help distinguish two possible interpretations?",
    "contrastReason": {
      "en": "This asks for a prospective test of the competing explanations. A past account of the disagreement alone does not answer it.",
      "ja": "二つの解釈を区別するための新しい検証方法を聞いています。過去の意見の違いを話すだけでは答えになりません。"
    },
    "evidence": [
      {
        "en": "Represent the alternative interpretation fairly.",
        "ja": "別の解釈も公平に説明する。"
      },
      {
        "en": "Say how you discussed it, checked evidence, or identified an unresolved point.",
        "ja": "話し合い、根拠の確認、未解決点の特定など、実際にしたことを話す。"
      }
    ],
    "followup": "Did your interpretation change after the discussion?",
    "followupReason": {
      "en": "Say what changed or why it did not; neither outcome requires a manufactured success.",
      "ja": "考えが変わったか、変わらなかった理由を伝えます。無理に成功談にする必要はありません。"
    }
  },
  {
    "course": "academia",
    "module": 6,
    "stem": "Your main method fails a week before a progress meeting. What now?",
    "intent": {
      "en": "Reason through a hypothetical research setback under a deadline and decide what to do first.",
      "ja": "期限が迫った研究上のトラブルを仮定し、何を最初にするかを考える質問です。"
    },
    "variants": [
      "Suppose your main approach stops working with one week left before your progress meeting. How do you proceed?",
      "What steps would you take if the method you rely on failed a week before your research update?"
    ],
    "contrast": "Tell me about a time a method failed before a meeting.",
    "contrastReason": {
      "en": "This requests evidence from an actual past project, while the first question asks for a plan under stated conditions.",
      "ja": "こちらは実際の過去のプロジェクトを求めています。最初の問いは示された条件でどうするかを聞いています。"
    },
    "evidence": [
      {
        "en": "Explain the first thing you would check or try.",
        "ja": "最初に確認すること、試すことを説明する。"
      },
      {
        "en": "Say how you would communicate the limitation and make a realistic plan.",
        "ja": "限界をどう伝え、現実的な計画をどう立てるかを話す。"
      }
    ],
    "followup": "What if you cannot run any more experiments before the meeting?",
    "followupReason": {
      "en": "Revise the response to the new constraint and distinguish what you have learned from what is still open.",
      "ja": "追加実験ができない条件に合わせて答えを変え、分かったことと未確認の点を区別しましょう。"
    }
  },
  {
    "course": "academia",
    "module": 7,
    "stem": "Explain a difficult idea from your field to someone new to it.",
    "intent": {
      "en": "Help a newcomer understand an idea from your field, rather than demonstrate expertise through terminology alone.",
      "ja": "専門用語を並べるのではなく、初めて聞く人が考え方を理解できるよう説明する質問です。"
    },
    "variants": [
      "Choose a challenging idea from your subject and explain it to me as a beginner.",
      "Could you introduce a complex idea from your field to someone without your background?"
    ],
    "contrast": "How would you test whether that idea is correct?",
    "contrastReason": {
      "en": "The new question asks about evidence or a test. Explaining the concept to a beginner is not the same as evaluating it.",
      "ja": "概念の根拠や検証方法を聞いています。初めての人に説明することとは異なります。"
    },
    "evidence": [
      {
        "en": "Choose one idea you genuinely understand.",
        "ja": "自分が本当に理解している考え方を一つ選ぶ。"
      },
      {
        "en": "Explain the purpose or intuition before specialized language, and check for distortion.",
        "ja": "専門用語の前に目的や直感を説明し、意味を変えていないか確認する。"
      }
    ],
    "followup": "What might someone misunderstand about your explanation?",
    "followupReason": {
      "en": "Recognize where the explanation has simplified or where a term could be misleading.",
      "ja": "どこを簡略化したか、どの言葉が誤解を生むかを考えましょう。"
    }
  },
  {
    "course": "academia",
    "module": 8,
    "stem": "You find a result that weakens your main claim. What do you do?",
    "intent": {
      "en": "Explain how you would respond to evidence that conflicts with your own claim.",
      "ja": "自分の主張に反する根拠が見つかったとき、どう対応するかを考える質問です。"
    },
    "variants": [
      "Suppose a finding undermines your main argument. How would you respond?",
      "What action would you take if new evidence made your central claim less convincing?"
    ],
    "contrast": "What would you do if somebody asked you to leave that result out of the report?",
    "contrastReason": {
      "en": "This introduces interpersonal pressure and research integrity. The earlier question does not establish how you would handle another person's request.",
      "ja": "ここでは他者からの圧力と研究上の誠実さが加わっています。前の質問だけでは、この依頼への対応は分かりません。"
    },
    "evidence": [
      {
        "en": "Say how you would examine the result and its limitations.",
        "ja": "結果とその限界をどう検討するか説明する。"
      },
      {
        "en": "Explain what you would report or revise, separating evidence from speculation.",
        "ja": "根拠と推測を区別し、何を報告・修正するか説明する。"
      }
    ],
    "followup": "What if the result is reliable but you cannot explain it yet?",
    "followupReason": {
      "en": "Acknowledge the unresolved explanation and consider narrowing the original claim.",
      "ja": "説明が未解決であることを認め、元の主張を限定することを考えましょう。"
    }
  },
  {
    "course": "academia",
    "module": 9,
    "stem": "When could you join, and what funding arrangements would you need to understand?",
    "intent": {
      "en": "Address both the practical start timing and the funding information you need to make a decision.",
      "ja": "参加できる時期と、判断のために知りたい資金面の条件の両方を答える質問です。"
    },
    "variants": [
      "What start date would be feasible, and which funding details would you need clarified?",
      "When would you be available to begin, and what would you need to know about financial support?"
    ],
    "contrast": "When could you start, and which funding have you already secured?",
    "contrastReason": {
      "en": "This asks for funding you already have, not terms you need clarified. The start-date part is the same, but the financial evidence changes.",
      "ja": "すでに確保している資金を聞いています。確認したい資金条件とは異なります。開始時期は共通ですが、資金に関する情報が変わります。"
    },
    "evidence": [
      {
        "en": "Give the realistic time you could begin.",
        "ja": "現実的に開始できる時期を伝える。"
      },
      {
        "en": "Decide which practical funding conditions you actually need clarified.",
        "ja": "資金面で確認が必要な条件を考える。"
      }
    ],
    "followup": "Would you be able to start if the funding decision came after the proposed start date?",
    "followupReason": {
      "en": "Explain your actual practical constraint, without agreeing to an infeasible arrangement.",
      "ja": "実際の条件について話し、実現できない条件には無理に同意しないようにしましょう。"
    }
  },
  {
    "course": "academia",
    "module": 10,
    "stem": "Tell us about something you have done for your community.",
    "intent": {
      "en": "Explain a real contribution to a community and what your role or action was.",
      "ja": "地域やコミュニティーに対する実際の貢献について、自分の役割や行動を説明する質問です。"
    },
    "variants": [
      "Describe a time when you contributed to a community you are part of.",
      "Can you give an example of something you did to support your community?"
    ],
    "contrast": "How would you use this award to contribute in the future?",
    "contrastReason": {
      "en": "This asks about a future plan. Past contributions can support it, but you still need to explain what you intend to do.",
      "ja": "今後の計画を聞く質問です。過去の貢献は根拠になりますが、これから何をするか説明する必要があります。"
    },
    "evidence": [
      {
        "en": "Name the people or community involved, respectfully and specifically.",
        "ja": "関わった人やコミュニティーについて、敬意を持って具体的に伝える。"
      },
      {
        "en": "Describe your actual contribution and what you observed, not just an intended impact.",
        "ja": "目指した効果だけでなく、実際の貢献と観察したことを話す。"
      }
    ],
    "followup": "How did you know that what you did was useful?",
    "followupReason": {
      "en": "Separate what people told you, your observations and any measured result from assumptions about impact.",
      "ja": "人から聞いたこと、観察したこと、測定した結果と、効果についての推測を分けましょう。"
    }
  }
];
