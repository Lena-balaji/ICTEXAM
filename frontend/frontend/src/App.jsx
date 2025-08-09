import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './screens/Home';
import Author from './screens/Author';
import Category from './screens/Category';
import Books from './screens/Books';

const App = () => {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: '1rem' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/author" element={<Author />} />
          <Route path="/category" element={<Category />} />
          <Route path="/books" element={<Books />} />

        </Routes>
      </div>
    </Router>
  );
};

export default App;
