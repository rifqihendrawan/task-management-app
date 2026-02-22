import { useState } from "react";
import api from "../services/api";

export default function TaskForm({ fetchTasks }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/", { title, category });
    setTitle("");
    setCategory("");
    fetchTasks();
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Judul Tugas" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Kategori" value={category} onChange={e => setCategory(e.target.value)} />
      <button>Tambah</button>
    </form>
  );
}