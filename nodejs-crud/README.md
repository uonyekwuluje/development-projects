# Student Registration CRUD Application – Node.js + MongoDB
Below is a complete Student Record Management System using:
* Backend: Node.js and Express.js
* Database: MongoDB with Mongoose
* Frontend: HTML, CSS and JavaScript
* Operations: Create, Read, Update and Delete (CRUD)

The application allows you to register students, view all registered students, edit student information, and delete student records.

## Install Dependencies
Run
```
mkdir nodejs-crud && cd nodejs-crud
mkdir {models, public}
npm init -y
```

Install the required packages:
```
npm install express mongoose dotenv
```

Install Nodemon for development:
```
npm install --save-dev nodemon
```

Run the application
Make sure MongoDB is running on your computer, or configure your MongoDB Atlas connection.
```
npm run dev
```
you should see this
```
> nodejs-crud@1.0.0 dev
> nodemon server.js

[nodemon] 3.1.14
[nodemon] to restart at any time, enter `rs`
[nodemon] watching path(s): *.*
[nodemon] watching extensions: js,mjs,cjs,json
[nodemon] starting `node server.js`
◇ injected env (2) from .env

Server running at http://localhost:3000
MongoDB Connected Successfully
```

Open your browser and type `http://localhost:3000`
