# 🌐 React Admin Dashboard

A modern and responsive **Admin Dashboard** built with **React.js**, designed to manage users, departments, directories, branches, and teams efficiently.  
This project demonstrates CRUD operations, authentication, role management, and clean UI structure — perfect for real-world admin systems.

---

## 🎥 Demo Video
Watch the full demo on YouTube: [React Admin Dashboard Demo](https://youtu.be/bTQAPsaQ3YI)

---

## 🚀 Features

- 🔐 **Authentication & Authorization**
  - Admin and User roles
  - Login and role-based access control

- 🧩 **Dynamic Management**
  - Manage users, departments, directories, branches, and teams
  - JSON-based structured data

- 🧠 **Modern Interface**
  - Responsive and clean React UI
  - Organized layout for easy navigation

- ⚙️ **Core Functionalities**
  - Add, edit, delete, and view data (CRUD)
  - Organized modular components
  - Easy-to-customize and extend

---

## 🛠️ Technologies Used

- **React.js**
- **HTML5 / SCSS**
- **JavaScript (ES6+)**
- **JSON Data Storage**
- **Git & GitHub**

---

## 📁 Folder Structure

admin-console/
├──data/
  ├──db.json
├── public/
  ├──assets/
├── src/
│ ├── components/
│ ├── pages/
│ ├── styles/
│ ├── App.js
│ ├──index.js
│ └──ProtectedRoute.jsx
├── package.json
├── README.md
└── .gitignore

---


## 🛠 Setup Instructions

1. **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/admin-console.git
    ```
 

2. **Navigate to the project folder:**
   ```bash
    cd console-admin
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash 
   npm start
   ```

5. **Open your browser and go to:**
   ```bash 
   http://localhost:3000
   ```

## 🧾 Data Example

Data is stored in JSON format for departments, directories, branches, and teams:

{
  "departments": [
    {
      "id": "1",
      "name": "Engineering",
      "description": "Software Development",
      "manager": "Mahmoud Saifan",
      "status": "active"
    }
  ]
}

## 👨‍💻 Author
###  Mahmoud Saifan
 Frontend & Backend Developer
 📧 mahmoud.saifan@hotmail.com

### 🏁 License
This project is open-source and available under the MIT License.