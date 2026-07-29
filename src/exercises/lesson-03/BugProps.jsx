import { useState } from 'react';

export default function BugProps({ name = 'friend' }) {
  const [message, setMessage] = useState(`Hello, ${name}`);

  function handleChange() {
    setMessage(`Hi, ${name}!`);
  }

  return (
    <div>
      <p>{message}</p>
      <button onClick={handleChange}>Change Greeting</button>
    </div>
  );
}

// Explanation:
// The original message was stored in a regular variable.
// Changing a regular variable does not tell React to re-render.
// Storing the message in state and using setMessage lets React track the
// change and update the text on the screen.
