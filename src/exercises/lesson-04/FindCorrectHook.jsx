import { useState } from 'react';

export default function FindCorrectHook() {
  const [clickCount, setClickCount] = useState(0);

  function handleClick() {
    setClickCount((previousCount) => previousCount + 1);
  }

  return (
    <div>
      <h2>useRef vs useState Decision</h2>
      <button onClick={handleClick}>{clickCount} Clicks</button>
    </div>
  );
}

// Explanation:
// useState is the correct hook because clickCount is displayed in the UI.
// Updating state triggers a re-render so the new count appears on the button.
// A ref could preserve a value, but changing it would not update the text.
