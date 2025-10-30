import { useState, useEffect } from 'react';
import axios from 'axios';
import MovieCard from '../Components/MovieCard'; 
import '../App.css'; 

// Put your API Key here
const API_KEY = '3a3599722d84a06cdac5a9ee5bdda535'; // <-- MAKE SURE THIS IS YOUR KEY

function HomePage() { // <-- Rename component to HomePage
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`
        );
        setMovies(response.data.results);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };
    fetchMovies();
  }, []); 

  return (
    <div className="app-container">
      <h1>CineView</h1>
      <div className="movie-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default HomePage; // <-- Export HomePage