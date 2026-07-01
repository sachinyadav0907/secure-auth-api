# 🔐 Secure Auth API

A secure and production-inspired Authentication & Authorization REST API built with **Node.js**, **Express.js**, **MongoDB**, and **JWT**. The project demonstrates modern authentication practices, including **Refresh Token Rotation**, **HttpOnly Cookies**, **Email OTP Verification**, **Role-Based Access Control (RBAC)**, and **Swagger API Documentation**.

> Designed as a portfolio project to showcase backend architecture, authentication flows, security best practices, and REST API development.

---

## 📸 Project Screenshots

### Swagger API Documentation

Interactive API documentation generated using Swagger UI.

![Swagger Documentation](./screenshots/swagger.png)

---

### User Registration API

Register a new user and send an email verification OTP.

![Register API](./screenshots/register-api.png)

---

### Email OTP Verification

OTP email sent using Resend for email verification and password reset.

![Email OTP](./screenshots/email-otp.png)

---

### MongoDB Collections

Collections used to manage users, OTPs, and refresh tokens.

![MongoDB Collections](./screenshots/mongodb.png)

---

### Project Structure

Organized folder structure following a modular architecture.

![Project Structure](./screenshots/project-structure.png)

---

## 🚀 Features

### Authentication

* User Registration
* Email Verification using OTP
* Secure Login
* Logout
* JWT Authentication
* Refresh Token Rotation
* HttpOnly Refresh Token Cookies

### Password Management

* Forgot Password
* Reset Password using OTP
* Change Password
* Resend OTP

### User Management

* Get User Profile
* Update User Profile
* Role-Based Authorization (User/Admin)

### Admin Features

* Get All Users
* Get User by ID
* Update User Role
* Block User
* Unblock User
* Delete User

### Security

* Password Hashing using bcrypt
* JWT Access & Refresh Tokens
* HttpOnly Cookies
* Express Validator
* Helmet
* Rate Limiting
* CORS Protection

### Documentation

* Interactive Swagger API Documentation

---

## 🛠 Tech Stack

| Category          | Technologies                                 |
| ----------------- | -------------------------------------------- |
| Runtime           | Node.js                                      |
| Framework         | Express.js                                   |
| Database          | MongoDB                                      |
| ODM               | Mongoose                                     |
| Authentication    | JWT                                          |
| Password Hashing  | bcrypt                                       |
| Email Service     | Resend                                       |
| Validation        | express-validator                            |
| Security          | Helmet, CORS, HttpOnly Cookies               |
| Rate Limiting     | express-rate-limit                           |
| API Documentation | Swagger (swagger-jsdoc & swagger-ui-express) |

---

## 📂 Project Structure

```text

├── config
├── controllers
├── docs
├── middlewares
├── models
├── routes
├── services
├── screenshots
├── templates
├── utils
├── validators
└── server.js
```

---

## 🔐 Authentication Flow

```text
Register
    │
    ▼
Email Verification OTP
    │
    ▼
Verify Email
    │
    ▼
Login
    │
    ├──────────────► Access Token (Response)
    │
    └──────────────► Refresh Token (HttpOnly Cookie)
                        │
                        ▼
               Protected Endpoints
                        │
                        ▼
              Refresh Token Rotation
```

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint                    |
| ------ | --------------------------- |
| POST   | `/api/auth/register`        |
| POST   | `/api/auth/verify-email`    |
| POST   | `/api/auth/login`           |
| POST   | `/api/auth/refresh-token`   |
| POST   | `/api/auth/logout`          |
| POST   | `/api/auth/forgot-password` |
| POST   | `/api/auth/reset-password`  |
| POST   | `/api/auth/resend-otp`      |

---

### User

| Method | Endpoint                     |
| ------ | ---------------------------- |
| GET    | `/api/users/profile`         |
| PATCH  | `/api/users/profile`         |
| PATCH  | `/api/users/change-password` |

---

### Admin

| Method | Endpoint                       |
| ------ | ------------------------------ |
| GET    | `/api/admin/users`             |
| GET    | `/api/admin/users/:id`         |
| PATCH  | `/api/admin/users/:id/role`    |
| PATCH  | `/api/admin/users/:id/block`   |
| PATCH  | `/api/admin/users/:id/unblock` |
| DELETE | `/api/admin/users/:id`         |

---

## 📖 API Documentation

After starting the server, Swagger documentation is available at:

```text
http://localhost:5000/api-docs
```

Swagger provides:

* Interactive API testing
* Request & Response schemas
* JWT Authorization support
* Complete endpoint documentation

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/sachinyadav0907/secure-auth-api.git
```

### Navigate to the project

```bash
cd secure-auth-api
```

### Install dependencies

```bash
npm install
```

### Create environment variables

Create a `.env` file using `.env.example`.

### Run the server

```bash
npm run dev
```

---

## 🔑 Environment Variables

```env
PORT=

MONGODB_URI=

ACCESS_TOKEN_SECRET=

REFRESH_TOKEN_SECRET=

ACCESS_TOKEN_EXPIRES_IN=

REFRESH_TOKEN_EXPIRES_IN=

RESEND_API_KEY=

EMAIL_FROM=
```

---

## 🧪 Testing

You can test the API using:

* Swagger UI
* Thunder Client
* Postman

---

## 🔒 Security Features

* JWT Authentication
* Refresh Token Rotation
* HttpOnly Cookies
* Password Hashing
* Email OTP Verification
* Role-Based Authorization
* Rate Limiting
* Helmet Security Headers
* Request Validation
* Protected Routes

---

## 🚧 Future Improvements

* Docker Support
* Unit & Integration Testing
* CI/CD Pipeline
* OAuth Authentication (Google/GitHub)
* Account Lockout after Multiple Failed Logins
* Audit Logs

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Sachin Yadav**

If you found this project helpful, consider giving it a ⭐ on GitHub.
