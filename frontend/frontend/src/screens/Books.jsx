import React, { useState, useEffect } from 'react';

const Books = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [publicationYear, setPublicationYear] = useState('');
  const [authorId, setAuthorId] = useState('');
  const [categoryId, setCategoryId] = useState('');

  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [books, setBooks] = useState([]);

  // Track which book is being edited
  const [editingBookId, setEditingBookId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [authorsRes, categoriesRes, booksRes] = await Promise.all([
        fetch('https://localhost:7133/api/Authors'),
        fetch('https://localhost:7133/api/Categories'),
        fetch('https://localhost:7133/api/Books'),
      ]);

      if (authorsRes.ok) setAuthors(await authorsRes.json());
      if (categoriesRes.ok) setCategories(await categoriesRes.json());
      if (booksRes.ok) setBooks(await booksRes.json());
    } catch (err) {
      alert('Failed to load data: ' + err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const bookData = {
      title,
      description,
      publicationYear: parseInt(publicationYear),
      authorId: parseInt(authorId),
      categoryId: parseInt(categoryId),
    };

    try {
      const response = await fetch('https://localhost:7133/api/Books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookData),
      });

      if (response.ok) {
        alert('Book added successfully!');
        setTitle('');
        setDescription('');
        setPublicationYear('');
        setAuthorId('');
        setCategoryId('');
        fetchData();
      } else {
        const errorText = await response.text();
        alert('Failed to add book: ' + errorText);
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return;

    try {
      const response = await fetch(`https://localhost:7133/api/Books/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        alert('Book deleted successfully!');
        fetchData();
      } else {
        const errorText = await response.text();
        alert('Failed to delete book: ' + errorText);
      }
    } catch (err) {
      alert('Error deleting book: ' + err.message);
    }
  };

  // Start editing
  const startEdit = (book) => {
    setEditingBookId(book.id);
    setEditTitle(book.title);
    setEditDescription(book.description);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingBookId(null);
    setEditTitle('');
    setEditDescription('');
  };

  // Save edited data (PUT)
  const saveEdit = async (id) => {
    const payload = {
      title: editTitle,
      description: editDescription,
    };

    try {
      const response = await fetch(`https://localhost:7133/api/Books/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert('Book updated successfully!');
        cancelEdit();
        fetchData();
      } else {
        const errorText = await response.text();
        alert('Failed to update book: ' + errorText);
      }
    } catch (err) {
      alert('Error updating book: ' + err.message);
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
      <header
        style={{
          padding: '1rem 2rem',
          backgroundColor: '#1f2937',
          color: '#34d399',
          fontSize: '1.5rem',
          fontWeight: 'bold',
        }}
      >
        📚 Book Management Panel
      </header>

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <div
          style={{
            flex: '0 0 400px',
            padding: '2rem',
            backgroundColor: '#fff',
            borderRight: '1px solid #e5e7eb',
            overflowY: 'auto',
          }}
        >
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#1f2937' }}>
            ➕ Add New Book
          </h2>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Title:
              </label>
              <input
                type="text"
                value={title}
                required
                onChange={(e) => setTitle(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                }}
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Description:
              </label>
              <textarea
                value={description}
                required
                rows="3"
                onChange={(e) => setDescription(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                }}
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Publication Year:
              </label>
              <input
                type="number"
                value={publicationYear}
                required
                onChange={(e) => setPublicationYear(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                }}
              />
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Author:
              </label>
              <select
                value={authorId}
                required
                onChange={(e) => setAuthorId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                }}
              >
                <option value="">-- Select Author --</option>
                {authors.map((author) => (
                  <option key={author.id} value={author.id}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.5rem' }}>
                Category:
              </label>
              <select
                value={categoryId}
                required
                onChange={(e) => setCategoryId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                }}
              >
                <option value="">-- Select Category --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '0.75rem',
                backgroundColor: '#1f2937',
                color: '#34d399',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '1rem',
                cursor: 'pointer',
              }}
            >
              Add Book
            </button>
          </form>
        </div>

        <div
          style={{
            flex: 1,
            padding: '2rem',
            overflowY: 'auto',
            backgroundColor: '#f9fafb',
          }}
        >
          <h2 style={{ fontSize: '1.5rem', color: '#1f2937', marginBottom: '1rem' }}>
            📖 Added Books
          </h2>

          {books.length === 0 ? (
            <p>No books found.</p>
          ) : (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {books.map((book) => (
                <div
                  key={book.id}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '10px',
                    padding: '1.25rem',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                    position: 'relative',
                  }}
                >
                  {editingBookId === book.id ? (
                    <>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        style={{
                          width: '100%',
                          marginBottom: '0.5rem',
                          padding: '0.5rem',
                          borderRadius: '6px',
                          border: '1px solid #d1d5db',
                          fontSize: '1.1rem',
                        }}
                      />
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        rows="3"
                        style={{
                          width: '100%',
                          marginBottom: '0.5rem',
                          padding: '0.5rem',
                          borderRadius: '6px',
                          border: '1px solid #d1d5db',
                          fontSize: '1rem',
                        }}
                      />
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                        <button
                          onClick={() => saveEdit(book.id)}
                          style={{
                            backgroundColor: '#34d399',
                            border: 'none',
                            padding: '0.5rem 1rem',
                            borderRadius: '6px',
                            color: '#064e3b',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                          }}
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          style={{
                            backgroundColor: '#ef4444',
                            border: 'none',
                            padding: '0.5rem 1rem',
                            borderRadius: '6px',
                            color: '#b91c1c',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 style={{ margin: 0, color: '#111827', fontSize: '1.2rem' }}>
                        {book.title}
                      </h3>
                      <p style={{ margin: '0.5rem 0', color: '#4b5563' }}>{book.description}</p>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: '#6b7280' }}>
                        📅 {book.publicationYear} | ✍️ {book.authorName} | 🗂️ {book.categoryName}
                      </p>

                      <div style={{ position: 'absolute', top: '12px', right: '12px', display: 'flex', gap: '0.5rem' }}>
                        <button
                          onClick={() => startEdit(book)}
                          style={{
                            backgroundColor: '#3b82f6',
                            border: 'none',
                            color: 'white',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '0.8rem',
                          }}
                          title="Edit Book"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(book.id)}
                          style={{
                            backgroundColor: '#ef4444',
                            border: 'none',
                            color: 'white',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '0.8rem',
                          }}
                          title="Delete Book"
                        >
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Books;
