import { useState } from 'react';

export default function BugMutatedState() {
  const [count, setCount] = useState(0);

  function handleAdd() {
    setCount((previousCount) => previousCount + 1);
  }

  return (
    <div>
      <p>Bug 2 Count: {count}</p>
      <button onClick={handleAdd}>Add 1</button>
    </div>
  );
}

// Explanation:
// The original code changed count directly using count++.
// React state should not be mutated directly.
// Using the setter with a functional update creates a new state value,
// allowing React to detect the change and re-render the component.
