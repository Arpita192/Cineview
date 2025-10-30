import React from 'react';
import { useWatchlist } from '../context/WatchlistContext'; // 1. Import our custom hook
import MovieCard from '../Components/MovieCard';
import '../App.css';

const WatchlistPage = () => {
  // 2. Get the watchlist from the context
  const { watchlist } = useWatchlist();

  return (
    <div className="app-container">
      <h1 className="search-title">My Watchlist</h1>
      
      {watchlist.length > 0 ? (
        <div className="movie-grid">
          {/* 3. Map over the watchlist and render a MovieCard for each */}
          {watchlist.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p className="empty-watchlist-message">Your watchlist is empty.</p>
      )}
    </div>
  );
};

export default WatchlistPage;