import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import NFTDetail from './pages/NFTDetail';
import OTCDeals from './pages/OTCDeals';
import OTCDetail from './pages/OTCDetail';
import MyOTCDeals from './pages/MyOTCDeals';
import CreateNFT from './pages/CreateNFT';
import Activity from './pages/Activity';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-whisky-darkest text-whisky-light font-sans selection:bg-whisky-gold selection:text-whisky-darkest">
        <Navbar />
        <main className="flex-grow pt-16 pb-20 md:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/nft/:id" element={<NFTDetail />} />
            <Route path="/otc" element={<OTCDeals />} />
            <Route path="/otc/deal/:id" element={<OTCDetail />} />
            <Route path="/otc/my-deals" element={<MyOTCDeals />} />
            <Route path="/create" element={<CreateNFT />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <Footer />
        <MobileNav />
      </div>
    </HashRouter>
  );
};

export default App;