import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import './types/global.d.ts';
import App from './App';
const element = document.getElementById('root')!;
const view = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
if (element.dataset.rendered === 'home' && location.pathname === '/')
  hydrateRoot(element, view);
else createRoot(element).render(view);
