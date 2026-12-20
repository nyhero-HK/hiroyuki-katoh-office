import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Self-hosted fonts (subsetted woff2, served from our own domain — keeps CSP at 'self')
import '@fontsource/noto-sans-jp/japanese-400.css'
import '@fontsource/noto-sans-jp/japanese-700.css'
// Display face — Shippori Mincho B1 (HK Office brand, 2026-12). Unicode-range
// split by fontsource, so a page only downloads the glyph chunks it uses.
import '@fontsource/shippori-mincho-b1/500.css'
import '@fontsource/shippori-mincho-b1/600.css'
import '@fontsource/shippori-mincho-b1/700.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
