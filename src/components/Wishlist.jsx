import React from 'react';
import { HeartOff, ArrowRight } from 'lucide-react';
import DealCard from './DealCard';

export default function Wishlist({ wishlist, stores, onToggleWishlist, onViewDetails, onGoToDeals, exchangeRate }) {
  if (wishlist.length === 0) {
    return (
      <div className="empty-state">
        <HeartOff className="empty-state-icon" size={48} />
        <h3>Sua Wishlist está vazia</h3>
        <p>Você ainda não favoritou nenhum jogo. Explore as ofertas atuais e salve seus jogos preferidos aqui!</p>
        <button className="card-action-btn" style={{ maxWidth: '240px', marginTop: '10px' }} onClick={onGoToDeals}>
          Explorar Ofertas
          <ArrowRight size={14} />
        </button>
      </div>
    );
  }

  return (
    <div className="content-panel">
      <div className="results-meta">
        <div>
          Mostrando <span className="count">{wishlist.length}</span> {wishlist.length === 1 ? 'jogo favoritado' : 'jogos favoritados'}
        </div>
      </div>
      <div className="cards-grid">
        {wishlist.map((game) => (
          <DealCard
            key={game.dealID || game.cheapestDealID || game.title}
            deal={game}
            stores={stores}
            isWishlisted={true}
            onToggleWishlist={onToggleWishlist}
            onViewDetails={onViewDetails}
            exchangeRate={exchangeRate}
          />
        ))}
      </div>
    </div>
  );
}
