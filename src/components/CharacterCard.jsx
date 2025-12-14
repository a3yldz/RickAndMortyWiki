import { Link } from 'react-router-dom';

const CharacterCard = ({ character }) => {
  const isDead = character.status === 'Dead';

  return (
    <Link to={`/characters/${character.id}`} className="group relative block h-full">
      <div className={`relative h-full bg-slate-800/50 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300 
        ${isDead ? 'grayscale' : 'hover:border-green-500/50 hover:shadow-[0_0_30px_-5px_rgba(34,197,94,0.3)] hover:-translate-y-2'}`}>
        
        {/* WASTED Overlay for Dead Characters -a3yldz */}
        {isDead && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40">
            <span className="text-red-600 font-black text-4xl -rotate-12 border-4 border-red-600 px-4 py-1 opacity-90 shadow-lg tracking-widest">
              WASTED
            </span>
          </div>
        )}

        <div className="relative h-72 overflow-hidden">
          <img src={character.image} alt={character.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
          
          {!isDead && (
             <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-green-500 text-black">
               {character.status}
             </div>
          )}
        </div>

        <div className="p-6 relative z-20">
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-green-400 transition-colors truncate">
            {character.name}
          </h3>
          <p className="text-gray-400 text-sm font-medium">{character.species}</p>
        </div>
      </div>
    </Link>
  );
};

export default CharacterCard;