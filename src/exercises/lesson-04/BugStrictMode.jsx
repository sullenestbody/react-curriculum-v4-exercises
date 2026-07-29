import { useEffect, useState } from 'react';

export default function BugStrictMode() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCount((previousCount) => previousCount + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div>
      <h2>StrictMode Timer Bug</h2>
      <p>Count: {count}</p>
    </div>
  );
}

// Explanation:
// StrictMode runs effect setup and cleanup an extra time during development.
// The original effect created an interval but never cleared it, so multiple
// intervals could run at the same time.
// Returning a cleanup function clears the old interval before another starts.
