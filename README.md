
# Messenger

A simple messaging app built to learn about WebSockets.


## Features

- Real-time messaging — Instant two-way message delivery with low latency.
- Presence & typing indicators — Live online/offline status and active typing cues.
- Read receipts — Delivery and seen confirmations per message or thread.
- Group chats — Create, name, and manage multi-user conversations.


## Tech Stack

**Frontend:** React

**Backend:** Django Rest Framework

**Database:** PostgreSQL, Redis

**Tools:** Figma






## Environment Variables

To run this project, configure separate `.env` files for the backend and frontend.

### Backend (`backend/.env`)

- `SECRET_KEY` — Django secret key
- `DEBUG` — `True` or `False`
- `DATABASE_URL` — Relational Database
- `REDIS_URL` — Local or Production
- `CORS_ALLOWED_ORIGIN` — Comma-separated allowed frontend origins

### Frontend (`frontend/.env`)

- `VITE_API_URL` — Base REST API URL
- `VITE_WEBSOCKET_API_URL` — WebSocket endpoint