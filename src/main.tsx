import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import "./tailwind.css"
import { BrowserRouter, Routes, Route } from "react-router";
import Pickgenres from './Pickgenres.tsx';


createRoot(document.getElementById('root')!).render(
      <StrictMode>
          <BrowserRouter basename="/saga/">
              <Routes>
                  <Route path="/" element={<App />} />
                  <Route path="/pickgenres" element={<Pickgenres />} />
               </Routes>
          </BrowserRouter>
      </StrictMode>
)
