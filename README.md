<<<<<<< HEAD
:::writing{variant="document" id="63821"}
=======
::writing{variant="document" id="63821"}
>>>>>>> 15dd0cbce3f362f3e148f43de17d0114432eec91
# Student Industrial Attachment Management System

A web-based Student Industrial Attachment Management System developed to improve the management of industrial attachment opportunities, student placements, supervision and progress monitoring.

## Project Overview

The Student Industrial Attachment Management System is an academic software development project designed to provide a centralized platform for managing student industrial attachment activities.

The system aims to simplify communication and coordination between students, administrators, coordinators and supervisors throughout the attachment process.

This project was developed as an academic prototype for demonstration and learning purposes. It is not an officially deployed KCA University system.
## System Screenshots

### Landing Page
![Landing Page](screenshots/myUI.png)

### Login Page
![Login Page](screenshots/login.png)

### Administrator Dashboard
![Administrator Dashboard](screenshots/manauser.png)

### organisation management
![Student Dashboard](screenshots/orgman.png)

### Registration
![Attachment Opportunities](screenshots/register.png)

## Project Objectives

- Provide a centralized platform for managing industrial attachment activities.
- Enable students to view and apply for attachment opportunities.
- Improve the management of organizations and attachment placements.
- Support monitoring of student attachment progress.
- Enable administrators and supervisors to manage relevant attachment information.
- Improve accessibility of attachment-related information.

## Key Features

- **User Authentication:** Secure login and role-based access.
- **User Management:** Management of system users.
- **Organization Management:** Registration and management of attachment organizations.
- **Opportunity Management:** Posting and viewing available attachment opportunities.
- **Application Management:** Students can apply for available opportunities.
- **Placement Management:** Management of student attachment placements.
- **Progress Monitoring:** Submission and monitoring of student progress reports.
- **Password Reset:** Password recovery and reset functionality.
- **Dashboard:** Interface for accessing relevant system activities.

## System User Roles

The system supports the following user roles:

1. **Administrator:** Manages users and system information.
2. **Coordinator:** Supports coordination and management of attachment activities.
3. **Supervisor:** Monitors student attachment progress and supervision activities.
4. **Student:** Views opportunities, submits applications and reports attachment progress.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- JavaScript (ES Modules)
- REST API

### Database
- MySQL
- MySQL2

### Security and Validation
- JSON Web Tokens (JWT)
- bcryptjs
- express-validator
- dotenv
- CORS

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## Project Structure

```text
student-attachment-management-system/
│
├── backend/
│   ├── src/
│   │   ├── db.js
│   │   ├── server.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── routes/
│   │       ├── auth.js
│   │       └── data.js
│   │
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   │
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Ensure you have the following installed:

- Node.js and npm
- MySQL Server
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mozil34/student-attachment-management-system.git
```

Navigate into the project directory:

```bash
cd student-attachment-management-system
```

### 2. Configure the Database

Create a MySQL database named:

```sql
CREATE DATABASE attachment_management;
```

Configure the database tables according to the project's database design.

### 3. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create your local environment configuration file by copying `.env.example` to `.env`.

Configure the following environment variables with your local database credentials:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=attachment_management
JWT_SECRET=your_private_jwt_secret
CLIENT_ORIGIN=http://localhost:5173
```

Use your own secure credentials. Never publish your `.env` file or private secrets to GitHub.

Start the backend development server:

```bash
npm run dev
```

The backend will run on port 5000, unless configured otherwise.

### 4. Configure the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Vite will display the local development URL, normally:

```text
http://localhost:5173
```

Open the displayed URL in your browser.

## Database Design

The system uses MySQL for data storage.

The main database tables include:

- users
- password_resets
- organizations
- opportunities
- applications
- placements
- progress_reports
- supervision_feedback

## Security Considerations

- Passwords are hashed using bcryptjs.
- JSON Web Tokens are used for authentication.
- Express-validator supports input validation.
- Environment variables are used for sensitive configuration.
- Git ignores environment files and dependency folders.

## Future Improvements

Potential future improvements include:

- Email notifications for attachment application updates.
- Enhanced supervisor feedback and reporting.
- Improved reporting and analytics.
- Deployment to a production hosting environment.
- Additional testing and security improvements.

## Author

**Mohamed Masete**

Diploma in Information Technology  
KCA University

GitHub: [@mozil34](https://github.com/mozil34)

## Project Repository

[Student Industrial Attachment Management System](https://github.com/mozil34/student-attachment-management-system)

---

*Developed as an academic project to demonstrate practical skills in web application development, database management and software engineering.*

