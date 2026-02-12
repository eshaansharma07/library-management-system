import React, { useState } from "react";
import "./App.css";

function App() {

  const [books, setBooks] = useState([
    { id: 1, title: "Atomic Habits", author: "James Clear" },
    { id: 2, title: "Deep Work", author: "Cal Newport" },
    { id: 3, title: "Clean Code", author: "Robert C. Martin" }
  ]);

  const [search, setSearch] = useState("");

  const addBook = (title, author) => {
    const newBook = {
      id: Date.now(),
      title,
      author
    };
    setBooks([...books, newBook]);
  };

  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>📚 Library Management System</h1>

      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <BookForm addBook={addBook} />

      <BookList books={filteredBooks} removeBook={removeBook} />
    </div>
  );
}

function BookForm({ addBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author) return;
    addBook(title, author);
    setTitle("");
    setAuthor("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <button type="submit">Add Book</button>
    </form>
  );
}

function BookList({ books, removeBook }) {
  return (
    <div className="book-list">
      {books.length === 0 ? (
        <p>No books found.</p>
      ) : (
        books.map(book => (
          <div key={book.id} className="book-item">
            <div>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>
            <button onClick={() => removeBook(book.id)}>Remove</button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
