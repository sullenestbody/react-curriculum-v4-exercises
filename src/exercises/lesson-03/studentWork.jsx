import BugEffectLoop from './BugEffectLoop.jsx';
import BugMutatedState from './BugMutatedState.jsx';
import BugProps from './BugProps.jsx';

export default function StudentWork() {
  return (
    <div>
      <h1>React Bug Hunt</h1>

      <BugEffectLoop />
      <BugMutatedState />
      <BugProps name="Xavier" />
    </div>
  );
}
