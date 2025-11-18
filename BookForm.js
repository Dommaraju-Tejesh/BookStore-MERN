import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function BookForm() {
  const [form, setForm] = useState({ title: '', author: '', description: '', publisherYear: '', price: '' });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const onChange = e => setForm({...form, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    // simple client-side validation
    if (!form.title || !form.author) {
      setErrors({ general: 'Title and Author are required' });
      return;
    }
    try {
      await API.post('/books', {
        title: form.title,
        author: form.author,
        description: form.description,
        publisherYear: form.publisherYear ? Number(form.publisherYear) : undefined,
        price: form.price ? Number(form.price) : undefined
      });
      navigate('/');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Failed to create';
      setErrors({ general: msg });
    }
  };

  return (
    <div className="col-md-8">
      <form onSubmit={handleSubmit}>
        {errors.general && <div className="alert alert-danger">{errors.general}</div>}
        <div className="mb-3">
          <label>Title</label>
          <input name="title" className="form-control" value={form.title} onChange={onChange} />
        </div>
        <div className="mb-3">
          <label>Author</label>
          <input name="author" className="form-control" value={form.author} onChange={onChange} />
        </div>
        <div className="mb-3">
          <label>Description</label>
          <textarea name="description" className="form-control" value={form.description} onChange={onChange} />
        </div>
        <div className="mb-3">
          <label>Publisher Year</label>
          <input name="publisherYear" className="form-control" value={form.publisherYear} onChange={onChange} />
        </div>
        <div className="mb-3">
          <label>Price</label>
          <input name="price" type="number" step="0.01" className="form-control" value={form.price} onChange={onChange} />
        </div>
        <button className="btn btn-primary">Add Book</button>
      </form>
    </div>
  );
}
