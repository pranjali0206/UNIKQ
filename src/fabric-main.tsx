import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import FabricPage from './pages/FabricPage';

// Entry for /fabric (fabric.html). A separate page, so the homepage never loads it.
const root = document.getElementById('root');
if (!root) throw new Error('Root element #root not found');

createRoot(root).render(
  <StrictMode>
    <FabricPage />
  </StrictMode>,
);
