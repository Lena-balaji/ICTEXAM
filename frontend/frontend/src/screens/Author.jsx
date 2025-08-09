import React, { useState, useEffect } from 'react';

const Author = () => {
  const [authors, setAuthors] = useState([]);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');

  // Fetch authors from API
  const fetchAuthors = async () => {
    try {
      const response = await fetch('https://localhost:7133/api/Authors');
      if (response.ok) {
        const data = await response.json();
        setAuthors(data);
      } else {
        alert('Failed to load authors');
      }
    } catch (error) {
      alert('Error fetching authors: ' + error.message);
    }
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const authorData = { name, bio };

    try {
      const response = await fetch('https://localhost:7133/api/Authors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(authorData),
      });

      if (response.ok) {
        alert('Author added successfully!');
        setName('');
        setBio('');
        fetchAuthors(); // Refresh list
      } else {
        const errorText = await response.text();
        alert('Failed to add author: ' + errorText);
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
          color: '#facc15',
          fontSize: '1.5rem',
          fontWeight: 'bold',
        }}
      >
        📘 Author Management Panel
      </header>

      {/* Main Content: Split View */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        {/* Left Panel: Form */}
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
            ➕ Add New Author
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
              <label htmlFor="bio" style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem' }}>
                Bio:
              </label>
              <textarea
                id="bio"
                value={bio}
                required
                onChange={(e) => setBio(e.target.value)}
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
                color: '#facc15',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer',
              }}
            >
              Add Author
            </button>
          </form>
        </div>

        {/* Right Panel: Author List */}
        <div
          style={{
            flex: 1,
            padding: '2rem',
            overflowY: 'auto',
            backgroundColor: '#f9fafb',
          }}
        >
          <h2 style={{ fontSize: '1.5rem', color: '#1f2937', marginBottom: '1rem' }}>
            🧾 Authors 
          </h2>

          {authors.length === 0 ? (
            <p>No authors found.</p>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {authors.map((author) => (
                <div
                  key={author.id}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '10px',
                    padding: '1rem 1.25rem',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#111827' }}>
                    {author.name}
                  </h3>
                  <p style={{ marginTop: '0.5rem', color: '#4b5563' }}>{author.bio}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Author;
