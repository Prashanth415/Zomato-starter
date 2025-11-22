ZOMATO - STARTER
Project Overview

ZOMATO Restaurant  Starter Finder is a full-stack web application inspired by Zomato, designed to help users discover restaurants efficiently.
It features search, filter, pagination, and detailed restaurant views, built using React + TypeScript for the frontend and Node.js + Express + MongoDB for the backend.

Highlights:

Modular, reusable frontend components.

Clean MVC architecture on the backend.

TypeScript ensures maintainable, bug-free code.

Optimized for large datasets with pagination and dynamic filtering.

🚀 Features
🔹 Display & Pagination

List restaurants fetched from MongoDB via REST API.

Modular RestaurantCard components.

Paginated data fetching for better performance.

🔹 Search & Filter

Live search by restaurant name.

Filter by rating, cuisine, location, and other attributes.

Dynamic backend queries for fast results.

🔹 Detailed View

Detailed restaurant page with address, ratings, cuisine, description, and contact info.

Powered by GET /restaurants/:id endpoint.

Dynamic routing implemented with React Router.

🔹 Architecture & TypeScript

MVC backend structure: Models, Controllers, Routes.

Strict TypeScript typing for frontend and backend reliability.

Modular, reusable components like FilterBar and Pagination.

🛠️ Tech Stack

Frontend: React, TypeScript, HTML5, CSS3

Backend: Node.js, Express

Database: MongoDB

Tools: VS Code, Git, GitHub

📁 Project Structure
ZOMA-Restaurant-Finder/
├── client/                 # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── components/     # Reusable React components (RestaurantCard, FilterBar, Pagination)
│   │   ├── pages/          # Pages like Home, RestaurantDetail
│   │   ├── services/       # API service calls
│   │   ├── App.tsx         # Main React App
│   │   └── index.tsx       # Entry point
│   ├── public/
│   │   └── assets/         # Images, icons, logos
│   └── package.json
│
├── server/                 # Backend (Node.js + Express + MongoDB)
│   ├── controllers/        # REST API logic
│   ├── models/             # Mongoose models
│   ├── routes/             # Express routes
│   ├── server.ts           # Express server setup
│   └── package.json
│
├── database/               # MongoDB collections / seed data
│   └── restaurants.json    # Sample data
│
└── README.md               # Project overview, setup, and demo links

💡 How It Works

Home Page: Browse restaurants with search, filter, and pagination.

Search & Filter: Users can dynamically search and filter restaurants.

Restaurant Details: Click on a restaurant card to view full details.

Backend API: Node.js + Express serves restaurant data from MongoDB.

⚡ Installation & Setup
1. Clone the repository
git clone https://github.com/Prashanth415/Zomato-starter.git
cd Zomato-starter

2. Setup Backend
cd server
npm install
# Create a .env file with MongoDB URI
# Example: MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/zoma
npm run dev


Server runs on http://localhost:5000 by default.

3. Setup Frontend
cd ../client
npm install
npm start


Frontend runs on http://localhost:3000 by default.

🧠 Learning Outcome

Built a full-stack web application with React + TypeScript frontend and Node.js + MongoDB backend.

Implemented dynamic search, filtering, and pagination.

Learned TypeScript integration for better maintainability and reliability.

Gained experience designing modular, reusable components and responsive UI/UX.

📷 Demo & Source Code

 Demo: https://drive.google.com/file/d/1KhCpj_02arqcsMP5h1gwXixeNSkC1m2r/view?usp=sharing

GitHub: https://github.com/Prashanth415/Zomato-starter

📌 Author

Prashanth A (Prashanth415)

Tags: #NodeJS #React #TypeScript #MongoDB #RestaurantFinder #FullStackWebApp
