import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const rootEl = document.getElementById('root')!
const tree = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (rootEl.hasChildNodes() && !window.location.hash.startsWith('#/sketchbook')) {
  hydrateRoot(rootEl, tree)
} else {
  createRoot(rootEl).render(tree)
}
