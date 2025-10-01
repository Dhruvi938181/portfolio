import { createRoot } from 'react-dom/client';
import App from './App';
import { ThemeProvider } from './hooks/themeHook/themeContext';
import reportWebVitals from './reportWebVitals';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

const Root = () => {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<Root />);

reportWebVitals();
serviceWorkerRegistration.register();
