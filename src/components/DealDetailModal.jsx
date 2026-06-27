import React, { useState, useEffect } from 'react';
import { X, Calendar, Award, ThumbsUp, ShoppingCart, TrendingDown } from 'lucide-react';

export default function DealDetailModal({ dealId, onClose, stores, exchangeRate }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!dealId) return;
    
    setLoading(true);
    setError(null);
    
    fetch(`https://www.cheapshark.com/api/1.0/deals?id=${dealId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Falha ao carregar detalhes da oferta.');
        }
        return res.json();
      })
      .then((jsonData) => {
        setData(jsonData);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, [dealId]);

  if (!dealId) return null;

  // Resolve store name
  const getStoreName = (storeId) => {
    const store = stores.find((s) => s.storeID === storeId);
    return store ? store.storeName : `Loja ${storeId}`;
  };

  // Format date from UNIX timestamp
  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} title="Fechar">
          <X size={20} />
        </button>

        {loading && (
          <div className="loading-wrapper" style={{ minHeight: '300px' }}>
            <div className="spinner"></div>
            <p>Carregando informações do jogo...</p>
          </div>
        )}

        {error && (
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <p className="error-message">{error}</p>
            <button className="card-action-btn" style={{ maxWidth: '150px', margin: '20px auto 0 auto' }} onClick={onClose}>
              Voltar
            </button>
          </div>
        )}

        {!loading && !error && data && (
          <div className="modal-grid">
            <div className="modal-art-side">
              <img 
                src={data.gameInfo.thumb || 'https://via.placeholder.com/300x400?text=Sem+Imagem'} 
                alt={data.gameInfo.name} 
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=300&auto=format&fit=crop';
                }}
              />
              <div className="modal-art-overlay"></div>
            </div>

            <div className="modal-info-side">
              <h2 className="modal-title">{data.gameInfo.name}</h2>
              
              <div className="modal-meta-row">
                {data.gameInfo.releaseDate > 0 && (
                  <span className="meta-pill">
                    <Calendar size={13} className="logo-icon" />
                    Lançamento: {formatDate(data.gameInfo.releaseDate)}
                  </span>
                )}
                {parseInt(data.gameInfo.metacriticScore) > 0 && (
                  <a 
                    href={`https://www.metacritic.com${data.gameInfo.metacriticLink}`} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="meta-pill metacritic"
                    title="Ver no Metacritic"
                  >
                    <Award size={13} />
                    Metacritic: {data.gameInfo.metacriticScore}
                  </a>
                )}
                {data.gameInfo.steamRatingPercent && data.gameInfo.steamRatingPercent !== "0" && (
                  <span className="meta-pill steam" title={`${data.gameInfo.steamRatingCount} avaliações na Steam`}>
                    <ThumbsUp size={13} />
                    Steam: {data.gameInfo.steamRatingText} ({data.gameInfo.steamRatingPercent}%)
                  </span>
                )}
              </div>

              {data.cheapestPrice && data.cheapestPrice.price && (
                <div className="filter-section">
                  <h3 className="modal-section-title">Recorde de Preço</h3>
                  <div className="deal-history-box">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <TrendingDown size={24} style={{ color: 'var(--accent-green)', filter: 'drop-shadow(0 0 5px rgba(0,255,102,0.3))' }} />
                      <div>
                        <span className="history-label">Menor preço já registrado</span>
                        <div className="history-date">Registrado em {formatDate(data.cheapestPrice.date)}</div>
                      </div>
                    </div>
                    <div className="history-price">R$ {(parseFloat(data.cheapestPrice.price) * exchangeRate).toFixed(2).replace('.', ',')}</div>
                  </div>
                </div>
              )}

              <div className="filter-section">
                <h3 className="modal-section-title">Oferta Atual & Comparativos</h3>
                <div className="modal-deals-list">
                  {/* Current Deal */}
                  <div className="modal-deal-item" style={{ borderColor: 'var(--accent-cyan)', backgroundColor: 'rgba(0, 240, 255, 0.03)' }}>
                    <div className="modal-deal-store">
                      <span className="store-tag" style={{ backgroundColor: 'rgba(0,240,255,0.1)', borderColor: 'rgba(0,240,255,0.2)', color: 'var(--accent-cyan)' }}>
                        Esta Oferta
                      </span>
                      {getStoreName(data.gameInfo.storeID)}
                    </div>
                    <div className="modal-deal-prices">
                      {Math.round(parseFloat(data.gameInfo.savings)) > 0 && (
                        <span className="modal-deal-savings">-{Math.round(parseFloat(data.gameInfo.savings))}%</span>
                      )}
                      <span className="modal-deal-sale" style={{ color: 'var(--accent-cyan)' }}>
                        R$ {(parseFloat(data.gameInfo.salePrice) * exchangeRate).toFixed(2).replace('.', ',')}
                      </span>
                      <a 
                        href={`https://www.cheapshark.com/redirect?dealID=${dealId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="modal-deal-link"
                      >
                        Ir para Loja
                        <ShoppingCart size={12} />
                      </a>
                    </div>
                  </div>

                  {/* Other stores / Cheaper stores */}
                  {data.cheaperStores && data.cheaperStores.length > 0 ? (
                    data.cheaperStores.map((storeDeal) => {
                      const savings = Math.round(((parseFloat(storeDeal.retailPrice) - parseFloat(storeDeal.salePrice)) / parseFloat(storeDeal.retailPrice)) * 100);
                      return (
                        <div key={storeDeal.dealID} className="modal-deal-item">
                          <div className="modal-deal-store">
                            {getStoreName(storeDeal.storeID)}
                          </div>
                          <div className="modal-deal-prices">
                            {savings > 0 && (
                              <span className="modal-deal-savings">-{savings}%</span>
                            )}
                            <span className="modal-deal-sale">
                              R$ {(parseFloat(storeDeal.salePrice) * exchangeRate).toFixed(2).replace('.', ',')}
                            </span>
                            <a 
                              href={`https://www.cheapshark.com/redirect?dealID=${storeDeal.dealID}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="modal-deal-link"
                            >
                              Ir para Loja
                              <ShoppingCart size={12} />
                            </a>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center', padding: '10px' }}>
                      Não há outras ofertas disponíveis no momento para este jogo.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
