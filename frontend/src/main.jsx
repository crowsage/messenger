import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "@fontsource-variable/dm-sans";
import "@fontsource/dm-serif-display/400-italic.css"
import "@fontsource/dm-serif-display";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
