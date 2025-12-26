import React from 'react'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar.Jsx'


const App = () => {
  return (
    <div className='w-full  overflow-x-hidden'>
      <Navbar />
      <Hero />
    </div>
  )
}

export default App
