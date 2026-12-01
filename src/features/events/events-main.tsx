import { createRoot } from 'react-dom/client';
import EventsPage from './views/events-page';
import '@/styles/globals.css';

createRoot(document.getElementById('root')!).render(<EventsPage />);
