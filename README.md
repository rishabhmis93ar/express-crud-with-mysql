# Contacts API

A simple RESTful API for managing contacts built with **Node.js**, **Express**, and **MySQL**.

---

## Table of Contents

- [Installation]
- [Database Setup]
- [Running the Server]
- [API Endpoints]
- [Example Requests]

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/rishabhmis93ar/express-crud-with-mysql.git

Install dependencies:
npm install
Make sure MySQL is running and you have created the database (see below).
Database Setup

Create a MySQL database called contacts_db and a contacts table:
CREATE DATABASE contacts_db;
USE contacts_db;

CREATE TABLE contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    address VARCHAR(255)
);

Note: Update the MySQL connection details in index.js if your username/password or host differs.

Running the Server

Start the server: npm start

Server will run at: http://localhost:3000


API Endpoints
1. Home
GET /
Returns a simple home page message.

2. Get All Contacts
GET /contacts
Fetch all contacts from the database.

3. Get Single Contact
GET /contacts/:id
Fetch a contact by its id.

Response if not found:
{ "message": "Contact Not Found" }

4. Create a Contact
POST /contacts
Add a new contact.

Request Body:
{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "address": "123 Street, City"
}

Response:
{
    "message": "Contact Added",
    "id": 1
}

5. Update a Contact
PUT /contacts/:id
Update a contact by its id.

Request Body (all fields required):
{
    "first_name": "Jane",
    "last_name": "Doe",
    "email": "jane@example.com",
    "phone": "9876543210",
    "address": "456 Avenue, City"
}

Response if updated:
{ "message": "Contact Updated" }

Response if not found:
{ "message": "Contact Not Found" }

6. Delete a Contact
DELETE /contacts/:id
Delete a contact by its id.

Response if deleted:
{ "message": "Contact Deleted" }

Response if not found:
{ "message": "Contact Not Found" }

Notes : 
Make sure MySQL server is running before starting the API.
This API uses parameterized queries to prevent SQL injection.
All responses are in JSON format.
For production, consider using MySQL Connection Pooling for better performance.