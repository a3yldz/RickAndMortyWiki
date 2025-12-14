import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCharacterDetail, getMultipleEpisodes } from '../services/api';

const CharacterDetail = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const charData = await getCharacterDetail(id);
        setCharacter(charData);

        // Extract Episode IDs and fetch names -a3yldz
        const episodeIds = charData.episode.map(url => url.split('/').pop()).join(',');
        if (episodeIds) {
          const epData = await getMultipleEpisodes(episodeIds);
          setEpisodes(epData);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

if (loading) return (
  <div className="flex flex-col items-center justify-center mt-20 h-64">
    <div className="portal-loader mb-4"></div>
    <p className="text-green-400 font-mono text-xl animate-pulse">Loading Multiverse Data...</p>
  </div>
);  if (!character) return <div className="text-center mt-20">Not Found</div>;

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      <Link to="/characters" className="text-green-400 hover:text-green-300 mb-6 inline-block font-bold">&larr; Back to Reality</Link>
      
      <div className="bg-slate-800/50 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        <div className="relative w-full md:w-1/2">
            <img src={character.image} alt={character.name} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        </div>
        
        <div className="p-8 w-full text-white">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400 mb-2">
            {character.name}
          </h1>
          <p className="text-gray-400 text-lg mb-6">{character.species} - {character.status}</p>

          <div className="mb-8 p-4 bg-white/5 rounded-xl border border-white/10">
            <p className="text-gray-400 text-xs uppercase">Last Known Location</p>
            <p className="text-xl font-bold text-green-300">{character.location.name}</p>
          </div>

          {/* Cross-Referenced Episodes List -a3yldz */}
          <div>
            <h3 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Appears in Episodes</h3>
            <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {episodes.map((ep) => (
                <div key={ep.id} className="px-3 py-1 bg-green-500/10 border border-green-500/30 rounded text-sm text-green-100 hover:bg-green-500/30 transition">
                  <span className="font-mono font-bold text-green-400 mr-2">{ep.episode}:</span>
                  {ep.name}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CharacterDetail;