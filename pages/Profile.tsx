import React, { useState } from 'react';
import { Copy, Settings, Twitter, MessageCircle, Disc } from 'lucide-react';
import NFTCard from '../components/NFTCard';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  const [activeTab, setActiveTab] = useState('collected');

  return (
    <div>
      {/* Banner */}
      <div className="h-60 bg-whisky-panel relative">
        <img src="https://picsum.photos/seed/banner/1920/400" alt="Banner" className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-whisky-darkest to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative -mt-24 mb-12">
        <div className="flex flex-col md:flex-row items-end md:items-center justify-between gap-6">
           <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
              <div className="w-40 h-40 rounded-full border-4 border-whisky-darkest overflow-hidden bg-whisky-panel shadow-xl">
                <img src="https://picsum.photos/seed/pfp/200/200" alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="text-center md:text-left mb-2">
                <h1 className="text-3xl font-bold text-whisky-light">WhiskyBaron</h1>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-1 text-whisky-gold font-mono text-sm bg-whisky-gold/10 px-2 py-1 rounded-full w-fit mx-auto md:mx-0 cursor-pointer hover:bg-whisky-gold/20 transition-colors">
                  0x71C...9A21 <Copy size={12} />
                </div>
              </div>
           </div>
           
           <div className="flex items-center gap-4 mb-4 md:mb-0">
             <div className="flex gap-2 bg-whisky-panel/50 border border-whisky-border rounded-lg p-2">
                <a href="#" className="p-2 text-whisky-muted hover:text-whisky-light transition-colors"><Twitter size={20} /></a>
                <a href="#" className="p-2 text-whisky-muted hover:text-whisky-light transition-colors"><MessageCircle size={20} /></a>
                <a href="#" className="p-2 text-whisky-muted hover:text-whisky-light transition-colors"><Disc size={20} /></a>
             </div>
             <Link to="/settings" className="p-3 border border-whisky-border rounded-lg text-whisky-light hover:bg-whisky-panel hover:border-whisky-gold transition-colors">
               <Settings size={20} />
             </Link>
           </div>
        </div>

        <p className="text-center md:text-left mt-6 text-whisky-light/80 max-w-2xl">
          Collector of rare single malts and sherry bombs. Always looking for pre-1980 bottlings.
        </p>

        {/* Tabs */}
        <div className="mt-12 border-b border-whisky-border flex gap-8 overflow-x-auto pb-1 no-scrollbar">
          {['collected', 'created', 'favorites', 'listed'].map((tab) => (
            <button 
              key={tab}
              className={`pb-3 px-2 text-sm font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${activeTab === tab ? 'text-whisky-gold border-b-2 border-whisky-gold' : 'text-whisky-muted hover:text-whisky-light'}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
           {Array.from({length: 4}).map((_, i) => (
             // @ts-ignore
              <NFTCard key={i} nft={{
                id: `p${i}`,
                name: `Collection Item #${i}`,
                collection: 'Personal Stash',
                image: `https://picsum.photos/seed/col${i}/400/400`,
                price: 2.1 + i,
                currency: 'ETH',
                likes: 5
              }} />
           ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;