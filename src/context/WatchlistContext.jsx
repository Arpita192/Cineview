import React, { createContext, useState, useEffect, useContext } from 'react';

// 1. Create the Context
const WatchlistContext = createContext();

// 2. Create the Provider (the "brain" component)
export const WatchlistProvider = ({ children }) => {
  // 3. State: Load the initial watchlist from localStorage or start with an empty array
  const [watchlist, setWatchlist] = useState(
    () => JSON.parse(localStorage.getItem('watchlist')) || []
  );

  // 4. Save to localStorage whenever the 'watchlist' state changes
  useEffect(() => {
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  // 5. Helper function to add a movie
  const addMovieToWatchlist = (movie) => {
    // Add movie only if it's not already in the list
    if (!watchlist.some(item => item.id === movie.id)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  // 6. Helper function to remove a movie
  const removeMovieFromWatchlist = (movieId) => {
    setWatchlist(watchlist.filter(movie => movie.id !== movieId));
  };

  return (
    <WatchlistContext.Provider 
      value={{ 
        watchlist, 
        addMovieToWatchlist, 
        removeMovieFromWatchlist 
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

// 7. Create a custom hook to make it easy to use the context
export const useWatchlist = () => {
  return useContext(WatchlistContext);
};