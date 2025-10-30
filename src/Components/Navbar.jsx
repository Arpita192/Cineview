import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../App.css'; // We will add Navbar styles here

const Navbar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate(); // Hook to navigate programmatically

  const handleSearch = (e) => {
    e.preventDefault(); // Prevent the form from refreshing the page
    if (searchTerm.trim()) {
      // Navigate to the search page, passing the query
      navigate(`/search?query=${searchTerm}`);
      setSearchTerm(''); // Clear the search bar
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            CineView
          </Link>
          {/* 3. Add this new link */}
          <Link to="/watchlist" className="nav-link">
            Watchlist
          </Link>
        </div>

        <form onSubmit={handleSearch} className="search-form">
          {/* ... (keep the search input and button) */}
        </form>
      </div>
    </nav>
  );
};

export default Navbar;