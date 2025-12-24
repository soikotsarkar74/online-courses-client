# 🖥️ Online Learning Platform

A **full-stack online learning platform** where users can explore, enroll, and manage courses. Instructors can add, update, and delete courses, while students can enroll in courses and track their learning. The project emphasizes **smooth interaction, intuitive UI, responsive design, and efficient data management**.

---

## 🌟 Key Features

- **Full-Stack Online Learning:** Browse, enroll, and manage courses with smooth interaction.  
- **CRUD for Instructors:** Add, update, delete, and view course details with image upload via imgbb.  
- **Authentication & Private Routes:** Email/Google login with protected dashboards and persistent sessions.  
- **Responsive & Interactive UI:** TailwindCSS layouts, Framer Motion animations, toast notifications, and SweetAlert2 dialogs.  
- **Advanced Functionality:** Filtering by category, dynamic page titles, skeleton loaders, and real-time instructor auto-fill on course forms.

---

## 🌐 Live Demo

**Client URL:** [Your Netlify/Surge URL]  
**Server URL:** [Your Vercel/Heroku URL]  

*(Replace the above with your actual deployed URLs)*

---

## 📦 Tech Stack

- **Frontend:**  
  - React 19.2.0  
  - React Router 7.9.5  
  - TailwindCSS 4.1.17  
  - Framer Motion 12.23.25  
  - Swiper 12.0.3  
  - React Hot Toast 2.6.0  
  - SweetAlert2 11.26.3  

- **Backend & Database:**  
  - Node.js  
  - Express.js  
  - MongoDB  

- **Authentication & Hosting:**  
  - Firebase 12.5.0 (Auth & storage integration)  
  - Client hosted on Netlify/Surge  
  - Server hosted on Vercel  

- **HTTP Requests:**  
  - Axios 1.13.2  

---

## 📁 Project Structure

client/
├─ src/
│ ├─ components/
│ ├─ pages/
│ │ ├─ Home.jsx
│ │ ├─ Courses.jsx
│ │ ├─ ViewDetails.jsx
│ │ ├─ AddCourse.jsx
│ │ ├─ MyCourses.jsx
│ │ ├─ MyEnrolledCourses.jsx
│ │ ├─ UpdateCourse.jsx
│ │ ├─ Login.jsx
│ │ └─ Register.jsx
│ ├─ contexts/
│ │ └─ AuthContext.jsx
│ └─ App.jsx
server/
├─ routes/
│ ├─ courses.js
│ └─ users.js
├─ controllers/
├─ models/
│ └─ Course.js
└─ server.js

## 🔧 Installation

### Client
```bash
cd client
npm install
npm start
