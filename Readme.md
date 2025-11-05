# 📚 Library Management System (RESTful API)

A **Library Management System (LMS)** built with **Node.js**, **Express**, and **Sequelize (MySQL)** to manage books, users, categories, and borrowing operations.  
This API serves as the backend for a library management web or mobile application.

---

## 🚀 Features

- 🔐 User Authentication (JWT-based)
- 👥 Role-based Access Control (Admin, Librarian, Member)
- 📖 Book Management (CRUD)
- 🗂️ Category Management
- 🧾 Borrowing & Returning System
- 🔎 Search Functionality
- 📦 Sequelize ORM with Migrations & Seeds
- 🌍 Environment-based Configuration
- ✅ Request Validation using Joi
- 📧 Email Notifications via SMTP
- 🧩 Modular Project Architecture

---

## 🏗️ Tech Stack

| Layer | Technology |
|:------|:------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MySQL |
| ORM | Sequelize |
| Authentication | JWT (JSON Web Token) |
| Validation | Joi |
| Environment Variables | dotenv |
| Email Service | Nodemailer |
| Dev Tools | Nodemon |

---

## 📁 Project Structure
```
library-management-system/
├── src/
│ ├── config/
│ │ └── db.js
│ │ └── seed.js
│ ├── controllers/
│ │ ├── authController.js
│ │ ├── bookController.js
│ │ ├── categoryController.js
│ │ └── borrowController.js
│ ├── middleware/
│ │ ├── auth.js
│ │ ├── role.js
│ │ └── validate.js
│ ├── models/
│ │ ├── index.js
│ │ ├── user.model.js
│ │ ├── book.model.js
│ │ ├── category.model.js
│ │ └── borrowedBook.model.js
│ ├── routes/
│ │ ├── auth.routes.js
│ │ ├── book.routes.js
│ │ ├── category.routes.js
│ │ ├── search.routes.js
│ │ ├── user.routes.js
│ │ └── borrow.routes.js
│ ├── utils/
│ │ ├── token.js
│ │ └── sendEmail.js
│ ├── validator/
│ │ ├── bookvalidator.js
│ │ ├── borrowvalidatoe.js
│ │ ├── categoryvalidator.js
│ │ ├── searchvalidator.js
│ │ └── uservalidator.js
├── .env
├── index.js
├── package.json
├── README.md

```

``

---

## ⚙️ Environment Variables

Create a `.env` file in the project root and configure the following:

```env
# 🌐 Server Configuration
PORT=5000

# 🗄️ Database Configuration
DB_HOST=DB_HOST
DB_USER=DB_USER
DB_PASSWORD=DB_PASSWORD
DB_NAME=DB_NAME
DB_DIALECT=DB_DIALECT  # e.g. mysql

# 📧 SMTP Configuration
SMTP_HOST=SMTP_HOST
SMTP_PORT=SMTP_PORT
SMTP_SECURE=SMTP_SECURE  # true or false
SMTP_USER=SMTP_USER
SMTP_PASS=SMTP_PASS

# 🔐 JWT Configuration
JWT_SECRET=JWT_SECRET
JWT_EXPIRES_IN=1d

```

---

## 🚀 Run locally
1. Install deps:
   npm install
2. Start (dev):
   node index.js
   or
   npx nodemon index.js
3. Server listens on PORT from .env (default 3000/5000).

index.js auto-runs syncDB() on start (see src/models/index.js).

---

## 🧩 Models (summary from code)
- User
  - id, name, email, phone, password, role (admin|member|librarian), status (pending|active|inactive), ...
- Book (src/models/book.model.js)
  - id, title, author, description, image, categoryId, publicationYear, totalCopies, availableCopies, status (available|borrowed)
- Category
  - id, name, description
- BorrowedBook (src/models/borrowedBook.model.js)
  - id, userId, bookId, borrowDate, returnDate (expected), isReturned, returnedDate, createdBy
  - Relations: BorrowedBook.belongsTo User (userId, createdBy) and Book (bookId)

---

## 📦 Validation schemas (src/validator)
- uservalidator.js
  - registerSchema: { name, email, phone }
  - loginSchema: { email, password }
  - createUserSchema / updateUserSchema / approveUserSchema / deleteUserSchema
- bookvalidator.js
  - CreateBookSchema, UpdateBookSchema, DeleteBookSchema
- categoryvalidator.js
  - CreateCategorySchema, UpdateCategorySchema, DeleteCategorySchema
- borrowvalidatoe.js (note file name)
  - CreateBorrowSchema: { userId, bookId, returnDate }
  - returnBookSchema, borrowBookdetailsSchema
- searchvalidator.js
  - searchSchema: { search (3..30) }

---

## 🔗 Routes (base path: /api)
All protected routes require: Authorization: Bearer <token>

- Auth
  - POST /api/auth/register — register (self-register member)
    - body: { name, email, phone }
  - POST /api/auth/login — login
    - body: { email, password }
    - response: { token, role, name, phone }

- User (src/routes/user.routes.js) — admin only for these routes
  - POST /api/user/accept — approve user (body: {user_id})
  - POST /api/user/create — create user (body: {name,email,phone,role})(this is admin account creation)
  - POST /api/user/delete — delete user (body{user_id})
  - POST /api/user/update — update user (body:{name,email,phone,role})

- Category (admin/librarian/member see routes)
  - POST /api/category/ — create (body:{name, desc of category})
  - GET /api/category/ — (give the the category)
  - GET /api/category/:id — (give a specific category information)
  - POST /api/category/delete — delete (admin)
  - POST /api/category/update — update (admin)

- Book
  - POST /api/book/ — create book (admin)
    - body -> CreateBookSchema
  - GET /api/book/ — list (all roles)
  - GET /api/book/:id — get by id
  - POST /api/book/delete — delete (admin)
  - POST /api/book/update — update (admin)

- Borrow (src/routes/borrow.routes.js)
  - POST /api/borrow/ — create borrow (admin|librarian|member) (CreateBorrowSchema)
    - body: { userId, bookId, returnDate }
    - Decrements Book.availableCopies and creates BorrowedBook
  - POST /api/borrow/return — return book (admin|librarian|member) (returnBookSchema)
    - body: { borrow_id }
    - Marks isReturned=true, returnedDate set
  - GET /api/borrow/ — list borrowed records (admin|librarian)
  - GET /api/borrow/:id — (admin|librarian) — NOTE: route currently wired to getBookById — intended to return borrow details

- Search
  - POST /api/search/ — (admin|librarian|member) (searchSchema)
    - body: { search }
    - returns matching categories and books (searches title and category)

---

## 🧪 Example requests

Register:
POST /api/auth/register
{
  "name": "Abhisek Chowdhury",
  "email": "abhisek@example.com",
  "phone": "9876543210"
}

Login:
POST /api/auth/login
{
  "email": "abhisek@example.com",
  "password": "the_password_sent_by_email"
}

Create book (admin):
POST /api/book
Authorization: Bearer <token>
{
  "title":"Atomic Habits",
  "author":"James Clear",
  "description":"...",
  "image":"http://...",
  "categoryId":1,
  "publicationYear":2020,
  "totalCopies":5,
  "availableCopies":5,
  "status":"available"
}

Borrow book:
POST /api/borrow
Authorization: Bearer <token>
{
  "userId": 2,
  "bookId": 3,
  "returnDate": "2025-12-01"
}

Return:
POST /api/borrow/return
Authorization: Bearer <token>
{
  "borrow_id": 12
}

Search:
POST /api/search
Authorization: Bearer <token>
{
  "search": "habits"
}

---


