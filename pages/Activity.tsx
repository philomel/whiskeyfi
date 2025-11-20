import React from 'react';
import { ShoppingCart, Tag, ArrowLeftRight, List as ListIcon } from 'lucide-react';

const Activity: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-serif font-bold text-whisky-light mb-8">Market Activity</h1>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
        {['All', 'Sales', 'Listings', 'Offers', 'Transfers'].map((filter, i) => (
          <button key={filter} className={`px-4 py-2 rounded-full text-sm whitespace-nowrap border ${i === 0 ? 'bg-whisky-gold text-whisky-darkest border-whisky-gold font-bold' : 'bg-transparent border-whisky-border text-whisky-muted hover:text-whisky-light hover:border-whisky-gold'}`}>
            {filter}
          </button>
        ))}
      </div>

      <div className="bg-whisky-panel/20 border border-whisky-border rounded-xl overflow-hidden">
         {[1, 2, 3, 4, 5, 6].map((i) => (
           <div key={i} className="p-6 border-b border-whisky-border last:border-0 flex flex-col sm:flex-row items-start sm:items-center gap-6 hover:bg-whisky-panel/40 transition-colors">
             <div className="w-16 h-16 bg-whisky-panel rounded-lg overflow-hidden flex-shrink-0">
                <img src={`https://picsum.photos/seed/ac${i}/100/100`} alt="Item" className="w-full h-full object-cover" />
             </div>
             
             <div className="flex-grow">
                <div className="flex items-center gap-2 mb-1">
                  {i % 3 === 0 ? <ShoppingCart size={16} className="text-green-400"/> : i % 2 === 0 ? <ListIcon size={16} className="text-blue-400"/> : <ArrowLeftRight size={16} className="text-whisky-gold"/>}
                  <span className="text-whisky-muted text-xs uppercase font-bold tracking-wider">
                    {i % 3 === 0 ? 'Sale' : i % 2 === 0 ? 'List' : 'Transfer'}
                  </span>
                </div>
                <p className="text-whisky-light">
                   <span className="font-bold">Macallan Genesis 72yo</span> 
                   <span className="text-whisky-muted mx-1">from</span> 
                   <span className="text-whisky-gold">0x8a...2b</span>
                   <span className="text-whisky-muted mx-1">to</span>
                   <span className="text-whisky-gold">0x4c...9e</span>
                </p>
                <p className="text-xs text-whisky-muted mt-1">2 minutes ago</p>
             </div>
             
             <div className="text-right flex-shrink-0">
                <p className="text-lg font-bold text-whisky-light">12.5 ETH</p>
                <p className="text-xs text-whisky-muted">$35,420.00</p>
             </div>
           </div>
         ))}
         <div className="p-4 text-center">
           <button className="text-whisky-gold hover:text-whisky-light text-sm font-medium">Load More</button>
         </div>
      </div>
    </div>
  );
};

export default Activity;