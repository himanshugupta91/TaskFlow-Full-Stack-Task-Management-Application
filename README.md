# TaskFlow - Full Stack Task Management Application

A modern, full-stack task management application built with **Spring Boot** (backend) and **React + TypeScript** (frontend). TaskFlow allows users to organize their work by creating task lists and managing individual tasks with priorities, due dates, and status tracking.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Java](https://img.shields.io/badge/Java-25-orange.svg)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/React-18.3.1-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue.svg)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Frontend Architecture](#-frontend-architecture)
- [Database Schema](#-database-schema)
- [Docker Support](#-docker-support)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Task List Management
- ✅ Create, read, update, and delete task lists
- ✅ Track task count and progress percentage for each list
- ✅ Organize tasks into categorized lists

### Task Management
- ✅ Create and manage individual tasks within lists
- ✅ Set task priorities (LOW, MEDIUM, HIGH)
- ✅ Track task status (TODO, IN_PROGRESS, COMPLETED)
- ✅ Assign due dates to tasks
- ✅ Add detailed descriptions to tasks

### User Interface
- ✅ Modern, responsive UI built with React and NextUI
- ✅ Smooth page transitions and animations using Framer Motion
- ✅ Dark/Light theme toggle
- ✅ Intuitive navigation with React Router
- ✅ Beautiful glassmorphism design elements

## 🛠 Tech Stack

### Backend
- **Framework:** Spring Boot 4.0.0
- **Language:** Java 25
- **Database:** PostgreSQL (Production), H2 (Testing)
- **ORM:** Spring Data JPA / Hibernate
- **Build Tool:** Maven
- **Architecture:** RESTful API with layered architecture (Controller → Service → Repository)

### Frontend
- **Framework:** React 18.3.1
- **Language:** TypeScript 5.5.3
- **Build Tool:** Vite 7.1.6
- **UI Library:** NextUI 2.4.8
- **Styling:** TailwindCSS 3.4.14
- **Routing:** React Router DOM 6.27.0
- **Animations:** Framer Motion 11.11.9
- **HTTP Client:** Axios 1.7.7
- **Icons:** Lucide React 0.453.0

## 📁 Project Structure

```
untitled folder/
├── Task-Tracker-backend/          # Spring Boot Backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/himanshu/tasks/
│   │   │   │   ├── controller/           # REST Controllers
│   │   │   │   ├── domain/
│   │   │   │   │   ├── dto/              # Data Transfer Objects
│   │   │   │   │   └── entities/         # JPA Entities
│   │   │   │   ├── mappers/              # Entity-DTO Mappers
│   │   │   │   ├── repositories/         # JPA Repositories
│   │   │   │   └── services/             # Business Logic
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/                         # Unit Tests
│   ├── pom.xml
│   └── docker-compose.yml
│
└── TaskFlow frontend/              # React Frontend
    ├── src/
    │   ├── components/                   # React Components
    │   │   ├── TaskListsScreen.tsx
    │   │   ├── TasksScreen.tsx
    │   │   ├── CreateUpdateTaskListScreen.tsx
    │   │   ├── CreateUpdateTaskScreen.tsx
    │   │   ├── PageTransition.tsx
    │   │   └── ThemeToggle.tsx
    │   ├── context/                      # React Context
    │   ├── domain/                       # TypeScript Interfaces
    │   ├── hooks/                        # Custom React Hooks
    │   ├── App.tsx
    │   ├── AppProvider.tsx
    │   ├── ThemeContext.tsx
    │   └── main.tsx
    ├── public/
    ├── package.json
    ├── vite.config.ts
    ├── tailwind.config.js
    ├── Dockerfile
    └── docker-compose.yml
```

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Java Development Kit (JDK) 25** or higher
- **Node.js 18+** and **npm**
- **PostgreSQL 14+** (or use Docker)
- **Maven 3.8+** (or use the included Maven wrapper)
- **Git**

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "untitled folder"
```

### 2. Backend Setup

#### Option A: Using Docker for PostgreSQL

```bash
cd Task-Tracker-backend
docker-compose up -d
```

#### Option B: Manual PostgreSQL Setup

1. Install PostgreSQL
2. Create a database named `postgres`
3. Update credentials in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/postgres
spring.datasource.username=postgres
spring.datasource.password=your_password
```

#### Install Backend Dependencies

```bash
cd Task-Tracker-backend
./mvnw clean install
```

### 3. Frontend Setup

```bash
cd "TaskFlow frontend"
npm install
```

## 🏃 Running the Application

### Start the Backend

```bash
cd Task-Tracker-backend
./mvnw spring-boot:run
```

The backend API will be available at `http://localhost:8080`

### Start the Frontend

```bash
cd "TaskFlow frontend"
npm run dev
```

The frontend application will be available at `http://localhost:5173`

### Using Docker (Frontend)

```bash
cd "TaskFlow frontend"
docker-compose up
```

## 📡 API Documentation

### Base URL
```
http://localhost:8080/api
```

### Task List Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/task-lists` | Get all task lists |
| GET | `/task-lists/{id}` | Get a specific task list |
| POST | `/task-lists` | Create a new task list |
| PUT | `/task-lists/{id}` | Update a task list |
| DELETE | `/task-lists/{id}` | Delete a task list |

### Task Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/task-lists/{listId}/tasks` | Get all tasks in a list |
| GET | `/task-lists/{listId}/tasks/{taskId}` | Get a specific task |
| POST | `/task-lists/{listId}/tasks` | Create a new task |
| PUT | `/task-lists/{listId}/tasks/{taskId}` | Update a task |
| DELETE | `/task-lists/{listId}/tasks/{taskId}` | Delete a task |

### Request/Response Examples

#### Create Task List
```json
POST /api/task-lists
{
  "title": "Project Tasks",
  "description": "Tasks for the new project"
}
```

#### Create Task
```json
POST /api/task-lists/{listId}/tasks
{
  "title": "Implement login feature",
  "description": "Add authentication to the application",
  "dueDate": "2024-12-31T23:59:59",
  "priority": "HIGH",
  "status": "TODO"
}
```

## 🎨 Frontend Architecture

### Key Components

- **TaskListsScreen**: Displays all task lists with progress tracking
- **TasksScreen**: Shows tasks within a selected list
- **CreateUpdateTaskListScreen**: Form for creating/editing task lists
- **CreateUpdateTaskScreen**: Form for creating/editing tasks
- **PageTransition**: Wrapper for smooth page transitions
- **ThemeToggle**: Dark/Light mode switcher

### State Management

The application uses React Context API (`AppProvider.tsx`) for global state management, handling:
- Task lists data
- Individual tasks data
- CRUD operations
- API communication

### Routing

React Router DOM handles navigation with the following routes:
- `/` - Task lists overview
- `/new-task-list` - Create new task list
- `/edit-task-list/:listId` - Edit task list
- `/task-lists/:listId` - View tasks in a list
- `/task-lists/:listId/new-task` - Create new task
- `/task-lists/:listId/edit-task/:taskId` - Edit task

## 🗄 Database Schema

### TaskList Entity
```sql
CREATE TABLE task_list (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    count INTEGER,
    progress DECIMAL
);
```

### Task Entity
```sql
CREATE TABLE task (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    due_date TIMESTAMP,
    priority VARCHAR(50),
    status VARCHAR(50),
    task_list_id UUID REFERENCES task_list(id)
);
```

### Enums
- **TaskPriority**: LOW, MEDIUM, HIGH
- **TaskStatus**: TODO, IN_PROGRESS, COMPLETED

## 🐳 Docker Support

### Backend Database
```bash
cd Task-Tracker-backend
docker-compose up -d
```

### Frontend Application
```bash
cd "TaskFlow frontend"
docker-compose up
```

The frontend Docker setup includes:
- Node.js 22 Alpine base image
- Hot reload support
- Host network access for backend communication

## 🧪 Testing

### Backend Tests
```bash
cd Task-Tracker-backend
./mvnw test
```

The backend includes unit tests using JUnit and H2 in-memory database.

### Frontend Linting
```bash
cd "TaskFlow frontend"
npm run lint
```

## 🔧 Development Scripts

### Backend
```bash
./mvnw clean install    # Build project
./mvnw spring-boot:run  # Run application
./mvnw test            # Run tests
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
npm run clean    # Clean all build artifacts
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Himanshu**

## 🙏 Acknowledgments

- Spring Boot for the robust backend framework
- React and Vite for the modern frontend development experience
- NextUI for beautiful UI components
- Framer Motion for smooth animations
- PostgreSQL for reliable data persistence

---

**Built with ❤️ using Spring Boot and React**
