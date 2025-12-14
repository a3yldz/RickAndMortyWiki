import { useEffect, useState } from 'react';
import { getEpisodes } from '../services/api';

const EpisodesList = () => {
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getEpisodes();
        setEpisodes(data.results);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-white mb-6">Episodes</h2>
      
      {loading ? (
        <div className="text-white">Loading...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-gray-300">
            <thead className="bg-slate-800 text-green-400 uppercase">
              <tr>
                <th className="px-6 py-3">Episode</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Air Date</th>
              </tr>
            </thead>
            <tbody>
              {episodes.map((ep) => (
                <tr key={ep.id} className="border-b border-slate-700 hover:bg-slate-800">
                  <td className="px-6 py-4 font-mono">{ep.episode}</td>
                  <td className="px-6 py-4 font-bold text-white">{ep.name}</td>
                  <td className="px-6 py-4">{ep.air_date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EpisodesList;