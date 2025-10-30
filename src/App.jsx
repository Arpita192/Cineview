// Inside src/App.jsx...
import { Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import HomePage from './Pages/HomePage';
import MovieDetailPage from './Pages/MovieDetailPage';
import SearchPage from './Pages/SearchPage';
import WatchlistPage from './Pages/WatchlistPage'; // 1. Import
import './App.css';

function App() {
  return (
    <> 
      <Navbar /> 
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/watchlist" element={<WatchlistPage />} /> {/* 2. Add new route */}
        </Routes>
      </main>
    </>
  );
}

export default App;