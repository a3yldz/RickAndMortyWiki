import { useState } from 'react';
import { Link } from 'react-router-dom';
import NemesisSection from '../components/NemesisSection';

const Home = () => {
  const [btnPos, setBtnPos] = useState({ top: '85%', left: '50%' });

  // Teleport button to random position -a3yldz
  const moveButton = () => {
    const randomTop = Math.floor(Math.random() * 80) + 10 + '%';
    const randomLeft = Math.floor(Math.random() * 80) + 10 + '%';
    setBtnPos({ top: randomTop, left: randomLeft });
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-x-hidden">
      
      {/* 1. EPIC BACKGROUND IMAGE (Fixed position for parallax feel) -a3yldz */}
      <img 
        src="/hero-bg.jpg" 
        alt="Rick and Morty Multiverse" 
        className="fixed inset-0 w-full h-full object-cover z-0" 
      />

      {/* 2. DARK OVERLAY (Fixed) -a3yldz */}
      <div className="fixed inset-0 bg-black/70 z-10"></div>
      
      {/* 3. GLOW EFFECT */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl animate-pulse z-10"></div>

      {/* HERO CONTENT */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto mt-32">
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight drop-shadow-2xl">
          <span className="text-white">Wubba Lubba</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">Dub Dub!</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-100 mb-10 font-light leading-relaxed drop-shadow-md">
          The ultimate encyclopedia for the multiverse. Discover infinite realities, weird characters, and mind-blowing episodes.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link to="/characters" className="px-8 py-4 bg-green-600 text-white font-bold text-lg rounded-full hover:scale-105 transition shadow-[0_0_20px_rgba(34,197,94,0.6)] hover:bg-green-700">
             Start Exploring
          </Link>
          <Link to="/episodes" className="px-8 py-4 border-2 border-white/30 text-white font-bold text-lg rounded-full hover:bg-white/10 transition backdrop-blur-sm">
            Browse Episodes
          </Link>
        </div>
      </div>

      {/* Unclickable Jerry Button */}
      <button
        onMouseEnter={moveButton}
        style={{ top: btnPos.top, left: btnPos.left }}
        className="fixed z-50 px-6 py-2 bg-yellow-400 text-black font-bold rounded shadow-xl transition-all duration-200 ease-out cursor-not-allowed hover:rotate-12"
      >
        Donate to Jerry (pls)
      </button>

      {/* NEMESIS SECTION -a3yldz */}
      <div className="mt-96 w-full relative z-20">
        <NemesisSection />
      </div>
    </div>
  );
};

export default Home;