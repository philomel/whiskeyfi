import React from 'react';
import { Search } from 'lucide-react';
import OTCCard from '../components/OTCCard';
import { Link } from 'react-router-dom';

const OTCDeals: React.FC = () => {
  const deals = [
    { id: '1', project: 'LayerZero', logo: 'https://picsum.photos/seed/lz/100/100', type: 'WANT_TO_SELL', fdv: '$3.2B', amount: '$150,000', dealType: 'SAFT', listedDate: '2h ago' },
    { id: '2', project: 'StarkWare', logo: 'https://picsum.photos/seed/sw/100/100', type: 'WANT_TO_BUY', fdv: '$8B', amount: '$500,000+', dealType: 'Equity', listedDate: '5h ago' },
    { id: '3', project: 'ZkSync', logo: 'https://picsum.photos/seed/zk/100/100', type: 'WANT_TO_SELL', fdv: '$1.5B', amount: '$50,000', dealType: 'Token Warrant', listedDate: '1d ago' },
    { id: '4', project: 'OpenSea', logo: 'https://picsum.photos/seed/os/100/100', type: 'WANT_TO_SELL', fdv: '$13B', amount: '$200,000', dealType: 'Equity', listedDate: '2d ago' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-serif font-bold text-whisky-light mb-4">OTC Trading Desk</h1>
        <p className="text-whisky-muted max-w-2xl mx-auto">
          Private deals for high-value assets. Verified counterparties. Submit interest in partnership with SecondLane.
        </p>
        <div className="mt-8 flex justify-center">
           <Link to="/otc/my-deals" className="text-whisky-gold hover:underline">Manage My Deals</Link>
        </div>
      </div>

      {/* Search & Toolbar */}
      <div className="bg-whisky-panel/20 border border-whisky-border p-4 rounded-xl mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
           <input 
             type="text" 
             placeholder="Search by project name..." 
             className="w-full bg-whisky-dark border border-whisky-border rounded-lg py-2.5 pl-10 pr-4 text-whisky-light focus:border-whisky-gold focus:ring-1 focus:ring-whisky-gold outline-none"
           />
           <Search className="absolute left-3 top-3 text-whisky-muted" size={18} />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-6 py-2 bg-whisky-gold text-whisky-darkest font-bold rounded hover:bg-whisky-light transition-colors">Wants To Sell (96)</button>
          <button className="flex-1 md:flex-none px-6 py-2 bg-transparent border border-whisky-border text-whisky-muted hover:text-whisky-light rounded transition-colors">Wants To Buy</button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {deals.map((deal) => (
          // @ts-ignore
          <OTCCard key={deal.id} deal={deal} />
        ))}
      </div>
    </div>
  );
};

export default OTCDeals;