import { useState, useEffect } from 'react';
import { getLocations } from '../services/api';

const LocationsList = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getLocations(page, search);
        setLocations(data.results || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page, search]);

  // Generate random planet color for visual variety -a3yldz
  const getRandomColor = (id) => {
    const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500', 'bg-pink-500', 'bg-indigo-500', 'bg-orange-500'];
    return colors[id % colors.length];
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <div>
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Planets & Dimensions
          </h2>
          <p className="text-gray-400 text-sm font-mono mt-1">Galactic Federation Database</p>
        </div>
        
        <input 
          type="text" 
          placeholder="Search location..." 
          className="bg-slate-800 border border-purple-500/30 text-white px-5 py-3 rounded-xl w-full md:w-80 focus:outline-none focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.4)] transition"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
      </div>

      {loading ? (
        <div className="flex justify-center mt-20">
           <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {locations.map((loc) => (
              <div key={loc.id} className="group relative bg-slate-900/80 border border-white/10 p-6 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:shadow-[0_0_30px_-5px_rgba(168,85,247,0.2)] transition-all duration-300">
                
                {/* Decorative Planet Circle -a3yldz */}
                <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-20 blur-xl ${getRandomColor(loc.id)} group-hover:opacity-40 transition-opacity`}></div>
                
                <div className="relative z-10 flex items-start gap-4">
                  {/* Planet Icon */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-lg ${getRandomColor(loc.id)}`}>
                    {loc.name.charAt(0)}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-1 truncate">{loc.name}</h3>
                    <p className="text-purple-400 text-sm font-mono mb-3">{loc.type}</p>
                    
                    <div className="space-y-2 text-xs text-gray-400">
                      <div className="flex justify-between border-b border-white/5 pb-1">
                        <span>Dimension:</span>
                        <span className="text-white">{loc.dimension === 'unknown' ? 'Unknown Reality' : loc.dimension}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Residents:</span>
                        <span className="bg-slate-800 px-2 py-0.5 rounded text-white border border-white/10">
                          {loc.residents.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls -a3yldz */}
          <div className="flex justify-center mt-12 gap-6 items-center">
              <button 
                disabled={page === 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="px-6 py-2 bg-slate-800 border border-gray-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-700 hover:border-purple-500 transition"
              >
                &larr; Prev
              </button>
              <span className="text-xl font-bold text-purple-400 font-mono">{page}</span>
              <button 
                onClick={() => setPage((prev) => prev + 1)}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-bold"
              >
                Next &rarr;
              </button>
            </div>
        </>
      )}
    </div>
  );
};

export default LocationsList;