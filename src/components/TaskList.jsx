
function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="task-list">
      <h2>My Tasks ({tasks.length})</h2>

      {tasks.length === 0 ? (
        <p>No tasks found. Add your first task!</p>
      ) : (
        tasks.map((task) => (
          <div className="task-card" key={task._id}>
            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>Priority: {task.priority}</p>

            <select
              value={task.status}
              onChange={(e) => onStatusChange(task._id, e.target.value)}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <div className="task-actions">
              <button onClick={() => onEdit(task)}>Edit</button>

              <button onClick={() => onDelete(task._id)}>
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
