# 🎙️ Salvii AI – Voice-Enabled AI Assistant

> A production-inspired full-stack AI assistant that enables users to interact through voice using OpenAI Whisper for speech recognition and GPT for intelligent conversational responses.

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT-black)
![Whisper](https://img.shields.io/badge/OpenAI-Whisper-purple)
![MySQL](https://img.shields.io/badge/MySQL-8-blue)
![License](https://img.shields.io/badge/License-MIT-green)

---

# 📌 Overview

Salvii AI is a full-stack voice-enabled AI assistant that allows users to communicate naturally through speech. The application records voice input, converts speech into text using **OpenAI Whisper**, processes the query using **OpenAI GPT**, and returns intelligent conversational responses through a modern React interface.

The project demonstrates end-to-end AI integration, including speech recognition, prompt engineering, backend API orchestration, conversation management, caching, REST API development, and responsive frontend design.

---

# ✨ Features

- 🎤 Voice-to-Text using OpenAI Whisper
- 🤖 GPT-powered conversational AI
- 💬 Interactive AI chatbot
- 🔊 Voice input support
- 📜 Conversation history
- ⚡ Optimized REST API communication
- 🔐 Secure backend architecture
- 🗄️ MySQL database integration
- 📱 Responsive React interface
- 🚀 Cloud deployment ready
- 📈 Backend request optimization
- 🌐 Cross-platform support

---

# 🏗️ System Architecture

```text
                    ┌────────────────────────┐
                    │         User           │
                    └────────────┬───────────┘
                                 │
                        Voice / Text Input
                                 │
                                 ▼
                   ┌────────────────────────┐
                   │     React Frontend     │
                   └────────────┬───────────┘
                                │
                         REST API Request
                                │
                                ▼
               ┌────────────────────────────────┐
               │      Spring Boot Backend        │
               │      REST API Layer             │
               └──────────────┬─────────────────┘
                              │
              ┌───────────────┴────────────────┐
              │                                │
              ▼                                ▼
     OpenAI Whisper API               OpenAI GPT API
 (Speech → Text Conversion)      (LLM Response Generation)
              │                                │
              └───────────────┬────────────────┘
                              ▼
                     Process AI Response
                              │
                              ▼
                     MySQL Database
               (Conversation History)
                              │
                              ▼
                     Return Response
                              │
                              ▼
                         React Frontend
                              │
                              ▼
                             User
```

---

# 🔄 Application Workflow

1. User records a voice message.
2. React uploads the audio file to the Spring Boot backend.
3. Backend sends the audio to the OpenAI Whisper API.
4. Whisper converts speech into text.
5. Backend forwards the transcribed text to OpenAI GPT.
6. GPT generates an intelligent response.
7. Conversation is stored in MySQL.
8. Backend returns the response to React.
9. React displays the AI response instantly.

---

# 🛠 Tech Stack

## Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Axios

## Backend

- Java 17
- Spring Boot
- Spring MVC
- REST APIs
- Maven

## AI Services

- OpenAI Whisper API
- OpenAI GPT API
- Prompt Engineering

## Database

- MySQL

## Tools

- Git
- GitHub
- IntelliJ IDEA
- VS Code
- Postman

---

# 📂 Project Structure

```
SalviiAI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   │
│   └── package.json
│
├── backend/
│   ├── controller/
│   ├── service/
│   ├── repository/
│   ├── model/
│   ├── config/
│   ├── util/
│   ├── resources/
│   │   └── application.properties
│   │
│   └── pom.xml
│
├── database/
│   └── schema.sql
│
├── screenshots/
│
├── README.md
│
└── LICENSE
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/SalviiAI.git

cd SalviiAI
```

---

## 2. Backend Setup

```bash
cd backend

mvn clean install

mvn spring-boot:run
```

Runs on

```
http://localhost:8080
```

---

## 3. Frontend Setup

```bash
cd frontend

npm install

npm start
```

Runs on

```
http://localhost:3000
```

---

## 4. Configure MySQL

Create Database

```sql
CREATE DATABASE salvii_ai;
```

Update

```
application.properties
```

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/salvii_ai

spring.datasource.username=root

spring.datasource.password=yourpassword
```

---

## 5. Configure API Keys

```properties
OPENAI_API_KEY=YOUR_OPENAI_API_KEY

WHISPER_API_KEY=YOUR_WHISPER_API_KEY
```

---

# 🚀 Running the Project

Backend

```bash
mvn spring-boot:run
```

Frontend

```bash
npm start
```

Visit

```
http://localhost:3000
```

---

# 📸 Screenshots

## Home Screen

(Add Screenshot)

---

## Voice Recording

(Add Screenshot)

---

## AI Conversation

(Add Screenshot)

---

## Chat History

(Add Screenshot)

---

# 📊 Key Highlights

✔ Full-stack AI application

✔ Voice-based interaction

✔ OpenAI Whisper Integration

✔ OpenAI GPT Integration

✔ RESTful Backend

✔ Responsive React UI

✔ MySQL Persistence

✔ Cloud Deployment Ready

✔ Modular Architecture

✔ Performance Optimized

---

# ⚡ Challenges Faced

- Managing latency caused by multiple AI service calls.
- Synchronizing speech transcription with GPT response generation.
- Designing reusable REST APIs.
- Handling asynchronous requests efficiently.
- Optimizing backend response time through request caching.
- Maintaining a smooth user experience despite network latency.

---

# 📈 Performance Improvements

- Implemented backend request caching.
- Reduced unnecessary API calls.
- Optimized REST endpoints.
- Improved frontend rendering.
- Reduced overall response latency.
- Enhanced application scalability.

---

# 📚 What I Learned

- Integrating multiple AI APIs.
- Prompt Engineering.
- OpenAI Whisper Speech Recognition.
- REST API Design.
- Spring Boot Architecture.
- React State Management.
- Backend Performance Optimization.
- Error Handling.
- API Security.
- Full-stack AI application development.

---

# 🚀 Future Enhancements

- Retrieval-Augmented Generation (RAG)
- Pinecone / ChromaDB Vector Database
- Conversation Memory
- Streaming GPT Responses
- Streaming Whisper Transcription
- Multi-language Voice Support
- User Authentication (JWT)
- Role-Based Access Control
- Docker Deployment
- Kubernetes Deployment
- AI Evaluation Pipeline
- Analytics Dashboard
- Semantic Search
- Fine-Tuned Models

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push your branch
5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

## B. Nihanth

Software Engineer | Full Stack Developer | AI Enthusiast

📧 Email:
nihanth1006@gmail.com

🔗 LinkedIn:
https://linkedin.com/in/your-linkedin

💻 GitHub:
https://github.com/yourusername

🌐 Portfolio:
https://yourportfolio.com

---

# ⭐ If you found this project useful, please give it a Star!
