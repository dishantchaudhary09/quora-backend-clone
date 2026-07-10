# 📝 Quora Backend Clone

A simple **Quora Clone Backend Project** built using **Node.js, Express.js, and EJS**. This project demonstrates CRUD operations, server-side rendering, routing, and RESTful APIs.

![Project Screenshot](Screenshot%202026-07-10%20152904.png)

---

## 🚀 Features

- 📄 View all posts
- ➕ Create a new post
- 👀 View individual post
- ✏️ Edit existing posts
- ❌ Delete posts
- 🆔 Unique IDs using UUID
- 🎨 Responsive UI with CSS
- 🔄 RESTful Routing
- 🖥️ Server-side rendering with EJS

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- EJS
- HTML5
- CSS3
- JavaScript
- UUID
- Method Override

---

## 📂 Project Structure

```
quora-backend-clone/
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   ├── edit.ejs
│   └── id.ejs
│
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/dishantchaudhary09/quora-backend-clone.git
```

### Navigate to the project

```bash
cd quora-backend-clone
```

### Install dependencies

```bash
npm install
```

### Start the server

```bash
node index.js
```

Open your browser:

```
http://localhost:3000/posts
```

---

## 📌 Routes

| Method | Route | Description |
|---------|-------|-------------|
| GET | /posts | Show all posts |
| GET | /posts/new | Create new post page |
| POST | /posts | Add new post |
| GET | /posts/:id | View single post |
| GET | /posts/:id/edit | Edit post page |
| PATCH | /posts/:id | Update post |
| DELETE | /posts/:id | Delete post |

---

## 📸 Screenshots

### Home Page

![Home](Screenshot%202026-07-10%20152904.png)

---

## 🌐 Live Demo

https://quora-backend-clone.onrender.com/posts

---

## 💡 Future Improvements

- MongoDB Database Integration
- User Authentication
- Login & Signup
- Like & Comment System
- Image Upload
- Search Functionality
- Pagination
- User Profiles

---

## 👨‍💻 Author

**Dishant Chaudhary**

GitHub: https://github.com/dishantchaudhary09

LinkedIn: https://www.linkedin.com/in/dishant-chaudhary

---

## ⭐ Support

If you like this project, don't forget to **Star ⭐ the repository**.
