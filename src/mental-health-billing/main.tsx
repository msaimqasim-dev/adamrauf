import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import MentalHealthBilling from './MentalHealthBilling';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MentalHealthBilling />
  </StrictMode>,
);
