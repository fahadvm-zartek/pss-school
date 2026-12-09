import { createRoot } from 'react-dom/client';
import App from '@/app/app';
import '@/styles/globals.css';
//just for new building the app, not for production

createRoot(document.getElementById('root')!).render(<App />);
