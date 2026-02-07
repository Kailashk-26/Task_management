# Project README

## Overview
The project focuses on:

* Understanding how frontend and backend communicate
* Practicing basic CRUD operations
* Learning project structure and flow

Tech stack used:

* **MongoDB** – database
* **Express.js** – backend framework
* **React** – frontend library
* **Node.js** – runtime environment

---

## Project Purpose

This project is an **assessment project** developed using the MERN stack. It demonstrates the implementation of a basic full-stack application with a clear separation between frontend, backend, and database layers.

The project includes:

* REST API implementation
* Frontend–backend integration
* Database operations using MongoDB
* Use of environment variables for configuration

---

## Basic Architecture

Frontend (React)
→ Backend API (Express + Node.js)
→ Database (MongoDB)

The frontend sends HTTP requests to the backend. The backend processes the request and interacts with the database.

---

## Backend Structure (Simple)

* **Routes** – define API endpoints
* **Controllers** – handle logic for each route
* **Models** – MongoDB schemas using Mongoose

The structure is kept simple to make learning easier.

---

## Frontend Structure (Simple)

* **Components** – basic reusable UI components
* **Pages** – screen-level components
* **API calls** – handled using axios

No complex state management is used.

---

## Features Implemented

* Basic CRUD operations
* Simple form handling
* API integration between frontend and backend
* Basic error handling

---

## Assumptions

* This project is for beginners who are learning MERN
* MongoDB is running locally or via MongoDB Atlas
* Only basic knowledge of JavaScript and React is required

---

## Trade-offs

* Focused on clarity instead of optimization
* Minimal UI styling
* No advanced patterns or abstractions

---

## Installation & Setup

### Prerequisites

* Node.js
* MongoDB
* npm

### Steps

1. Clone the repository
2. Install backend dependencies

   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies

   ```bash
   cd frontend
   npm install
   ```
4. Create a `.env` file in the backend folder and add the following environment variables

   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
5. Start the backend server

   ```bash
   npm start
   ```
6. Start the frontend

   ```bash
   npm start
   ```

---

## Conclusion

This assessment project demonstrates the implementation of a basic MERN stack application with essential features such as API integration, database interaction, and environment-based configuration.
