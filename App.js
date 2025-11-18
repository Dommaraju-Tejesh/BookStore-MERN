import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BookList from './components/BookList';
import EditBook from './components/EditBook';
import BookForm from './components/BookForm';

export default function App() {
  return (
    <Router>
      <div className="container py-5">
        <h1 className="text-center mb-4">Book App Store</h1>
        <nav className="mb-4">
          <Link to="/" className="btn btn-primary">Home</Link>{' '}
          <Link to="/add" className="btn btn-success">Add New Book</Link>
        </nav>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/add" element={<BookForm />} />
          <Route path="/edit/:id" element={<EditBook />} />
        </Routes>
      </div>
    </Router>
  );
}
