import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { NFT } from '../types';

interface NFTCardProps {
  nft: NFT;
}

const NFTCard: React.FC<NFTCardProps> = ({ nft }) => {
  return (
    <div className="group bg-whisky-panel/40 border border-whisky-border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,165,116,0.1)] hover:border-whisky-gold/50 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={nft.image} 
          alt={nft.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button className="absolute top-3 right-3 p-2 bg-black/40 backdrop-blur-sm rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-whisky-gold hover:text-black">
          <Heart size={16} />
        </button>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs text-whisky-gold font-medium uppercase tracking-wider truncate">{nft.collection}</p>
            <h3 className="text-whisky-light font-semibold truncate pr-2">{nft.name}</h3>
          </div>
        </div>
        <div className="flex justify-between items-end mt-4">
          <div>
            <p className="text-xs text-whisky-muted">Price</p>
            <p className="text-whisky-light font-medium">{nft.price} {nft.currency}</p>
          </div>
          <Link 
            to={`/nft/${nft.id}`}
            className="text-xs font-bold text-whisky-darkest bg-whisky-gold px-3 py-1.5 rounded hover:bg-whisky-light transition-colors"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NFTCard;