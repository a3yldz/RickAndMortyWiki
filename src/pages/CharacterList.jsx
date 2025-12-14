import { useState, useEffect } from 'react';
import { getCharacters } from '../services/api';
import CharacterCard from '../components/CharacterCard';

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  // Pre-defined categories for main characters -a3yldz
  const categories = [
    { name: 'All Ricks', query: 'Rick' },
    { name: 'Mortys', query: 'Morty' },
    { name: 'Beths', query: 'Beth' },
    { name: 'Summers', query: 'Summer' },
    { name: 'Jerrys', query: 'Jerry' },
    { name: 'Poopybutthole', query: 'Poopybutthole' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await getCharacters(page, search);
        setCharacters(data.results || []);
      } catch (error) {
        console.error(error);
        setCharacters([]); // Handle empty results gracefully -a3yldz
      } finally {
        setLoading(false);
      }
    };
    
    // Debounce or just fetch directly (kept simple for assignment)
    fetchData();
  }, [page, search]);

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1); 
  };

  // Handle Quick Filter Click -a3yldz
  const applyFilter = (query) => {
    setSearch(query);
    setPage(1);
  };

  return (
    <div className="container mx-auto px-4 py-8 min-h-screen">
      
      {/* Header & Search Section */}
      <div className="flex flex-col gap-6 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 drop-shadow-sm">
            Multiverse Characters
          </h2>
          <input 
            type="text" 
            placeholder="Search universe..." 
            className="bg-slate-800/80 border border-gray-600 text-white px-5 py-3 rounded-full w-full md:w-80 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition shadow-lg"
            value={search}
            onChange={handleSearch}
          />
        </div>

        {/* Quick Categories Buttons -a3yldz */}
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          <button
            onClick={() => applyFilter('')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all border ${
              search === '' 
                ? 'bg-green-500 text-black border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]' 
                : 'bg-slate-800 text-gray-400 border-gray-700 hover:border-green-400 hover:text-white'
            }`}
          >
            Show All
          </button>

          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => applyFilter(cat.query)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all border hover:scale-105 ${
                search === cat.query 
                  ? 'bg-cyan-600 text-white border-cyan-500 shadow-[0_0_15px_rgba(8,145,178,0.5)]' 
                  : 'bg-slate-800 text-gray-400 border-gray-700 hover:border-cyan-400 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid */}
{loading ? (
  <div className="flex flex-col items-center justify-center mt-20 h-64">
      {/* Custom Portal Loader -a3yldz */}
      <div className="portal-loader mb-4"></div>
      <p className="text-green-400 font-mono text-xl animate-pulse">Opening Portal...</p>
  </div>
) : (
        <>
          {characters.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {characters.map((char) => (
                <CharacterCard key={char.id} character={char} />
              ))}
            </div>
          ) : (
            <div className="text-center mt-20 text-gray-500 text-xl">
                No characters found in this dimension.
            </div>
          )}

          {/* Pagination Controls -a3yldz */}
          {characters.length > 0 && (
            <div className="flex justify-center mt-12 gap-6 items-center">
              <button 
                disabled={page === 1}
                onClick={() => setPage((prev) => prev - 1)}
                className="px-6 py-2 bg-slate-800 border border-gray-600 text-white rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-700 hover:border-green-500 transition"
              >
                &larr; Prev
              </button>
              
              <span className="text-xl font-bold text-green-400 font-mono bg-slate-900 px-4 py-2 rounded-lg border border-white/10">
                {page}
              </span>
              
              <button 
                onClick={() => setPage((prev) => prev + 1)}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition font-bold"
              >
                Next &rarr;
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CharacterList;