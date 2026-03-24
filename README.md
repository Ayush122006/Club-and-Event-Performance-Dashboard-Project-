# Club & Event Performance Dashboard (Lost & Found)

A full-stack application designed to manage club activities, event performance tracking, and a lost-and-found system. Built with a modern React frontend and a robust Node.js/SQLite backend.

## 🚀 Features

- **Dynamic Dashboard**: Real-time stats and performance metrics for clubs and departments.
- **Lost & Found Management**: Easily report lost items and browse found items.
- **User Authentication**: Secure login and registration system.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Data Persistence**: Integrated SQLite database for reliable storage.

## 🛠️ Tech Stack

- **Frontend**: [React.js](https://reactjs.org/), [Vite](https://vitejs.dev/), CSS3 (Glassmorphism & Modern UI)
- **Backend**: [Node.js](https://nodejs.org/), [Express.js](https://expressjs.com/)
- **Database**: [SQLite3](https://www.sqlite.org/index.html)
- **State Management**: React Hooks & Context API

## 📂 Project Structure

```text
├── client/              # React frontend (Vite)
│   ├── src/             # Frontend source code
│   └── package.json     # Frontend dependencies
├── server/              # Node.js backend
│   ├── index.js         # Server entry point
│   ├── dashboard.db     # SQLite database
│   └── package.json     # Backend dependencies
├── .gitignore           # Git ignore rules
├── package.json         # Root package file for managing projects
└── README.md            # Project documentation
```

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Ayush122006/Club-and-Event-Performance-Dashboard-Project-.git
   cd Club-and-Event-Performance-Dashboard-Project-
   ```

2. **Install dependencies**:
   Run the following command in the root directory to install both frontend and backend dependencies:
   ```bash
   npm run install:all
   ```

3. **Database Setup**:
   The `dashboard.db` file is already included with the necessary schema.

## 🏃 Running the Application

To start both the backend server and the frontend development server simultaneously, use:

```bash
npm run dev
```

The application will be available at:
- **Frontend**: `http://localhost:5173`
- **Backend**: `http://localhost:3000`

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---
Developed by [Ayush](https://github.com/Ayush122006)
