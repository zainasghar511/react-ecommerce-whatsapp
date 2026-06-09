import React, { useState, useContext } from 'react' // <-- 1. useContext add kiya
import { allproducts } from './productsData'
import { CartContext } from './CartContext' // <-- Context import kiya
import { Link } from 'react-router'

const All = () => {
  const categories = ["All", "Jeans", "Shirts", "Shoes", "Watches", "Jackets", "Shorts", "Glasses"]
  const [activeCategory, setActiveCategory] = useState("All")

  const { setCartCount } = useContext(CartContext) 

  const filter = activeCategory === "All"
    ? allproducts
    : allproducts.filter(product => product.category === activeCategory)

  return (
    
    <div className="w-full bg-gray-50 py-10 px-4 min-h-screen">
        
      
      {/* --- 1. CATEGORY BUTTONS CONTAINER --- */}
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12">
        {categories.map((catItem, index) => { // <-- Iska naam catItem kar diya taaki conflict na ho
          const isActive = catItem === activeCategory
          return (
            <div key={index}>
              <button 
                onClick={() => setActiveCategory(catItem)}
                className={`px-6 py-2.5 font-semibold text-sm sm:text-base rounded-full border shadow-sm 
                    transition-all duration-200 cursor-pointer 
                    active:scale-95
                  ${isActive 
                    ? 'bg-blue-900 text-white border-blue-900 scale-105 shadow-md' 
                    : 'bg-white text-gray-700 border-gray-200 hover:bg-blue-900 hover:text-white hover:border-blue-900 hover:scale-105' 
                  }`}
              >
                {catItem}
              </button>
            </div>
          )
        })}
      </div>

      {/* --- 2. PRODUCTS GRID --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2">
        {filter.map((product) => {
          return (
            <div 
              className="group relative rounded-2xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden m-1"  
              key={product.id}
            >
              {/* Image Box */}
              <div className="w-full h-64 overflow-hidden p-3 bg-gray-50 rounded-t-2xl">
                <img 
                  className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-300 rounded-xl" 
                  src={product.image} 
                  alt={product.title} 
                />
              </div>

              {/* Text Info Content */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <h2 className="text-gray-800 font-bold text-lg leading-tight line-clamp-1 mb-1 group-hover:text-blue-950 transition-colors">
                    {product.title}
                  </h2>
                  <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-3">
                    {product.category}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <p className="text-xl font-extrabold text-blue-900 transition-all duration-200 group-hover:scale-105 origin-left">
                    Rs. {product.price}
                  </p>
                </div>
              </div>

          
              <div className="w-full px-4 pb-4 flex justify-center items-center">
           
                <button 
                  onClick={() => setCartCount(prev => [...prev ,product])} 
                  className="w-full py-2.5 bg-blue-950 text-white font-bold text-sm rounded-xl shadow-sm transition-all duration-200 hover:bg-blue-900 transform active:scale-95 cursor-pointer hover:shadow-md"
                >
                  Add to Cart
                </button>
              </div>

            </div>
          )
        })}
      </div>

    </div>
  )
}

export default All