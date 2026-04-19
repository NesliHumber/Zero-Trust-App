# 🔐 Zero-Trust Real-Time Collaboration Tool

## 📌 Project Overview

This project is implemented as a **Zero-Trust Real-Time Collaboration Tool** using **Node.js, WebSockets, and JWT (JSON Web Tokens)**.

The system follows the security principle:

> **“Never trust, always verify.”**

Every message sent by a client is verified on the server using a JWT token before being accepted and broadcast to other users.

---

## 🚀 Features

* 🔐 JWT-based authentication (stateless)
* ⚡ Real-time communication using WebSockets
* 🛡️ Zero-Trust security model (per-message verification)
* 👥 Multi-user support (concurrent connections)
* ❌ Invalid token detection and rejection
* 💬 Live chat interface (HTML + CSS + JavaScript)

---

## 🏗️ Architecture

* **Client (Frontend)**

  * HTML, CSS, JavaScript
  * Sends login request via HTTP
  * Communicates with server via WebSocket

* **Server (Backend)**

  * Express (HTTP server)
  * WebSocket server (`ws`)
  * JWT authentication service

* **Authentication Flow**

  1. User logs in via HTTP (`/login`)
  2. Server generates JWT token
  3. Client connects via WebSocket
  4. Each message includes JWT token
  5. Server verifies token **for every message**

---

## 🧰 Technology Stack

* **Node.js**
* **Express.js**
* **WebSocket (`ws`)**
* **jsonwebtoken**
* **dotenv**
* **HTML / CSS / JavaScript**

---

## 📁 Project Structure

```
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
│   └── .env
│
├── package.json
└── node_modules/
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```
git clone https://github.com/NesliHumber/Zero-Trust-App.git
cd zero-trust-app
```

---

### 2️⃣ Install Dependencies

```
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file inside the `/server` folder:

```
SECRET_KEY=my_super_secret_key_123
PORT=3000
```

---

### 4️⃣ Run the Server

```
node server/server.js
```

You should see:

```
Server running on port 3000
```

---

### 5️⃣ Open the Application

Open your browser and go to:

```
http://localhost:3000/login
```

---

## 🔑 Test Login Credentials

Use any of the following:

```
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

### ❌ Invalid Token Test (Important)

Open browser DevTools → Console and run:

```
socket.send(JSON.stringify({
  token: "fake123",
  message: "hacked message"
}));
```

### Expected Result (Server Console):

```
🔐 Verifying JWT...
❌ JWT INVALID → Message rejected
```

👉 This proves:

* Every message is verified
* Invalid users cannot send messages

---

## 🧠 Key Concepts Demonstrated

* WebSocket vs HTTP
* Stateless authentication (JWT)
* Event-driven programming (Node.js)
* Zero-Trust security model
* Real-time concurrency handling
* Data encapsulation (JSON over WebSocket)

---

## ⚠️ Known Limitations

* No database (users are hardcoded)
* No password hashing (plaintext for demo)
* No HTTPS (development environment only)

---

## 🚀 Future Improvements

* Add HTTPS (SSL/TLS)
* Store users in database
* Hash passwords (bcrypt)
* Add user presence (online/offline)
* Improve UI/UX

---

## 📚 Academic Relevance (CPAN226)

This project demonstrates:

* Understanding of network protocols (TCP/WebSocket)
* Socket programming and real-time systems
* Secure authentication mechanisms (JWT)
* Alignment with modern industry standards (Zero-Trust)

---

## 👤 Author

Neslihan Ustaoglu n01734911
Course: CPAN226 – Network Programming
Semester: Winter 2026

---

## 📄 License

This project is for educational purposes.
