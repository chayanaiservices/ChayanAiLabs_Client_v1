import React, { useState } from 'react';
import './hero.css';

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openNavbar = () => {
    setIsMenuOpen(true);
  };

  const closeNavbar = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="pb-32 md:pb-44 bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/bg-with-grid.png')] bg-cover bg-center bg-no-repeat text-slate-800 text-sm">
      <nav className="flex items-center justify-between p-4 md:px-16 lg:px-24 xl:px-32 border-b border-white/25 w-full">
        <img className="h-10 w-auto" src="/logo.png" alt="logo" />

        <ul
          id="menu"
          className={`max-md:absolute max-md:h-full max-md:z-50 max-md:w-full max-md:top-0 transition-all duration-300 max-md:backdrop-blur max-md:bg-white/70 max-md:text-base flex flex-col md:flex-row items-center justify-center gap-8 font-medium ${isMenuOpen ? 'max-md:left-0' : 'max-md:-left-full'
            }`}
        >
          <li className="hover:text-slate-500"><a href="#">Home</a></li>
          <li className="hover:text-slate-500"><a href="../pages/Products">Products</a></li>
          <li className="hover:text-slate-500"><a href="#">Stories</a></li>
          <li className="hover:text-slate-500"><a href="#">Pricing</a></li>
          <li className="hover:text-slate-500"><a href="#">Docs</a></li>

          <button
            onClick={closeNavbar}
            className="md:hidden bg-gray-800 hover:bg-black text-white p-2 rounded-md aspect-square font-medium transition"
          >
          </button>
        </ul>

        <button onClick={openNavbar} className="md:hidden">
          <svg className="size-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <button className="max-md:hidden px-6 py-3 text-white bg-[#B1123A] hover:bg-[#8F0D2F] transition rounded-full shadow-md hover:shadow-lg">
          Contact us
        </button>
      </nav>

      <div className="flex flex-col-reverse gap-10 md:flex-row px-4 md:px-16 lg:px-24 xl:px-32 mt-12 md:mt-32">
        <div className="max-md:text-center">
          <h5 className="text-4xl md:text-6xl/[76px] font-bold max-w-3xl leading-tight text-slate-900">
            Turn Your Business Data Into{" "}
            <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#D61F4A] text-transparent bg-clip-text">
              Smarter Decisions
            </span>
          </h5>

          <p className="text-sm md:text-base max-w-lg mt-6 max-md:px-2 text-slate-600">
            Analyze performance, track KPIs, and uncover market trends with an AI-powered analytics platform built for startups and small businesses.
          </p>

          <div className="flex items-center gap-4 mt-6 max-md:justify-center flex-wrap">
            <button className="px-8 py-3 rounded-md bg-gradient-to-r from-[#8F0D2F] to-[#D61F4A] hover:from-[#7A0B28] hover:to-[#B1123A] text-white active:scale-95 transition-all duration-300 shadow-md hover:shadow-xl" type="button">
              Get Started
            </button>
            <button className="px-5 py-3 rounded-md bg-white text-[#B1123A] border border-[#B1123A]/30 flex items-center gap-2 hover:bg-[#B1123A]/5 active:scale-95 transition-all duration-300" type="button">
              <span>Our Products</span>
            </button>
          </div>

          <div className="flex items-center mt-9 max-md:justify-center">
            <div className="flex -space-x-3.5 pr-3">
              <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200" alt="user" className="size-10 border-2 border-white rounded-full" />
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200" alt="user" className="size-10 border-2 border-white rounded-full" />
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop" alt="user" className="size-10 border-2 border-white rounded-full" />
              <img src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60" alt="user" className="size-10 border-2 border-white rounded-full" />
              <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60" alt="user" className="size-10 border-2 border-white rounded-full" />
            </div>
            <div>
              <p className="text-sm text-slate-500">⭐ 5.0 • Used by 1,000+ people</p>
            </div>
          </div>
        </div>

        <div className="w-full md:max-w-xs lg:max-w-lg">
          <img className="w-full h-auto" src="dataservices.png" alt="Hero"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;