import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Clock } from 'lucide-react';
import { OTCDeal } from '../types';

interface OTCCardProps {
  deal: OTCDeal;
}

const OTCCard: React.FC<OTCCardProps> = ({ deal }) => {
  const isSell = deal.type === 'WANT_TO_SELL';

  return (
    <Link to={`/otc/deal/${deal.id}`} className="block h-full">
      <div className="h-full bg-whisky-panel/30 border border-whisky-border rounded-lg p-5 hover:bg-whisky-panel/60 transition-all duration-200 hover:border-whisky-gold/30 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-black/50 border border-whisky-border overflow-hidden">
                <img src={deal.logo} alt={deal.project} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="text-whisky-light font-bold">{deal.project}</h3>
              <div className="flex items-center gap-1 text-xs text-whisky-muted">
                <ShieldCheck size={12} className="text-green-500" /> Verified
              </div>
            </div>
          </div>
          <span className={`px-2 py-1 rounded text-xs font-bold ${isSell ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
            {isSell ? 'SELL' : 'BUY'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6 flex-grow">
          <div>
            <p className="text-xs text-whisky-muted">FDV</p>
            <p className="text-sm font-medium text-whisky-light">{deal.fdv}</p>
          </div>
          <div>
            <p className="text-xs text-whisky-muted">Amount</p>
            <p className="text-sm font-medium text-whisky-light">{deal.amount}</p>
          </div>
          <div>
            <p className="text-xs text-whisky-muted">Type</p>
            <p className="text-sm font-medium text-whisky-gold">{deal.dealType}</p>
          </div>
          <div>
            <p className="text-xs text-whisky-muted">Listed</p>
            <p className="text-sm text-whisky-muted flex items-center gap-1">
               <Clock size={10} /> {deal.listedDate}
            </p>
          </div>
        </div>

        <div className="mt-auto w-full py-2 text-center border border-whisky-border rounded bg-transparent text-whisky-gold text-sm font-medium group-hover:bg-whisky-gold group-hover:text-whisky-darkest transition-colors">
          View Details
        </div>
      </div>
    </Link>
  );
};

export default OTCCard;