# PassOP – Password Manager

PassOP is a simple password manager project built using React and Node.js. It provides an easy way to store, manage, edit and delete website credentials.

This project contains two versions: one using browser LocalStorage and another using MongoDB as the database.

## Versions

### 1. PassOP – LocalStorage Version
A frontend-based password manager that stores credentials in the browser's LocalStorage.

**Features:**
- Add new passwords
- Edit existing passwords
- Delete passwords
- Copy usernames and passwords
- Show and hide passwords
- Store data using LocalStorage

**Technologies Used:**
- React.js
- Vite
- Tailwind CSS
- JavaScript
- LocalStorage

### 2. PassOP – MongoDB Version
A full-stack version that uses a Node.js backend and MongoDB database to manage password records.

**Features:**
- Add new passwords
- Edit existing passwords
- Delete passwords
- Retrieve password records from MongoDB
- Connect frontend with backend APIs

**Technologies Used:**
- React.js
- Vite
- Tailwind CSS
- Node.js
- Express.js
- MongoDB

## Project Structure

```text
PassOP-Password-Manager/
│
├── passop/
│   └── LocalStorage Version
│
├── passop-mongo/
│   ├── frontend/
│   └── backend/
│
├── README.md
└── .gitignore
```

## Getting Started

Each version has its own dependencies. Navigate to the respective project folder and install them using:

```bash
npm install
```

Run the frontend development server using:

```bash
npm run dev
```

For the MongoDB version, configure the backend environment variables before starting the server.

## Purpose

This project was developed as part of my web development learning journey to gain practical experience with React, Node.js, Express.js, browser storage and MongoDB.

## Note

This is a learning and demonstration project. It is not designed to securely store real or sensitive passwords.

## Author

Shreedhara MG