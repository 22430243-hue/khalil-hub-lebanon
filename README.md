
# KhalilHub Lebanon

## Project Description

KhalilHub Lebanon is a web application designed to help users discover and explore events happening across Lebanon.

Users can create accounts, log in, browse available events, and contact the organization. Administrators can manage events and view contact messages through an admin dashboard.

The project uses React.js for the frontend, Node.js and Express.js for the backend, and MySQL for database management.

## Features

- Home page introducing KhalilHub.
- About page presenting the organization.
- User Registration (Signup).
- User Authentication (Login).
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-Based Access Control (Admin and User).
- Events page displaying available events.
- Event search and category filtering.
- Admin Dashboard.
- Add and Delete Events.
- Contact Us form.
- Admin can view and delete contact messages.
- Responsive Navigation Bar and Footer.

## Technologies Used

### Frontend
- React.js
- JavaScript (ES6)
- CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MySQL
- mysql2
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- dotenv

## Database

The project uses MySQL with the following main tables:

- users: Stores user information, email, hashed passwords, and roles.
- events: Stores event details such as title, category, location, date, time, price, and available spots.
- messages: Stores contact messages submitted by users.

## Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/22430243-hue/khalil-hub-lebanon.git
```

### 2. Navigate to the Project Folder

Open the frontend and backend folders separately.

### 3. Install Frontend Dependencies

```bash
cd eventhub
npm install
```

### 4. Run the Frontend

```bash
npm start
```

### 5. Install Backend Dependencies

Open another terminal:

```bash
cd backend
npm install
```

### 6. Configure Environment Variables

Create a `.env` file inside the backend folder:

```env
JWT_SECRET=your_secret_key
```

Configure your MySQL database connection in:

```text
backend/config/db.js
```

Make sure the database and required tables are created before starting the backend.

### 7. Run the Backend

```bash
node server.js
```

The backend runs on:

```text
http://localhost:5000
```

## Screenshots

### Home Page

![Home Page 1](Screenshots/Home1.png)

![Home Page 2](Screenshots/Home2.png)

### About Page

![About Page](Screenshots/About.png)

### Events Page

![Events Page 1](Screenshots/Events1.png)

![Events Page 2](Screenshots/Events2.png)

### Contact Page

![Contact Page](Screenshots/Contact.png)

### Login Page

![Login Page](Screenshots/login.png)

### Signup Page

![Signup Page](Screenshots/signup.png)

### Admin Dashboard

![Admin Page 1](Screenshots/Admin 1.png)

![Admin Page 2](Screenshots/Admin 2.png)

![Admin Page 3](Screenshots/Admin 3.png)

## Future Improvements

- Event editing functionality.
- Event registration management.
- Email notifications.
- Online event booking.

## Conclusion

KhalilHub Lebanon provides a simple platform for discovering and managing events across Lebanon. The project demonstrates frontend development, backend development, database integration, user authentication, and role-based access control.

## Project Information

Course: CSCI426  
Project: Phase 2  
Academic Year: Fall 2026-2027
