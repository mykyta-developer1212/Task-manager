Task Manager
Full-stack застосунок для керування задачами, створений за допомогою React, TypeScript, Node.js, Express та Redis.

Проєкт демонструє взаємодію frontend, backend та Redis API.

Технології
Frontend
React
TypeScript
Vite
CSS
Fetch API
Backend
Node.js
Express
CORS
dotenv
Database / Storage
Redis
Docker

Функціонал
Створення задач
Перегляд задач
Видалення задач
Позначення задачі як виконаної
Відновлення виконаної задачі
Пошук задач
Фільтрація задач:
Всі
Активні
Виконані
Статистика задач
REST API
Зберігання даних у Redis
Конфігурація через .env
Docker для запуску Redis

Встановлення

1. Клонування проєкту
git clone <repository-url>
cd Task-manager

2. Встановлення Backend
cd server
npm install

3. Встановлення Frontend
cd ../client
npm install

Для Redis використовується Docker.

У корені проєкту виконайте:

docker compose up -d

Перевірити запущений контейнер:

docker ps

Має бути контейнер:

task-manager-redis

API
Backend має такі endpoints:

Method	Endpoint	Опис
GET	/api/tasks	Отримати всі задачі
GET	/api/tasks/:id	Отримати задачу
POST	/api/tasks	Створити задачу
PUT	/api/tasks/:id	Оновити задачу
DELETE	/api/tasks/:id	Видалити задачу
GET	/api/health	Перевірити сервер та Redis

Приклад створення задачі
Запит:

POST /api/tasks
Content-Type: application/json

Body:

{
  "title": "Розробляти проєкт",
  "description": "Розробити функціонал магазину"
}

Відповідь:

{
  "id": "fb55dc6d-2ad6-4547-9ee1-e4e2b117a7a8",
  "title": "Розробляти проєкт",
  "description": "Розробити функціонал магазину",
  "completed": false,
  "createdAt": "2026-08-20T12:09:02.515Z"
}

Health Check
Для перевірки роботи Backend та Redis відкрийте:

http://localhost:5000/api/health

При успішній роботі:

{
  "server": "OK",
  "redis": "OK"
}

CRUD
Проєкт реалізує повний CRUD:

CREATE → POST
READ   → GET
UPDATE → PUT
DELETE → DELETE

Мета проєкту
Мета проєкту — практично продемонструвати:

створення React frontend;
створення REST API на Node.js;
роботу з Express;
використання TypeScript;
роботу з Redis;
підключення frontend до backend;
використання .env;
запуск Redis через Docker;
реалізацію CRUD операцій.
