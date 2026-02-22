import api from "../services/api";

export default function TaskItem({ task, fetchTasks }) {
  const toggle = async () => {
    await api.put(`/${task._id}`, { completed: !task.completed });
    fetchTasks();
  };

  const del = async () => {
    await api.delete(`/${task._id}`);
    fetchTasks();
  };

  return (
    <li>
      <span style={{ textDecoration: task.completed ? "line-through" : "" }}>
        {task.title} ({task.category})
      </span>
      <button onClick={toggle}>✔</button>
      <button onClick={del}>🗑</button>
    </li>
  );
}