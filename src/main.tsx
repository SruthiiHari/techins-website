import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import './styles/v8.css';
import './styles/v9.css';
import './styles/v10.css';
import './styles/sector-identity.css';
import './styles/cinematic-intro.css';
import './styles/cursor.css';
import './styles/idea-cycle.css';
import './styles/sectors-dropdown.css';
import './styles/responsive.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
