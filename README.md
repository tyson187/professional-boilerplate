
## 1. Project Description

The Professional Boilerplate is a backend project developed using Node.js, TypeScript, Express.js, and MySQL. Its purpose is to provide a clean and organized foundation for building web applications and REST APIs.

This project includes centralized error handling, request validation, structured logging, security middleware, database migrations, seeders, and User CRUD operations.

## 2. Technologies Used

- **Node.js** – JavaScript runtime environment
- **TypeScript** – Adds type safety to JavaScript
- **Express.js** – Backend web framework
- **MySQL** – Relational database
- **TypeORM** – Database management and object-relational mapping
- **Joi** – Request and environment validation
- **Winston** – Application logging
- **Helmet** – Security middleware
- **CORS** – Controls cross-origin requests
- **bcrypt** – Password hashing
- **Postman** – API testing

## 3. Features

- Organized and professional project folder structure
- TypeScript configuration with strict mode
- Environment variable validation using Joi
- Centralized error handling
- Custom error classes
- Request validation using Joi
- Request logging using Winston
- Security middleware using Helmet and CORS
- API rate limiting
- MySQL database connection using TypeORM
- Database migrations and seeders
- User CRUD operations:
  - Create a user
  - View all users
  - View a user by ID
  - Update a user
  - Delete a user
- Health check endpoint
- Consistent JSON API responses

## 4. Project Setup Instructions

### Prerequisites

Before running the project, make sure you have installed:

- Node.js (v20 or v22 LTS)
- MySQL Server
- Visual Studio Code
- Postman
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/professional-boilerplate.git
```

Open the project folder:

```bash
cd professional-boilerplate
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Create the Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE boilerplate_db;
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory and add the following:

```env
NODE_ENV=development
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
DB_DATABASE=boilerplate_db

FRONTEND_URL=http://localhost:4200
```

Replace `your_mysql_password` with your actual MySQL password.

### Step 5: Run Database Migrations

```bash
npm run migration:run
```

### Step 6: Run Database Seeders

```bash
npm run seed
```

### Step 7: Start the Development Server

```bash
npm run dev
```

The server should run at:

```text
http://localhost:3000
```

Health check:

```text
http://localhost:3000/health
```

## 5. Environment Variables Documentation

| Variable | Description | Default / Example |
|---|---|---|
| NODE_ENV | Application environment | development |
| PORT | Server port | 3000 |
| DB_HOST | MySQL host | localhost |
| DB_PORT | MySQL port | 3306 |
| DB_USERNAME | MySQL username | root |
| DB_PASSWORD | MySQL password | Your MySQL password |
| DB_DATABASE | Database name | boilerplate_db |
| FRONTEND_URL | Allowed frontend URL for CORS | http://localhost:4200 |

**Important:** Do not upload your actual `.env` file to GitHub because it contains private database credentials. Use `.env.example` as a template instead.

## 6. API Endpoints Documentation

Base URL:

```text
http://localhost:3000
```

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks the server and database connection |

### User Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Retrieves all users |
| POST | `/api/users` | Creates a new user |
| GET | `/api/users/:id` | Retrieves a user by ID |
| PUT | `/api/users/:id` | Updates a user |
| DELETE | `/api/users/:id` | Deletes a user |

### Example: Create a User

**POST** `/api/users`

Request body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "age": 30
}
```

Expected response: `201 Created`

### Example: Update a User

**PUT** `/api/users/1`

Request body:

```json
{
  "name": "Updated Name"
}
```

Expected response: `200 OK`

### Pagination Example

```text
GET /api/users?page=1&limit=10&sort=createdAt&order=DESC
```

## 7. Database Migrations and Seeders

This project uses TypeORM migrations to manage database changes instead of relying on automatic schema synchronization.

### Migration Commands

Run existing migrations:

```bash
npm run migration:run
```

Revert the latest migration:

```bash
npm run migration:revert
```

Generate a migration using the migration generation script configured in `package.json`. For example, with the TypeORM 0.3 CLI:

```bash
npm run migration:generate -- src/migrations/InitialSchema
```

### Seeder Command

Run the seeders:

```bash
npm run seed
```

The user seeder inserts two sample users:

| Name | Email |
|---|---|
| Admin User | admin@example.com |
| Test User | test@example.com |

The passwords are hashed using bcrypt before being stored in the database.

## 8. Logging

The project uses Winston for application and request logging.

Log files are stored in the `logs/` directory:

- `logs/combined.log` – Contains application and request logs.
- `logs/error.log` – Contains error logs.

These files help developers monitor application activity and troubleshoot problems.

## 9. Reflection Questions and Answers

### 1. What was the most challenging part of building this boilerplate? How did you overcome it?

The most challenging part for me was connecting all the components, especially TypeORM, MySQL, validation, and error handling. I overcame this by following the steps carefully, checking the error messages, and testing each feature before moving to the next part.

### 2. How does this boilerplate differ from your Midterm project? What specific improvements did you make?

Compared to my Midterm project, this boilerplate has a more organized folder structure and better backend architecture. I added centralized error handling, Joi validation, Winston logging, security middleware, and TypeORM migrations. These improvements make the code easier to maintain and understand.

### 3. Why is centralized error handling better than try-catch in every controller?

Centralized error handling makes the code cleaner because errors are handled in one place instead of repeating try-catch blocks in every controller. It also provides consistent error responses and makes debugging easier.

### 4. How does request validation with Joi improve security and code quality?

Joi checks user input before it reaches the application logic. It helps prevent invalid or incomplete data from being processed. It also improves code quality because developers can define clear rules for every request.

### 5. What's the difference between synchronize: true and migrations? Why are migrations essential for production?

`synchronize: true` automatically changes the database structure based on the entities. Migrations allow developers to control database changes through specific files. Migrations are important in production because they provide a safer and more organized way to update database structures without automatically changing everything.

### 6. How does structured logging (Winston) help in production debugging compared to console.log?

Winston provides organized logs with timestamps, log levels, and additional information. Unlike simple console.log statements, Winston can save logs into files and separate errors from normal application activity. This makes it easier to find and understand problems.

### 7. If you had to add a new feature (e.g., Product CRUD), how would you use this boilerplate? What would you need to add?

I would follow the same structure used for the User CRUD feature. I would create a Product entity, DTO validation schemas, a service, a controller, and routes. I would also create a database migration for the Product table and test the new endpoints using Postman.

### 8. What additional features would you add to make this boilerplate even more production-ready?

I would add JWT authentication, role-based access control, automated testing, API documentation using Swagger, and better deployment configuration. These features would improve security, reliability, and maintainability.

---

## 10. Conclusion

Building this professional boilerplate helped me understand how to organize a backend application using Node.js, TypeScript, Express.js, and MySQL. I also learned the importance of validation, error handling, logging, security, and database migrations.

This project will serve as a foundation for developing more advanced backend applications and my future projects.



##Activity 9

# Professional Boilerplate API with JWT Authentication

## 📌 Project Description

The **Professional Boilerplate API** is a RESTful API built using Node.js, Express.js, TypeScript, TypeORM, and MySQL.

This project provides basic user and task management features with secure authentication. It uses **JSON Web Tokens (JWT)** to verify users before allowing access to protected endpoints.

It also uses **bcrypt** to securely hash user passwords before saving them to the database.

### Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Framework for building the API.
- **TypeScript** – Adds type safety to JavaScript.
- **MySQL** – Database management system.
- **TypeORM** – Manages database operations and relationships.
- **JWT** – Handles user authentication.
- **bcrypt** – Protects user passwords through hashing.
- **Joi** – Validates user input.
- **Postman** – Used for testing API endpoints.

---

## 🔐 Authentication Flow

This project uses JWT (JSON Web Token) for user authentication.

The authentication process works as follows:

1. The user registers an account using their name, email, and password.
2. The system checks and validates the submitted information.
3. The password is hashed using bcrypt before being saved to the database.
4. The user logs in using their email and password.
5. The system compares the submitted password with the hashed password in the database.
6. If the credentials are correct, the server generates a JWT token.
7. The user receives the token as a response.
8. The user includes the token when accessing protected endpoints.
9. The authentication middleware verifies the token before allowing access.

### Authentication Diagram

```text
        USER
          |
          v
      REGISTER
          |
          v
   Hash Password (bcrypt)
          |
          v
      DATABASE
          |
          v
        LOGIN
          |
          v
  Verify Email & Password
          |
          v
    Generate JWT Token
          |
          v
    Receive Access Token
          |
          v
  Access Protected Routes
          |
          v
   Verify Token (Middleware)
          |
          v
    Allow or Deny Request
```

---

## 🔑 How to Get a JWT Token

To get an authentication token, you must first log in using your registered account.

### Login Endpoint

**Method:** POST

**Endpoint:** `/api/auth/login`

**Request Body:**

```json
{
  "email": "student@example.com",
  "password": "yourpassword"
}
```

### Successful Response

The server should return a JWT token after successful login.

Example:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "your_jwt_token_here"
  }
}
```

**Important:** The response structure above is an example. Use the actual response format implemented in your project.

If the email or password is incorrect, the server should return an authentication error.

---

## 🛡️ How to Use the JWT Token

After logging in, copy the JWT token returned by the server.

You need to include this token in the Authorization header when accessing protected endpoints.

### Authorization Header

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Using Postman

1. Open Postman.
2. Select the API endpoint you want to test.
3. Open the **Authorization** tab.
4. Select **Bearer Token** as the authentication type.
5. Paste your JWT token into the token field.
6. Click **Send**.

The server will check your token using authentication middleware.

- Valid token: The request is allowed.
- Invalid token: The server returns an authentication error.
- Missing token: The server denies access to the protected endpoint.

---

## 🌐 Public vs. Protected Endpoints

### Public Endpoints

Public endpoints can be accessed without providing a JWT token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT token |

### Protected Endpoints

Protected endpoints require a valid JWT token in the Authorization header.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get a specific user |
| POST | `/api/users` | Create a user |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |
| GET | `/api/users/:userId/tasks` | Get tasks belonging to a user |
| POST | `/api/users/:userId/tasks` | Create a task for a user |
| DELETE | `/api/tasks/:id` | Delete a task |

**Note:** These are the intended endpoint classifications for this documentation. Make sure the protected routes actually use your JWT authentication middleware. The exact route paths must also match your application's route configuration.

---

## 🧠 Reflection Questions and Answers

### 1. What is the difference between authentication and authorization? Give a real-world example of each.

Authentication is the process of checking who a person is. For example, logging into Facebook using an email and password proves your identity.

Authorization determines what a person is allowed to access. For example, a regular employee can view their own information, but only the administrator can manage all employee records.

### 2. Why is JWT considered "stateless" and how does that benefit scalability?

JWT is considered stateless because the server does not need to store every user's login session. The token contains information that the server can verify.

This helps scalability because multiple servers can verify the same token without sharing session information.

### 3. What are the three parts of a JWT token and what does each part do?

A JWT has three parts:

- **Header** – Contains information about the token type and signing algorithm.
- **Payload** – Contains information or claims about the user, such as their user ID.
- **Signature** – Verifies that the token has not been changed.

These three parts are separated by dots (`.`).

### 4. Why should you never put sensitive data (like passwords) in the JWT payload?

JWT payloads are encoded, not encrypted by default. This means someone who gets the token can decode and read its contents.

Passwords and other sensitive information should never be included because they could be exposed.

### 5. How does bcrypt protect user passwords? What is the purpose of the "salt" and "rounds"?

Bcrypt protects passwords by converting them into secure hashes before saving them in the database.

- **Salt** – Random data added during hashing to make password hashes unique.
- **Rounds** – Controls how much processing bcrypt performs. More rounds make password guessing slower.

This makes it harder for attackers to discover the original passwords.

### 6. What happens if someone steals a JWT token? How can you mitigate this risk?

If someone steals a JWT token, they may use it to access protected endpoints as the original user until the token expires or is otherwise rejected.

We can reduce this risk by:

- Using short-lived access tokens.
- Using HTTPS.
- Keeping tokens secure.
- Avoiding sharing tokens with other people.
- Implementing token revocation or refresh token rotation.

### 7. Why is it important to use HTTPS when transmitting JWT tokens?

HTTPS encrypts the communication between the client and the server.

Without HTTPS, attackers on an insecure network may be able to intercept JWT tokens. HTTPS helps protect tokens and other sensitive information from being stolen during transmission.

### 8. What is the difference between a short-lived access token and a long-lived refresh token? When would you use each?

An access token is used to access protected API endpoints. It has a short expiration time to reduce the damage if someone steals it.

A refresh token has a longer expiration time and is used to request a new access token without requiring the user to log in again.

Access tokens are used for normal API requests, while refresh tokens are used when the access token expires.

### 9. How does the auth middleware know which user is making the request?

The authentication middleware reads the JWT from the Authorization header.

It verifies the token using the server's secret key. If the token is valid, the middleware reads the user information from its payload.

It can then attach the authenticated user's information to the request so other controllers can identify the user.

### 10. If you had to implement role-based authorization (e.g., admin vs. regular user), how would you modify your current setup?

I would add a `role` column to the User entity. The role could contain values such as `admin` and `user`.

When a user logs in, the system can include their role in the JWT payload.

I would also create an authorization middleware to check the user's role before allowing access to certain endpoints.

For example, administrators can manage all users, while regular users can only access their own information.

---

## 🔒 Security Best Practices

This project follows important security practices:

- Passwords are hashed using bcrypt.
- JWT tokens are used to protect API endpoints.
- Joi is used to validate incoming requests.
- Password fields are hidden when retrieving user records.
- Authentication middleware verifies tokens before accessing protected resources.
- Environment variables are used to store sensitive configuration.
- HTTPS should be enabled when deploying the API.

---

## 👨‍💻 Author

**Student Developer**

Project: Professional Boilerplate API with JWT Authentication

---

## 📄 Conclusion

Through this project, I learned how to build a RESTful API with user authentication and security features.

I also learned how JWT works, how bcrypt protects passwords, and how authentication middleware protects API endpoints.

This project helped me understand the importance of API security and how to build a more reliable backend application.


ACTIVITY 10

# Professional API Boilerplate

## Project Description

The **Professional API Boilerplate** is a REST API built using Node.js, TypeScript, Express.js, and MySQL with TypeORM.

This project provides a secure user authentication system with email verification and password reset functionality. It allows users to register, verify their email addresses, log in, and securely recover their accounts if they forget their passwords.

The system also uses JSON Web Tokens (JWT) to protect private API endpoints and ensure that only authenticated users can access restricted resources.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **TypeScript** – Provides type safety and better code organization.
- **Express.js** – Handles API routes and HTTP requests.
- **MySQL** – Database for storing user information.
- **TypeORM** – Manages database operations and migrations.
- **JWT** – Used for user authentication.
- **Bcrypt** – Used for securely hashing passwords.
- **Nodemailer** – Sends verification and password reset emails.
- **Ethereal Email** – Provides a testing email service.
- **Joi** – Validates user input.

---

## Authentication Flow

The system uses the following authentication process:

### 1. User Registration

1. The user submits their name, email, and password.
2. The system validates the submitted information.
3. The password is hashed using bcrypt.
4. The user account is created in the database.
5. The system generates a secure email verification token.
6. An email containing the verification link is sent using Nodemailer and Ethereal.

### 2. Email Verification

1. The user opens the verification email.
2. The user clicks the verification link.
3. The system checks if the verification token is valid and has not expired.
4. If valid, the user's email is marked as verified.
5. The verification token is cleared from the database.

### 3. User Login

1. The user enters their email and password.
2. The system checks the user's credentials.
3. The system checks if the email address has been verified.
4. If everything is correct, the system generates a JWT.
5. The user receives the token and can access protected endpoints.

### 4. Forgot Password

1. The user submits their registered email address.
2. The system generates a secure password reset token.
3. A password reset email is sent if the account exists.
4. The system returns a general success message.

### 5. Reset Password

1. The user opens the password reset link.
2. The user enters a new password.
3. The system validates the reset token.
4. The new password is hashed using bcrypt.
5. The password is updated in the database.
6. The reset token is cleared so it cannot be reused.

---

## How to Set Up the Project

### Requirements

- Node.js
- MySQL
- MySQL Workbench
- VS Code
- Postman

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd professional-boilerplate
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Example:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=boilerplate_db

JWT_SECRET=your_jwt_secret

EMAIL_HOST=smtp.ethereal.email
EMAIL_PORT=587
EMAIL_USER=your_ethereal_username
EMAIL_PASS=your_ethereal_password
EMAIL_FROM=your_verified_sender@example.com
```

Use your actual database credentials and Ethereal account credentials.

**Important:** Never upload your `.env` file or secret keys to GitHub.

### 5. Create the Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE boilerplate_db;
```

### 6. Run Database Migrations

```bash
npm run migration:run
```

### 7. Start the Development Server

```bash
npm run dev
```

The API should run at:

```text
http://localhost:3000
```

---

## How to Test Emails Using Ethereal

Ethereal is a fake email service used for testing. It allows developers to check email messages without sending actual emails to real users.

### Steps:

1. Visit https://ethereal.email/
2. Create a test email account.
3. Copy the SMTP username and password.
4. Add the credentials to your `.env` file.
5. Make sure Nodemailer is configured to use the Ethereal SMTP settings.
6. Start your API server.
7. Register a new user or request a password reset.
8. Check your terminal for the email preview URL generated by Ethereal.
9. Open the preview URL in your browser.
10. View the verification or password reset email.

**Note:** Ethereal emails are for testing only. They are not delivered to the recipient's real inbox.

---

## API Endpoints

Base URL:

```text
http://localhost:3000
```

### 1. General Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check if the API is running |

### 2. Authentication Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login to an account | Public |
| GET | `/api/auth/verify-email?token=TOKEN` | Verify email address | Public |
| POST | `/api/auth/forgot-password` | Request password reset | Public |
| POST | `/api/auth/reset-password` | Reset account password | Public |

### 3. User Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/users` | Get all users | Protected |
| GET | `/api/users/:id` | Get user by ID | Protected |
| POST | `/api/users` | Create a user | Protected |
| PUT | `/api/users/:id` | Update user information | Protected |
| DELETE | `/api/users/:id` | Delete a user | Protected |

### 4. Task Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/users/:userId/tasks` | Get tasks belonging to a user | Protected |
| POST | `/api/users/:userId/tasks` | Create a task for a user | Protected |
| DELETE | `/api/tasks/:id` | Delete a task | Protected |

*Note: The endpoint paths above follow the project's documented route structure. Check your actual route files and controller implementations before submission, especially for authentication, verification, and password reset routes.*

---

## API Request Examples

### 1. Register a User

**POST** `/api/auth/register`

Request Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123!"
}
```

Expected Result:

The account is created, and an email verification message is sent.

### 2. Login

**POST** `/api/auth/login`

Request Body:

```json
{
  "email": "john@example.com",
  "password": "Password123!"
}
```

Expected Result:

If the credentials are correct and the email is verified, the system returns an authentication token.

Example response:

```json
{
  "message": "Login successful",
  "token": "YOUR_JWT_TOKEN"
}
```

### 3. Verify Email

**GET** `/api/auth/verify-email?token=YOUR_VERIFICATION_TOKEN`

Expected Result:

The system checks the token and activates the user's email verification status.

### 4. Forgot Password

**POST** `/api/auth/forgot-password`

Request Body:

```json
{
  "email": "john@example.com"
}
```

Expected Result:

```json
{
  "message": "If an account exists with that email, a password reset link has been sent."
}
```

### 5. Reset Password

**POST** `/api/auth/reset-password`

Request Body:

```json
{
  "token": "YOUR_RESET_TOKEN",
  "password": "NewPassword123!"
}
```

Expected Result:

The password is updated successfully if the reset token is valid and has not expired.

### 6. Access a Protected Endpoint

Example:

**GET** `/api/users`

Request Header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

Expected Result:

The system checks the JWT before allowing access to the protected resource.

---

## Security Features Implemented

The project includes the following security features:

1. **Password Hashing** – Passwords are hashed using bcrypt instead of being stored as plain text.
2. **JWT Authentication** – Uses JSON Web Tokens to authenticate users.
3. **Email Verification** – Users must verify their email addresses before logging in.
4. **Secure Token Generation** – Uses `crypto.randomBytes(32)` to generate unpredictable verification and password reset tokens.
5. **Token Expiration** – Verification and password reset tokens expire after a limited time.
6. **One-Time Tokens** – Tokens are cleared after successful use to prevent reuse.
7. **Forgot Password Protection** – Returns a general success message to prevent email enumeration.
8. **Input Validation** – Uses Joi to validate incoming requests.
9. **Protected Routes** – JWT middleware prevents unauthorized access.
10. **Password Reset Security** – New passwords are hashed before being saved.
11. **Environment Variables** – Sensitive credentials are stored in `.env` instead of being written directly in the source code.

---

# Reflection Questions and Answers

### 1. Why is email verification important for security? What problems does it prevent?

Email verification is important because it confirms that the user owns the email address they used during registration. It prevents people from registering using fake or someone else's email address. It also helps reduce fake accounts and makes password recovery safer because the system has a verified email address to contact.

### 2. Explain the "always return success" pattern in forgot password. Why is it a security best practice?

The always return success pattern means the system gives the same response whether an email address exists or not.

For example, the system returns: "If an account exists with that email, a password reset link has been sent."

This is a security best practice because attackers cannot easily discover which email addresses are registered in the system. It helps prevent email enumeration and protects user privacy.

### 3. What's the difference between a verification token and a reset token? Why do they have different expiration times?

A verification token is used to confirm that a user owns their email address. A reset token is used to allow a user to change their forgotten password.

They have different expiration times because they have different purposes. A verification token can have a longer expiration time, such as 24 hours, because users may not check their email immediately. A password reset token should have a shorter expiration time, such as 15–30 minutes, because it gives access to changing an account password.

### 4. Why do we use crypto.randomBytes(32) instead of Math.random() or Date.now() for token generation?

We use `crypto.randomBytes(32)` because it generates secure and unpredictable random values. It is designed for security purposes.

`Math.random()` is not secure because its output can sometimes be predicted. `Date.now()` is also not secure because it is based on the current time, which can be guessed.

Using `crypto.randomBytes(32)` makes it much harder for attackers to guess verification and password reset tokens.

### 5. What happens if a user never verifies their email? How does your system handle this?

If a user never verifies their email, their account remains unverified. The system does not allow them to log in until they complete email verification.

The user should be able to request another verification email if the original token expires. This helps users complete the registration process without creating another account.

### 6. Explain why tokens are cleared after use. What security risk does this prevent?

Tokens are cleared after successful verification or password reset because they should only be used once.

If tokens are not cleared, someone who gets access to an old token might use it again. Clearing the token prevents token reuse and reduces the risk of unauthorized access.

### 7. What is email enumeration and how does your implementation prevent it?

Email enumeration happens when an attacker tries to discover which email addresses have accounts in a system.

For example, an attacker submits different email addresses to the forgot password page and checks which ones receive different responses.

Our implementation prevents this by returning the same success message whether the email exists or not. This makes it harder for attackers to identify registered users.

### 8. If you had to implement two-factor authentication (2FA) on top of this system, how would you approach it?

I would implement 2FA by adding another verification step after the user enters their correct email and password.

The system could generate a one-time code using an authenticator application or send a code through email. The user must enter the correct code before receiving access to the system.

This adds another layer of security because knowing the password alone would not be enough to access the account.

### 9. What are the trade-offs between using Ethereal (test service) vs. SendGrid (production service)?

Ethereal is useful for development and testing because it allows developers to preview emails without sending them to real users. It is easy to use and does not require a production email service.

However, Ethereal is not designed for real email delivery.

SendGrid is designed for production. It can send actual emails to users and provides features such as email delivery tracking, analytics, and email management.

The disadvantage is that SendGrid requires additional configuration and may have costs depending on usage.

In short, Ethereal is good for testing, while SendGrid is better for real applications.

### 10. How would you handle a situation where a user's email provider marks your emails as spam?

First, I would check the email configuration and make sure the messages are properly formatted.

I would also configure SPF, DKIM, and DMARC records to help prove that the emails are coming from a trusted sender.

I would avoid sending too many emails in a short period and use clear subject lines and proper email content.

I would also monitor email delivery reports and ask users to check their spam folder. These steps can help improve email delivery and reduce the chance of messages being marked as spam.

---

## Conclusion

This project helped me understand how to build a more secure REST API using Node.js, TypeScript, Express.js, and MySQL.

I learned how to implement user authentication, JWT protection, email verification, and password reset functionality.

I also learned the importance of secure token generation, password hashing, input validation, and protecting user information.

Overall, this project improved my understanding of backend development and how real-world applications protect user accounts.

---

**Developer:** Student Developer

**Project:** Professional API Boilerplate

**Backend:** Node.js, TypeScript, Express.js, MySQL, and TypeORM