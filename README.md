# 🚀 TaskFlow — Modern Task Management Dashboard

> A clean, responsive, and high-performance task management application built to streamline daily productivity, featuring interactive task boards, dynamic filtering, and robust form validation.

![TaskFlow Preview](https://images.openai.com/static-rsc-4/lwSYX6H6_PRjdH_X-Ct1M08EW8Jn_dDSYChW1pSRG-iR0T7q1EqH5L_nTRgVGNDdpkvkKCSzWo7UHidwgLv-aIYtmp89tQxiLQ45WIcOgl9-tq6hHcU_B4cmrs3604H8zb73Gst-KN8Oo7hBB0N5vnfKAAPTGLaAPXgvjoQEkbWHaOR_xcTs0vLNFeJ2qy3_?purpose=fullsize)

---

## 📋 Table of Contents
- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Usage & Functionality](#-usage--functionality)
- [License](#-license)

---

## 🌟 Overview
**TaskFlow** is a modern, single-page task management dashboard designed with a focus on user experience, clean architecture, and snappy performance. Whether you're tracking daily to-dos, monitoring completion rates, or organizing tasks by priority and categories, TaskFlow provides an intuitive interface to keep everything structured.

---

## ✨ Key Features
- **📊 Real-time Dashboard Analytics:** Automated metrics tracking total tasks, completed items, in-progress tasks, and overall completion progress.
- **⚡ Complete CRUD Operations:** Create, read, update, and delete tasks seamlessly using a reusable modal architecture.
- **🛡️ Robust Form Validation:** Powered by `React Hook Form` and `Zod` schema validation for bulletproof input handling.
- **🔍 Advanced Search & Filtering:** Filter tasks dynamically by status, priority, or category alongside real-time keyword search.
- **💾 Local Storage Persistence:** Client-side data synchronization ensures your tasks remain saved across browser sessions and page refreshes.
- **🎨 Modern UI/UX:** Built with Tailwind CSS v4, featuring accessible components, smooth transitions, and Lucide icons.
- **📱 Fully Responsive:** Optimized layout spanning across mobile, tablet, and desktop viewports.

---

## 🛠️ Tech Stack
- **Frontend Framework:** React (with Vite for lightning-fast builds)
- **Styling:** Tailwind CSS v4
- **Form Management:** React Hook Form
- **Validation:** Zod
- **Icons:** Lucide React
- **Routing:** React Router DOM
- **Deployment:** Vercel / Netlify

---

## 📁 Project Structure

```text
taskflow/
├── public/
├── src/
│   ├── components/       # Reusable UI primitives (Button, Modal, Input, Badge, etc.)
│   ├── features/         # Feature-based modules (Tasks, Dashboard, Projects)
│   │   └── tasks/        # Task components, hooks, and constants
│   ├── pages/            # Core application pages (Dashboard, Tasks, Projects)
│   ├── App.jsx           # Main application shell and routing
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles and Tailwind configuration
├── package.json
└── README.md
🚀 Getting Started
Follow these steps to run the project locally on your machine:

Prerequisites
Make sure you have Node.js installed on your system.

Installation & Setup
Clone the repository:

Bash
git clone [https://github.com/TheZainCode/taskflow.git](https://github.com/TheZainCode/taskflow.git)
Navigate to the project directory:

Bash
cd taskflow
Install dependencies:

Bash
npm install
Run the development server:

Bash
npm run dev
Open in browser:
Open http://localhost:5173 to view the application in action.

💡 Usage & Functionality
Click "Add Task" to open the modal and create a new task with custom titles, descriptions, due dates, categories, and priority levels.

Use the Search Bar or Status Filter on the Tasks page to instantly locate specific items.

Click the edit or delete icons on any task card to update or remove items on the fly.

Monitor your overall productivity metrics directly from the main Overview dashboard.

📜 License
This project is open-source and available under the MIT License.

Built with dedication by Zain Aslam.