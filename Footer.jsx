import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
    
        <div className="space-y-4">
          <h2 className="text-2xl font-black text-white tracking-wider">
            STORE<span className="text-blue-500">.</span>
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Bringing you the finest and trendiest fashion collection right to your doorstep. Premium quality guaranteed.
          </p>
        </div>

      
        <div>
          <h3 className="text-white font-bold text-lg mb-4 tracking-wide">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a href="/" className="hover:text-blue-400 transition-colors duration-200">Home</a>
            </li>
            <li>
              <a href="/about" className="hover:text-blue-400 transition-colors duration-200">About Us</a>
            </li>
            <li>
              <a href="/cart" className="hover:text-blue-400 transition-colors duration-200">Shopping Cart</a>
            </li>
          </ul>
        </div>

     
        <div>
          <h3 className="text-white font-bold text-lg mb-4 tracking-wide">Contact Us</h3>
          <ul className="space-y-2.5 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              📍 <span>Lahore, Pakistan</span>
            </li>
            <li className="flex items-center gap-2">
              📞 <span>+92 307 7697853</span>
            </li>
            <li className="flex items-center gap-2">
              ✉️ <span className="hover:text-blue-400 cursor-pointer">info@yourstore.com</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter / Social */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-lg tracking-wide">Follow Us</h3>
          <p className="text-sm text-gray-400">Stay updated with our latest arrivals and discounts.</p>
          
    
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-blue-400 transition-transform hover:-translate-y-1">🌐</a>
            <a href="#" className="hover:text-blue-400 transition-transform hover:-translate-y-1">📸</a>
            <a href="#" className="hover:text-blue-400 transition-transform hover:-translate-y-1">📘</a>
          </div>
        </div>

      </div>

 
      <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© {new Date().getFullYear()} YourStore. All rights reserved.</p>
        <div className="flex gap-4">
          <span>💵 Cash on Delivery</span>
          <span>💳 EasyPaisa / JazzCash</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer