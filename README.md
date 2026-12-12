Task Management Application

Project Overview

A simple full-stack web application that allows users to create and view tasks.

Technologies Used

Backend:
- Java 21
- Spring Boot
- Spring Data JPA
- H2 In-Memory Database
- Bean Validation
- Maven
- JUnit and MockMvc

Frontend:
- React
- JavaScript
- HTML and CSS
- Fetch API

Features

- Create tasks with a title and an optional description.
- Retrieve and display all existing tasks.
- Automatically update the task list after successful task creation.
- Backend input validation.
- User-friendly error messages.
- Responsive user interface.

Prerequisites

- Java 21
- Maven
- Node.js and npm

Running the Backend

Open a terminal from the project root and execute:

cd taskmanager

mvn spring-boot:run

The backend runs at http://localhost:8080

Running the Frontend

Open a separate terminal from the project root and execute:

cd frontend

npm install

npm start

The frontend runs at http://localhost:3000

REST API

GET /tasks - Retrieve all tasks.

POST /tasks - Create a new task.

Database

The application uses an H2 in-memory database. All stored data is reset when the backend application is restarted.

The H2 console is available at http://localhost:8080/h2-console

JDBC URL: jdbc:h2:mem:taskdb

Username: sa

Password: empty

Architecture

The backend follows a layered architecture, separating controllers, services, repositories, entities and DTOs.

The frontend uses reusable React components, React Hooks for state management and a dedicated service for REST API communication.

Backend Tests

Integration tests have been implemented using JUnit and MockMvc to verify task creation and input validation.

To execute the backend tests, navigate to the taskmanager directory and run:

mvn test