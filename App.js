import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ArtGalleryPage from './components/ArtGalleryPage';
import ExhibitionPage from './components/ExhibitionPage';
import AboutPage from './components/AboutPage';
import Shop from './components/shop';
import Login from './components/login'; // Fixed name

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/ArtGalleryPage" element={<ArtGalleryPage />} />
          <Route path="/exhibition" element={<ExhibitionPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/login" element={<Login />} /> {/* Correct route */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;









