# react-ecommerce-whatsapp
A modern React.js & Tailwind CSS e-commerce store featuring real-time cart management, state persistence via LocalStorage, and a serverless checkout system integrated with WhatsApp API
# 🛒 Modern React E-Commerce Store with WhatsApp Checkout

A fully responsive, high-performance e-commerce frontend application built using **React.js**, **Tailwind CSS**, and **Vite**. This project features production-grade global state management, dynamic cart operations, local persistence, and a serverless checkout flow via WhatsApp.

🔗 **Live Demo:** [darling-malabi-9f204f.netlify.app](https://darling-malabi-9f204f.netlify.app/)

---

## 🚀 Key Engineering Highlights & Features

* 🌐 **Global State Management:** Implemented **React Context API** to manage global cart state efficiently, completely eliminating prop-drilling across the product catalog and cart components.
* ⚡ **Dynamic Cart Logic:** Leveraged advanced JavaScript array methods (`.map()`, `.filter()`, `.reduce()`) to power real-time updates for product increments, decrements, subtotal calculations, and item tracking.
* 📲 **Interactive Checkout Modal (Popup):** Developed a dynamic conditional rendering flow (`isOpen && (...)`) that opens a styled delivery form directly on the page without unnecessary routing.
* 📨 **Instant WhatsApp Checkout Pipeline:** Integrated a serverless communication layer using WhatsApp’s Click-to-Chat API. The application loops through cart items, structures a clean digital receipt, handles URL encoding (`%0A` for multi-line formatting), and hands off the data natively.
* 💾 **Persistent Session Data:** Solved the common React state reset issue on page refresh (**F5**) by synchronizing state with browser **LocalStorage** via synchronization hooks.
* 📦 **SPA Production Deployment:** Bundled using Vite for optimized speeds and deployed on **Netlify**, incorporating specific custom headers (`_redirects`) to circumvent single-page application (SPA) routing 404 errors.

---

## 🛠️ Tech Stack & Architecture

* **Frontend Library:** React.js (Functional Components, Hooks)
* **Styling Engine:** Tailwind CSS (Utility-first, fully responsive grid & flexbox structures)
* **Build Tool / Bundler:** Vite (Ultra-fast Hot Module Replacement)
* **State Control:** React Context API (`useContext`, `useState`, `useEffect`)
* **Data Fetching:** REST API integration for dynamic product feeds

---

## 💻 Installation & Local Setup

Follow these simple steps to spin up the project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
   cd your-repo-name