import { useState } from 'react';
import UserProfile from '../../components/UserProfile.jsx';
import TaskFilterButtons from '../../components/TaskFilterButtons.jsx';
import TaskItem from '../../components/TaskItem.jsx';
import { filterTasks } from '../../utils/filterTasks.js';
import { useTasks } from '../../hooks/useTasks.js';

export default function StudentWork() {
  const [filter, setFilter] = useState('all');
  const { tasks, loading } = useTasks();

  //  #1: Data fetching + state + UI logic all mixed together

  // #2: Filtering logic inside component
  const visibleTasks = filterTasks(tasks, filter);
  return (
    <div>
      {/* #3: Hardcoded UI, not reusable */}
      <UserProfile name="Student" />
      {/* #4: Repeated button JSX */}
      <TaskFilterButtons filter={filter} setFilter={setFilter} />

      {/* #5: Inline list rendering */}
      <ul>
        {visibleTasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </ul>
    </div>
  );
}
