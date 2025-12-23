export default function NFTHub() {
  const nfts = [
    { id: 1, name: 'Cryptopunk', image: 'https://th.bing.com/th?q=Cryptopunks+Nft+Icon&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&pid=InlineBlock&rm=3&mkt=en-WW&cc=NG&setlang=en&adlt=moderate&t=1&mw=247' },
    { id: 2, name: 'Bored Ape Yatch Club', image: 'https://th.bing.com/th/id/OIP.PjEoOsV_J9jpd-NxoNGctAHaHa?w=173&h=180&c=7&r=0&o=7&pid=1.7&rm=3' },
    { id: 3, name: 'Pudgy Penguins', image: 'https://th.bing.com/th/id/OIP.d02Ff1LrTV9db5xgid5SzwHaHa?w=158&h=180&c=7&r=0&o=7&pid=1.7&rm=3' },
    { id: 4, name: 'Azuki', image: 'https://th.bing.com/th/id/OIP.M5DFwZpFuapQ2FYQnze3GgHaHa?w=170&h=180&c=7&r=0&o=7&pid=1.7&rm=3' },
    { id: 5, name: 'Moonbirds', image: 'https://th.bing.com/th/id/OIP.vN4dxp3e5V7AuEDN8LoohQHaHa?w=167&h=180&c=7&r=0&o=7&pid=1.7&rm=3' },
    { id: 6, name: 'Hypurr', image: 'https://i2c.seadn.io/hyperevm/0x9125e2d6827a00b0f8330d6ef7bef07730bac685/73c41e3bfb60d7e397ca9956e6d3c3/3f73c41e3bfb60d7e397ca9956e6d3c3.png?w=350' },
    { id: 7, name: 'Good Vibes Club', image: 'https://imgs.search.brave.com/gKKZk3LOGqi95jxiqFeIuG9UseCG52IOuRzZwTDrdrs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pMi5z/ZWFkbi5pby9ldGhl/cmV1bS8weGI4ZWE3/OGZjYWNlZjUwZDQx/Mzc1ZTQ0ZTY4MTRl/YmJhMzZiYjMzYzQv/YmE4ODU0MzYzMDUy/NTdiYzY2MjU4OTRi/YzUzYjZkLzUzYmE4/ODU0MzYzMDUyNTdi/YzY2MjU4OTRiYzUz/YjZkLmpwZWc_dz0z/NTA' },
    { id: 8, name: 'Kaito Genesis', image: 'https://imgs.search.brave.com/S1M9xuD-7XK4AP_FSOAG2sxq9VuF5yz43qDv1T9vUqY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93ZWIz/Lm9reC5jb20vY2Ru/L25mdC9maWxlcy9j/b2xsZWN0aW9uLzE4/NDE0MjM5LWxvZ28u/d2VicA' },
    { id: 9, name: 'Infinex Patrons', image: 'https://imgs.search.brave.com/yn_kN7tUmmIi19nfqA4TTPyiaXOS2rAB7KvOHjFift8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pMmMu/c2VhZG4uaW8vZXRo/ZXJldW0vMHhiNWFm/MGM3ZjM4ODVjMTAw/N2U2Njk5YzM1NzU2/NjYxMDI5MTU4NWNi/L2YxYjM4NDQ1NzU2/NzkxZGMxOGFlOGMw/MDRjOWVmNi8yZmYx/YjM4NDQ1NzU2Nzkx/ZGMxOGFlOGMwMDRj/OWVmNi5wbmc_dz0z/NTA' },
    { id: 10, name: 'Milady Maker', image: 'https://imgs.search.brave.com/l1R3jxRebX04RrznzOe-nqrmbqgP2mhBJ1OkoF2sX2o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jb2lu/LWltYWdlcy5jb2lu/Z2Vja28uY29tL25m/dF9jb250cmFjdHMv/aW1hZ2VzLzMxNy9s/YXJnZS9taWxhZHku/d2VicD8xNzE5NDU1/Nzg1' },
    
    { id: 12, name: 'Famous Fox Federation', image: 'https://imgs.search.brave.com/4HbrFG9HY3J-HP8TzQOhjWMQIZCPAfRXWvAMZ1nV3Sg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9taXJv/Lm1lZGl1bS5jb20v/djIvMSpnQi1oMklD/VVc5elhhN2ppd0dn/NUdBLnBuZw' },
    { id: 13, name: 'What The FFFF', image: 'https://i2c.seadn.io/ethereum/0x06f29e6f3f937280e6278864c83072e49deb6ca7/ff7785a0c69e79ccffaf0e1474bed1c7.png?w=350' },
    { id: 14, name: 'Autoglyphs', image: 'https://raw2.seadn.io/ethereum/0xd4e4078ca3495de5b1d4db434bebc5a986197782/88109a86cd0f9461f70cfaba6842fa30.svg' },
    { id: 15, name: 'XCOPY', image: 'https://i2c.seadn.io/ethereum/0x8a939fd297fab7388d6e6c634eee3c863626be57/b4d18d00842300ae096c24496eceb93a.gif?w=350' },
    { id: 16, name: 'Billions Supermask', image: 'https://i2c.seadn.io/polygon/0xa7ceb113f48c80187d9ab83500b05390593e5751/b9c437a57cebba670c8d1fd728005c/d8b9c437a57cebba670c8d1fd728005c.png?w=350' },
    { id: 17, name: 'NodeMonkes', image: 'https://i2c.seadn.io/ethereum/0x90401bdca1c2d928bb4c5b374e1367aa1174e624/0054d17c7e4c7ee7df696cef192974/a30054d17c7e4c7ee7df696cef192974.png?w=350' },
  ];

  return (
    <main className="article">
      <header className="article-hero nft">
        <h1>NFT Hub</h1>
        <p>Deep-dives on standards, marketplaces, creator tools, royalties, and utilities.</p>
      </header>
      <section className="article-body">
        <h2>What is NFT</h2>
        <p>An NFT is a unique digital token stored on a blockchain that proves ownership of a specific asset. Unlike fungible items like money or Bitcoin, NFTs cannot be exchanged one-to-one because each has distinct identifiers. They act as digital certificates secured by smart contracts, confirming authenticity and ownership of items such as art, music, IDs, or important records.</p>
        <p>NFTs usually don't store the actual digital file on the blockchain; instead, they point to where the asset is kept while the blockchain verifies ownership and transaction history. This makes them useful for digital media, virtual items, and identity-based records. Their uniqueness allows them to authenticate and track assets in a secure, transparent digital system.</p>
        
        <h2>Brief History of NFT</h2>
        <p>The origins of NFTs date back to 2012–2013 with Bitcoin "colored coins," early attempts to assign unique digital value to real-world assets. The first true NFT, Quantum by Kevin McCoy, was created in 2014 on the Namecoin blockchain, marking the first instance of a uniquely identifiable digital asset secured on-chain. Although the term "NFT" wasn't yet used, this milestone planted the seeds for the concept of digital ownership.</p>
        <p>NFTs entered mainstream awareness in 2017 with the rise of the Ethereum blockchain, whose ERC-721 standard enabled the creation, programming, and trading of unique tokens. Early projects like CryptoPunks and CryptoKitties showcased the potential of digital collectibles and pushed NFTs into public view. The ERC-721 standard was officially formalized in 2018 by William Entriken, further strengthening NFT infrastructure and unlocking broader use cases across art, gaming, identity, and virtual assets.</p>
        <p>A massive surge came in 2021, propelled by the COVID-19 pandemic and record-breaking sales. Beeple's Everydays sold for $69 million, while other high-profile NFTs, such as Edward Snowden's Stay Free, XCopy's Right-Click and Save As Guy, and rare CryptoPunks, sold for millions. This era established NFTs as a cultural and economic force. At the same time, virtual worlds like Decentraland, games like Axie Infinity, and major brands including Nike, Adidas, Gucci, Coca-Cola, and Taco Bell embraced NFTs, cementing their role in the emerging Web3 landscape.</p>

        <h2>How NFT works</h2>
        <p>NFTs operate through blockchain technology, which creates a unique and verifiable digital certificate of ownership for a specific asset. Each NFT contains a unique identifier and metadata stored on the blockchain, making it impossible to replicate or interchange with another token. This uniqueness is enforced by smart contracts, self-executing code that assigns ownership, manages transfers, and can even automate royalties for creators. Whether the asset is an image, video, music, or physical item, the NFT serves as a cryptographic proof of ownership.</p>

        <p>NFTs are created through a process called minting, where the asset's data is uploaded to a blockchain and recorded as a new block. During minting, validators confirm the information, the block is sealed, and the token is assigned to a specific wallet address. Even if thousands of NFTs are based on the same item, each receives a distinct identifier. Once minted, NFTs can be bought or sold on marketplaces like OpenSea or Magic Eden, with every transaction immutably recorded on the blockchain. Different blockchains mint NFTs differently, for example, Ethereum uses token standards like ERC-721 or ERC-1155, while Bitcoin uses Ordinals, which assign serial numbers to individual satoshis. Overall, the value and utility of an NFT depend on factors like rarity, demand, and creator reputation, with ongoing debates around legal rights, environmental impact, and speculation.</p>

        <h2>Benefits of NFT</h2>
        <h3> Open and Global Investment Access</h3>
        <p>NFTs allow anyone with a device and internet connection to invest in digital assets. Their global reach increases market participation and helps drive value, removing traditional geographic and financial barriers.</p>

        <h3>Verifiable and Tamper-Proof Ownership</h3>
        <p>Because NFTs are stored on a blockchain, ownership records are transparent, permanent, and tamper-proof. This strengthens legal evidence, reduces fraud, and makes asset authentication effortless for buyers and sellers.</p>

        <h3>Fractional Ownership & Increased Liquidity</h3>
        <p>NFTs enable assets to be divided and sold in fractions, allowing many investors to participate while improving liquidity. Interoperability across platforms further boosts trading activity and market stability.</p>

        <h3> Automated Smart-Contract Functions (Royalties & Contracts)</h3>
        <p>Smart contracts allow creators to receive automatic royalties on secondary sales and let brands replace traditional physical contracts with portable, instantly verifiable digital agreements—saving time, cost, and administrative work.</p>

        <h3> Enhanced Access, Utility & Exclusive Experiences</h3>
        <p>NFTs can function as digital passes that unlock gated content, memberships, virtual communities, event tickets, or premium experiences. This increases user engagement and enables brands to build deeper customer relationships.</p>

        <h3> New Revenue & Engagement Models for Communities and Brands</h3>
        <p>From virtual merchandise to play-to-earn gaming rewards, NFTs offer new ways for brands, creators, and communities to monetize engagement. NFTs also power loyalty programs, reward systems, and DAO-based participation.</p>

        <h3> Improved Data Transparency & Collaboration Opportunities</h3>
        <p>Users can voluntarily share wallet data to help brands understand customer interests without invading privacy. NFTs also act as community markers, enabling stronger cross-brand partnerships, co-marketing campaigns, and collaborative digital experiences.</p>
        
        <h2>Real-life Use Cases of NFT</h2>
        <h3>NFT Staking for Passive Rewards</h3>
        <p>NFTs can be locked in smart contracts to earn rewards, similar to crypto staking. Users keep ownership of their NFTs while earning income. Some platforms even allow selling a staked NFT, turning the staking position into a tradable asset.</p>

        <h3> NFTs as Loan Collateral</h3>
        <p>Valuable NFTs can be used to secure loans. A smart contract evaluates the NFT’s value and issues a loan without middlemen. If the borrower cannot repay, ownership of the NFT automatically transfers to the lender.</p>

        <h3> Tokenized Bonds</h3>
        <p>NFTs can represent digital bond contracts. Borrowers receive funds, while lenders receive an NFT proving their right to repayment. These NFT bonds can be traded, giving the loan market more liquidity and flexibility.</p>

        <h3> NFTs for Academic Papers</h3>
        <p>NFTs can store research papers on blockchain for authenticity. This prevents plagiarism, provides permanent records, and allows reputation scoring of authors. Fake or low-quality papers become easier to identify.</p>

        <h3> NFTs as Property Documents</h3>
        <p>Real estate records can be stored as NFTs to prevent fraud and improve transparency. Ownership, transaction history, and property details can be securely recorded on-chain, making verification easier and enabling shared ownership.</p>

        <h3> Music and Creative Royalties</h3>
        <p>Artists can tokenize their songs, albums, or digital merchandise as NFTs. These can include royalty rights, giving fans a share of future earnings. They may also provide access to VIP events, special content, or physical merchandise.</p>

        <h3> Fashion and Digital Wearables</h3>
        <p>Fashion brands use NFTs to sell digital clothing that people can wear in virtual worlds. Some digital items even sell for thousands of dollars, showing strong demand for virtual fashion.</p>

        <h3> Gaming Assets and Play-to-Earn Models</h3>
        <p>NFTs represent in-game items like characters, skins, or weapons. Players own these assets and can trade them freely. Games like Axie Infinity show how NFTs can help players earn money through gameplay.</p>

        <h3> Supply Chain Tracking</h3>
        <p>NFTs can record product details along the supply chain. This improves traceability, proves authenticity, and prevents data manipulation. Users can scan a code to verify the full history of a product.</p>

        <h3> Tickets and Events</h3>
        <p>NFTs can serve as event tickets, solving issues like scalping and fake tickets. Because all NFT transactions are public, organizers can verify buyers, limit resales, add royalties, and maintain fair access for genuine fans.</p>
      </section>

      <section className="nft-gallery-section">
        <h2>NFT Gallery</h2>
        <div className="nft-gallery">
          {nfts.map((nft) => (
            <div key={nft.id} className="nft-gallery-item">
              <div className="nft-gallery-image-wrapper">
                <img src={nft.image} alt={nft.name} className="nft-gallery-image" />
              </div>
              <h3 className="nft-gallery-name">{nft.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="article-body">
        <h2>Top NFT Marketplaces</h2>

        <h3>OpenSea</h3>
        <p>One of the biggest NFT marketplaces. Supports multiple blockchains (Ethereum, Polygon, etc.). Good for a wide variety: art, collectibles, in-game items.</p>
        <p><a className="market-link" href="https://opensea.io" target="_blank" rel="noopener noreferrer">Visit OpenSea</a></p>

        <h3>Blur</h3>
        <p>More for active NFT traders. Offers analytics and pro trading tools.</p>
        <p><a className="market-link" href="https://blur.io" target="_blank" rel="noopener noreferrer">Visit Blur</a></p>

        <h3>Magic Eden</h3>
        <p>Very strong for Solana-based NFTs, but also supports Ethereum and more. Good for gaming NFTs and "Ordinals" on Bitcoin.</p>
        <p><a className="market-link" href="https://magiceden.io" target="_blank" rel="noopener noreferrer">Visit Magic Eden</a></p>

        <h3>Rarible</h3>
        <p>Community-governed with a DAO model. Multi-chain support (Ethereum, Tezos, Polygon, etc.).</p>
        <p><a className="market-link" href="https://rarible.com" target="_blank" rel="noopener noreferrer">Visit Rarible</a></p>

        <h3>Nifty Gateway</h3>
        <p>More curated, premium art drops. Allows fiat (credit/debit card) purchases.</p>
        <p><a className="market-link" href="https://niftygateway.com" target="_blank" rel="noopener noreferrer">Visit Nifty Gateway</a></p>

        <h3>Binance NFT</h3>
        <p>Linked to Binance, so easy if you already use Binance. Low fees relative to some other marketplaces.</p>
        <p><a className="market-link" href="https://www.binance.com/en/nft" target="_blank" rel="noopener noreferrer">Visit Binance NFT</a></p>

        <h3>VeVe</h3>
        <p>Mobile-first marketplace. Great for 3D collectibles, comics, and branded drops.</p>
        <p><a className="market-link" href="https://www.veve.me" target="_blank" rel="noopener noreferrer">Visit VeVe</a></p>
      </section>
    </main>
  )
}
