import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './styles/adminAndCms.css';
import App from './App.jsx';
import { SiteDataProvider } from './context/SiteDataContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteDataProvider>
      <App />
    </SiteDataProvider>
  </StrictMode>
);
