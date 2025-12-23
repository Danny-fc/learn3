import { Link } from 'react-router-dom'
import bitcoinImg from '../assets/bitcoin.png'
import defiImg from '../assets/DeFi problems and opportunities in 2023_ Market Talks.jpeg'
import smartImg from '../assets/Gemini_Generated_Image_pc6cybpc6cybpc6c.png'

export default function Landing() {
  const handleMouse = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - r.left) / r.width) * 100
    const y = ((e.clientY - r.top) / r.height) * 100
    e.currentTarget.style.setProperty('--mx', `${x}%`)
    e.currentTarget.style.setProperty('--my', `${y}%`)
  }

  return (
    <main className="landing">
      <section className="hero">
        <div className="hero-badge">Learn. Build. Own.</div>
        <h1 className="hero-title">Learn3</h1>
        <p className="hero-subtitle">
          A modern portal to master Web3, NFTs, chains, smart contracts, and DeFi.
        </p>
      </section>

      <section className="sections" aria-label="Learn3 Sections">
        <Link to="/nft-hub" className="card nft" onMouseMove={handleMouse}>
          <div className="card-body">
            <h2>NFT Hub</h2>
            <img src="https://www.tbstat.com/wp/uploads/2024/02/pudgy-pen-1200x675.png" alt="Pudgy NFT" className="media" loading="lazy" />
            <span className="cta">Enter Hub →</span>
          </div>
        </Link>

        <Link to="/chain-lab" className="card chain" onMouseMove={handleMouse}>
          <div className="card-body">
            <h2>Chain Lab</h2>
            <img src={bitcoinImg} alt="Bitcoin Blockchain" className="media" loading="lazy" />
            <span className="cta">Open Lab →</span>
          </div>
        </Link>

        <Link to="/smart-zone" className="card smart" onMouseMove={handleMouse}>
          <div className="card-body">
            <h2>Smart Zone</h2>
            <img src={smartImg} alt="Smart Contracts" className="media" loading="lazy" />
            <span className="cta">Go to Zone →</span>
          </div>
        </Link>

        <Link to="/defi-dock" className="card defi" onMouseMove={handleMouse}>
          <div className="card-body">
            <h2>DeFi Dock</h2>
            <img src={defiImg} alt="DeFi Market Analysis" className="media" loading="lazy" />
            <span className="cta">Dock In →</span>
          </div>
        </Link>
      </section>
    </main>
  )
}
