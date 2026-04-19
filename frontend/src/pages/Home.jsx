import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X, Filter } from 'lucide-react';
import api from '../api';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({ name: '', price: '', description: '', image_url: '', categoryId: '' });
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    try {
      const url = selectedCategory ? `/products?categoryId=${selectedCategory}` : '/products';
      const res = await api.get(url);
      setProducts(res.data);
    } catch (err) {
      console.error('Error fetching products', err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.data);
    } catch (err) {
      console.error('Error fetching categories', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...formData, price: parseFloat(formData.price), categoryId: formData.categoryId ? parseInt(formData.categoryId) : null };
      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, payload);
      } else {
        await api.post('/products', payload);
      }
      setShowModal(false);
      setEditingProduct(null);
      setFormData({ name: '', price: '', description: '', image_url: '', categoryId: '' });
      fetchProducts();
    } catch (err) {
      alert('Action failed. Make sure you are logged in.');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      description: product.description,
      image_url: product.image_url,
      categoryId: product.categoryId || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        fetchProducts();
      } catch (err) {
        alert('Delete failed');
      }
    }
  };

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: '800' }}>Our Products</h2>
          <p style={{ color: 'var(--text-muted)' }}>Explore our latest collection</p>
        </div>
        {token && (
          <button className="btn btn-primary" onClick={() => { setEditingProduct(null); setFormData({ name: '', price: '', description: '', image_url: '', categoryId: '' }); setShowModal(true); }}>
            <Plus size={20} /> Add Product
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <Filter size={20} color="var(--text-muted)" />
        <button 
          className={`btn ${selectedCategory === null ? 'btn-primary' : 'btn-outline'}`}
          onClick={() => setSelectedCategory(null)}
          style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
        >
          All
        </button>
        {categories.map(cat => (
          <button 
            key={cat.id}
            className={`btn ${selectedCategory === cat.id ? 'btn-primary' : 'btn-outline'}`}
            onClick={() => setSelectedCategory(cat.id)}
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid">
        {products.map((product) => (
          <div key={product.id} className="card">
            <div style={{ position: 'relative' }}>
              <img src={product.image_url} alt={product.name} style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
              {product.category && (
                <span style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(255,255,255,0.9)', padding: '2px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary)' }}>
                  {product.category.name}
                </span>
              )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700' }}>{product.name}</h3>
              <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>${product.price}</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: '0.5rem 0 1.5rem', minHeight: '40px' }}>{product.description}</p>
            {token && (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }} onClick={() => handleEdit(product)}>
                  <Edit size={16} /> Edit
                </button>
                <button className="btn btn-outline" style={{ flex: 1, padding: '0.5rem', color: 'red', borderColor: '#fee2e2' }} onClick={() => handleDelete(product.id)}>
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', margin: '1rem', border: 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700' }}>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setShowModal(false)} style={{ background: 'var(--background)', border: 'none', cursor: 'pointer', borderRadius: '50%', padding: '5px' }}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: '600' }}>Product Name</label>
              <input className="input" placeholder="e.g. Wireless Headphones" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: '600' }}>Price ($)</label>
                  <input className="input" type="number" step="0.01" placeholder="99.99" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: '600' }}>Category</label>
                  <select className="input" value={formData.categoryId} onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}>
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: '600' }}>Description</label>
              <textarea className="input" placeholder="Describe the product..." rows="3" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} style={{ fontFamily: 'inherit', resize: 'none' }} />
              
              <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: '600' }}>Image URL</label>
              <input className="input" placeholder="https://example.com/image.jpg" value={formData.image_url} onChange={(e) => setFormData({ ...formData, image_url: e.target.value })} />
              
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem', fontSize: '1rem', marginTop: '1rem' }}>
                {editingProduct ? 'Update Product' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
