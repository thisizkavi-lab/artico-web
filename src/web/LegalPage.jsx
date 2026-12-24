import { useLanguage } from './Language'
import './legal.css'

const LEGAL_COPY = {
  privacy: {
    en: {
      eyebrow: 'Legal',
      title: 'Privacy Policy',
      updated: 'Last updated: December 2026',
      lead: 'artico is designed to keep your learning calm, private, and free of ad tracking.',
      sections: [
        {
          heading: '1. Information you share',
          body: 'If you create an account on the web, we store your email address, display name, and sign-in provider (Google or email) so you can access your courses and sync study progress across devices. On iOS, you can study locally with preferences and progress stored directly on your device.',
        },
        {
          heading: '2. Voice recordings stay on your device',
          body: 'When you use the microphone for shadowing, rehearsal, or memory review, audio is processed locally for playback comparison and is never uploaded to our servers or used to train AI models.',
        },
        {
          heading: '3. Payments',
          body: 'Course purchases on the web are processed securely by Stripe. In-app purchases on iOS are handled by Apple. artico never receives or stores your full payment card number.',
        },
        {
          heading: '4. No ad tracking',
          body: 'artico does not sell personal data, show third-party advertising, or run cross-site ad trackers. Essential cookies are used strictly to keep you signed in securely. On the web, we use privacy-focused, cookieless Vercel Web Analytics to understand aggregate visits by country and page without identifying individual learners.',
        },
        {
          heading: '5. Deleting your account & data',
          body: 'You can permanently delete your account and synced cloud progress at any time from Account → Delete account. Deleting the iOS app clears local on-device study data.',
        },
      ],
      switchLabel: 'Read Terms of Service',
      switchHref: '#/terms',
    },
    ja: {
      eyebrow: '法務情報',
      title: 'プライバシーポリシー',
      updated: '最終更新日：2026年12月',
      lead: 'artico は、広告トラッキングのない静かで安心できる学習環境を大切にしています。',
      sections: [
        {
          heading: '1. 収集する情報',
          body: 'Webでアカウントを作成すると、コースの利用権と端末間の学習進捗を同期するため、メールアドレス・表示名・認証方法（Googleまたはメール）を保存します。iOSアプリでは、設定や学習記録を端末内に保存してローカルでも利用できます。',
        },
        {
          heading: '2. 音声録音は端末内にとどまります',
          body: 'シャドーイングやリハーサル、復習でマイクを使用して録音した音声は、ご自身の確認再生のためだけに端末内で処理され、サーバーへの送信やAI学習への利用は一切行いません。',
        },
        {
          heading: '3. お支払い情報',
          body: 'Webでの決済は Stripe により安全に処理されます。iOSでのアプリ内課金は Apple により処理されます。artico がクレジットカード番号を直接保持することはありません。',
        },
        {
          heading: '4. 広告トラッキングを行いません',
          body: 'artico は個人データの販売、第三者広告の表示、クロスサイト追跡を行いません。Cookie は安全なログイン状態の維持のみに使用します。Web版では、個人を特定せず国やページごとの全体のアクセス傾向を把握するために、Cookie を使用しないプライバシー重視の Vercel Web Analytics を利用しています。',
        },
        {
          heading: '5. アカウントとデータの削除',
          body: 'サインイン中は、アカウント画面の「アカウントを削除」からいつでもアカウントとクラウド上の学習データを完全に削除できます。iOSアプリを削除すると端末内のデータも消去されます。',
        },
      ],
      switchLabel: '利用規約を見る',
      switchHref: '#/terms',
    },
  },
  terms: {
    en: {
      eyebrow: 'Legal',
      title: 'Terms of Service',
      updated: 'Last updated: December 2026',
      lead: 'Simple, clear terms for learning with artico.',
      sections: [
        {
          heading: '1. Personal learning license',
          body: 'Your artico account and course access grant you a personal, non-transferable license to study our lessons, illustrations, and studio audio for individual language learning. Please do not redistribute, scrape, or resell course materials.',
        },
        {
          heading: '2. Accounts',
          body: 'You are responsible for keeping your sign-in credentials secure. You may delete your account at any time from Account settings.',
        },
        {
          heading: '3. Purchases & refunds',
          body: 'Paid web courses are sold as stated at checkout and billed via Stripe. Purchases made through the Apple App Store are governed by Apple’s billing and refund policies.',
        },
        {
          heading: '4. Original educational content',
          body: 'All lessons, dialogues, illustrations, and recordings in artico are original educational materials. Third-party exam names referenced for study guidance remain the trademarks of their respective owners and do not imply endorsement.',
        },
        {
          heading: '5. Updates to the service',
          body: 'We continually refine lessons, audio, and app features to improve your study experience. We may update these terms as the service evolves and will note the revision date at the top of this page.',
        },
      ],
      switchLabel: 'Read Privacy Policy',
      switchHref: '#/privacy',
    },
    ja: {
      eyebrow: '法務情報',
      title: '利用規約',
      updated: '最終更新日：2026年12月',
      lead: 'artico を安心してご利用いただくためのシンプルな規約です。',
      sections: [
        {
          heading: '1. 個人学習用ライセンス',
          body: 'artico のアカウントおよびコース利用権は、ご自身の語学学習を目的とした個人的かつ譲渡不可の利用を許諾するものです。教材テキスト・イラスト・音声の無断転載、再配布、スクレイピング、商業的再販売はご遠慮ください。',
        },
        {
          heading: '2. アカウント管理',
          body: 'ログイン情報の管理はご自身の責任にてお願いいたします。アカウントはアカウント設定画面からいつでも削除できます。',
        },
        {
          heading: '3. 購入と返金について',
          body: 'Web上の有料コースは購入画面に表示された条件に基づき Stripe 経由で決済されます。Apple App Store 経由の購入および返金は Apple の規約に従います。',
        },
        {
          heading: '4. オリジナル教材について',
          body: 'artico に収録されているレッスン・会話・イラスト・音声はすべてオリジナル教材です。学習案内で言及される第三者の試験名称は各権利者の商標であり、提携や推奨を示すものではありません。',
        },
        {
          heading: '5. サービスの改善と規約の改定',
          body: 'より良い学習体験のため、教材やアプリ機能は継続的に改善されます。本規約を改定した場合は、ページ上部の最終更新日を更新します。',
        },
      ],
      switchLabel: 'プライバシーポリシーを見る',
      switchHref: '#/privacy',
    },
  },
}

export default function LegalPage({ kind = 'privacy' }) {
  const { activeLanguage } = useLanguage()
  const lang = activeLanguage === 'ja' ? 'ja' : 'en'
  const doc = LEGAL_COPY[kind]?.[lang] || LEGAL_COPY.privacy.en

  return (
    <article className="aw-page lg-page" lang={lang}>
      <header className="lg-head">
        <p className="lg-eyebrow">{doc.eyebrow}</p>
        <h1>{doc.title}</h1>
        <p className="lg-lead">{doc.lead}</p>
        <p className="lg-updated">{doc.updated}</p>
      </header>
      <div className="lg-sheet">
        {doc.sections.map((section) => (
          <section key={section.heading} className="lg-section">
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
      <footer className="lg-footer">
        <a href={doc.switchHref}>{doc.switchLabel}</a>
      </footer>
    </article>
  )
}
