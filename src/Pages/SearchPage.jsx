import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import MovieCard from '../Components/MovieCard';
import '../App.css';

// Put your API Key here
const API_KEY = '3a3599722d84a06cdac5a9ee5bdda535';

const SearchPage = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query'); // Get the 'query' from the URL

  useEffect(() => {
    if (!query) return; // Don't search if there's no query

    const fetchSearchResults = async () => {
      try {
        const response = await axios.get(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&language=en-US&page=1`
        );
        setSearchResults(response.data.results);
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    };

    fetchSearchResults();
  }, [query]); // Re-run the search whenever the 'query' changes

  return (
    <div className="app-container">
      <h1 className="search-title">Results for: "{query}"</h1>
      
      {searchResults.length > 0 ? (
        <div className="movie-grid">
          {searchResults.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <p>No results found.</p>
      )}
    </div>
  );
};

export default SearchPage;