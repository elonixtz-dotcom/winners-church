import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Community from './pages/Community';
import Library from './pages/Library';
import Discipleship from './pages/Discipleship';
import Giving from './pages/Giving';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white pb-20">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/community" element={<Community />} />
            <Route path="/library" element={<Library />} />
            <Route path="/discipleship" element={<Discipleship />} />
            <Route path="/giving" element={<Giving />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;