// Exact studio question & follow-up prompt audio manifest.
const BASE = import.meta.env?.BASE_URL ?? "/"
const PROMPTS = {
  "Walk me through a project you’re proud of.": "audio/interviews/prompts/1faec49053e4.mp3",
  "Why did you apply for this role?": "audio/interviews/prompts/83b491fccc47.mp3",
  "Tell me about yourself.": "audio/interviews/prompts/4f2a069fe13c.mp3",
  "What would you do if two deadlines conflicted?": "audio/interviews/prompts/327829509564.mp3",
  "Two runs with the same settings give different scores. What would you check first?": "audio/interviews/prompts/0ea4c760d762.mp3",
  "Tell me about a time you disagreed with someone.": "audio/interviews/prompts/3e84621e6f14.mp3",
  "What are you working to improve?": "audio/interviews/prompts/6cded64150fe.mp3",
  "What do you hope to achieve in five years?": "audio/interviews/prompts/0b3203968515.mp3",
  "What would you do if you discovered a colleague’s mistake?": "audio/interviews/prompts/b9fbbe927a35.mp3",
  "When can you start, and what salary range are you looking for?": "audio/interviews/prompts/614efec3c8cc.mp3",
  "Tell me about a project you’re proud of.": "audio/interviews/prompts/896796da1097.mp3",
  "Two appointments meet at exactly 10:00. Do their times overlap?": "audio/interviews/prompts/926503951a39.mp3",
  "What made you apply for this role?": "audio/interviews/prompts/ff94b1b8b1c5.mp3",
  "Walk me through something you helped improve.": "audio/interviews/prompts/02357e7331fd.mp3",
  "When did a handoff go wrong?": "audio/interviews/prompts/55c1b270a181.mp3",
  "What would you do if two people asked you for urgent help at once?": "audio/interviews/prompts/ed5040b2796e.mp3",
  "How would you check whether a new process makes fewer booking mistakes?": "audio/interviews/prompts/c7b2a30ceaf2.mp3",
  "What skill are you working to improve?": "audio/interviews/prompts/7cd114c854b1.mp3",
  "What would you do if a customer was about to see a mistake in a report?": "audio/interviews/prompts/3281a255dad3.mp3",
  "What would you like to take on in the next year?": "audio/interviews/prompts/b3786537e78d.mp3",
  "What kind of schedule can you commit to?": "audio/interviews/prompts/2bd3cc60a081.mp3",
  "Tell me about a time something went wrong while you were helping someone.": "audio/interviews/prompts/092e6d228955.mp3",
  "What brought you to this research area?": "audio/interviews/prompts/37cded7cda28.mp3",
  "Why this group rather than a different lab?": "audio/interviews/prompts/b2a571039719.mp3",
  "Tell me about a project in which you made a research decision.": "audio/interviews/prompts/89e09e0c9e76.mp3",
  "Tell me about a disagreement over a result.": "audio/interviews/prompts/b7fec74115fb.mp3",
  "Your main method fails a week before a progress meeting. What now?": "audio/interviews/prompts/ad741a7de929.mp3",
  "Two explanations fit the same observation. How would you choose between them?": "audio/interviews/prompts/5dd3fce33542.mp3",
  "Where do you still need supervision?": "audio/interviews/prompts/ffc849ffa5ba.mp3",
  "You find a result that weakens your main claim. What do you do?": "audio/interviews/prompts/5b71bd778831.mp3",
  "What question would you like to work on over the next few years?": "audio/interviews/prompts/2fc73fbc01da.mp3",
  "When could you join, and what funding arrangements would you need to understand?": "audio/interviews/prompts/9fa706ba59be.mp3",
  "Tell us about a result that made you reconsider your explanation.": "audio/interviews/prompts/ca15dc64f106.mp3",
  "Tell us about yourself.": "audio/interviews/prompts/360c80deac4e.mp3",
  "Why did you apply for this award?": "audio/interviews/prompts/f5c13cc6a3a5.mp3",
  "Tell us about something you have done for your community.": "audio/interviews/prompts/9f3de5216177.mp3",
  "When did a group plan not work as you expected?": "audio/interviews/prompts/9b53af59a37a.mp3",
  "An exam and a required scholarship event overlap. What do you do?": "audio/interviews/prompts/96ff112ab63f.mp3",
  "Explain a difficult idea from your field to someone new to it.": "audio/interviews/prompts/b00f9573aab2.mp3",
  "What has been difficult for you as a student?": "audio/interviews/prompts/113f565df5cb.mp3",
  "A teammate quietly claims credit for someone else’s work. What do you do?": "audio/interviews/prompts/c366f81cc573.mp3",
  "What would you like to do after your studies?": "audio/interviews/prompts/0b5482eb32fa.mp3",
  "What are your funding needs and other commitments?": "audio/interviews/prompts/f9d4b35e5099.mp3",
  "What would this scholarship let you do that your current plan doesn’t?": "audio/interviews/prompts/0a8d011e073b.mp3"
}
const FOLLOWUPS = {
  "Assume you can’t collect new recordings this year, and both models reproduce the lane pattern. What could you still learn from the recordings you already have?": "audio/interviews/followups/ebde2f350b85.mp3",
  "Both say they can’t wait. What would you ask first?": "audio/interviews/followups/4a758dfe5b7e.mp3",
  "How did you tell the next person what they needed to know?": "audio/interviews/followups/f099d62eb330.mp3",
  "How do you know it helped?": "audio/interviews/followups/74b40bfd0927.mp3",
  "How would you avoid making things worse for that person?": "audio/interviews/followups/b3bb7cfc9e6d.mp3",
  "How would you correct it without making assumptions about your colleague?": "audio/interviews/followups/b9e400858904.mp3",
  "How would you explain it to a co-author who disagrees?": "audio/interviews/followups/8dbda82b45e7.mp3",
  "Suppose the second desk is closed and the supervisor won’t be available for 20 minutes. What do you say to the customer right now?": "audio/interviews/followups/d36d71a7d3ce.mp3",
  "Suppose we can only support the first term, and the placement won’t start until the second. What can you still commit to?": "audio/interviews/followups/daf312a03956.mp3",
  "The scores are different, but predictions match for every item. What would you check next?": "audio/interviews/followups/bced4aff6343.mp3",
  "There were fewer bookings that week. What would you compare?": "audio/interviews/followups/490b565242dc.mp3",
  "This time the two runs used the same saved settings and test set, but the scores still disagree. The release discussion starts in an hour. What would you check first, and what would you tell the team?": "audio/interviews/followups/062edaac829b.mp3",
  "What are you doing about it now?": "audio/interviews/followups/c0b85e39ac93.mp3",
  "What assumption did you make about the end time?": "audio/interviews/followups/21b077ee9c58.mp3",
  "What changed your mind, or theirs?": "audio/interviews/followups/bf851d6ff0f8.mp3",
  "What could you learn first if the bigger project isn’t available?": "audio/interviews/followups/b1e228af9f77.mp3",
  "What could you learn in the first term?": "audio/interviews/followups/469be8e5fce6.mp3",
  "What first step would the award make possible?": "audio/interviews/followups/b1614acddcf4.mp3",
  "What happened afterward?": "audio/interviews/followups/5a0c573abafa.mp3",
  "What have you tried independently so far?": "audio/interviews/followups/5be619022845.mp3",
  "What if both teams say their deadline is urgent?": "audio/interviews/followups/c0cdabbb608c.mp3",
  "What if it had already reached the customer?": "audio/interviews/followups/2887e34cfbd8.mp3",
  "What part of that work did you enjoy enough to do again?": "audio/interviews/followups/d7965df12ecd.mp3",
  "What question from that experience is still on your mind?": "audio/interviews/followups/4cf65a7115cb.mp3",
  "What result would make you change your preferred explanation?": "audio/interviews/followups/e19bb767cc2d.mp3",
  "What should we clarify about the conditions of the award?": "audio/interviews/followups/61c71af26d7b.mp3",
  "What was your contribution?": "audio/interviews/followups/e645aa559a1a.mp3",
  "What was yours, and what happened afterward?": "audio/interviews/followups/4a8fae5e38c3.mp3",
  "What would be a good first six months?": "audio/interviews/followups/9700278710c2.mp3",
  "What would make you stop troubleshooting it?": "audio/interviews/followups/defd0fd83549.mp3",
  "What would tell you your change is working?": "audio/interviews/followups/760be7ada4f8.mp3",
  "What would you do differently?": "audio/interviews/followups/9f1f3a47fa35.mp3",
  "What would you need confirmed before accepting?": "audio/interviews/followups/8fb801c6cc9b.mp3",
  "Where does your analogy stop working?": "audio/interviews/followups/43e1cb816859.mp3",
  "Which decision was yours, and which came from your supervisor?": "audio/interviews/followups/b2f2e49dcf27.mp3",
  "Which experience best explains why you’re here today?": "audio/interviews/followups/9232b0281f3f.mp3",
  "Which part is firm, and what would you need to confirm?": "audio/interviews/followups/2dd56c5e3802.mp3",
  "Which part is firm, and which depends on the role?": "audio/interviews/followups/40f683283aa7.mp3",
  "Which part of our work would you question or extend?": "audio/interviews/followups/7dc6181dd336.mp3",
  "Which part of the day-to-day work has your attention?": "audio/interviews/followups/0c08b65993ba.mp3",
  "Which part of the role would you miss if it disappeared?": "audio/interviews/followups/d07eee753bf2.mp3",
  "Which part of your experience would help you most here?": "audio/interviews/followups/9a2beb3d87fe.mp3",
  "Who would need to hear from you first, and why?": "audio/interviews/followups/7eecfb6bfd34.mp3",
  "Who would notice if you improved?": "audio/interviews/followups/45437c97016b.mp3",
  "Why is this the right time for that support?": "audio/interviews/followups/9da67b4b4919.mp3"
}

export const STUDIO_PROMPT_AUDIO = PROMPTS
export const STUDIO_FOLLOWUP_AUDIO = FOLLOWUPS

export function getStudioPromptAudio(question) {
  const rel = Object.prototype.hasOwnProperty.call(PROMPTS, question) ? PROMPTS[question] : undefined
  return rel ? `${BASE}${rel}` : undefined
}

export function getStudioFollowUpAudio(question) {
  const rel = Object.prototype.hasOwnProperty.call(FOLLOWUPS, question) ? FOLLOWUPS[question] : undefined
  return rel ? `${BASE}${rel}` : undefined
}
