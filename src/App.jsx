import { useEffect, useState } from 'react';
import './index.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const STORAGE_KEY = 'task-manager-tasks';

function App() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {
      return [];
    }

    try {
      return JSON.parse(savedTasks);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  function handleInputChange(event) {
    setTaskText(event.target.value);
  }

  function handleAddTask(event) {
    event.preventDefault();

    const trimmedTask = taskText.trim();

    if (!trimmedTask) {
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      text: trimmedTask,
      completed: false,
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
    setTaskText('');
  }

  function handleDeleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  }

  function handleToggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task,
      ),
    );
  }

  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;

  return (
    <main className="app-shell">
      <section className="task-manager-card">
        <span className="eyebrow">Task Manager</span>
        <h1 className="app-title">Build your day one task at a time.</h1>
        <p className="app-subtitle">
          Add tasks, mark them done, and keep your list saved in the browser.
        </p>

        <TaskForm
          taskText={taskText}
          onInputChange={handleInputChange}
          onAddTask={handleAddTask}
        />

        <div className="task-summary">
          <article className="summary-card">
            <span className="summary-label">Total</span>
            <strong className="summary-value">{tasks.length}</strong>
          </article>
          <article className="summary-card">
            <span className="summary-label">Completed</span>
            <strong className="summary-value">{completedCount}</strong>
          </article>
          <article className="summary-card">
            <span className="summary-label">Remaining</span>
            <strong className="summary-value">{remainingCount}</strong>
          </article>
        </div>

        <TaskList
          tasks={tasks}
          onDeleteTask={handleDeleteTask}
          onToggleTask={handleToggleTask}
        />
      </section>
    </main>
  );
}

export default App;
