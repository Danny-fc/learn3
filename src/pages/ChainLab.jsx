import { useState, useEffect } from 'react';

export default function ChainLab() {
  const [activeSection, setActiveSection] = useState('protocols');

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const allSectionIds = [
        'protocols', 'what-are-protocols', 'fundamental-layers', 'role-importance', 'practical-examples', 'big-picture',
        'blockchain', 'what-is-blockchain', 'why-blockchain', 'core-characteristics', 'how-blockchain-works', 'types-blockchains', 'features-benefits', 'limitations', 'use-cases', 'vs-databases', 'understanding',
        'layer2', 'what-is-l2', 'why-l2', 'how-l2-works', 'types-l2', 'strengths-l2', 'tradeoffs-l2', 'popular-l2', 'l2-users',
        'gas', 'gas-mechanics', 'gas-price-demand', 'why-gas-matters',
        'rpc', 'rpc-basics', 'rpc-communication', 'rpc-providers', 'json-rpc', 'why-rpc-essential'
      ];

      let currentActive = 'protocols';
      for (const id of allSectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            currentActive = id;
          }
        }
      }

      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    { id: 'protocols', label: 'Web3 Protocols', subsections: ['what-are-protocols', 'fundamental-layers', 'role-importance', 'practical-examples', 'big-picture'] },
    { id: 'blockchain', label: 'Blockchain', subsections: ['what-is-blockchain', 'why-blockchain', 'core-characteristics', 'how-blockchain-works', 'types-blockchains', 'features-benefits', 'limitations', 'use-cases', 'vs-databases', 'understanding'] },
    { id: 'layer2', label: 'Layer 2 Networks', subsections: ['what-is-l2', 'why-l2', 'how-l2-works', 'types-l2', 'strengths-l2', 'tradeoffs-l2', 'popular-l2', 'l2-users'] },
    { id: 'gas', label: 'Gas in Web3', subsections: ['gas-mechanics', 'gas-price-demand', 'why-gas-matters'] },
    { id: 'rpc', label: 'RPCs & Nodes', subsections: ['rpc-basics', 'rpc-communication', 'rpc-providers', 'json-rpc', 'why-rpc-essential'] }
  ];

  const labelFromId = (id) => {
    return id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };

  return (
    <div className="chainlab-container">
      <aside className="chainlab-sidebar">
        <div className="sidebar-header">Topics</div>
        <nav className="sidebar-nav" role="navigation" aria-label="ChainLab table of contents">
          {sections.map((section) => (
            <div key={section.id} className="sidebar-section">
              <button
                className={`sidebar-link sidebar-main ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => scrollToSection(section.id)}
              >
                {section.label}
              </button>
              <div className="sidebar-subsections">
                {section.subsections.map((sub) => (
                  <button
                    key={sub}
                    className={`sidebar-link sidebar-sub ${activeSection === sub ? 'active' : ''}`}
                    onClick={() => scrollToSection(sub)}
                  >
                    {labelFromId(sub)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      <main className="article chainlab-article">
        <header className="article-hero chain">
          <h1>Chain Lab</h1>
          <p>Protocols, chains, L2s, gas mechanics, nodes, RPCs, and cross-chain tooling.</p>
        </header>

        <section className="article-body">
          {/* PROTOCOLS SECTION */}
          <section id="protocols" className="topic-section">
            <h2>Web3 Protocols</h2>
            
            <section id="what-are-protocols">
              <h3>What Are Web3 Protocols?</h3>
              <p>Web3 protocols are the foundational rule-sets and technologies that power a decentralized internet. They ensure interoperability, security, and privacy, handling everything from peer-to-peer communication to distributed storage.</p>
            </section>

            <section id="fundamental-layers">
              <h3>Fundamental Layers of Web3</h3>
              <p><strong>Network Layer (Layer 1):</strong> This is the basic blockchain infrastructure. Examples include EVM-based chains (like Ethereum, Polygon, Avalanche) and non-EVM blockchains (like Solana, Flow, Terra).</p>
              <p><strong>Blockchain Interaction Layer (Layer 2):</strong> These are scaling protocols that help solve performance issues on Layer 1. They include technologies like Optimistic Rollups and ZK-Rollups.</p>
              <p><strong>Presentation Layer:</strong> Web3 front-ends use specialized libraries to interact with blockchain, such as Web3.js and Ethers.js.</p>
              <p><strong>Decentralized File Storage:</strong> For storing large or user-generated data in a decentralized way, protocols like IPFS and Filecoin are used.</p>
              <p><strong>Identity Protocols:</strong> These enable decentralized identity management tied to users' wallets, allowing them to log in to multiple dApps securely.</p>
            </section>

            <section id="role-importance">
              <h3>Role and Importance of Web3 Protocols</h3>
              <p>Web3 protocols are not just about blockchain—they collectively support the architecture of a decentralized web. They allow for decentralized data sharing, protect user privacy, and enable trustless interactions without central authorities.</p>
              <p>Because Web3 is still evolving, there are many protocols, each addressing different needs in the tech stack (scalability, storage, identity, etc.).</p>
            </section>

            <section id="practical-examples">
              <h3>Practical Examples and Tools</h3>
              <p><strong>EVM Chains & Developer Tools:</strong> On EVM-compatible blockchains, developers use tools like Hardhat, Truffle, and Brownie to compile, test, and deploy smart contracts.</p>
              <p><strong>Non-EVM Chains:</strong> Examples include Solana, Flow, and Terra — which use languages like Rust or Cadence instead of Solidity.</p>
              <p><strong>Storage Protocols:</strong> IPFS splits large files into parts and spreads them across nodes; Filecoin supports incentivized decentralized storage.</p>
            </section>

            <section id="big-picture">
              <h3>Big Picture</h3>
              <p>Web3 protocols are the underlying framework that makes Web3 possible. Without them, you can't have decentralized apps, digital identity, or trustless networks. As Web3 grows, the diversity of protocols is expanding, meaning developers and users need to understand which ones suit their use cases.</p>
            </section>
          </section>

          {/* BLOCKCHAIN SECTION */}
          <section id="blockchain" className="topic-section">
            <h2>Blockchain</h2>
            
            <section id="what-is-blockchain">
              <h3>What Is Blockchain?</h3>
              <p>Blockchain is a <strong>shared, distributed, and tamper-proof digital ledger</strong> that records transactions and tracks assets across a network.</p>
              <p>Instead of relying on one central database, blockchain is maintained collectively by many computers (nodes), each holding copies of the same ledger.</p>
              <p>This means:</p>
              <ul>
                <li>No single entity controls the data</li>
                <li>Records cannot be secretly altered</li>
                <li>Every change is validated by the network</li>
              </ul>
            </section>

            <section id="why-blockchain">
              <h3>Why Blockchain Was Created</h3>
              <p>Blockchain was designed to solve three big problems in digital systems:</p>
              <ol>
                <li><strong>Lack of Trust</strong> – people and companies needed a way to transact without relying on a single, "trusted" authority.</li>
                <li><strong>Lack of Transparency</strong> – traditional systems hide data behind companies' private servers.</li>
                <li><strong>Risk of Tampering</strong> – digital records can be edited or deleted without proof.</li>
              </ol>
              <p>Blockchain creates a system where <strong>trust is built into the tech</strong>, not the institution.</p>
            </section>

            <section id="core-characteristics">
              <h3>Core Characteristics</h3>
              <p>Blockchain stands out because it is:</p>
              <ul>
                <li><strong>Decentralized</strong> – no central server or owner</li>
                <li><strong>Immutable</strong> – data, once written, cannot be altered</li>
                <li><strong>Transparent</strong> – all participants share the same record</li>
                <li><strong>Secure</strong> – cryptography protects all activities</li>
                <li><strong>Distributed</strong> – copies of data exist across many nodes</li>
              </ul>
              <p>These properties allow blockchain to function as a <strong>system of digital trust</strong>.</p>
            </section>

            <section id="how-blockchain-works">
              <h3>How Blockchain Works</h3>
              <h4>Blocks Explained</h4>
   
              <p>A <strong>block</strong> is a container of data. It includes:</p>
              <ul>
                <li>A list of transactions</li>
                <li>A timestamp</li>
                <li>A cryptographic hash of the <strong>previous block</strong></li>
                <li>A unique hash representing the <strong>current block</strong></li>
              </ul>
              <p>Blocks are like digital pages, once added, they cannot be edited.</p>

              <h4>The Chain Structure</h4>
              <p>Blocks are connected link-by-link. Each block points to the previous one using its hash.</p>
              <p>If someone tries to change a block:</p>
              <ul>
                <li>The hash changes</li>
                <li>The chain breaks</li>
                <li>The network rejects it</li>
              </ul>
              <p>This is how blockchain becomes tamper-evident.</p>

              <h4>Distributed Ledger Technology (DLT)</h4>
              <p>DLT is the foundation of blockchain. Every participating node stores a full or partial copy of the ledger. Changes are accepted only when nodes <strong>reach a shared agreement</strong>, called <strong>consensus</strong>.</p>
              <p>This ensures:</p>
              <ul>
                <li>Data consistency</li>
                <li>Security against malicious actors</li>
                <li>Elimination of single-point failures</li>
              </ul>

              <h4>Consensus Mechanisms</h4>
              <p>Consensus determines how nodes agree on valid transactions. Common types:</p>
              <ul>
                <li><strong>Proof of Work (PoW):</strong> Used by Bitcoin. Miners solve mathematical puzzles; the winner adds the next block.</li>
                <li><strong>Proof of Stake (PoS):</strong> Used by modern Ethereum. Validators lock tokens ("stake") and are chosen to propose blocks.</li>
                <li><strong>Byzantine Fault Tolerance (BFT):</strong> Used in enterprise blockchains. Nodes vote on the next block and achieve agreement even when some nodes misbehave.</li>
              </ul>
              <p>Consensus replaces the need for a central authority.</p>
              <h4>Cryptography in Blockchain</h4>
              <p>Cryptography ensures security and identity protection.</p>
              <ul>
                <li><strong>Public Key</strong> = your blockchain address</li>
                <li><strong>Private Key</strong> = your secret authorization key</li>
              </ul>
              <p>Transactions are <strong>digitally signed</strong>, meaning anyone can verify they came from the sender. This keeps the network secure without revealing private identity information.</p>

              <h4>Smart Contracts</h4>
              
              <p>Smart contracts are <strong>programs stored on the blockchain</strong> that run automatically when conditions are met. They enable:</p>
              <ul>
                <li>Automatic payments</li>
                <li>Supply chain updates</li>
                <li>Identity verification</li>
                <li>Creating tokens/NFTs</li>
                <li>Insurance and escrow automation</li>
              </ul>
              <p>Smart contracts remove the need for manual processing.</p>
            </section>

            <section id="types-blockchains">
              <h3>Types of Blockchains</h3>
              <p><strong>Public Blockchains:</strong> Open to everyone, fully decentralized, most transparent and secure. Examples: Bitcoin, Ethereum.</p>
              <p><strong>Private Blockchains:</strong> Controlled by a single organization, restricted access, faster and more customizable. Used in enterprises for internal operations.</p>
              <p><strong>Consortium / Permissioned Blockchains:</strong> Governed by several organizations, shared control, balanced decentralization. Used in banking, logistics, government, and healthcare.</p>
              <p><strong>Hybrid Blockchains:</strong> Combine public transparency + private confidentiality. Useful for businesses needing selective data sharing.</p>
            </section>

            <section id="features-benefits">
              <h3>Key Features & Benefits</h3>
              <p><strong>Decentralization:</strong> No central authority decides the truth—everyone participates. This reduces censorship, manipulation, and single-point failure.</p>
              <p><strong>Immutability:</strong> Once data enters a block and is added to the chain, it cannot be modified. If a mistake occurs, a new corrective block is added, preserving history.</p>
              <p><strong>Transparency:</strong> All network participants see the same ledger. This improves auditability, accountability, and trust.</p>
              <p><strong>Security:</strong> Blockchain protects data using cryptographic signatures, decentralized architecture, and consensus verification.</p>
              <p><strong>Efficiency & Savings:</strong> Blockchain eliminates middlemen and redundant processes, reducing reconciliation work, manual verification, transaction costs, and operational delays.</p>
            </section>

            <section id="limitations">
              <h3>Limitations & Challenges</h3>
              <p><strong>Scalability Issues:</strong> Public blockchains often process fewer transactions per second than centralized systems.</p>
              <p><strong>Energy Usage:</strong> PoW networks (like Bitcoin) consume significant electricity. PoS and enterprise blockchains are more energy-efficient.</p>
              <p><strong>Regulation Uncertainty:</strong> Global governments are still forming blockchain and crypto regulations.</p>
              <p><strong>Irreversibility:</strong> Incorrect or fraudulent transactions cannot be undone — only corrected with a new entry.</p>
              <p><strong>Complexity of Implementation:</strong> Businesses face challenges integrating blockchain including need for specialized skills, redesigning workflows, governance models, and security audits.</p>
            </section>

            <section id="use-cases">
              <h3>Real-World Use Cases</h3>
              <p><strong>Finance & Banking:</strong> Cross-border payments, fraud detection, decentralized finance (DeFi), tokenization of assets.</p>
              <p><strong>Supply Chain Management:</strong> Real-time tracking, proof of product authenticity, food safety & logistics traceability.</p>
              <p><strong>Healthcare:</strong> Secure patient data management, medicine authenticity, privacy-preserving health data sharing.</p>
              <p><strong>Digital Identity:</strong> Self-sovereign identity (SSI), authentication without centralized servers, reduces identity theft and data leaks.</p>
              <p><strong>Smart Contract Automation:</strong> Insurance payouts, escrow and settlements, real estate transfers, automated compliance workflows.</p>
            </section>

            <section id="vs-databases">
              <h3>Blockchain vs Traditional Databases</h3>
              <p><strong>Centralized vs Decentralized:</strong> Traditional databases are controlled by one authority; blockchain is distributed across nodes.</p>
              <p><strong>Editable vs Append-Only:</strong> Databases allow create, update, delete; blockchain only appends, data is permanent.</p>
              <p><strong>Trust Model:</strong> Databases rely on trusting administrators; blockchain trusts cryptography + consensus.</p>
              <p><strong>Transparency:</strong> Databases are private by default; blockchains are transparent or selectively transparent.</p>
            </section>

            <section id="understanding">
              <h3>What You Should Understand</h3>
              <p>By the end of this section, you should be able to:</p>
              <ul>
                <li> Clearly define blockchain and its purpose</li>
                <li> Explain blocks, chains, cryptography, and consensus</li>
                <li> Distinguish between blockchain types</li>
                <li> Recognize blockchain benefits and weaknesses</li>
                <li> Identify major industry use cases</li>
                <li> Compare blockchain to traditional databases</li>
                <li> Understand why blockchain is foundational to Web3</li>
              </ul>
            </section>
          </section>

          {/* LAYER 2 SECTION */}
          <section id="layer2" className="topic-section">
            <h2>Layer 2 Networks</h2>

            <section id="what-is-l2">
              <h3>What Is a Layer 2 Blockchain?</h3>
              <p>Layer 2 blockchains, or L2s, are technologies built on top of existing blockchains known as Layer 1 (L1). Their purpose is to help the base chain scale by processing many transactions outside the main chain and later submitting the results back. While the L1 maintains security and decentralization, the L2 focuses on making transactions faster and cheaper.</p>
            </section>

            <section id="why-l2">
              <h3>Why Layer 2s Are Needed</h3>
              <p>Blockchains like Ethereum can only process a limited number of transactions per second. As more users join, the network becomes congested, causing slow transaction times and high fees. This challenge is tied to the well-known Blockchain Trilemma, which states that blockchains struggle to achieve decentralization, security, and scalability all at once. L2s were created to solve the scalability part without weakening the other two pillars.</p>
            </section>

            <section id="how-l2-works">
              <h3>How Layer 2s Work</h3>
              <p>An L2 takes transactions off the main blockchain and handles them in its own environment. Once a batch of transactions is processed, the L2 sends either a summary or a cryptographic proof back to the Layer 1 chain for final verification. This division of labor allows the system to handle more users, reduce fees dramatically, and settle transactions much faster while still inheriting the base chain's security.</p>
            </section>

            <section id="types-l2">
              <h3>Types of Layer 2 Solutions</h3>
              <p><strong>Rollups</strong> are the most popular and advanced form today. They bundle many transactions off-chain and post them back to the L1 in a compressed form. Rollups come in two varieties: Optimistic Rollups, which assume transactions are valid unless challenged, and Zero-Knowledge Rollups, which verify transactions using cryptographic proofs before submitting them to the L1.</p>
              <p><strong>State Channels</strong> take another approach by allowing two or more users to transact privately off-chain, only closing and finalizing the results on the base chain. Plasma, an earlier scaling method, uses child chains to process transactions off-chain, but it has become less common due to limitations in flexibility and data availability. Sidechains run parallel to the main chain and connect via bridges, but because they rely on their own consensus rather than L1 security, many experts see them as "near-L2" rather than true L2 solutions.</p>
            </section>

            <section id="strengths-l2">
              <h3>Strengths of Layer 2 Networks</h3>
              <p>Layer 2s offer significantly faster transaction speeds, much lower fees, and support for large-scale usage. They allow blockchains to handle complex applications such as gaming, NFTs, DeFi, and social platforms without slowing down. Since L2s ultimately rely on Layer 1 for final settlement, users retain the security guarantees of the main chain while enjoying improved performance.</p>
            </section>

            <section id="tradeoffs-l2">
              <h3>Trade-Offs and Limitations</h3>
              <p>While L2s are powerful, they come with certain trade-offs. Different L2 types make different compromises, Optimistic Rollups introduce waiting periods for withdrawals, while Zero-Knowledge Rollups require advanced cryptographic computation. State channels only work well for repeated interactions between a fixed set of users. Sidechains offer flexibility but don't inherit the base chain's security.</p>
              <p>Beginners may also find the experience confusing at first because using an L2 usually requires bridging assets from L1 to the L2 environment. And as more L2s and even L3s launch, liquidity and user attention can become fragmented across networks.</p>
            </section>

            <section id="popular-l2">
              <h3>Examples of Popular Layer 2 Networks</h3>
              <p><strong>Arbitrum</strong> is an Optimistic Rollup with a large ecosystem and DAO governance.</p>
              <p><strong>Optimism</strong> powers many L2s through its OP Stack, which allows developers to create their own L2 networks.</p>
              <p><strong>Base</strong>, launched by Coinbase, is built on this same OP Stack and has quickly grown in popularity.</p>
              <p><strong>zkSync Era</strong> represents the Zero-Knowledge Rollup approach, offering extremely fast and cheap transactions.</p>
              <p><strong>Polygon</strong> combines various scaling solutions and even provides an Aggregation Layer to help unify fragmented L2 liquidity.</p>
            </section>

            <section id="l2-users">
              <h3>What L2s Mean for New Users</h3>
              <p>For beginners, the simplest way to understand L2s is to imagine the main blockchain as a crowded highway. It's secure and reliable, but it gets congested. Layer 2s are like express lanes added above the highway. They allow transactions to move faster and at a much lower cost while still depending on the original road for safety and final enforcement.</p>
              <p>Because of L2s, blockchain technology can now support millions of users without sacrificing security or decentralization. This makes mass adoption more realistic and brings us closer to a scalable, user-friendly web3.</p>
            </section>
          </section>

          {/* GAS SECTION */}
          <section id="gas" className="topic-section">
            <h2>Gas in Web3</h2>

            <section id="gas-mechanics">
              <h3>Gas Mechanics Work</h3>
              <p>In Web3, <strong>gas</strong> is the system that measures and pays for the computational work required to perform any action on a blockchain. It represents the "fuel" needed to process operations such as sending tokens, executing smart contract functions, or storing data.</p>
              <p>Gas ensures that blockchain networks allocate computational resources efficiently while making users pay for the exact amount of work their transactions demand. Without gas, blockchains would have no mechanism to prioritize workloads or prevent abusive behaviors.</p>
              <p>Every operation on a blockchain consumes a specific amount of gas, measured in gas units. When a user initiates a transaction, the network multiplies:</p>
              <ul>
                <li><strong>Gas Used</strong> (the amount of computational work required)</li>
                <li><strong>Gas Price</strong> (the amount the user is willing to pay per unit of gas)</li>
              </ul>
              <p>This results in the <strong>total gas fee</strong> the user must pay. If the user does not have enough funds, the transaction will fail.</p>
              <p>Gas mechanics serve several key purposes:</p>
              <ul>
                <li><strong>Incentivizing miners/validators:</strong> They are rewarded for executing transactions and maintaining network security.</li>
                <li><strong>Preventing spam or malicious attacks:</strong> Since every action has a cost, attackers cannot flood the chain cheaply.</li>
                <li><strong>Managing resources:</strong> Users set a gas limit, which is the maximum gas they are willing to spend. If a transaction exceeds this limit, it halts and reverts, but the gas spent is not refunded—ensuring no one can drain computational resources uncontrollably.</li>
              </ul>
            </section>

            <section id="gas-price-demand">
              <h3>Gas Price, Network Demand, and Transaction Speed</h3>
              <p>Gas price is usually measured in <strong>wei</strong>, the smallest denomination of ether. Users can adjust the gas price depending on how quickly they want their transaction to be processed.</p>
              <ul>
                <li><strong>Higher gas price → faster confirmation</strong> (miners prioritize it).</li>
                <li><strong>Lower gas price → slower confirmation</strong>, especially during high network traffic.</li>
              </ul>
              <p>Gas prices fluctuate based on supply and demand:</p>
              <ul>
                <li>When the network is congested, gas prices rise.</li>
                <li>When there is more free block space, gas prices drop.</li>
              </ul>
              <p>Ethereum's <strong>EIP-1559 model</strong> changes how fees work by introducing:</p>
              <ul>
                <li><strong>Base Fee:</strong> Automatically burned; removed from the supply.</li>
                <li><strong>Priority Fee (Tip):</strong> Goes to miners/validators for faster inclusion.</li>
                <li><strong>Total Fee = Base Fee + Priority Fee.</strong></li>
              </ul>
              <p>This system makes fees more predictable while adding deflationary pressure to ETH because the base fee is permanently destroyed.</p>
            </section>

            <section id="why-gas-matters">
              <h3>Why Gas Mechanics Matter</h3>
              <p>Gas mechanics are crucial to maintaining blockchain integrity and functionality. They ensure that:</p>
              <ul>
                <li>The network stays <strong>secure</strong>, as validators are incentivized to perform work.</li>
                <li>The system avoids <strong>spam and network flooding</strong> due to mandatory costs per action.</li>
                <li>Resources are <strong>fairly allocated</strong>, preventing any single user from overloading the system.</li>
                <li>Users pay in proportion to their <strong>computational demand</strong>, making the system economically efficient.</li>
              </ul>
              <p>In essence, gas mechanics form the backbone of blockchain operation, enabling decentralized networks to scale, remain secure, and function smoothly.</p>
            </section>
          </section>

          {/* RPC SECTION */}
          <section id="rpc" className="topic-section">
            <h2>RPCs & Nodes</h2>

            <section id="rpc-basics">
              <h3>What are RPCs, RPC Nodes, and APIs in Web3?</h3>
              <p>At the core of Web3 applications is a communication layer that lets decentralized apps (dApps), wallets, and other software interact with blockchain networks. That layer is built around <strong>RPCs</strong> Remote Procedure Calls  and <strong>RPC nodes</strong> (servers exposing RPC endpoints).</p>
              <p><strong>RPC (Remote Procedure Call)</strong> is a protocol that allows one program (the "client," e.g. a dApp) to request services, like data retrieval or transaction submission, from another program (the "server," i.e. a blockchain node), even if they run on different machines.</p>
              <p>A <strong>blockchain node</strong> is a computer that runs the blockchain's client software, and maintains a full or partial copy of the chain's state (blocks, transactions, account balances, etc.).</p>
              <p>An <strong>RPC node</strong> is simply a blockchain node configured to accept RPC requests; that is, to listen for RPC calls (via an RPC endpoint) and respond to them.</p>
              <p>An <strong>RPC endpoint</strong> is the network address (URL) through which a client (dApp, wallet, etc.) sends JSON-RPC requests to the RPC node.</p>
              <p>In effect, RPC / RPC-node / API are the invisible infrastructure that let Web3 applications "talk" to blockchains without having to run and maintain blockchain infrastructure themselves.</p>
            </section>

            <section id="rpc-communication">
              <h3>How RPC Nodes Work (Communication Flow)</h3>
              <p>The typical flow when a dApp interacts with a blockchain goes like this:</p>
              <ol>
                <li>The dApp (client) sends a request, for example, "get this account's balance," "read this smart contract state," or "send this transaction" to an RPC endpoint (the URL of an RPC node).</li>
                <li>The RPC node receives the request, interprets it (using JSON-RPC protocol) and determines what needs to be done: either read data from the blockchain state, or broadcast a transaction.</li>
                <li>If it's a <strong>read request</strong>, the node retrieves the requested information (e.g., balance, block data, smart contract state) from its local copy of the blockchain. Because the node is kept in sync, it has up-to-date data.</li>
                <li>If it's a <strong>write request</strong> (e.g., sending a transaction), the node packages the transaction and broadcasts it to the rest of the network for validation, inclusion in a block, and consensus.</li>
                <li>The RPC node then sends a response back to the dApp (client), usually in standardized JSON-RPC format, containing the requested data or transaction result.</li>
              </ol>
              <p>Because the RPC node abstracts away the complexity of peer-to-peer blockchain networking, developers don't need to manage the underlying consensus, syncing, or low-level protocols. They just call the API and get the result.</p>
            </section>

            <section id="rpc-providers">
              <h3>RPC Node Providers vs. Self-Hosted Nodes vs. Public Endpoints</h3>
              <p>There are several ways developers and applications can access RPC nodes. The main options, each with tradeoffs are:</p>
              <p><strong>Use a third-party RPC node provider</strong> (e.g., Alchemy, Infura, QuickNode, Chainstack, etc.). These providers run and maintain the infrastructure (nodes, load-balancing, uptime, scaling, analytics). Developers simply plug into their provided RPC endpoints (usually via an API key). This is the most common choice for building dApps.</p>
              <p><strong>Self-host your own node.</strong> This means running your own full node (or light node) with RPC enabled. Offers maximum control and privacy, but requires resources: hardware (disk, CPU), bandwidth, maintenance, software updates, and initial syncing, which can take hours, days or even weeks depending on the blockchain.</p>
              <p><strong>Use public RPC endpoints.</strong> Many blockchains offer public endpoints that anyone can use for free. These are useful for experimentation or light use, but are usually rate-limited, slower, and less reliable, so they're not suitable for production-grade applications.</p>
              <p>RPC node providers often offer both <strong>public endpoints</strong> (for general use) and <strong>private / dedicated endpoints</strong> (for a specific dApp) with better performance, reliability, and often service-level agreements (SLAs).</p>
              <p>Using a provider is typically the easiest and fastest way to start building onchain, because you avoid the operational overhead and get robust infrastructure from the get-go.</p>
            </section>

            <section id="json-rpc">
              <h3>What JSON-RPC (and RPC APIs) Look Like</h3>
              <p>Most blockchain RPCs use <strong>JSON-RPC</strong>, a lightweight, language-agnostic protocol. JSON-RPC defines a standard format for requests (method names, parameters) and responses (result or error). For Ethereum (and many EVM-based chains), JSON-RPC exposes a set of core methods that dApps can call: for example, querying the latest block number, getting account balances, retrieving transaction history, sending new transactions or contract calls, estimating gas, and more.</p>
              <p>Using an RPC API, a dApp or developer doesn't need to handle node sync, P2P networking, consensus, or validation, they just craft a properly formatted JSON-RPC request and send it to the endpoint (e.g. via HTTP, WebSocket). The RPC node does the heavy lifting and returns the needed data.</p>
            </section>

            <section id="why-rpc-essential">
              <h3>Why RPC Nodes / RPC APIs Are Essential for Web3</h3>
              <p>Without RPC nodes and APIs, decentralized applications would struggle to interact with blockchain networks. The reasons RPC infrastructure is critical:</p>
              <p><strong>dApps need a bridge to the blockchain:</strong> Since most applications (browser-based, mobile, servers) can't run a full blockchain node themselves, RPC nodes provide a gateway. They let apps fetch on-chain data, send transactions, read smart-contract states, and more.</p>
              <p><strong>Abstract the complexity away:</strong> Developers don't need to worry about P2P protocols, consensus rules, networking, or storage, RPC nodes hide all that complexity behind a clean API interface (JSON-RPC). This dramatically simplifies building Web3 apps.</p>
              <p><strong>Scalability & reliability via providers:</strong> Running your own node at scale (especially for many users) is expensive and complex. Using managed RPC providers gives you high uptime, load-balancing, analytics, and scaling, essential for production apps.</p>
              <p><strong>Flexibility & control (if self-hosted):</strong> Self-hosted nodes give full control over configuration, privacy, and resource consumption. This is useful for projects that care about decentralization, data sovereignty, or regulatory compliance.</p>
            </section>
          </section>
        </section>
      </main>
    </div>
  )
}
