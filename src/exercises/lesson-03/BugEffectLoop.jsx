import { useEffect, useState } from 'react';

export default function BugEffectLoop() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(1);
  }, []);

  return <p>Bug 1 Count: {count}</p>;
}

// Explanation:
// The effect did not have a dependency array, so it ran after every render.
// Updating count caused another render, which ran the effect again.
// Adding an empty dependency array makes the effect run only when the
// component mounts.
