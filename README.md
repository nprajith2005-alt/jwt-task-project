SecureSphere - JWT Authentication & RBAC App

SecureSphere is a full-stack web application built to demonstrate secure JWT authentication, refresh token rotation, and Role-Based Access Control (RBAC).

The frontend is built with **Angular 19**, the backend uses **Node.js and Express**, and **MongoDB** is used as the database. Passwords are securely hashed using bcrypt, JWT is used for authentication, and common security practices like CORS and secure headers are included.

Tech Stack

 Frontend

* Angular 19 (Standalone Components)
* Functional HTTP interceptor for adding JWT tokens automatically
* Route guards for protected pages and admin-only routes
* Custom dark theme using Vanilla CSS

 Backend

* Node.js and Express
* MongoDB with Mongoose
* bcrypt for password hashing
* JWT access and refresh tokens
* Refresh token rotation
* Role-based access control (User/Admin)



 Running the Project

 Requirements

* Node.js v18 or later
* MongoDB (local or MongoDB Atlas)

Backend

Go to the backend folder.


cd backend
npm install


Update the MongoDB connection string in the `.env` file if needed.

Seed the database:

node seed.js

Start the backend server:

npm run dev

The backend runs on **http://localhost:5000**.

Frontend

Open another terminal.

cd frontend
npm install
npm start

The Angular app will run on **http://localhost:4200**.



Important: MongoDB

This project no longer starts a MongoDB container.

You must provide a free, hosted MongoDB connection string via the environment variable `MONGODB_URI`.

Common options (free tier / free hosted plans):
- **MongoDB Atlas Free** (recommended)

Example `MONGODB_URI` format (MongoDB Atlas):

text
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/jwt-auth-app?retryWrites=true&w=majority


 Start the project

From the project root:


 On Windows cmd:
set MONGODB_URI=YOUR_CONNECTION_STRING_HERE

docker-compose up --build
```

To stop everything:

```bash
docker-compose down
```


 Test Accounts

 Admin

Email: `prajith@gmail.com`

Password: `123456`

The admin can access the Admin Panel, search users, view all users, and delete other users (except themselves).

 User

Email: `ajay@gmail.com`

Password: `123456`

A normal user can log in, view the dashboard, edit their profile, and change their password. They cannot access the admin page.

 Postman

A Postman collection is included as `Postman_Collection.json`.

To test the API:

1. Import the collection into Postman.
2. Make sure `baseUrl` is set to `http://localhost:5000`.
3. Run the Login request.
4. The access token and refresh token will be saved automatically.
5. Use the remaining requests to test profile, authentication, and admin features.
