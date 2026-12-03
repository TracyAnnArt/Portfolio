import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { MotionConfig } from 'motion/react';
import '@fontsource-variable/fraunces/full.css';
import '@fontsource/lato/400.css';
import '@fontsource/lato/700.css';
import './styles/global.css';
import { LenisProvider } from './lib/lenis';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <MotionConfig reducedMotion="user">
        <LenisProvider>
          <App />
        </LenisProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
