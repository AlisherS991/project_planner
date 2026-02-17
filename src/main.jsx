import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// planner.css is imported by components now
import App from './App.jsx' // <--- ADD THIS LINE
import { BrowserRouter } from 'react-router-dom' // <--- Import this
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <StrictMode>
      <App />
    </StrictMode>,
  </BrowserRouter>
);
