import React from 'react';
import { Gamepad2, Percent, Search, Heart } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, wishlistCount }) {
  return (
    <header className="app-header">
      <div className="logo" onClick={() => setActiveTab('deals')} style={{ cursor: 'pointer' }}>
        <Gamepad2 className="logo-icon" size={32} />
        <span>DEAL</span>HUNTER
      </div>
      <nav className="nav-menu">
        <button
          className={`nav-btn ${activeTab === 'deals' ? 'active' : ''}`}
          onClick={() => setActiveTab('deals')}
        >
          <Percent size={18} />
          Ofertas
        </button>
        <button
          className={`nav-btn ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
        >
          <Search size={18} />
          Pesquisar
        </button>
        <button
          className={`nav-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
          onClick={() => setActiveTab('wishlist')}
        >
          <Heart size={18} />
          Wishlist
          {wishlistCount > 0 && (
            <span className="wishlist-badge">{wishlistCount}</span>
          )}
        </button>
      </nav>
    </header>
  );
}
