import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, Share2, Eye, Clock, Tag } from 'lucide-react';

const NFTDetail: React.FC = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'description' | 'properties' | 'history'>('description');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image */}
        <div className="space-y-6">
          <div className="aspect-square rounded-2xl overflow-hidden border border-whisky-border shadow-2xl shadow-black/50">
            <img src={`https://picsum.photos/seed/whisky${id}/800/800`} alt="NFT" className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-2 gap-4 bg-whisky-panel/30 border border-whisky-border rounded-lg p-4">
             <div className="text-center">
               <h4 className="text-xs text-whisky-muted uppercase tracking-widest">Alcohol By Volume</h4>
               <p className="text-xl font-serif text-whisky-light">56.8%</p>
             </div>
             <div className="text-center border-l border-whisky-border">
               <h4 className="text-xs text-whisky-muted uppercase tracking-widest">Cask Type</h4>
               <p className="text-xl font-serif text-whisky-light">Sherry Butt</p>
             </div>
          </div>
        </div>

        {/* Right: Info */}
        <div className="space-y-8">
          <div>
            <div className="flex justify-between items-start">
              <Link className="text-whisky-gold font-medium hover:underline" to="#">Distillery Rare Collection</Link>
              <div className="flex gap-2">
                <button className="p-2 border border-whisky-border rounded hover:bg-whisky-panel text-whisky-muted hover:text-whisky-light"><Share2 size={18} /></button>
                <button className="p-2 border border-whisky-border rounded hover:bg-whisky-panel text-whisky-muted hover:text-whisky-light"><Heart size={18} /></button>
              </div>
            </div>
            <h1 className="text-4xl font-serif font-bold text-whisky-light mt-2">Highland Park 50 Year Old #{id}</h1>
            <div className="flex items-center gap-4 mt-4 text-sm">
              <p className="text-whisky-muted">Owned by <span className="text-whisky-gold">@WhiskyBaron</span></p>
              <div className="flex items-center gap-1 text-whisky-muted"><Eye size={14} /> 1,204 views</div>
              <div className="flex items-center gap-1 text-whisky-muted"><Heart size={14} /> 45 favorites</div>
            </div>
          </div>

          {/* Pricing Panel */}
          <div className="bg-whisky-panel/40 border border-whisky-border rounded-xl p-6">
            <p className="text-whisky-muted text-sm mb-1">Current Price</p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-whisky-light">4.5 ETH</span>
              <span className="text-whisky-muted">($12,450.00)</span>
            </div>
            
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button className="flex-1 bg-whisky-gold text-whisky-darkest font-bold py-3 rounded-lg hover:bg-whisky-light transition-colors shadow-[0_0_15px_rgba(212,165,116,0.3)]">
                Buy Now
              </button>
              <button className="flex-1 bg-transparent border border-whisky-gold text-whisky-gold font-bold py-3 rounded-lg hover:bg-whisky-gold/10 transition-colors">
                Make Offer
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div>
             <div className="flex border-b border-whisky-border mb-4">
               {['description', 'properties', 'history'].map((tab) => (
                 <button 
                   key={tab}
                   className={`px-6 py-3 text-sm font-medium capitalize ${activeTab === tab ? 'text-whisky-gold border-b-2 border-whisky-gold' : 'text-whisky-muted hover:text-whisky-light'}`}
                   onClick={() => setActiveTab(tab as any)}
                 >
                   {tab}
                 </button>
               ))}
             </div>
             <div className="min-h-[200px]">
               {activeTab === 'description' && (
                 <div className="text-whisky-light/80 leading-relaxed space-y-4">
                   <p>A rare single cask bottling from the legendary Highland Park distillery. Matured for 50 years in a first-fill European Oak Sherry Butt. This is a digital deed of ownership (NFT) representing the physical bottle stored in our bonded warehouse in Scotland.</p>
                   <p><strong>Tasting Notes:</strong> Rich dried fruits, aromatic peat smoke, and heather honey sweetness.</p>
                 </div>
               )}
               {activeTab === 'properties' && (
                 <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {['Distillery: Highland Park', 'Age: 50 Years', 'Region: Islands', 'ABV: 56.8%', 'Bottle Size: 70cl'].map(prop => (
                      <div key={prop} className="bg-whisky-panel/30 border border-whisky-border p-3 rounded text-center">
                        <p className="text-xs text-whisky-gold uppercase">{prop.split(':')[0]}</p>
                        <p className="text-sm text-whisky-light font-medium">{prop.split(':')[1]}</p>
                      </div>
                    ))}
                 </div>
               )}
               {activeTab === 'history' && (
                 <div className="space-y-4">
                    {[1,2,3].map(i => (
                      <div key={i} className="flex items-center justify-between text-sm border-b border-whisky-border pb-2">
                        <div className="flex items-center gap-2">
                           <span className="bg-whisky-gold/20 text-whisky-gold px-2 py-0.5 rounded text-xs font-bold">SALE</span>
                           <span className="text-whisky-light">@User{i}</span>
                        </div>
                        <div className="text-right">
                          <p className="text-whisky-light font-medium">{4.5 - (i*0.2)} ETH</p>
                          <p className="text-xs text-whisky-muted">{i} months ago</p>
                        </div>
                      </div>
                    ))}
                 </div>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
// Need Link imported
import { Link } from 'react-router-dom';
export default NFTDetail;