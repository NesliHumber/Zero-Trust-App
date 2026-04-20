# 🔐 Zero-Trust Real-Time Collaboration Tool

## 📌 Project Overview

This project implements a **Zero-Trust Real-Time Collaboration Tool** using **Node.js, Secure WebSockets (WSS), and JWT (JSON Web Tokens)**.

The system follows the security principle:

> **“Never trust, always verify.”**

Every message sent by a client is verified on the server using a JWT token before being accepted and broadcast to other users.

---

## 🚀 Features

This app uses JWT authentication, WebSockets for real-time chat, a zero-trust model with per-message verification, 
supports multiple users, and ensures security with HTTPS, WSS, and bcrypt password hashing.

* 🔐 JWT-based authentication (stateless) (JSON Web Token–based authentication)
* ⚡ Real-time communication using WebSockets
* 🛡️ Zero-Trust security model (per-message verification)
* 👥 Multi-user support (concurrent connections)
* ❌ Invalid token detection and rejection
* 💬 Live chat interface (HTML + CSS + JavaScript)
* 🔒 HTTPS + WSS secure communication
* 🔑 Password hashing using bcrypt

---

## 🔐 Security Architecture

### 🔐 Transport Security

* HTTPS (SSL/TLS) encrypts all client-server communication
* Secure WebSockets (`wss://`) instead of `ws://`
* Protects sensitive data such as JWT tokens and messages

### 🔐 Authentication Security

* Passwords are hashed using **bcrypt**
* No plaintext password storage
* Secure credential verification on login

### 🔐 Zero-Trust Model

* JWT token included with every message
* Server verifies every message independently
* Invalid or tampered tokens are rejected

---

## 🏗️ Architecture

### **Client (Frontend)**

* HTML, CSS, JavaScript
* Sends login request via **HTTPS**
* Communicates with server via **WSS (secure WebSocket)**

### **Server (Backend)**

* Express (HTTPS server)
* WebSocket server (`ws`)
* JWT authentication service

---

## 🔄 Authentication Flow

1. User logs in via **HTTPS (`POST /login`)**
2. Server verifies credentials using bcrypt
3. Server generates a JWT token
4. Client connects via **WSS (`wss://`)**
5. Each message includes JWT token
6. Server verifies token **for every message**

---

## 🧰 Technology Stack

* **Node.js**
* **Express.js**
* **WebSocket (`ws`)**
* **jsonwebtoken**
* **bcrypt**
* **dotenv**
* **HTML / CSS / JavaScript**

---

## 📁 Project Structure

```plaintext
zero-trust-app/
│
├── client/
│   ├── index.html
│   └── styles.css
│
├── server/
│   ├── server.js
│   ├── wsHandler.js
│   ├── jwtService.js
│   ├── .env
│   ├── key.pem
│   └── cert.pem
│
├── package.json
└── node_modules/
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/NesliHumber/Zero-Trust-App.git
cd zero-trust-app
```

---

### 2️⃣ Install Dependencies

```bash
npm install
npm install bcrypt
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file inside the `/server` folder:

```env
SECRET_KEY=my_super_secret_key_123
PORT=3000
```

---

### 4️⃣ Generate SSL Certificates (HTTPS)

Inside the `/server` folder:

```bash
openssl req -nodes -new -x509 -keyout key.pem -out cert.pem -days 365
```

---

### 5️⃣ Run the Server

```bash
node server/server.js
```

Expected output:

```plaintext
🔐 HTTPS Server running on https://localhost:3000
```

---

### 6️⃣ Open the Application

```plaintext
https://localhost:3000/login
```

⚠️ Your browser may show a security warning (self-signed certificate).
Click **Advanced → Proceed**.

---

## 🔑 Test Login Credentials

```plaintext
username: alice   | password: 1234
username: bob     | password: 1234
username: charlie | password: 1234
```

---

## 🧪 Testing Zero-Trust Security

### ✅ Valid Message

1. Login normally
2. Send a message

✔ Message is accepted and broadcast

---

### ❌ Invalid Token Test

Open browser DevTools → Console and run:

```js
socket.send(JSON.stringify({
  token: "fake123",
  message: "hacked message"
}));
```

### Expected Result (Server Console)

```plaintext
🔐 Verifying JWT...
❌ JWT INVALID → Message rejected
```

👉 This proves:

* Every message is verified
* Invalid users cannot send messages

---

## 🧠 Key Concepts Demonstrated

* WebSocket vs HTTPS
* Stateless authentication (JWT)
* Event-driven programming (Node.js)
* Zero-Trust security architecture
* Real-time concurrency handling
* Data encapsulation (JSON over WSS over TCP)

---

## ⚠️ Known Limitations

* No database (users are hardcoded)
* Self-signed SSL certificate (development only)

---

## 🚀 Future Improvements

* Use production SSL certificates (e.g., Let’s Encrypt)
* Store users in a database
* Add user registration system
* Implement refresh tokens
* Improve UI/UX

---

## 📚 Academic Relevance (CPAN226)

This project demonstrates:

* Understanding of network protocols (TCP/WebSocket)
* Socket programming and real-time systems
* Secure authentication (JWT + bcrypt)
* Transport security (HTTPS / TLS)
* Alignment with modern industry standards (Zero-Trust architecture)

---

## 👤 Author

Neslihan Ustaoglu (n01734911)
Course: CPAN226 – Network Programming
Semester: Winter 2026

---

## 📄 License

This project is for educational purposes.