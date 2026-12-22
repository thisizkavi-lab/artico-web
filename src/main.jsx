import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './web/ArticoApp'
import { LanguageProvider } from './web/Language'
import { AccountProvider, initializeAccount } from './web/account/AccountContext'
import './web/fonts.css'
import './web/base.css'
import './web/artico.css'

async function mount() {
  const initialAccount = window.__ARTICO_DEMO_SANDBOX__
    ? null
    : await initializeAccount().catch(() => null)
  createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <LanguageProvider>
        <AccountProvider initial={initialAccount}>
          <App />
        </AccountProvider>
      </LanguageProvider>
    </React.StrictMode>,
  )
}

void mount()
