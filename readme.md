# 💬 Scalable Chat App

A simple and scalable **real-time chat application** built with:

- **Node.js**
- **[ws](https://www.npmjs.com/package/ws)** – Lightweight WebSocket library
- **Redis** (for Pub/Sub, Queues, and data storage)
- **Docker** (to run Redis locally)

---

## 🚀 Features

- Real-time messaging using WebSockets
- Redis Pub/Sub for message broadcasting
- Redis Queues (Lists) for message persistence
- Scalable architecture (multiple WS servers can communicate via Redis)

---

## 🧩 Tech Stack

| Technology  | Purpose                        |
| ----------- | ------------------------------ |
| **Node.js** | Backend runtime                |
| **ws**      | WebSocket communication        |
| **Redis**   | Pub/Sub, Queues, and caching   |
| **Docker**  | To run Redis container locally |

---

## 🐳 Redis Setup via Docker

Run Redis in Docker easily:

```bash
# 1️⃣ Pull the Redis image
docker pull redis

# 2️⃣ Run Redis container
docker run --name redis -d -p 6379:6379 redis

# 3️⃣ (Optional) Check if Redis is running
docker ps


docker exec -it redis redis-cli

127.0.0.1:6379>
```

1.  Basic Commands

```bash
# Set and get a value
SET username "arun"
GET username

# List all keys
KEYS *

# Delete a key
DEL username
```

📦 2. Working with Queues (Lists)

```bash
# Push messages to a queue (list)
LPUSH chat_queue "Hello World"
LPUSH chat_queue "Hi Arun!"

# View queue items
LRANGE chat_queue 0 -1

# Pop a message (consume)
RPOP chat_queue
```

✅ Tip:
Use BLPOP chat_queue 0 to block and wait for a new message — great for message consumers.

📡 3. Pub/Sub (Real-Time Messaging)

Open two terminals with Redis CLI:
Terminal 1:

```bash
# Subscribe to a channel
SUBSCRIBE chat-room
```

Terminal 2:

```bash
# Publish message to channel
PUBLISH chat-room "Hello everyone!"
```

🧰 Useful Docker Commands

```bash
# Stop Redis container
docker stop redis

# Start Redis again
docker start redis

# Remove container
docker rm -f redis

# View Redis logs
docker logs redis
```
