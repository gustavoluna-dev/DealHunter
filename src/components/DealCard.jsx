import React from 'react';
import { Heart, ExternalLink, Star } from 'lucide-react';

export default function DealCard({ deal, stores, isWishlisted, onToggleWishlist, onViewDetails, exchangeRate }) {
  // Resolve store name
  const getStoreName = (storeId) => {
    const store = stores.find((s) => s.storeID === storeId);
    return store ? store.storeName : `Loja ${storeId}`;
  };

  const discountPercent = Math.round(parseFloat(deal.savings));
  const retailPrice = (parseFloat(deal.normalPrice) * exchangeRate).toFixed(2);
  const salePrice = (parseFloat(deal.salePrice) * exchangeRate).toFixed(2);
  const dealRating = parseFloat(deal.dealRating).toFixed(1);

  // Fallback image if thumb is missing or invalid
  const imageUrl = deal.thumb || 'https://via.placeholder.com/300x120?text=Sem+Imagem';

  return (
    <div className="deal-card">
      <div className="card-header-image">
        <img 
          src={imageUrl} 
          alt={deal.title} 
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=300&auto=format&fit=crop';
          }}
        />
        {discountPercent > 0 && (
          <div className="card-savings-badge">
            -{discountPercent}%
          </div>
        )}
        <button 
          className={`wishlist-toggle-btn ${isWishlisted ? 'in-wishlist' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(deal);
          }}
          title={isWishlisted ? "Remover da lista de desejos" : "Adicionar à lista de desejos"}
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="card-body">
        <h3 className="card-title" title={deal.title}>{deal.title}</h3>
        
        <div className="card-meta-row">
          <span className="store-tag">
            {getStoreName(deal.storeID)}
          </span>
          {parseFloat(deal.dealRating) > 0 && (
            <div className="deal-rating-indicator" title="Nota da oferta (calculada pelo CheapShark com base no desconto e preço histórico)">
              <Star size={13} className="logo-icon" fill="currentColor" />
              <span className="deal-rating-val">{dealRating}</span>
              <span>/10</span>
            </div>
          )}
        </div>

        <div className="price-row">
          {discountPercent > 0 && (
            <span className="retail-price">R$ {retailPrice.replace('.', ',')}</span>
          )}
          <span className="sale-price">R$ {salePrice.replace('.', ',')}</span>
        </div>

        <button 
          className="card-action-btn"
          onClick={() => onViewDetails(deal.dealID || deal.cheapestDealID)}
        >
          Ver Detalhes
          <ExternalLink size={14} />
        </button>
      </div>
    </div>
  );
}
