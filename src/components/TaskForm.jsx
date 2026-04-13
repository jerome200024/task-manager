function TaskForm({ taskText, onInputChange, onAddTask }) {
  return (
    <form className="task-form" onSubmit={onAddTask}>
      <label className="sr-only" htmlFor="task-input">
        Add a new task
      </label>
      <input
        id="task-input"
        className="task-input"
        type="text"
        placeholder="What do you need to do today?"
        value={taskText}
        onChange={onInputChange}
      />
      <button className="primary-button" type="submit">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;
