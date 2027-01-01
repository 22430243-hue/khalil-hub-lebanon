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
- Register / Unregister for events.
- My Registrations page to view registered events.
- Admin Dashboard.
- Add, Edit and Delete Events.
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
- registrations: Links users to events, to track which user registered for which event.

## Setup Instructions

### 1. Clone the Repository

git clone https://github.com/22430243-hue/khalil-hub-lebanon.git

### 2. Navigate to the Project Folder

Open the frontend and backend folders separately.

### 3. Install Frontend Dependencies

cd eventhub
npm install

### 4. Run the Frontend

npm start

### 5. Install Backend Dependencies

cd backend
npm install

### 6. Run the Backend

node server.js
https://khalil-hub-lebanon-production.up.railway.app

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

![Admin Page 1](Screenshots/Admin1.png)

![Admin Page 2](Screenshots/Admin2.png)

![Admin Page 3](Screenshots/Admin3.png)

## Future Improvements

- Email notifications.
- Online event booking.

## Conclusion

KhalilHub Lebanon provides a simple platform for discovering and managing events across Lebanon. The project demonstrates frontend development, backend development, database integration, user authentication, and role-based access control.

## Project Information

Course: CSCI426  
Project: Phase 2  
Academic Year: Fall 2026-2027