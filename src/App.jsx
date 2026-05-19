import React, { useEffect, useRef } from 'react';
import htmlText from './template.html?raw';
import '../style.css'; // Import the main stylesheet

export default function App() {
  const isLoaded = useRef(false);

  // Extract body content synchronously
  let bodyContent = htmlText;
  const bodyMatch = htmlText.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) {
    bodyContent = bodyMatch[1];
  }

  // Remove the script.js tag as we will load it dynamically
  bodyContent = bodyContent.replace(/<script[^>]*src=["']script\.js["'][^>]*><\/script>/gi, '');

  useEffect(() => {
    if (isLoaded.current) return;
    isLoaded.current = true;
    
    // Load script.js logic globally
    import('../script.js').then(() => {
      // Small delay to ensure render is complete
      setTimeout(() => {
        document.body.dispatchEvent(new Event('wudi-loaded-event'));
      }, 50);
    }).catch(err => console.error("Failed to load script", err));

    // Cleanup cursor trails on unmount could be added here if needed

  }, []);

  return (
    <div dangerouslySetInnerHTML={{ __html: bodyContent }} />
  );
}
