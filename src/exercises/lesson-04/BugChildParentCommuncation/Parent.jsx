import { useState } from 'react';
import Child from './Child.jsx';

export default function Parent() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount((previousCount) => previousCount + 1);
  }

  return (
    <div>
      <h2>Parent-Child Communication</h2>
      <p>Counter: {count}</p>
      <Child onIncrement={increment} />
    </div>
  );
}

// Explanation:
// Parent stores the counter state and defines the function that updates it.
// The increment function is passed to Child through the onIncrement prop.
