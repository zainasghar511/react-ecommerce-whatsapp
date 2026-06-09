import React from 'react'
import { Route, Routes, Link } from 'react-router'
import Navbar from './Navbard/Navbar'
import Home from './Home'
import About from './Navbard/About'
import All from './All'
import Card from './Card'
import Footer from './Footer'

const App = () => {
  return (
    <div>

   <Navbar />

      <Routes>
<Route path='/' element={<Home/>} />
<Route path='/About' element={<About/>} />
<Route path='/All' element={<All/>} />
<Route path='/cart' element={<Card/>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App