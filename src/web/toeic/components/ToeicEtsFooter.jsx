import { TOEIC_SANDBOX_ACCOUNTS } from '../entitlement'

export default function ToeicEtsFooter({
  language = 'en',
  showAccountTools = false,
  accountId = 'entitled',
  onSwitchAccount = null,
}) {
  const ja = language === 'ja'

  return (
    <footer className="etsFooter" aria-label="Trademark notice">
      <p>TOEIC is a registered trademark of ETS. This product is not endorsed or approved by ETS.</p>
      <p lang="ja">TOEIC は ETS の登録商標です。本教材は ETS の承認または推奨を受けたものではありません。</p>
      {showAccountTools && onSwitchAccount && (
        <details className="fold" style={{ marginTop: 14 }}>
          <summary>{ja ? 'ローカル検証用アクセス切替' : 'Local access tier check'}</summary>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {Object.values(TOEIC_SANDBOX_ACCOUNTS).map((acct) => (
              <button
                key={acct.id}
                type="button"
                className={accountId === acct.id ? 'action' : 'action ghost'}
                style={{ minHeight: 36, padding: '6px 14px', fontSize: 13 }}
                onClick={() => onSwitchAccount(acct.id)}
              >
                {ja ? acct.jaLabel : acct.label}
              </button>
            ))}
          </div>
        </details>
      )}
    </footer>
  )
}
