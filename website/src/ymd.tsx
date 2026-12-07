import React from 'react'
import ReactDOM from 'react-dom/client'
// Global styles first, so the page's own overrides (body overflow) win the cascade
import './index.css'
import YmdSyntax from './pages/YmdSyntax/YmdSyntax'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <YmdSyntax />
  </React.StrictMode>,
)
