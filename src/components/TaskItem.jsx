function TaskItem({ task, onDeleteTask, onToggleTask }) {
  return (
    <article className={`task-item ${task.completed ? 'is-complete' : ''}`}>
      <button
        className={`status-button ${task.completed ? 'checked' : ''}`}
        type="button"
        onClick={() => onToggleTask(task.id)}
        aria-label={
          task.completed ? 'Mark task as incomplete' : 'Mark task as complete'
        }
      >
        {task.completed ? 'Done' : 'Todo'}
      </button>

      <p className="task-text">{task.text}</p>

      <button
        className="delete-button"
        type="button"
        onClick={() => onDeleteTask(task.id)}
      >
        Delete
      </button>
    </article>
  );
}

export default TaskItem;
