import type { ToeicLanguage } from '../types/toeic'

export interface ToeicReviewAudioNoticeProps {
  readonly language?: ToeicLanguage | string
}

export default function ToeicReviewAudioNotice({ language }: ToeicReviewAudioNoticeProps) {
  const ja = language === 'ja'
  return (
    <div className="lockPlay" data-review-recording="withheld" role="note">
      <strong>{ja ? 'このレビュー版では音声を利用できません' : 'Recording unavailable in this review'}</strong>
      <small>{ja ? '公開用の音声に差し替える予定です。' : 'A recording cleared for publication will replace the draft.'}</small>
    </div>
  )
}
