import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CharacterList from './pages/CharacterList';
import CharacterDetail from './pages/CharacterDetail';
import EpisodesList from './pages/EpisodesList';
import Footer from './components/Footer';
import LocationsList from './pages/LocationsList';

function App() {
  return (
    <Router>
      {/* Main layout wrapper with Flexbox to ensure footer stays at bottom -a3yldz */}
      <div className="min-h-screen flex flex-col font-sans bg-[#0b1120] text-white selection:bg-green-500 selection:text-black">
        <Navbar />
        
        {/* Content grows to fill available space -a3yldz */}
        <div className="pt-20 flex-grow"> 
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/characters" element={<CharacterList />} />
            <Route path="/characters/:id" element={<CharacterDetail />} />
            <Route path="/episodes" element={<EpisodesList />} />
            {/* Locations rotasını Routes bloğunun içine taşıdım -a3yldz */}
            <Route path="/locations" element={<LocationsList />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;