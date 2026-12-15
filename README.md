# 🔑PassOP – Password Manager

A simple password manager built using **React, Vite, Node.js, Express, and MongoDB**. PassOP allows users to store, view, edit, and delete website credentials through a clean and user-friendly interface.

This project contains two versions: one using browser LocalStorage and another using MongoDB as the database.

## Preview

![PassOP Password Manager](screenshots/passop-preview.png)

## 🚀 Live Demos

| Version | Live Link |
|---|---|
| LocalStorage Version | https://pass-op-password-manager-five.vercel.app/ |
| MongoDB Version | https://pass-op-password-manager-1vsm.vercel.app/ |

## ✨ Features

- Add website credentials.
- View saved passwords.
- Show and hide passwords.
- Copy usernames and passwords.
- Edit existing credentials.
- Delete saved credentials.
- Responsive user interface.

## 📌 Project Versions

### 1. LocalStorage Version

- Built using React and Vite.
- Stores password entries in browser LocalStorage.
- Data remains available in the same browser after refreshing the page.
- Does not require a backend or database server.

### 2. MongoDB Version

- Built using React, Node.js, Express, and MongoDB.
- Uses a REST API to communicate between frontend and backend.
- Stores password entries in MongoDB Atlas.
- Supports adding, viewing, editing, and deleting credentials.
- Data persists in the cloud database.

## 🛠️ Technologies Used

**Frontend**
- React
- Vite
- Tailwind CSS
- JavaScript

**Backend (MongoDB Version)**
- Node.js
- Express.js
- MongoDB
- MongoDB Node.js Driver

**Deployment**
- Vercel – Frontend hosting
- Render – Backend hosting
- MongoDB Atlas – Cloud database

## 📂 Project Structure

```text
PassOP-Password-Manager/
│
├── passop/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── passop-mongo/
│   ├── frontend/
│   │   ├── public/
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.js
│   │
│   └── backend/
│       ├── server.js
│       ├── package.json
│       └── .env.example
│
├── .gitignore
└── README.md
```

## 💻 Run Locally

### LocalStorage Version

```bash
cd passop
npm install
npm run dev
```

### MongoDB Version – Frontend

```bash
cd passop-mongo/frontend
npm install
npm run dev
```

### MongoDB Version – Backend

```bash
cd passop-mongo/backend
npm install
npm run dev
```

Configure the backend environment variables in a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
DB_NAME=passop
PORT=3000
```

Configure the frontend `.env` file:

```env
VITE_API_URL=http://localhost:3000
```

For deployment, set `VITE_API_URL` to your deployed backend URL in Vercel.

## ⚠️ Security Note

This project is developed for learning and demonstration purposes. Passwords are currently stored without encryption. Do not use this application to store real or sensitive passwords.

## 👨‍💻 Author

**Shreedhara M G**

GitHub: https://github.com/shreedhara091

---

⭐ If you find this project interesting, consider giving the repository a star!
