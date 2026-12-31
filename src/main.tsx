import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/globals.css';
import './styles/portfolio-showcase.css';
import './styles/css-flavors.css';
import './styles/legal-compliance.css';
import './styles/fde-roadmap.css';
import './styles/pharmacy-hub.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
