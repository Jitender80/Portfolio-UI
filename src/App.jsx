import React from 'react'
import Hero from './components/Heropages/Hero'
import Navbar from './components/Navbarpage/Navbar.Jsx'


const App = () => {
  return (
    <div className='w-full  overflow-x-hidden'>
      <Navbar />
      <Hero />
    </div>
  )
}

export default App
