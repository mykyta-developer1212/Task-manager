import "dotenv/config";
import express from "express";
import cors from "cors";
import redis from "./redis.js";

const app = express();

const PORT = Number(process.env.PORT) || 5000;

const TASKS_KEY = "tasks";

app.use(cors());
app.use(express.json());

async function getTasks() {
  const data = await redis.get(TASKS_KEY);

  return data ? JSON.parse(data) : [];
}

async function saveTasks(tasks) {
  await redis.set(TASKS_KEY, JSON.stringify(tasks));
}

app.get("/api/tasks", async (req, res) => {
  try {
    const tasks = await getTasks();

    res.json(tasks);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Помилка отримання задач",
    });
  }
});

app.get("/api/tasks/:id", async (req, res) => {
  try {
    const tasks = await getTasks();

    const task = tasks.find(
      (task) => task.id === req.params.id
    );

    if (!task) {
      return res.status(404).json({
        message: "Задачу не знайдено",
      });
    }

    res.json(task);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Помилка сервера",
    });
  }
});

app.post("/api/tasks", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        message: "Назва задачі обов'язкова",
      });
    }

    const tasks = await getTasks();

    const task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description?.trim() || "",
      completed: false,
      createdAt: new Date().toISOString(),
    };

    tasks.push(task);

    await saveTasks(tasks);

    res.status(201).json(task);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Не вдалося створити задачу",
    });
  }
});

app.put("/api/tasks/:id", async (req, res) => {
  try {
    const tasks = await getTasks();

    const index = tasks.findIndex(
      (task) => task.id === req.params.id
    );

    if (index === -1) {
      return res.status(404).json({
        message: "Задачу не знайдено",
      });
    }

    tasks[index] = {
      ...tasks[index],
      ...req.body,
      id: tasks[index].id,
    };

    await saveTasks(tasks);

    res.json(tasks[index]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Не вдалося оновити задачу",
    });
  }
});

app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const tasks = await getTasks();

    const newTasks = tasks.filter(
      (task) => task.id !== req.params.id
    );

    if (newTasks.length === tasks.length) {
      return res.status(404).json({
        message: "Задачу не знайдено",
      });
    }

    await saveTasks(newTasks);

    res.json({
      message: "Задачу видалено",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Не вдалося видалити задачу",
    });
  }
});

app.get("/api/health", async (req, res) => {
  try {
    await redis.ping();

    res.json({
      server: "OK",
      redis: "OK",
    });
  } catch {
    res.status(500).json({
      server: "OK",
      redis: "ERROR",
    });
  }
});

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});
