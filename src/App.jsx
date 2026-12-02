
import { useState, useEffect } from "react";
import API from "./api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);

  // GET ALL TASKS
  const fetchTasks = async () => {
    try {
      const res = await API.get("/");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // CREATE AND UPDATE TASK
  const handleSubmit = async (formData) => {
    try {
      if (editingTask) {
        await API.put(`/${editingTask._id}`, formData);
        setEditingTask(null);
      } else {
        await API.post("/", formData);
      }

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE TASK
  const handleDelete = async (id) => {
    try {
      await API.delete(`/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT TASK
  const handleEdit = (task) => {
    setEditingTask(task);
  };

  // UPDATE STATUS
  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/${id}`, { status });
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>TaskFlow</h1>
      <p>Manage your daily tasks efficiently.</p>

      <TaskForm
        onSubmit={handleSubmit}
        editingTask={editingTask}
        cancelEdit={() => setEditingTask(null)}
      />

      <TaskList
        tasks={tasks}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}

export default App;
