import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import '../App.css';
import { useWatchlist } from '../context/WatchlistContext'; // Import the hook

// Put your API Key here
const API_KEY = '3a3599722d84a06cdac5a9ee5bdda535';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280';

const MovieDetailPage = () => {
  const { id } = useParams(); 
  const [movie, setMovie] = useState(null);
  const [providers, setProviders] = useState(null);

  // Get the watchlist functions and state
  const { watchlist, addMovieToWatchlist, removeMovieFromWatchlist } = useWatchlist();

  // Check if the current movie is already in the watchlist
  const isMovieInWatchlist = watchlist.some(item => item.id === movie?.id);

  useEffect(() => {
    // --- This is the movie details fetch ---
    const fetchMovieDetails = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
        );
        setMovie(response.data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      }
    };

    // --- This is the "where to watch" fetch ---
    const fetchMovieProviders = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}/watch/providers?api_key=${API_KEY}`
        );
        setProviders(response.data.results.US); 
      } catch (error) {
        console.error("Error fetching movie providers:", error);
      }
    };

    fetchMovieDetails();
    fetchMovieProviders();
  }, [id]); 

  // Handle the button click
  const handleWatchlistClick = () => {
    if (isMovieInWatchlist) {
      removeMovieFromWatchlist(movie.id);
    } else {
      addMovieToWatchlist(movie); // 'movie' is the full object
    }
  };

  // Show a loading message until our data is ready
  if (!movie || !providers) {
    return <div>Loading...</div>;
  }
  
  // Helper variable for streaming services
  const streamingServices = providers.flatrate || [];

  return (
    <div className="movie-detail-page">
      {/* Back Button */}
      <Link to="/" className="back-link">← Back to Home</Link>
      
      {/* Backdrop Image */}
      <div className="backdrop-container">
        <img
          src={`${BACKDROP_BASE_URL}${movie.backdrop_path}`}
          alt={`${movie.title} backdrop`}
          className="backdrop-image"
        />
        <div className="backdrop-overlay"></div>
      </div>
      
      {/* Main Content */}
      <div className="detail-content">
        <div className="detail-poster">
          <img
            src={`${IMAGE_BASE_URL}${movie.poster_path}`}
            alt={movie.title}
          />
        </div>
        <div className="detail-info">
          <h1>{movie.title}</h1>
          <p className="tagline">{movie.tagline}</p>
          <p className="overview">{movie.overview}</p>
          <div className="rating">
            Rating: {movie.vote_average.toFixed(1)} / 10
          </div>
          
          {/* Watchlist Button */}
          <button onClick={handleWatchlistClick} className="watchlist-button">
            {isMovieInWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
          </button>
          
          {/* Where to Watch Section */}
          <div className="watch-providers">
            <h3>Where to Watch (US)</h3>
            {streamingServices.length > 0 ? (
              <div className="provider-list">
                {streamingServices.map((provider) => (
                  <div key={provider.provider_id} className="provider-item">
                    <img
                      src={`${IMAGE_BASE_URL}${provider.logo_path}`}
                      alt={provider.provider_name}
                      title={provider.provider_name}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <p>Not available on streaming services.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;