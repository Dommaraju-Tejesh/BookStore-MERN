import React, { useEffect, useState } from 'react';
import API from '../api';
import { useParams, useNavigate } from 'react-router-dom';

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', author: '', description: '', publisherYear: '', price: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get(`/books/${id}`);
        const data = res.data.data;
        setForm({
          title: data.title || '',
          author: data.author || '',
          description: data.description || '',
          publisherYear: data.publisherYear || '',
          price: data.price || ''
        });
      } catch (err) {
        setError('Failed to load book');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/books/${id}`, {
        title: form.title,
        author: form.author,
        description: form.description,
        publisherYear: form.publisherYear ? Number(form.publisherYear) : undefined,
        price: form.price ? Number(form.price) : undefined
      });
      navigate('/');
    } catch (err) {
      setError('Update failed');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <form onSubmit={handleSubmit} className="col-md-8">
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
      <button className="btn btn-primary">Update Book</button>
    </form>
  );
}
