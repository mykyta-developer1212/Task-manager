import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  type Task,
} from "./api.ts";

import "./App.css";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  async function loadTasks() {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      const task = await createTask({
        title,
        description,
      });

      setTasks((prev) => [...prev, task]);

      setTitle("");
      setDescription("");
    } catch (error) {
      console.error(error);
    }
  }

  async function toggleTask(task: Task) {
    try {
      const updated = await updateTask(task.id, {
        completed: !task.completed,
      });

      setTasks((prev) =>
        prev.map((item) => (item.id === updated.id ? updated : item)),
      );
    } catch (error) {
      console.error(error);
    }
  }

  async function removeTask(id: string) {
    try {
      await deleteTask(id);

      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (error) {
      console.error(error);
    }
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "completed" && task.completed) ||
      (filter === "active" && !task.completed);

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="app">
      <div className="container">
        <h1>Task Manager</h1>

        <form onSubmit={handleSubmit} className="form">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Назва задачі"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Опис задачі"
          />

          <button type="submit">Додати задачу</button>
        </form>

        <div className="toolbar">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Пошук..."
          />

          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">Всі</option>
            <option value="active">Активні</option>
            <option value="completed">Виконані</option>
          </select>
        </div>

        <div className="tasks">
          {filteredTasks.length === 0 ? (
            <p className="empty">Задач поки немає</p>
          ) : (
            filteredTasks.map((task) => (
              <div
                className={`task ${task.completed ? "completed" : ""}`}
                key={task.id}
              >
                <div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                </div>

                <div className="actions">
                  <button onClick={() => toggleTask(task)}>
                    {task.completed ? "Відновити" : "Виконано"}
                  </button>

                  <button
                    className="delete"
                    onClick={() => removeTask(task.id)}
                  >
                    Видалити
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
