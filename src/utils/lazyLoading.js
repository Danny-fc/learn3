import { lazy } from 'react';

const Landing = lazy(() => import('./pages/Landing.jsx'));
const NFTHub = lazy(() => import('./pages/NFTHub.jsx'));
const ChainLab = lazy(() => import('./pages/ChainLab.jsx'));
const SmartZone = lazy(() => import('./pages/SmartZone.jsx'));
const DeFiDock = lazy(() => import('./pages/DeFiDock.jsx'));

// In App.jsx
import { Suspense } from 'react';

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/nft-hub" element={<NFTHub />} />
        <Route path="/chain-lab" element={<ChainLab />} />
        <Route path="/smart-zone" element={<SmartZone />} />
        <Route path="/defi-dock" element={<DeFiDock />} />
      </Routes>
    </Suspense>
  );
}