import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router' // Ya jo bhi version aap use kar rahe hain
import App from './App.jsx'
import './index.css'
import { CartProvider } from './CartContext' // <-- 1. Context ko import kiya

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* 2. Poori App ko CartProvider ke andar wrap kar diya */}
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
)