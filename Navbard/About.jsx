import React from 'react'

const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white min-h-screen py-12">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-4 text-center">
        About Us
      </h1>
      <p className="text-gray-500 text-center text-lg mb-12 max-w-2xl mx-auto">
        Discover who we are, what drives us, and why we love bringing the best fashion to you.
      </p>

      <div className="space-y-8">
     
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
          <h2 className="text-2xl font-bold text-blue-950 mb-3">Our Story</h2>
          <p className="text-gray-600 leading-relaxed">
            Welcome to our store! We started with a simple idea: to bring high-quality, 
            trendy, and affordable fashion right to your doorstep. Whether you are looking 
            for casual shirts, premium jeans, stylish watches, or comfortable shoes, we’ve got you covered.
          </p>
        </div>

        {/* Section 2 */}
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
          <h2 className="text-2xl font-bold text-blue-950 mb-3">Why Choose Us?</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-600">
            <li><strong>Premium Quality:</strong> We curate the finest fabrics and materials for your comfort.</li>
            <li><strong>Trendy Collections:</strong> From classic watches to the latest jacket and denim trends.</li>
            <li><strong>Customer First:</strong> Fast shipping, secure checkout, and easy support.</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 text-center">
          <h2 className="text-2xl font-bold text-blue-950 mb-3">Thank You For Choosing Us!</h2>
          <p className="text-gray-600">
            We are continuously working to improve your shopping experience. Happy Shopping! 🛍️
          </p>
        </div>
      </div>
    </div>
  )
}

export default About