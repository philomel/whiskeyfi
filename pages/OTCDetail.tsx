import React from 'react';
import { useParams } from 'react-router-dom';

const OTCDetail: React.FC = () => {
  const { id } = useParams();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-whisky-panel/20 border border-whisky-border rounded-xl overflow-hidden">
        <div className="p-8 border-b border-whisky-border">
           <div className="flex items-center gap-6 mb-6">
              <div className="w-20 h-20 rounded-full bg-black border-2 border-whisky-gold overflow-hidden">
                 <img src={`https://picsum.photos/seed/otc${id}/200/200`} className="w-full h-full object-cover" alt="Project" />
              </div>
              <div>
                <h1 className="text-3xl font-serif font-bold text-whisky-light">LayerZero</h1>
                <span className="inline-block mt-2 px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-xs font-bold tracking-wide">
                  THIRD PARTY WANTS TO SELL
                </span>
              </div>
           </div>
           
           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                 <p className="text-whisky-muted text-xs uppercase tracking-widest mb-1">FDV</p>
                 <p className="text-xl font-medium text-whisky-light">$3,000,000,000</p>
              </div>
              <div>
                 <p className="text-whisky-muted text-xs uppercase tracking-widest mb-1">Amount</p>
                 <p className="text-xl font-medium text-whisky-light">$150,000</p>
              </div>
               <div>
                 <p className="text-whisky-muted text-xs uppercase tracking-widest mb-1">Structure</p>
                 <p className="text-xl font-medium text-whisky-light">Forward Contract</p>
              </div>
               <div>
                 <p className="text-whisky-muted text-xs uppercase tracking-widest mb-1">Vesting</p>
                 <p className="text-xl font-medium text-whisky-light">1yr Cliff</p>
              </div>
           </div>
        </div>

        <div className="p-8 bg-whisky-panel/40">
           <h2 className="text-xl font-bold text-whisky-light mb-6">Submit Your Offer</h2>
           <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div>
                 <label className="block text-sm text-whisky-muted mb-2">Your Offer Price (USD)</label>
                 <input type="number" className="w-full bg-whisky-dark border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none" placeholder="3000000000" />
               </div>
               <div>
                 <label className="block text-sm text-whisky-muted mb-2">Amount (Tokens/%)</label>
                 <input type="text" className="w-full bg-whisky-dark border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none" placeholder="10000" />
               </div>
             </div>
             
             <div>
                <label className="block text-sm text-whisky-muted mb-2">Contact Email</label>
                <input type="email" className="w-full bg-whisky-dark border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none" placeholder="you@company.com" />
             </div>

             <div>
                <label className="block text-sm text-whisky-muted mb-2">Additional Notes (Optional)</label>
                <textarea className="w-full bg-whisky-dark border border-whisky-border rounded p-3 text-whisky-light focus:border-whisky-gold outline-none h-32" placeholder="Details about your entity or settlement preference..."></textarea>
             </div>

             <button className="w-full bg-whisky-gold text-whisky-darkest font-bold py-4 rounded-lg hover:bg-whisky-light transition-colors shadow-lg shadow-whisky-gold/20">
               Submit Binding Offer
             </button>
             <p className="text-xs text-center text-whisky-muted">By submitting, you agree to the OTC Terms of Service.</p>
           </form>
        </div>
      </div>
    </div>
  );
};

export default OTCDetail;