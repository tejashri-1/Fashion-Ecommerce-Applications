import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import './Admin.css';

export default function Admin() {
  const { adminLogout } = useAuth();
  const { cartTotal } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-page">

      {/* TOP BAR */}
      <div className="admin-topbar">
        <h1 className="admin-brand">LUMAUX — Admin</h1>
        <button className="admin-logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="admin-container">

        {/* STATS */}
        <div className="admin-stats">
          <div className="admin-stat-card">
            <p className="stat-label">Total Products</p>
            <h2 className="stat-value">{products.length}</h2>
          </div>
          <div className="admin-stat-card">
            <p className="stat-label">Promo Codes</p>
            <h2 className="stat-value">3</h2>
          </div>
          <div className="admin-stat-card">
            <p className="stat-label">Cart Value</p>
            <h2 className="stat-value">${cartTotal.toFixed(2)}</h2>
          </div>
        </div>

        {/* PROMO CODES TABLE */}
        <div className="admin-section">
          <h2 className="admin-section-title">Promo Codes</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Discount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>LUMAUX10</td><td>10%</td><td><span className="badge-active">Active</span></td></tr>
              <tr><td>LUMAUX20</td><td>20%</td><td><span className="badge-active">Active</span></td></tr>
              <tr><td>SAVE50</td><td>50%</td><td><span className="badge-active">Active</span></td></tr>
            </tbody>
          </table>
        </div>

        {/* PRODUCTS TABLE */}
        <div className="admin-section">
          <h2 className="admin-section-title">Products</h2>
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Price</th>
                <th>Category</th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>${p.price}</td>
                  <td>{p.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}