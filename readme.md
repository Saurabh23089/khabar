# 📰 News Dashboard – API-Driven Full-Stack Web App

A full-stack web application that allows users to search news articles by keyword using the [NewsAPI](https://newsapi.org), stores them in a MongoDB database, and displays them in a clean, paginated dashboard UI.

## 🚀 Features

- 🔍 **Search** for articles based on a keyword
- 🌐 **Fetch** data from NewsAPI.org
- 💾 **Store** fetched data in MongoDB
- 📑 **Paginated** display of articles (6 per page)
- ⚙️ **API error handling** and loading states
- 🎨 Built using **React**, **TailwindCSS**, **Express**, and **MongoDB**
- 🧱 Modular and clean code structure

---

## 🧰 Tech Stack

| Layer        | Tech                     |
|--------------|--------------------------|
| Frontend     | React (Vite), TailwindCSS |
| Backend      | Node.js, Express         |
| Database     | MongoDB (via Mongoose)   |
| External API | [NewsAPI.org](https://newsapi.org) |
| Hosting      | Netlify |

---

## ⚙️ Setup Instructions


```bash

1. Navigate to the backend folder:

cd khabar-backend
npm install

Create .env file in backend root:

LOCAL_SERVER_URL1 = "http://localhost:5173"
LOCAL_SERVER_URL2 = "http://localhost:5174"
NEWSAPI_API_KEY=your_newsapi_api_key
MONGO_URI=your_mongodb_connection_string

2. Navigate to the frontend folder

cd khabar-frontend
npm install

Create .env file in frontend root:

VITE_API_URL = 'http://localhost:8080/api/v1'









