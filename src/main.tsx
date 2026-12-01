/*
 * ENTRY POINT — the first file that runs.
 * It loads fonts and global styles, then puts the <App /> into index.html's <div id="root">.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Brand fonts, served from our own site (no Google Fonts request needed)
import '@fontsource/pt-sans/400.css'
import '@fontsource/pt-sans/400-italic.css'
import '@fontsource/pt-sans/700.css'

import './styles/global.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* BrowserRouter lets us have real URLs like /about without reloading the page */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
