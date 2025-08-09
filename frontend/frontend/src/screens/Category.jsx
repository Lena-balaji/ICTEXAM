import React, { useState, useEffect } from 'react';

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      const response = await fetch('https://localhost:7133/api/Categories');
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      } else {
        alert('Failed to load categories');
      }
    } catch (error) {
      alert('Error fetching categories: ' + error.message);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const categoryData = { name, description };

    try {
      const response = await fetch('https://localhost:7133/api/Categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(categoryData),
      });

      if (response.ok) {
        alert('Category added successfully!');
        setName('');
        setDescription('');
        fetchCategories(); // refresh list
      } else {
        const errorText = await response.text();
        alert('Failed to add category: ' + errorText);
      }
    } catch (error) {
      alert('Error: ' + error.message);
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100vw',
        fontFamily: 'Segoe UI, sans-serif',
        backgroundColor: '#f3f4f6',
      }}
    >
      {/* Header */}
      <header
        style={{
          padding: '1rem 2rem',
          backgroundColor: '#1f2937',
          color: '#38bdf8',
          fontSize: '1.5rem',
          fontWeight: 'bold',
        }}
      >
        🗂️ Category Management Panel
      </header>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left: Form */}
        <div
          style={{
            flex: '0 0 400px',
            padding: '2rem',
            backgroundColor: '#fff',
            borderRight: '1px solid #e5e7eb',
            overflowY: 'auto',
          }}
        >
          <h2 style={{ fontSize: '1.5rem', color: '#1f2937', marginBottom: '1.5rem' }}>
            ➕ Add New Category
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="name" style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Name:
              </label>
              <input
                id="name"
                type="text"
                value={name}
                required
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                }}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="description" style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Description:
              </label>
              <textarea
                id="description"
                value={description}
                required
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#1f2937',
                color: '#38bdf8',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer',
              }}
            >
              Add Category
            </button>
          </form>
        </div>

        {/* Right: Display Categories */}
        <div
          style={{
            flex: 1,
            padding: '2rem',
            overflowY: 'auto',
            backgroundColor: '#f9fafb',
          }}
        >
          <h2 style={{ fontSize: '1.5rem', color: '#1f2937', marginBottom: '1rem' }}>
            📁 All Categories
          </h2>

          {categories.length === 0 ? (
            <p>No categories found.</p>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '10px',
                    padding: '1rem 1.25rem',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#111827' }}>
                    {cat.name}
                  </h3>
                  <p style={{ marginTop: '0.5rem', color: '#4b5563' }}>{cat.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Category;
