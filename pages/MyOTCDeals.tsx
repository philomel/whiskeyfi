import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const MyOTCDeals: React.FC = () => {
  const [activeTab, setActiveTab] = useState('listings');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif font-bold text-whisky-light">My OTC Deals</h1>
        <button className="flex items-center gap-2 bg-whisky-gold text-whisky-darkest font-bold px-4 py-2 rounded hover:bg-whisky-light transition-colors">
          <PlusCircle size={18} /> Create New Deal
        </button>
      </div>

      <div className="flex border-b border-whisky-border mb-8">
         {['listings', 'my_offers', 'received_offers'].map((tab) => (
           <button 
             key={tab}
             className={`px-6 py-3 text-sm font-medium capitalize ${activeTab === tab ? 'text-whisky-gold border-b-2 border-whisky-gold' : 'text-whisky-muted hover:text-whisky-light'}`}
             onClick={() => setActiveTab(tab)}
           >
             {tab.replace('_', ' ')}
           </button>
         ))}
      </div>

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'listings' && (
          <div className="bg-whisky-panel/30 border border-whisky-border rounded-lg p-6 text-center py-12">
            <p className="text-whisky-muted">You haven't listed any OTC deals yet.</p>
          </div>
        )}

        {activeTab === 'my_offers' && (
          <div className="bg-whisky-panel/30 border border-whisky-border rounded-lg p-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded bg-black border border-whisky-border"></div>
                <div>
                  <h3 className="font-bold text-whisky-light">LayerZero SAFT</h3>
                  <p className="text-xs text-whisky-muted">Your Offer: $145,000</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 rounded text-xs font-bold border border-yellow-500/30">PENDING</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOTCDeals;