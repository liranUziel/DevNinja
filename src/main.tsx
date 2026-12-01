/**
 * @fileoverview Entry point of the app. Loads the global styles and renders
 * `<App />` into the `#root` element of `index.html`.
 */

import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { loadContent } from './data/content.ts';

const root = createRoot(document.getElementById('root')!);

// Fetch everything first, then draw the site.
loadContent()
  .then(() => {
    console.log('Content loaded successfully.');
    root.render(<App />)
    } )
  .catch((error) => {
    console.error('Could not load the content from Sanity.', error);
    root.render(<LoadError />);
  });

function LoadError() {
    
  return (
    <main className="min-h-screen grid place-items-center p-6 text-center">
      <div>
        <h1 className="font-display text-2xl font-bold mb-2">
          The content didn't load.
        </h1>
        <p className="text-muted">Check your connection, then refresh.</p>
      </div>
    </main>
  );
}

