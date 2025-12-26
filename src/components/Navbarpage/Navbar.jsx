

const Navbar = () => {
  return (
    <nav className="w-full ">
      <div className="max-w-7xl mx-auto flex  items-center justify-between px-6 py-4">
        
        {/* Logo */}
        <div className="text-2xl font-bold">
          Jitender<span className="text-orange-500">.</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium  ">
          <a className='transition-transform hover:scale-105 active:scale-95' href="#about">About</a>
          <a className='transition-transform hover:scale-105 active:scale-95' href="#skil">Skil</a>
          <a className='transition-transform hover:scale-105 active:scale-95' href="#projects">Projects</a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <span className="text-sm cursor-pointer">FR / EN</span>
          <button className="px-4 py-2 bg-black text-white rounded-full text-sm transition-transform hover:scale-105 active:scale-95">
            Contact
          </button>
        </div>

        <div className="md:hidden">
          ☰
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
