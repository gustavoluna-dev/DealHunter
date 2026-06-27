import React from 'react';
import { Search, SlidersHorizontal, DollarSign, Store } from 'lucide-react';

export default function Filters({ filters, setFilters, stores, exchangeRate }) {
  
  const handleSearchChange = (e) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  };

  const handlePriceChange = (e) => {
    setFilters(prev => ({ ...prev, maxPrice: parseInt(e.target.value, 10) }));
  };

  const handleSortChange = (e) => {
    setFilters(prev => ({ ...prev, sortBy: e.target.value }));
  };

  const handleStoreToggle = (storeId) => {
    setFilters(prev => {
      const selectedStores = [...prev.selectedStores];
      const index = selectedStores.indexOf(storeId);
      if (index > -1) {
        selectedStores.splice(index, 1);
      } else {
        selectedStores.push(storeId);
      }
      return { ...prev, selectedStores };
    });
  };

  // Only show active stores that have at least some known presence
  const activeStores = stores.filter(store => store.isActive === 1).slice(0, 15);

  return (
    <aside className="filters-panel">
      <div className="filter-section">
        <h3>
          <Search size={14} className="logo-icon" style={{ marginRight: '6px' }} />
          Buscar Jogo
        </h3>
        <div className="search-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Ex: Cyberpunk, Witcher..."
            value={filters.search}
            onChange={handleSearchChange}
          />
          <Search className="search-icon-inside" size={16} />
        </div>
      </div>

      <div className="filter-section">
        <h3>
          <SlidersHorizontal size={14} className="logo-icon" style={{ marginRight: '6px' }} />
          Ordenar Por
        </h3>
        <select 
          className="select-input" 
          value={filters.sortBy} 
          onChange={handleSortChange}
        >
          <option value="Deal Rating">Relevância (Deal Rating)</option>
          <option value="Metacritic">Mais Populares (Crítica - Metacritic)</option>
          <option value="Reviews">Mais Populares (Jogadores - Steam)</option>
          <option value="Savings">Maior Desconto</option>
          <option value="Price">Menor Preço</option>
          <option value="Title">Título (A-Z)</option>
        </select>
      </div>

      <div className="filter-section">
        <div className="price-slider-info">
          <h3>
            <DollarSign size={14} className="logo-icon" style={{ marginRight: '4px' }} />
            Preço Máximo
          </h3>
          <span className="value">R$ {filters.maxPrice}</span>
        </div>
        <input
          type="range"
          min="20"
          max="450"
          step="10"
          className="range-input"
          value={filters.maxPrice}
          onChange={handlePriceChange}
        />
        <div className="price-slider-info" style={{ marginTop: '-4px', fontSize: '11px' }}>
          <span>R$ 20</span>
          <span>R$ 450</span>
        </div>
      </div>

      <div className="filter-section">
        <h3>
          <Store size={14} className="logo-icon" style={{ marginRight: '6px' }} />
          Filtrar Lojas
        </h3>
        <div className="stores-grid">
          {activeStores.length === 0 ? (
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Carregando lojas...</span>
          ) : (
            activeStores.map((store) => {
              const isChecked = filters.selectedStores.includes(store.storeID);
              return (
                <label 
                  key={store.storeID} 
                  className={`store-checkbox-label ${isChecked ? 'checked' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleStoreToggle(store.storeID)}
                  />
                  {store.storeName}
                </label>
              );
            })
          )}
        </div>
      </div>
    </aside>
  );
}
