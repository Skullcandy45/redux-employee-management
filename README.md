# Redux Employee Management System 👥

A React + Redux Toolkit application for managing employee records.  
Users can add, edit, delete, and search employees with data persisted in localStorage.

## 🚀 Features

- Add, edit, and delete employee records
- Search employees by name, email, or position
- Redux Toolkit for state management
- Persistent data using localStorage
- Modal-based create & update form
- Clean and responsive UI
- Demo data loaded on first run

## 🛠️ Tech Stack

- React
- Redux Toolkit
- React Redux
- JavaScript (ES6)
- Tailwind CSS
- Lucide React Icons

## 📂 Project Structure

src/
├── Component/
│ ├── RecordTable.jsx
│ ├── RecordModel.jsx
├── Store/
│ ├── Store.js
│ ├── Recordslice.js
├── App.jsx
├── main.jsx
└── index.css

## ⚙️ How It Works

- Redux store holds employee records and search term
- Records are loaded from `localStorage` (fallback to demo data)
- `RecordTable` displays filtered records
- `RecordModel` handles create & edit operations
- All CRUD actions update Redux state and persist to storage

### Example

User clicks **Add New Record** →  
Fills form →  
Record appears in table →  
Data saved in localStorage

## ▶️ Run Locally

1. Clone the repository

```bash
git clone https://github.com/your-username/redux-employee-management.git
```

Install dependencies

npm install

Start the development server

npm run dev
