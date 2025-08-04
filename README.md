# 💰 Expense Tracker

**Created by [Shruti Singh](https://github.com/shrutisingh)**

![Expense Tracker Demo](/public/photos/expense-tracker.gif)

A simple yet powerful **RESTful web application** built with **Node.js**, **Express**, and **MongoDB** that lets users track their daily expenses and incomes efficiently — with charts, filters, and detailed dashboards.

---

## ✨ Features

🔹 **Authentication**
- Sign up with name, email, and password  
- Login/logout functionality  

🔹 **Expense Management**
- Add, view, edit, and delete expenses
- Filter by category and month  
- Visualize data with pie charts and breakdowns  

🔹 **Revenue Tracking**
- Add, view, edit, and delete revenue  
- Filter revenues by month  

🔹 **Budget & Profile**
- Set a monthly budget
- View monthly balance vs expenses in charts  
- Edit avatar and name  

---

## 📦 Tech Stack

- **Backend**: Node.js, Express
- **Database**: MongoDB (Mongoose)
- **Templating Engine**: Handlebars (`.hbs`)
- **Authentication**: Passport.js
- **Sessions**: Express-Session, Redis
- **Charts**: Chart.js

---

## 🚀 Getting Started

### 📌 Prerequisites

- [Git](https://git-scm.com/downloads)  
- [Node.js (v14.15.1 or later)](https://nodejs.org/en/)  
- [MongoDB](https://www.mongodb.com/try/download/community)  
- (Optional) [Redis](https://redis.io/) for session storage

---

### 🛠 Installation

#### 1️⃣ Clone the repository

```bash
git clone https://github.com/shrutisingh/expense-tracker-webapp.git
cd expense-tracker-webapp
```

#### 2️⃣ Install dependencies

```bash
npm install
```

#### 3️⃣ Create your `.env` file

Create a `.env` file in the root directory and add:

```env
SESSION_SECRET=ThisIsMySecret
MONGODB_URI=mongodb+srv://<db_username>:<db_password>@cluster0.7sceilv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
PORT=3000
```

(For MongoDB Atlas or production, use the appropriate URI.)

---

### ▶️ Run the App

```bash
npm start
```

Go to: [http://localhost:3000](http://localhost:3000)

---

## 👩‍🎓 Author

**Shruti Singh**  
[GitHub Profile](https://github.com/shruti240104)

---