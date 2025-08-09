import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 1000,
    backgroundColor: '#1f2937', // dark background
    color: '#f9fafb',
    padding: '1rem 2rem',
    fontFamily: 'Inter, Segoe UI, sans-serif',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  };

  const containerStyle = {
    position: 'relative',
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
  };

  const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#facc15',
    textDecoration: 'none',
    zIndex: 2,
  };

  const navLinksStyle = {
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '2rem',
  };

  const linkStyle = {
    color: '#f9fafb',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'color 0.3s ease',
  };

  const handleMouseOver = (e) => {
    e.target.style.color = '#facc15';
  };

  const handleMouseOut = (e) => {
    e.target.style.color = '#f9fafb';
  };

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <Link to="/" style={logoStyle}>
           Library Management System
        </Link>
        <div style={navLinksStyle}>
          <Link
            to="/"
            style={linkStyle}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
          >
            Home
          </Link>
          <Link
            to="/author"
            style={linkStyle}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
          >
            Authors
          </Link>
          <Link
            to="/category"
            style={linkStyle}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
          >
            Category
          </Link>

          <Link
            to="/books"
            style={linkStyle}
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
          >
            Books
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
