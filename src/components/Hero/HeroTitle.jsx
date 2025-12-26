import { useEffect, useState } from "react";

const HeroTitle = () => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Reset animation on mount (for refresh)
    setAnimate(false);
    
    // Trigger animation after brief delay
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full">
      <div className="w-full py-20 flex items-center justify-center flex-col relative">
        {/* Text Top */}
        <div
          className={`text-sm md:text-base text-gray-600 mb-8 transition-all duration-800 ${
            animate
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-8"
          }`}
          style={{ transitionDelay: "0ms" }}
        >
          👋
          <span>
            {" "}
            my name is Jitender Kumar Giri and i am full-stack developer
          </span>
        </div>

        {/* Text Center - Main Title */}
        <div className="text-center overflow-hidden">
          {/* Full-Stack - Solid Black */}
          <h1
            className={`text-6xl md:text-8xl lg:text-[10rem] font-black leading-none transition-all duration-1000 ${
              animate
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-32"
            }`}
            style={{ 
              transitionDelay: "200ms",
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
            }}
          >
            Full-Stack
          </h1>
          
          {/* Web Developer - Outlined */}
          <h1
            className={`text-5xl md:text-7xl lg:text-[10rem] font-black leading-none text-outline transition-all duration-1000 ${
              animate
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-32"
            }`}
            style={{ 
              transitionDelay: "400ms",
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
            }}
          >
            Web Developer
          </h1>
        </div>

        {/* Text Bottom - Based in India */}
        <span
          className={`absolute left-4 md:left-8 bottom-8 md:bottom-12 text-sm text-gray-500 transition-all duration-600 ${
            animate
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          Based in India
        </span>
      </div>

     
    </div>
  );
};

export default HeroTitle;