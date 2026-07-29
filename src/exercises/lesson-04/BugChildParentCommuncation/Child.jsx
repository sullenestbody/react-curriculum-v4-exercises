export default function Child({ onIncrement }) {
  return <button onClick={onIncrement}>Increment Counter</button>;
}

// Explanation:
// Child receives the parent's increment function through props.
// Clicking the button calls that function, which updates the state in Parent.
