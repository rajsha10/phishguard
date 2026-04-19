# 🛡️ PhishGuard AI

### Real-Time Phishing Detection using AI + Cybersecurity

---

## 🚀 Overview

PhishGuard AI is a real-time phishing detection system that protects users from malicious links, scam messages, and fraudulent websites. It combines **rule-based cybersecurity techniques** with **AI-powered reasoning** to identify and explain phishing threats instantly.

With a simple web interface and a mock browser extension, PhishGuard ensures users stay safe while browsing or interacting online.

---

## 🎯 Problem Statement

Phishing attacks are one of the most common cybersecurity threats today.

* Users receive scam emails, SMS, and fake links daily
* Traditional systems fail to explain *why* something is dangerous
* Lack of awareness leads to financial and data loss

👉 Users need a **real-time, explainable, and accessible security layer**

---

## 💡 Solution

PhishGuard AI analyzes user input (URLs, messages, emails) and:

* Detects phishing patterns using rule-based logic
* Uses AI to understand intent and context
* Provides a **risk score + explanation**
* Alerts users instantly via a web interface

---

## 🧠 Key Features

### 🔍 AI + Rule-Based Detection

* Keyword analysis (OTP, urgent, verify, password, bank, etc.)
* Suspicious URL detection (.xyz domains, hyphens in domains)
* Urgency tactics detection (immediately, !!!)
* AI reasoning using Google Gemini 2.0-flash-lite for contextual analysis

### ⚡ Real-Time Scanning

* Instant analysis of links and messages
* Client-side input with server-side processing
* Caching for repeated queries to improve performance

### 🧾 Explainable Results

* Risk Score (LOW / MEDIUM / HIGH)
* Detailed reasons from both rule-based and AI analysis
* Confidence scores and breakdown

### 🔌 Extension Mock

* Simulated browser extension UI
* Visual risk indicators with color-coded badges
* Animated threat score bars

### 🛠️ Additional Features

* Responsive design for mobile and desktop
* Dark theme with animated background
* CORS-enabled API for potential integrations
* Rate limiting and retry logic for AI API calls
* Error handling with fallback results

---

## 🏗️ Tech Stack

**Frontend:**

* Next.js 16.2.4 (React framework)
* React 19.2.4
* TypeScript 5
* Tailwind CSS v4
* Custom CSS animations and gradients

**Backend:**

* Next.js API Routes (Node.js)
* Google Generative AI (Gemini 2.0-flash-lite)

**Development Tools:**

* ESLint for code quality
* PostCSS for styling
* Bun as package manager

**Deployment:**

* Ready for Vercel, Netlify, or any Node.js hosting

---

## ⚙️ How It Works

1. User inputs a message or URL in the web app
2. Rule-based engine checks for suspicious patterns (keywords, domains, urgency)
3. AI model (Gemini) analyzes the context for phishing intent
4. Scores are combined: max of rule-based and AI confidence
5. Results are displayed with risk level, score, and detailed reasons
6. Caching prevents redundant API calls for the same input

---

## 🧪 Example

**Input:**

```
Your account is locked! Click now: http://secure-bank.xyz
```

**Output:**

* 🚨 Risk: HIGH
* Score: 85%
* Rule-based reasons:
  * Contains suspicious keyword: "urgent"
  * Suspicious domain: http://secure-bank.xyz
  * Uses urgency tactics
* AI reasons:
  * Appears to be a phishing attempt
  * Urgency language detected
  * Unrecognized sender structure

---

## 🎬 Demo

👉 Web App: [http://localhost:3000](http://localhost:3000) (after running locally)
👉 Demo Video: *(Add video link if available)*

---

## 📦 Installation

### Prerequisites

* Node.js 18+
* Bun (recommended) or npm/yarn

### 1. Clone the repo

```
git clone https://github.com/your-username/phishguard-ai.git
cd phishguard-ai
```

### 2. Install dependencies

```
bun install
# or
npm install
```

### 3. Add environment variables

Create a `.env.local` file:

```
GEMINI_API_KEY=your_google_gemini_api_key_here
```

Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey).

### 4. Run the app

```
bun run dev
# or
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## 🔌 Browser Extension (Mock)

The project includes a mock browser extension component for demonstration. For a real extension:

1. Create a Chrome Extension project
2. Use Manifest V3
3. Integrate with the PhishGuard API
4. Add content scripts for webpage scanning

---

## 🌍 Impact

* Protects users from phishing attacks with explainable AI
* Increases cybersecurity awareness
* Builds a safer digital ecosystem
* Demonstrates the power of combining traditional security with modern AI

---

## 🚧 Future Improvements & Scalability

### Scalability Features

* **In-memory caching**: Reduces API calls for repeated inputs
* **Fast AI model**: Gemini 2.0-flash-lite for low latency
* **Modular architecture**: Easy to add new detection rules or AI models
* **Stateless API**: Can be deployed across multiple instances
* **Rate limiting**: Built-in retry logic for API limits

### Future Enhancements

* **Database integration**: Store threat intelligence and user reports
* **Real browser extension**: Chrome/Firefox extension with webpage scanning
* **Email integration**: Scan inbox for phishing emails
* **Multi-language support**: Detect phishing in multiple languages
* **URL reputation database**: Check against known malicious domains
* **Mobile app**: Native iOS/Android apps
* **Team collaboration**: Share analysis results
* **Advanced AI models**: Integrate multiple LLMs for better accuracy
* **Real-time monitoring**: Dashboard for security admins

### Production Readiness

* Add Redis for distributed caching
* Implement user authentication and API keys
* Add logging and monitoring (e.g., Sentry)
* Database for persistent storage (PostgreSQL/MongoDB)
* Containerization with Docker
* CI/CD pipelines

---

## 👥 Team

* Developer: [Your Name]
* Built for **HackOWASP 8.0**
* Track: CyberSecurity

---

## 📜 License

MIT License

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

## 📞 Contact

For questions or collaborations, reach out at [your-email@example.com]

---
