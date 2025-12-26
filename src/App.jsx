import React from 'react'
import Hero from './components/Heropages/Hero'
import Navbar from './components/Navbarpage/Navbar.jsx'


const App = () => {
  return (
    <div className='w-full  overflow-x-hidden'>
      <Navbar />
      <Hero />
    </div>
  )
}

export default App
