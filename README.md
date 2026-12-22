# 📸 Memories App

A full-stack **MERN** application where users can create, update, delete, and like posts after logging in. Authentication is implemented using **JWT**, and users can only edit/delete their own posts and like others' posts.

---

## 🚀 Features

- User Authentication (Sign up / Sign in with JWT)
- Create new memories with title, message, tags, and an image
- Update your own posts
- Delete your own posts
- Like any post (toggle like)
- Responsive UI with Material-UI

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Redux, Material-UI |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Auth | JSON Web Token (JWT) |
| Image Upload | Base64 |

---

## 📁 Folder Structure

```
Memories/
├── index.js              ← Express server
├── .env                  ← Environment variables (not committed)
├── controllers/          ← Business logic
├── middleware/           ← JWT auth middleware
├── models/               ← Mongoose schemas
├── routes/               ← API route definitions
├── public/               ← React static files
└── src/                  ← React frontend
```

---

## ⚙️ Setup & Run

### 1. Clone the repo
```bash
git clone https://github.com/himanshuR239/Memories.git
cd Memories
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file
```
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
PORT=5000
```

### 4. Run backend
```bash
npm run dev
```

### 5. Run frontend
```bash
npm run client
```
