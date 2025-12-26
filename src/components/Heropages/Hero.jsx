import React from 'react'
import HeroTitle from './HeroTitle'
import HeroImage from './HeroImge'
import HeroActions from './HeroActions'

const Hero = () => {
  return (
    <section>
      <div className=" max-w-7xl w-full mx-auto px-4
    flex flex-col items-center relative">

        <HeroTitle />
        <div className="relative z-20 mt-10 flex gap-6 justify-center">
           <HeroActions />
        </div>

          {/* Image */}
        <div className=" z-10 mt-12.5 flex justify-center">
           <HeroImage />
        </div>

      </div>
    </section>
  )
}

export default Hero
