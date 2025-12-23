import './App.css'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import logo from './assets/learn33.png'
import Landing from './pages/Landing.jsx'
import NFTHub from './pages/NFTHub.jsx'
import ChainLab from './pages/ChainLab.jsx'
import SmartZone from './pages/SmartZone.jsx'
import DeFiDock from './pages/DeFiDock.jsx'
import PWAInstallPrompt from './components/PWAInstallPrompt.jsx'

function App() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };
  return (
    <div className="app-root">
      <div className="bg-crypto" aria-hidden="true">
        <div className="orb eth orb1">Ξ</div>
        <div className="orb btc orb2">₿</div>
        <div className="orb sol orb3">◎</div>
        <div className="orb dia orb4">◇</div>
        <div className="orb usdt orb5">$</div>
      </div>
      <header className="nav">
        <Link to="/" className="brand" aria-label="Learn3 Home">
          <img src={logo} className="brand-logo" alt="Learn33 logo" />
        </Link>
        <nav className="links" aria-label="Primary">
          <Link to="/nft-hub" className={isActive('/nft-hub') ? 'active' : ''}>NFT Hub</Link>
          <Link to="/chain-lab" className={isActive('/chain-lab') ? 'active' : ''}>Chain Lab</Link>
          <Link to="/smart-zone" className={isActive('/smart-zone') ? 'active' : ''}>Smart Zone</Link>
          <Link to="/defi-dock" className={isActive('/defi-dock') ? 'active' : ''}>DeFi Dock</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/nft-hub" element={<NFTHub />} />
        <Route path="/chain-lab" element={<ChainLab />} />
        <Route path="/smart-zone" element={<SmartZone />} />
        <Route path="/defi-dock" element={<DeFiDock />} />
      </Routes>

      <PWAInstallPrompt />

      <footer className="footer">
        Built by Timi 
        {' '}
        <a
          className="social-link"
          href="https://x.com/timiverse?s=21"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Timi on X (opens in a new tab)"
        >
          <svg
            className="social-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.4.36a9 9 0 0 1-2.85 1.1A4.52 4.52 0 0 0 11.5 5.5c0 .35.04.7.12 1.03A12.84 12.84 0 0 1 2 2.5s-4 9 5 13a13 13 0 0 1-8 2c9 5 20 0 20-11.5 0-.18 0-.36-.02-.54A7.72 7.72 0 0 0 23 3z" />
          </svg>
          <span className="social-text">Follow me on X</span>
        </a>
      </footer>
    </div>
  )
}

export default App
