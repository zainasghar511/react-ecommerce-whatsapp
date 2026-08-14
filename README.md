# 🚀 FlyRank AI Tool Runner

A modern, production-ready frontend application built as part of the FlyRank Frontend AI Engineering track. This application features interactive AI-driven tools, global state persistence, robust input validation, and optimized performance across all devices.

## 🔗 Live Production URL
* **Live Demo:** [https://flyrank-fe-tool-runner.vercel.app](https://flyrank-fe-tool-runner.vercel.app)

---

## 🚀 Key Engineering Highlights & Features

* 🌐 **Global State & Session Management:** Implemented React Context API and hooks (`useState`, `useEffect`, `useContext`) to manage application state smoothly with browser persistence.
* 🛡️ **Production Hygiene & Security:** Integrated strict input character caps and validation layers to protect API endpoints against abuse and prevent credit draining.
* ⚡ **Optimized Performance:** Configured proper serverless route parameters (`maxDuration`) for streaming handlers to prevent timeouts during long AI responses.
* 📱 **Cross-Browser Compatibility:** Thoroughly tested and optimized for Chrome, Firefox, Safari, and Mobile Safari using responsive Tailwind CSS layouts.
* 🛠️ **SPA Production Deployment:** Deployed on Vercel with clean routing, asset optimization, and environment variable security.

---

## 🛠️ Tech Stack & Architecture

* **Frontend Library:** React.js / Next.js (Functional Components, Custom Hooks)
* **Styling Engine:** Tailwind CSS (Utility-first, responsive layouts)
* **Build Tool:** Vite / Next.js Bundler
* **Deployment & Hosting:** Vercel (Production environment, serverless functions)

---

## 💻 Installation & Local Setup

Follow these simple steps to spin up the project locally on your machine:

### 1. Clone the repository
```bash
git clone [https://github.com/your-username/flyrank-fe-tool-runner.git](https://github.com/your-username/flyrank-fe-tool-runner.git)
cd flyrank-fe-tool-runner
