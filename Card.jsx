import React, { useContext, useState } from 'react'
import { CartContext } from './CartContext'

const Card = () => {
  const { cartCount, setCartCount } = useContext(CartContext)
  const [isOpen, setIsOpen] = useState(false);

  const [userData, setUserData] = useState({ name: '', phone: '', address: '', email: '' });


  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value
    });
  };


  const handleWhatsAppOrder = (e) => {
    e.preventDefault(); 

    let productDetailsText = "";
    

    cartCount.forEach((item, index) => {
      const qty = item.quantity || 1;
      productDetailsText += `${index + 1}. ${item.title} (Qty: ${qty}) - Rs. ${Number(item.price) * qty}%0A`;
    });

    // Poora structured message taiyar karna
    const message = `*🔥 New Order!*%0A%0A` +
      `*👤 Customer Details:*%0A` +
      `• Name: ${userData.name}%0A` +
      `• Phone: ${userData.phone}%0A` +
      `• Address: ${userData.address}%0A` +
      `• Email: ${userData.email}%0A%0A` +
      `*🛒 Ordered Products:*%0A` +
      `${productDetailsText}%0A` +
      `*💰 Total Bill:* Rs. ${totalPrice}%0A%0A` +
      `Conform your order!`;

    const whatsappNumber = "923077697853"; 
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    window.open(whatsappUrl, '_blank'); 
    setIsOpen(false); 
  };

  const handleIncrement = (indexToIncrement) => {
    setCartCount(prev =>
      prev.map((item, idx) =>
        idx === indexToIncrement
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      )
    )
  }

  const handleDecrement = (indexToDecrement) => {
    setCartCount(prev =>
      prev.map((item, idx) =>
        idx === indexToDecrement
          ? { ...item, quantity: (item.quantity || 1) - 1 }
          : item
      ).filter(item => (item.quantity ?? 1) > 0)
    )
  }

  const handleDelete = (indexToDelete) => {
    setCartCount(prev => prev.filter((_, idx) => idx !== indexToDelete))
  }

  const totalPrice = cartCount.reduce((total, item) => {
    const qty = item.quantity || 1
    return total + Number(item.price) * qty
  }, 0)

  const totalItems = cartCount.reduce((total, item) => total + (item.quantity || 1), 0)

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white min-h-screen relative">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center border-b pb-4">
        Your Cart Items (Your selected items)
      </h1>

      {cartCount.length === 0 ? (
        <div className="text-center text-gray-500 text-lg mt-10">
          Empty! 🛒 Go to store and add some products.
        </div>
      ) : (
        <div className="space-y-4">
          {cartCount.map((product, index) => {
            const currentQty = product.quantity || 1

            return (
              <div 
                key={index} 
                className="flex items-center justify-between border border-gray-200 rounded-xl p-4 shadow-sm bg-gray-50"
              >
                <div className="flex items-center gap-4">
                  <img 
                    className="w-16 h-16 object-cover rounded-lg border bg-white" 
                    src={product.image} 
                    alt={product.title} 
                  />
                  <div>
                    <h3 className="font-bold text-gray-800 text-base sm:text-lg line-clamp-1">
                      {product.title}
                    </h3>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      {product.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="flex items-center border border-gray-300 rounded-lg bg-white overflow-hidden shadow-sm">
                    <button 
                      onClick={() => handleDecrement(index)}
                      className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-base cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 font-semibold text-gray-800 text-sm">
                      {currentQty}
                    </span>
                    <button 
                      onClick={() => handleIncrement(index)}
                      className="px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-base cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right min-w-[70px]">
                    <p className="text-lg font-extrabold text-blue-900">
                      Rs. {Number(product.price) * currentQty}
                    </p>
                  </div>

                  <button 
                    onClick={() => handleDelete(index)}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                  >
                    🗑️
                  </button>
                </div>

              </div>
            )
          })}

          {/* --- Total Details & Checkout Section --- */}
          <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100 space-y-4">
            <div className="flex justify-between items-center border-b border-blue-200 pb-3">
              <span className="text-lg font-medium text-blue-900">
                Total Items: <strong className="text-blue-950">{totalItems}</strong>
              </span>
              <span className="text-xl font-extrabold text-blue-950">
                Total Price: Rs. {totalPrice}
              </span>
            </div>
            
            {/* Checkout Button */}
            <button 
              onClick={() => setIsOpen(true)}
              className="w-full py-3.5 bg-blue-950 text-white font-bold text-base rounded-xl shadow-md hover:bg-blue-900 transition-all active:scale-[0.99] cursor-pointer text-center"
            >
              Proceed to Checkout 
            </button>

            {/* --- MODERN POPUP MODAL OVERLAY --- */}
            {isOpen && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
                <div className="bg-white p-6 rounded-2xl shadow-2xl relative w-full max-w-md text-gray-800 border">
                  
                  {/* Close Cross Button */}
                  <button 
                    onClick={() => setIsOpen(false)} 
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 font-bold text-xl cursor-pointer"
                  >
                    ✕
                  </button>

                  <h2 className="text-2xl font-bold mb-1 text-blue-950 border-b pb-2">Delivery Information</h2>
                  <p className="text-xs text-gray-500 mb-4">Please fill details to send order summary via WhatsApp.</p>
                  
                  {/* Form */}
                  <form onSubmit={handleWhatsAppOrder} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase">Full Name</label>
                      <input 
                        type="text" name="name" required placeholder="Enter your name"
                        value={userData.name} onChange={handleChange}
                        className="w-full mt-1 p-2.5 border border-gray-300 rounded-lg text-black focus:outline-none focus:border-blue-950"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase">Phone Number</label>
                      <input 
                        type="tel" name="phone" required placeholder="e.g. 03077697853"
                        value={userData.phone} onChange={handleChange}
                        className="w-full mt-1 p-2.5 border border-gray-300 rounded-lg text-black focus:outline-none focus:border-blue-950"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase">Delivery Address</label>
                      <textarea 
                        name="address" required placeholder="Enter full shipping address" rows="2"
                        value={userData.address} onChange={handleChange}
                        className="w-full mt-1 p-2.5 border border-gray-300 rounded-lg text-black focus:outline-none focus:border-blue-950 resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase">Email Address</label>
                      <input 
                        type="email" name="email" required placeholder="name@example.com"
                        value={userData.email} onChange={handleChange}
                        className="w-full mt-1 p-2.5 border border-gray-300 rounded-lg text-black focus:outline-none focus:border-blue-950"
                      />
                    </div>
                    
                    {/* Submit Button */}
                    <button 
                      type="submit" 
                      className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl font-bold text-base shadow-md transition-all mt-2 cursor-pointer text-center"
                    >
                       Send Order to WhatsApp
                    </button>
                  </form>

                </div>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  )
}

export default Card;