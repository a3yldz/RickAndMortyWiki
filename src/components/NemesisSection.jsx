import { useEffect, useState } from 'react';
import { getMultipleCharacters } from '../services/api';
import { Link } from 'react-router-dom';

const NemesisSection = () => {
  const [villains, setVillains] = useState([]);
  
  // IDs of Rick's enemies: 
  // 118: Evil Morty, 344: Tammy, 265: Phoenixperson, 408: Zeep Xanflorp, 590: Story Lord, 108: Evil Rick
  const nemesisIds = [118, 344, 265, 408, 590, 108]; 

  useEffect(() => {
    const fetchVillains = async () => {
      const data = await getMultipleCharacters(nemesisIds);
      setVillains(data);
    };
    fetchVillains();
  }, []);

  return (
    // Section Background: Darker and more ominous -a3yldz
    <section className="py-20 bg-black relative overflow-hidden border-t-8 border-red-600">
      
      {/* Background Danger Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-20 pointer-events-none"></div>
      
      {/* Red Ambient Glow behind the text */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-red-600/30 blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-5xl md:text-7xl font-black text-center text-red-600 mb-2 uppercase tracking-widest drop-shadow-[0_0_15px_rgba(220,38,38,1)] animate-pulse">
          ! Most Wanted !
        </h2>
        <p className="text-center text-red-400 mb-16 font-mono text-sm tracking-[0.2em] bg-red-900/20 inline-block px-4 py-1 rounded mx-auto border border-red-600/30">
          WARNING: EXTREMELY DANGEROUS INDIVIDUALS
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {villains.map((villain) => (
            <Link key={villain.id} to={`/characters/${villain.id}`} className="group relative">
              
              {/* WANTED POSTER CARD -a3yldz */}
              <div className="bg-black border-4 border-red-600 rounded-sm p-3 transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-2 shadow-[0_0_20px_rgba(220,38,38,0.4)] group-hover:shadow-[0_0_50px_rgba(220,38,38,0.8)]">
                
                {/* Target Overlay */}
                <div className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Target_symbol_%28crosshairs%29.svg/1024px-Target_symbol_%28crosshairs%29.svg.png" className="w-full h-full p-4 animate-spin-slow opacity-80 invert filter drop-shadow-[0_0_10px_red]" />
                </div>

                <div className="relative overflow-hidden border-2 border-red-900 grayscale group-hover:grayscale-0 transition-all duration-500">
                  <img src={villain.image} alt={villain.name} className="w-full h-auto" />
                  
                  {/* "Dead or Alive" Banner */}
                  <div className="absolute bottom-0 left-0 w-full bg-red-600 text-black text-center text-[10px] md:text-xs font-black py-1 uppercase tracking-tighter">
                    Dead or Alive
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-red-500 font-black text-sm uppercase truncate tracking-wide">{villain.name}</h3>
                  <div className="w-full h-px bg-red-900 my-2"></div>
                  <p className="text-red-400 text-[10px] font-mono">
                    BOUNTY: <span className="text-white font-bold">{Math.floor(Math.random() * 90000) + 10000}</span> Flurbos
                  </p>
                </div>
              </div>
              
              {/* Pin (Top middle) */}
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-300 rounded-full shadow-lg border-2 border-gray-600 z-30"></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NemesisSection;