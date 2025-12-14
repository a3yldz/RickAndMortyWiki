import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const location = useLocation();

  // Active Link: Neon Green Glow & Underline -a3yldz
  const isActive = (path) =>
    location.pathname === path
      ? "text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)] border-b-2 border-green-500"
      : "text-gray-400 hover:text-cyan-300 hover:drop-shadow-[0_0_5px_rgba(34,211,238,0.8)] transition-all";

  const [meeseeks, setMeeseeks] = useState([]);

  const handleToxicMode = () => {
    document.body.classList.toggle("toxic-mode");
  };

  const spawnMeeseeks = () => {
    const randomX = Math.floor(Math.random() * 90);
    const randomY = Math.floor(Math.random() * 90);
    setMeeseeks((prev) => [
      ...prev,
      { id: Date.now(), x: randomX, y: randomY },
    ]);
  };

  return (
    <>
      {/* MEESEEKS OVERLAY */}
      {meeseeks.map((m) => (
        <img 
          key={m.id}
          src="/meeseeks.png" 
          alt="I'm Mr. Meeseeks!"
          className="fixed w-32 h-auto z-[60] animate-bounce pointer-events-none drop-shadow-2xl"
          style={{ top: `${m.y}%`, left: `${m.x}%` }}
        />
      ))}

      {/* NEON GLASS NAVBAR -a3yldz */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#050b14]/90 backdrop-blur-lg border-b border-green-500/30 shadow-[0_4px_20px_-5px_rgba(34,197,94,0.3)]">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* LOGO: Gradient text */}
          <Link
            to="/"
            className="text-3xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-400 to-blue-500 hover:brightness-125 transition duration-300 drop-shadow-sm"
          >
            R&M<span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">Wiki</span>
          </Link>

          {/* LINKS & BUTTONS */}
          <div className="flex items-center gap-8">
            <div className="space-x-8 text-sm font-bold uppercase tracking-widest hidden md:block">
              <Link to="/" className={`pb-1 ${isActive("/")}`}>Home</Link>
              <Link to="/characters" className={`pb-1 ${isActive("/characters")}`}>Characters</Link>
              <Link to="/episodes" className={`pb-1 ${isActive("/episodes")}`}>Episodes</Link>
              <Link to="/locations" className={`pb-1 ${isActive("/locations")}`}>Planets</Link>
            </div>

            <div className="flex gap-3">
              {/* Toxic Button: Purple Neon */}
              <button
                onClick={handleToxicMode}
                className="px-4 py-1.5 bg-purple-600/20 border border-purple-500 text-purple-300 font-bold rounded-full text-xs hover:bg-purple-600 hover:text-white hover:shadow-[0_0_15px_#a855f7] transition-all duration-300"
              >
                🧪 TOXIC
              </button>

              {/* Meeseeks Button: Blue Neon */}
              <button
                onClick={spawnMeeseeks}
                className="px-4 py-1.5 bg-blue-600/20 border border-blue-500 text-blue-300 font-bold rounded-full text-xs hover:bg-blue-600 hover:text-white hover:shadow-[0_0_15px_#3b82f6] transition-all duration-300"
              >
                📦 BOX
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;