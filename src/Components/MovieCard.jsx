import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const MovieCard = ({ movie }) => {
  return (
    // 2. Wrap the whole card in a Link component
    // This will navigate to a URL like "/movie/12345"
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <img 
          src={`${IMAGE_BASE_URL}${movie.poster_path}`} 
          alt={movie.title} 
        />
        <h3>{movie.title}</h3>
      </div>
    </Link>
  );
};

export default MovieCard;