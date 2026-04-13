import TaskItem from './TaskItem';

function TaskList({ tasks, onDeleteTask, onToggleTask }) {
  if (tasks.length === 0) {
    return (
      <section className="task-list empty-state">
        <h2 className="section-title">Your tasks will appear here</h2>
        <p className="empty-text">
          Start by typing a task above and clicking the add button.
        </p>
      </section>
    );
  }

  return (
    <section className="task-list">
      <div className="list-header">
        <h2 className="section-title">Task List</h2>
      </div>

      <div className="task-items">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onDeleteTask={onDeleteTask}
            onToggleTask={onToggleTask}
          />
        ))}
      </div>
    </section>
  );
}

export default TaskList;
