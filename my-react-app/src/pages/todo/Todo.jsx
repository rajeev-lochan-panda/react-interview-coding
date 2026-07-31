import React, { useState } from "react";

const Todo = () => {
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    task: "",
    completed: false,
  });

  const [tasks, setTasks] = useState([]);

  const [editId, setEditId] = useState(null);

  const [filter, setFilter] = useState("All");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    if (!formData.task.trim()) return;

    if (editId !== null) {
      // Edit Task
      const updatedTasks = tasks.map((task) =>
        task.id === editId ? { ...task, ...formData } : task,
      );

      setTasks(updatedTasks);
      setEditId(null);
    } else {
      // Add Task
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          ...formData,
        },
      ]);
    }

    setFormData({
      task: "",
      completed: false,
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  };

  const handleEdit = (task) => {
    setFormData({
      task: task.task,
      completed: task.completed,
    });

    setEditId(task.id);
    setShowForm(true);
  };

  const handleToggleComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );

    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Close" : "Add Task"}
      </button>

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setFilter("All")}>All</button>

        <button onClick={() => setFilter("Active")}>Active</button>

        <button onClick={() => setFilter("Completed")}>Completed</button>
      </div>

      {showForm && (
        <div style={{ marginTop: "20px" }}>
          <div>
            <label>Task</label>

            <input
              type="text"
              name="task"
              value={formData.task}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Completed</label>

            <input
              type="checkbox"
              name="completed"
              checked={formData.completed}
              onChange={handleChange}
            />
          </div>

          <button onClick={handleSave}>{editId ? "Update" : "Save"}</button>
        </div>
      )}

      <ul style={{ marginTop: "20px" }}>
        {filteredTasks.map((task) => (
          <li key={task.id} style={{ marginBottom: "10px" }}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.task}
            </span>

            <button onClick={() => handleToggleComplete(task.id)}>
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button onClick={() => handleEdit(task)}>Edit</button>

            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
