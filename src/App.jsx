import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Filters from './components/Filters';
import DealCard from './components/DealCard';
import Wishlist from './components/Wishlist';
import DealDetailModal from './components/DealDetailModal';
import { Sparkles, Gamepad2, Info } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('deals'); // 'deals' | 'search' | 'wishlist'
  const [stores, setStores] = useState([]);
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [exchangeRate, setExchangeRate] = useState(5.50); // Fallback do dólar em reais (R$)

  // Filters State
  const [filters, setFilters] = useState({
    search: '',
    maxPrice: 450, // Preço máximo padrão em R$ (cerca de U$ 80)
    sortBy: 'Deal Rating',
    selectedStores: [],
  });

  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Wishlist State (persisted in localStorage)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('dealhunter_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Erro ao carregar wishlist do localStorage", e);
      return [];
    }
  });

  // Selected Deal for details modal
  const [selectedDealId, setSelectedDealId] = useState(null);

  // Persist Wishlist
  useEffect(() => {
    localStorage.setItem('dealhunter_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(filters.search);
    }, 500);

    return () => clearTimeout(handler);
  }, [filters.search]);

  // Fetch exchange rate on mount
  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => {
        if (!res.ok) throw new Error('Falha ao obter cotação.');
        return res.json();
      })
      .then((data) => {
        if (data && data.rates && data.rates.BRL) {
          setExchangeRate(data.rates.BRL);
        }
      })
      .catch((err) => {
        console.warn("Usando cotação padrão: 1 USD = 5.50 BRL", err);
      });
  }, []);

  // Fetch stores on mount
  useEffect(() => {
    fetch('https://www.cheapshark.com/api/1.0/stores')
      .then((res) => {
        if (!res.ok) throw new Error('Erro ao carregar lista de lojas.');
        return res.json();
      })
      .then((data) => {
        // Sort stores alphabetically
        const activeStores = data.filter(s => s.isActive === 1);
        setStores(activeStores);
      })
      .catch((err) => {
        console.error(err);
        setError('Não foi possível carregar as lojas parceiras.');
      });
  }, []);

  // Fetch deals based on active tab, search and filters
  useEffect(() => {
    // If wishlist tab is active, we don't query the API for deals grid
    if (activeTab === 'wishlist') return;

    setLoading(true);
    setError(null);

    const url = new URL('https://www.cheapshark.com/api/1.0/deals');
    url.searchParams.append('pageSize', '24');
    
    // Converte o limite máximo de preço de R$ (BRL) para U$ (USD) para a chamada da API
    const upperPriceUSD = (filters.maxPrice / exchangeRate).toFixed(2);
    url.searchParams.append('upperPrice', upperPriceUSD);
    url.searchParams.append('sortBy', filters.sortBy);

    if (filters.selectedStores.length > 0) {
      url.searchParams.append('storeID', filters.selectedStores.join(','));
    }

    // Only apply title search in search tab, or if there's active text
    if (activeTab === 'search' && debouncedSearch.trim() !== '') {
      url.searchParams.append('title', debouncedSearch);
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Falha ao obter ofertas da API.');
        return res.json();
      })
      .then((data) => {
        setDeals(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Ocorreu um erro ao carregar as ofertas. Tente novamente mais tarde.');
        setLoading(false);
      });
  }, [activeTab, debouncedSearch, filters.maxPrice, filters.sortBy, filters.selectedStores, exchangeRate]);

  const handleToggleWishlist = (deal) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.title === deal.title);
      if (exists) {
        return prev.filter((item) => item.title !== deal.title);
      } else {
        return [...prev, deal];
      }
    });
  };

  const isGameWishlisted = (title) => {
    return wishlist.some((item) => item.title === title);
  };

  return (
    <div className="app-container">
      <Header 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        wishlistCount={wishlist.length} 
      />

      <main className="dashboard-layout">
        {/* We only show filters on Deals and Search tabs */}
        {activeTab !== 'wishlist' ? (
          <Filters 
            filters={filters} 
            setFilters={setFilters} 
            stores={stores} 
            exchangeRate={exchangeRate}
          />
        ) : (
          <aside className="filters-panel">
            <div className="filter-section">
              <h3>
                <Sparkles size={14} className="logo-icon" style={{ marginRight: '6px' }} />
                Minha Wishlist
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Aqui ficam guardados todos os jogos que você favoritou.
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '8px' }}>
                Os dados são salvos localmente no seu navegador para que você não os perca ao recarregar.
              </p>
            </div>
          </aside>
        )}

        <div className="main-content-area">
          {activeTab === 'wishlist' ? (
            <Wishlist 
              wishlist={wishlist} 
              stores={stores} 
              onToggleWishlist={handleToggleWishlist} 
              onViewDetails={setSelectedDealId}
              onGoToDeals={() => setActiveTab('deals')}
              exchangeRate={exchangeRate}
            />
          ) : (
            <div className="content-panel">
              <div className="results-meta">
                <div>
                  {activeTab === 'search' && debouncedSearch ? (
                    <>
                      Resultados para "<span className="count">{debouncedSearch}</span>"
                    </>
                  ) : (
                    "Principais Ofertas do Momento"
                  )}
                </div>
                <div>
                  Mostrando <span className="count">{deals.length}</span> resultados
                </div>
              </div>

              {loading && (
                <div className="loading-wrapper">
                  <div className="spinner"></div>
                  <p>Buscando as melhores ofertas do mercado...</p>
                </div>
              )}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              {!loading && !error && deals.length === 0 && (
                <div className="empty-state">
                  <Gamepad2 className="empty-state-icon" size={48} />
                  <h3>Nenhuma oferta encontrada</h3>
                  <p>Tente ajustar os filtros de preço, alterar a ordenação ou buscar por outro termo.</p>
                </div>
              )}

              {!loading && !error && deals.length > 0 && (
                <div className="cards-grid">
                  {deals.map((deal) => (
                    <DealCard 
                      key={deal.dealID} 
                      deal={deal} 
                      stores={stores} 
                      isWishlisted={isGameWishlisted(deal.title)}
                      onToggleWishlist={handleToggleWishlist}
                      onViewDetails={setSelectedDealId}
                      exchangeRate={exchangeRate}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>
          DealHunter © {new Date().getFullYear()} — Desenvolvido em React JS. 
          Dados fornecidos por <a href="https://apidocs.cheapshark.com/" target="_blank" rel="noopener noreferrer">CheapShark API</a>.
        </p>
      </footer>

      {/* Details Modal */}
      {selectedDealId && (
        <DealDetailModal 
          dealId={selectedDealId} 
          stores={stores} 
          onClose={() => setSelectedDealId(null)} 
          exchangeRate={exchangeRate}
        />
      )}
    </div>
  );
}

export default App;
