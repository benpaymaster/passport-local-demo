# passport-local-demo


# Passport.js Local Authentication Demo

> A robust, clean, and minimal boilerplate implementation of traditional username and password authentication using **Node.js**, **Express**, and **Passport.js**.

---

## 🚀 Features

* **User Authentication**: Leverages `passport-local` strategy for handling credentials.
* **Persistent Sessions**: Implements `express-session` alongside `passport.session()` to maintain user login states seamlessly across requests.
* **Modular Setup**: Clean architecture separating core application configuration from route definitions.

---

## 📁 Project Structure

```text
passport-local-demo/
├── node_modules/
├── .gitignore
├── package.json
├── package-lock.json
└── app.js

```
[Node.js](https://nodejs.org/)

# 🛠️ Prerequisites & Installation
Make sure you have Node.js installed on your machine.

## Clone the repository:
```bash
git clone [https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git)
cd passport-local-demo
```

## Install dependencies:
```bash
npm install
```

## Run the application:
```bash
node app.js
```
- or for development with auto-restart if configured:
```bash
npm start
```

## Access the application:
Open your browser and navigate to [http://localhost:3000](http://localhost:3000).

# ⚙️ Configuration Details
This project sets up Passport.js configuration sequentially:
- **Importing Modules:** Pulling in `passport` and `passport-local`'s `Strategy` component.
- **Initialization:** Hooking `passport.initialize()` into Express middleware to bootstrap authentication.
- **Session Management:** Activating `passport.session()` to link sessions back to individual authenticated user objects.

# 📄 License
Distributed under the MIT License. See LICENSE for more information.
