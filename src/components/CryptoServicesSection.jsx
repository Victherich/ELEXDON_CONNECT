// import React, { useState } from "react";
// import styled from "styled-components";
// import {
//   FaArrowDown,
//   FaArrowUp,
//   FaPaperPlane,
//   FaQrcode,
//   FaArrowRight,
//   FaShieldAlt,
//   FaBolt,
//   FaExchangeAlt,
//   FaGlobeAfrica,
//   FaCheckCircle
// } from "react-icons/fa";
// import { Fade, Zoom } from "react-awesome-reveal";
// import crypto from '../Images/crypto.png';

// const CRYPTO_ACTIONS = [
//   {
//     id: "buy",
//     title: "Buy Crypto",
//     badge: "Instant NGN",
//     description:
//       "Fund your Elexdon Pay wallet in Naira and purchase BTC, USDT, ETH, or SOL instantly at competitive market rates.",
//     icon: FaArrowDown,
//     accent: "#16a34a",
//     bg: "#f0fdf4"
//   },
//   {
//     id: "sell",
//     title: "Sell Crypto",
//     badge: "Fast Payout",
//     description:
//       "Convert your digital assets directly to Naira with instant wallet credit and zero hidden conversion delays.",
//     icon: FaArrowUp,
//     accent: "#2563eb",
//     bg: "#eff6ff"
//   },
//   {
//     id: "send",
//     title: "Send Crypto",
//     badge: "Multi-Chain",
//     description:
//       "Transfer crypto securely to external wallets or Elexdon Pay users across TRC20, BEP20, ERC20, and Bitcoin networks.",
//     icon: FaPaperPlane,
//     accent: "#7c3aed",
//     bg: "#f5f3ff"
//   },
//   {
//     id: "receive",
//     title: "Receive Crypto",
//     badge: "Dedicated Address",
//     description:
//       "Generate your personal wallet address and QR code to receive global payments from clients, friends, or exchanges.",
//     icon: FaQrcode,
//     accent: "#0891b2",
//     bg: "#ecfeff"
//   }
// ];

// const SUPPORTED_COINS = [
//   {
//     symbol: "USDT",
//     name: "Tether (TRC20 / BEP20)",
//     rateNgn: 1585,
//     change: "+0.4%",
//     logo: "https://assets.coingecko.com/coins/images/325/large/Tether.png"
//   },
//   {
//     symbol: "BTC",
//     name: "Bitcoin",
//     rateNgn: 152400000,
//     change: "+2.8%",
//     logo: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
//   },
//   {
//     symbol: "ETH",
//     name: "Ethereum",
//     rateNgn: 5420000,
//     change: "+1.9%",
//     logo: "https://assets.coingecko.com/coins/images/279/large/ethereum.png"
//   },
//   {
//     symbol: "SOL",
//     name: "Solana",
//     rateNgn: 318000,
//     change: "+4.2%",
//     logo: "https://assets.coingecko.com/coins/images/4128/large/solana.png"
//   }
// ];

// const CryptoServicesSection = () => {
//   const [mode, setMode] = useState("buy");
//   const [selectedSymbol, setSelectedSymbol] = useState("USDT");
//   const [ngnAmount, setNgnAmount] = useState("50000");

//   const activeCoin =
//     SUPPORTED_COINS.find((c) => c.symbol === selectedSymbol) || SUPPORTED_COINS[0];

//   const numericAmount = parseFloat(ngnAmount) || 0;
//   const estimatedCrypto =
//     activeCoin.rateNgn > 0 ? (numericAmount / activeCoin.rateNgn).toFixed(6) : "0.000000";

//   return (
//     <SectionContainer id="crypto-services">
//       <MainCard>
//         {/* TOP SPLIT HERO: LEFT VALUE PROP + RIGHT VISUAL SHOWCASE */}
//         <TopGrid>
//           <PromoBlock>
//             <Fade triggerOnce>
//               <TopPill>
//                 <FaGlobeAfrica size={12} /> <span>ELEXDON PAY DIGITAL ASSETS</span>
//               </TopPill>

//               <h2>Buy, Sell, Send &amp; Receive Crypto Seamlessly</h2>

//               <p>
//                 Manage your Naira bills and cryptocurrency portfolio in one unified platform.
//                 Trade top digital assets instantly with transparent exchange rates, multi-network
//                 support, and bank-grade wallet security.
//               </p>

//               {/* SUPPORTED COINS STRIP WITH REAL LOGOS */}
//               <CoinStrip>
//                 {SUPPORTED_COINS.map((coin) => (
//                   <CoinChip
//                     key={coin.symbol}
//                     type="button"
//                     $active={selectedSymbol === coin.symbol}
//                     onClick={() => setSelectedSymbol(coin.symbol)}
//                   >
//                     <img src={coin.logo} alt={coin.symbol} />
//                     <span>{coin.symbol}</span>
//                     <small>{coin.change}</small>
//                   </CoinChip>
//                 ))}
//               </CoinStrip>

//               <TrustRow>
//                 <TrustItem>
//                   <FaBolt size={11} /> <span>Instant Settlement</span>
//                 </TrustItem>
//                 <TrustItem>
//                   <FaShieldAlt size={11} /> <span>Encrypted Cold &amp; Hot Custody</span>
//                 </TrustItem>
//               </TrustRow>
//             </Fade>
//           </PromoBlock>

//           {/* RIGHT VISUAL + LIVE QUICK CALCULATOR */}
//           <VisualCard>
//             <Zoom triggerOnce>
//               <VisualBanner>
//                 <img
//                   src={crypto}
//                   alt="Cryptocurrency digital wallet and blockchain exchange"
//                 />
//                 <BannerOverlay>
//                   <OverlayBadge>
//                     <FaCheckCircle size={11} /> <span>24/7 Automated Crypto Desk</span>
//                   </OverlayBadge>
//                   <strong>Zero Hassle NGN &harr; Crypto</strong>
//                 </BannerOverlay>
//               </VisualBanner>

//               {/* INTERACTIVE RATE PREVIEW WIDGET */}
//               <EstimatorBox>
//                 <ModeSwitch>
//                   <ModeBtn
//                     type="button"
//                     $active={mode === "buy"}
//                     onClick={() => setMode("buy")}
//                   >
//                     Buy {activeCoin.symbol}
//                   </ModeBtn>
//                   <ModeBtn
//                     type="button"
//                     $active={mode === "sell"}
//                     onClick={() => setMode("sell")}
//                   >
//                     Sell {activeCoin.symbol}
//                   </ModeBtn>
//                 </ModeSwitch>

//                 <CalcRow>
//                   <CalcInputGroup>
//                     <label htmlFor="ngn-estimate">
//                       {mode === "buy" ? "You Pay (NGN)" : "Payout Value (NGN)"}
//                     </label>
//                     <input
//                       id="ngn-estimate"
//                       type="number"
//                       min="1000"
//                       value={ngnAmount}
//                       onChange={(e) => setNgnAmount(e.target.value)}
//                       placeholder="50000"
//                     />
//                   </CalcInputGroup>

//                   <SwapIconBox>
//                     <FaExchangeAlt size={12} />
//                   </SwapIconBox>

//                   <CalcOutputGroup>
//                     <small>
//                       {mode === "buy" ? "You Receive" : "Crypto Amount"} ({activeCoin.symbol})
//                     </small>
//                     <strong>
//                       {estimatedCrypto} {activeCoin.symbol}
//                     </strong>
//                   </CalcOutputGroup>
//                 </CalcRow>

//                 <RateMeta>
//                   <span>
//                     Indicative Rate: 1 {activeCoin.symbol} &asymp; NGN{" "}
//                     {activeCoin.rateNgn.toLocaleString()}
//                   </span>
//                   <ActionLink href="/userlogin">
//                     Trade Now <FaArrowRight size={10} />
//                   </ActionLink>
//                 </RateMeta>
//               </EstimatorBox>
//             </Zoom>
//           </VisualCard>
//         </TopGrid>

//         {/* BOTTOM 4-CARD GRID: BUY, SELL, SEND, RECEIVE */}
//         <ActionsGrid>
//           {CRYPTO_ACTIONS.map((item) => {
//             const IconComponent = item.icon;
//             return (
//               <ActionCard key={item.id}>
//                 <CardTopRow>
//                   <IconSquare $bg={item.bg} $color={item.accent}>
//                     <IconComponent size={15} />
//                   </IconSquare>
//                   <ActionBadge $bg={item.bg} $color={item.accent}>
//                     {item.badge}
//                   </ActionBadge>
//                 </CardTopRow>

//                 <h3>{item.title}</h3>
//                 <p>{item.description}</p>

//                 <CardCta href="/userlogin">
//                   Get Started <FaArrowRight size={11} />
//                 </CardCta>
//               </ActionCard>
//             );
//           })}
//         </ActionsGrid>
//       </MainCard>
//     </SectionContainer>
//   );
// };

// export default CryptoServicesSection;

// /* -------------------------------------------------------------------------- */
// /* STYLED COMPONENTS (CRISP LIGHT THEME • MAX 10PX GAP/MARGIN/PADDING)        */
// /* -------------------------------------------------------------------------- */

// const SectionContainer = styled.section`
//   width: 100%;
//   background: #f8fafc;
//   padding: 10px;
//   box-sizing: border-box;
//   font-family: system-ui, -apple-system, sans-serif;
// `;

// const MainCard = styled.div`
// //   max-width: 1040px;
//   margin: 0 auto;
//   background: #ffffff;
//   border: 1px solid #e2e8f0;
//   border-radius: 12px;
//   padding: 10px;
//   display: flex;
//   flex-direction: column;
//   gap: 10px;
//   box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.02);
// `;

// const TopGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1.1fr 0.9fr;
//   gap: 10px;

//   @media (max-width: 820px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const PromoBlock = styled.div`
// //   background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
//   border: 1px solid #bbf7d0;
//   border-radius: 10px;
//   padding: 10px;
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   gap: 10px;

//   h2 {
//     margin: 0;
//     font-size: clamp(1.35rem, 2.5vw, 1.95rem);
//     font-weight: 800;
//     // color: #14532d;
//     letter-spacing: -0.02em;
//     line-height: 1.15;
//   }

//   p {
//     margin: 0;
//     font-size: 13px;
//     // color: #15803d;
//     line-height: 1.5;
//   }
// `;

// const TopPill = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 6px;
//   width: fit-content;
//   background: rgba(255, 255, 255, 0.85);
//   border: 1px solid #bbf7d0;
//   color: #14532d;
//   font-size: 11px;
//   font-weight: 800;
//   padding: 5px 9px;
//   border-radius: 6px;

//   svg {
//     color: #2563eb;
//   }
// `;

// const CoinStrip = styled.div`
//   display: grid;
//   grid-template-columns: repeat(2, 1fr);
//   gap: 8px;

//   @media (min-width: 520px) {
//     grid-template-columns: repeat(4, 1fr);
//   }
// `;

// const CoinChip = styled.button`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 6px;
//   background: ${(props) => (props.$active ? "#0f172a" : "#ffffff")};
//   color: ${(props) => (props.$active ? "#ffffff" : "#0f172a")};
//   border: 1px solid ${(props) => (props.$active ? "#0f172a" : "#bbf7d0")};
//   border-radius: 8px;
//   padding: 7px 8px;
//   cursor: pointer;
//   transition: all 0.15s ease;

//   img {
//     width: 18px;
//     height: 18px;
//     border-radius: 50%;
//     object-fit: contain;
//     flex-shrink: 0;
//   }

//   span {
//     font-size: 12px;
//     font-weight: 800;
//   }

//   small {
//     font-size: 10px;
//     font-weight: 700;
//     color: #16a34a;
//   }
// `;

// const TrustRow = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 8px;
// `;

// const TrustItem = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 6px;
//   background: rgba(22, 163, 74, 0.12);
//   color: #166534;
//   font-size: 11px;
//   font-weight: 700;
//   padding: 5px 8px;
//   border-radius: 4px;
// `;

// const VisualCard = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
// `;

// const VisualBanner = styled.div`
//   position: relative;
//   width: 100%;
//   height: 150px;
//   border-radius: 10px;
//   overflow: hidden;
//   border: 1px solid #e2e8f0;

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//     display: block;
//   }
// `;

// const BannerOverlay = styled.div`
//   position: absolute;
//   inset: 0;
//   background: linear-gradient(180deg, rgba(15, 23, 42, 0.15) 0%, rgba(15, 23, 42, 0.85) 100%);
//   padding: 10px;
//   display: flex;
//   flex-direction: column;
//   justify-content: flex-end;
//   gap: 4px;

//   strong {
//     color: #ffffff;
//     font-size: 15px;
//     font-weight: 800;
//     letter-spacing: -0.01em;
//   }
// `;

// const OverlayBadge = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   width: fit-content;
//   background: rgba(37, 99, 235, 0.9);
//   color: #ffffff;
//   font-size: 10.5px;
//   font-weight: 700;
//   padding: 4px 8px;
//   border-radius: 4px;
// `;

// const EstimatorBox = styled.div`
//   background: #f8fafc;
//   border: 1px solid #e2e8f0;
//   border-radius: 10px;
//   padding: 10px;
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
// `;

// const ModeSwitch = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 6px;
//   background: #e2e8f0;
//   padding: 3px;
//   border-radius: 6px;
// `;

// const ModeBtn = styled.button`
//   border: none;
//   border-radius: 4px;
//   padding: 6px 8px;
//   font-size: 11.5px;
//   font-weight: 700;
//   cursor: pointer;
//   background: ${(props) => (props.$active ? "#ffffff" : "transparent")};
//   color: ${(props) => (props.$active ? "#2563eb" : "#475569")};
// `;

// const CalcRow = styled.div`
//   display: grid;
//   grid-template-columns: 1fr auto 1fr;
//   align-items: center;
//   gap: 8px;

//   @media (max-width: 480px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const CalcInputGroup = styled.div`
//   background: #ffffff;
//   border: 1px solid #cbd5e1;
//   border-radius: 6px;
//   padding: 6px 8px;
//   display: flex;
//   flex-direction: column;
//   gap: 2px;

//   label {
//     font-size: 10px;
//     font-weight: 600;
//     color: #64748b;
//   }

//   input {
//     width: 100%;
//     border: none;
//     outline: none;
//     font-size: 13px;
//     font-weight: 800;
//     color: #0f172a;
//     background: transparent;
//   }
// `;

// const SwapIconBox = styled.div`
//   width: 28px;
//   height: 28px;
//   border-radius: 6px;
//   background: #eff6ff;
//   border: 1px solid #bfdbfe;
//   color: #2563eb;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin: 0 auto;
// `;

// const CalcOutputGroup = styled.div`
//   background: #ffffff;
//   border: 1px solid #cbd5e1;
//   border-radius: 6px;
//   padding: 6px 8px;
//   display: flex;
//   flex-direction: column;
//   gap: 2px;

//   small {
//     font-size: 10px;
//     font-weight: 600;
//     color: #64748b;
//   }

//   strong {
//     font-size: 13px;
//     font-weight: 800;
//     color: #16a34a;
//   }
// `;

// const RateMeta = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 8px;
//   font-size: 11px;
//   color: #475569;
// `;

// const ActionLink = styled.a`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
//   color: #ffffff;
//   font-size: 11px;
//   font-weight: 700;
//   text-decoration: none;
//   padding: 6px 10px;
//   border-radius: 6px;
//   flex-shrink: 0;

//   &:hover {
//     opacity: 0.94;
//   }
// `;

// /* 4-COLUMN SERVICE CARDS (2 PER ROW ON MOBILE) */
// const ActionsGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(2, 1fr);
//   gap: 10px;

//   @media (min-width: 820px) {
//     grid-template-columns: repeat(4, 1fr);
//   }
// `;

// const ActionCard = styled.div`
//   background: #f8fafc;
//   border: 1px solid #e2e8f0;
//   border-radius: 10px;
//   padding: 10px;
//   display: flex;
//   flex-direction: column;
//   justify-content: space-between;
//   gap: 8px;
//   transition: border-color 0.15s ease, background-color 0.15s ease;

//   &:hover {
//     background: #ffffff;
//     border-color: #93c5fd;
//   }

//   h3 {
//     margin: 0;
//     font-size: 14px;
//     font-weight: 800;
//     color: #0f172a;
//   }

//   p {
//     margin: 0;
//     font-size: 12px;
//     color: #475569;
//     line-height: 1.45;
//   }
// `;

// const CardTopRow = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 6px;
// `;

// const IconSquare = styled.div`
//   width: 32px;
//   height: 32px;
//   border-radius: 8px;
//   background: ${(props) => props.$bg};
//   color: ${(props) => props.$color};
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-shrink: 0;
// `;

// const ActionBadge = styled.span`
//   background: ${(props) => props.$bg};
//   color: ${(props) => props.$color};
//   font-size: 10px;
//   font-weight: 700;
//   padding: 4px 7px;
//   border-radius: 4px;
// `;

// const CardCta = styled.a`
//   display: inline-flex;
//   align-items: center;
//   gap: 5px;
//   font-size: 12px;
//   font-weight: 700;
//   color: #2563eb;
//   text-decoration: none;

//   &:hover {
//     text-decoration: underline;
//   }
// `;





import React, { useState, useEffect, useCallback } from "react";
import styled, { keyframes } from "styled-components";
import {
  FaArrowDown,
  FaArrowUp,
  FaPaperPlane,
  FaQrcode,
  FaArrowRight,
  FaShieldAlt,
  FaBolt,
  FaExchangeAlt,
  FaGlobeAfrica,
  FaCheckCircle,
  FaSyncAlt,
  FaChartLine,
  FaWallet,
  FaLock,
  FaNetworkWired
} from "react-icons/fa";
import { Fade, Zoom } from "react-awesome-reveal";
import crypto from "../Images/crypto.png";
import CryptoIntroShowcase from "./CryptoIntroShowcase";

const CRYPTO_ACTIONS = [
  {
    id: "buy",
    title: "Buy Crypto",
    badge: "Instant NGN",
    description:
      "Fund your Elexdon Pay wallet in Naira and purchase BTC, USDT, ETH, or SOL instantly at competitive market rates.",
    image:
      "https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=700&q=80",
    icon: FaArrowDown,
    accent: "#16a34a",
    bg: "#f0fdf4"
  },
  {
    id: "sell",
    title: "Sell Crypto",
    badge: "Fast Payout",
    description:
      "Convert your digital assets directly to Naira with instant wallet credit and zero hidden conversion delays.",
    image:
      "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=700&q=80",
    icon: FaArrowUp,
    accent: "#2563eb",
    bg: "#eff6ff"
  },
  {
    id: "send",
    title: "Send Crypto",
    badge: "Multi-Chain",
    description:
      "Transfer crypto securely to external wallets or Elexdon Pay users across TRC20, BEP20, ERC20, and Bitcoin networks.",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=700&q=80",
    icon: FaPaperPlane,
    accent: "#7c3aed",
    bg: "#f5f3ff"
  },
  {
    id: "receive",
    title: "Receive Crypto",
    badge: "Dedicated Address",
    description:
      "Generate your personal wallet address and QR code to receive global payments from clients, friends, or exchanges.",
    image:
      "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?auto=format&fit=crop&w=700&q=80",
    icon: FaQrcode,
    accent: "#0891b2",
    bg: "#ecfeff"
  }
];

const INITIAL_COINS = [
  {
    id: "tether",
    symbol: "USDT",
    name: "Tether",
    networks: ["TRC20", "BEP20", "ERC20"],
    rateNgn: 1585,
    rateUsd: 1.0,
    change: 0.12,
    logo: "https://assets.coingecko.com/coins/images/325/large/Tether.png"
  },
  {
    id: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    networks: ["Bitcoin", "BEP20"],
    rateNgn: 152400000,
    rateUsd: 96150,
    change: 2.84,
    logo: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
  },
  {
    id: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    networks: ["ERC20", "BEP20", "Arbitrum"],
    rateNgn: 5420000,
    rateUsd: 3420,
    change: 1.95,
    logo: "https://assets.coingecko.com/coins/images/279/large/ethereum.png"
  },
  {
    id: "solana",
    symbol: "SOL",
    name: "Solana",
    networks: ["Solana"],
    rateNgn: 318000,
    rateUsd: 201,
    change: 4.21,
    logo: "https://assets.coingecko.com/coins/images/4128/large/solana.png"
  },
  {
    id: "binancecoin",
    symbol: "BNB",
    name: "BNB Smart Chain",
    networks: ["BEP20"],
    rateNgn: 1045000,
    rateUsd: 659,
    change: -0.65,
    logo: "https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png"
  }
];

const QUICK_AMOUNTS = [10000, 50000, 250000, 1000000];

const CryptoServicesSection = () => {
  const [coins, setCoins] = useState(INITIAL_COINS);
  const [selectedSymbol, setSelectedSymbol] = useState("USDT");
  const [selectedNetwork, setSelectedNetwork] = useState("TRC20");
  const [mode, setMode] = useState("buy"); // "buy" | "sell"

  // Bi-directional calculator state
  const [ngnAmount, setNgnAmount] = useState("50000");
  const [cryptoAmount, setCryptoAmount] = useState("31.388700");
  const [lastEdited, setLastEdited] = useState("ngn"); // "ngn" | "crypto"

  // Live rate metadata
  const [isLoadingRates, setIsLoadingRates] = useState(false);
  const [isLiveApi, setIsLiveApi] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("Just now");

  const activeCoin =
    coins.find((c) => c.symbol === selectedSymbol) || coins[0];

  // Fetch accurate live prices from CoinGecko API
  const fetchLiveRates = useCallback(async () => {
    setIsLoadingRates(true);
    try {
      const ids = INITIAL_COINS.map((c) => c.id).join(",");
      const response = await fetch(
        `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=ngn,usd&include_24hr_change=true`
      );
      if (!response.ok) throw new Error("Rate fetch failed");
      const data = await response.json();

      const updatedCoins = INITIAL_COINS.map((coin) => {
        const live = data[coin.id];
        if (live && live.ngn) {
          return {
            ...coin,
            rateNgn: live.ngn,
            rateUsd: live.usd || coin.rateUsd,
            change:
              typeof live.ngn_24h_change === "number"
                ? Number(live.ngn_24h_change.toFixed(2))
                : coin.change
          };
        }
        return coin;
      });

      setCoins(updatedCoins);
      setIsLiveApi(true);
      setLastUpdated(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })
      );
    } catch (error) {
      setIsLiveApi(false);
    } finally {
      setIsLoadingRates(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveRates();
    const interval = setInterval(fetchLiveRates, 45000);
    return () => clearInterval(interval);
  }, [fetchLiveRates]);

  // Apply realistic 0.5% buy/sell spread
  const effectiveRate =
    mode === "buy" ? activeCoin.rateNgn * 1.005 : activeCoin.rateNgn * 0.995;

  useEffect(() => {
    if (lastEdited === "ngn") {
      const numNgn = parseFloat(ngnAmount) || 0;
      const calcCrypto = effectiveRate > 0 ? numNgn / effectiveRate : 0;
      setCryptoAmount(calcCrypto > 0 ? calcCrypto.toFixed(6) : "");
    } else {
      const numCrypto = parseFloat(cryptoAmount) || 0;
      const calcNgn = numCrypto * effectiveRate;
      setNgnAmount(calcNgn > 0 ? Math.round(calcNgn).toString() : "");
    }
  }, [selectedSymbol, mode, effectiveRate]);

  const handleNgnChange = (val) => {
    setLastEdited("ngn");
    setNgnAmount(val);
    const num = parseFloat(val) || 0;
    const calcCrypto = effectiveRate > 0 ? num / effectiveRate : 0;
    setCryptoAmount(val === "" ? "" : calcCrypto.toFixed(6));
  };

  const handleCryptoChange = (val) => {
    setLastEdited("crypto");
    setCryptoAmount(val);
    const num = parseFloat(val) || 0;
    const calcNgn = num * effectiveRate;
    setNgnAmount(val === "" ? "" : Math.round(calcNgn).toString());
  };

  const handleSelectCoin = (coin) => {
    setSelectedSymbol(coin.symbol);
    setSelectedNetwork(coin.networks[0]);
  };

  const usdEquivalent =
    activeCoin.rateNgn > 0
      ? ((parseFloat(ngnAmount) || 0) / (activeCoin.rateNgn / activeCoin.rateUsd)).toFixed(2)
      : "0.00";

  return (
    <SectionContainer id="crypto">
      <CryptoIntroShowcase />
      <ContentWrapper>
        {/* LIVE MARKET TICKER BAR */}
        <TickerBar>
          <TickerLabel>
            <LivePulseDot />
            <span>{isLiveApi ? "LIVE MARKET RATES" : "MARKET RATES"}</span>
          </TickerLabel>
          <TickerItems>
            {coins.map((c) => (
              <TickerChip
                key={c.symbol}
                type="button"
                $active={selectedSymbol === c.symbol}
                onClick={() => handleSelectCoin(c)}
              >
                <img src={c.logo} alt={c.symbol} />
                <strong>{c.symbol}</strong>
                <span>₦{Math.round(c.rateNgn).toLocaleString()}</span>
                <ChangeTag $positive={c.change >= 0}>
                  {c.change >= 0 ? `+${c.change}%` : `${c.change}%`}
                </ChangeTag>
              </TickerChip>
            ))}
          </TickerItems>
        </TickerBar>

        <MainCard>
          {/* TOP SPLIT HERO: LEFT VALUE PROP + RIGHT LIVE CALCULATOR */}
          <TopGrid>
            <PromoBlock>
              <Fade triggerOnce>
                <TopPill>
                  <FaGlobeAfrica size={13} />
                  <span>ELEXDON PAY DIGITAL ASSETS</span>
                </TopPill>

                <h2>Buy, Sell, Send &amp; Receive Crypto Seamlessly</h2>

                <p>
                  Manage your Naira bills and cryptocurrency portfolio in one unified platform.
                  Trade top digital assets instantly with real-time market rates, multi-network
                  support, and bank-grade wallet security.
                </p>

                {/* INTERACTIVE COIN SELECTOR CARDS */}
                <CoinSelectorGrid>
                  {coins.slice(0, 4).map((coin) => (
                    <CoinChip
                      key={coin.symbol}
                      type="button"
                      $active={selectedSymbol === coin.symbol}
                      onClick={() => handleSelectCoin(coin)}
                    >
                      <CoinChipTop>
                        <img src={coin.logo} alt={coin.symbol} />
                        <span>{coin.symbol}</span>
                      </CoinChipTop>
                      <CoinChipBottom>
                        <small>₦{Math.round(coin.rateNgn).toLocaleString()}</small>
                        <ChangeTag $positive={coin.change >= 0}>
                          {coin.change >= 0 ? `+${coin.change}%` : `${coin.change}%`}
                        </ChangeTag>
                      </CoinChipBottom>
                    </CoinChip>
                  ))}
                </CoinSelectorGrid>

                {/* VISUAL FEATURE STRIP INSIDE HERO */}
                <HeroVisualStrip>
                  <MiniPreviewCard>
                    <img
                      src="https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=500&q=80"
                      alt="Bitcoin and digital currency hardware wallet"
                    />
                    <div>
                      <strong>Instant NGN Payout</strong>
                      <span>Direct to Elexdon Wallet</span>
                    </div>
                  </MiniPreviewCard>

                  <MiniPreviewCard>
                    <img
                      src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&w=500&q=80"
                      alt="Multi-chain blockchain network security"
                    />
                    <div>
                      <strong>5+ Supported Chains</strong>
                      <span>TRC20, BEP20, ERC20 &amp; BTC</span>
                    </div>
                  </MiniPreviewCard>
                </HeroVisualStrip>

                <TrustRow>
                  <TrustItem>
                    <FaBolt size={12} /> <span>Instant Settlement</span>
                  </TrustItem>
                  <TrustItem>
                    <FaShieldAlt size={12} /> <span>Cold &amp; Hot Custody</span>
                  </TrustItem>
                  <TrustItem>
                    <FaWallet size={12} /> <span>Zero Deposit Fees</span>
                  </TrustItem>
                </TrustRow>
              </Fade>
            </PromoBlock>

            {/* RIGHT VISUAL BANNER + LIVE ACCURATE CALCULATOR */}
            <VisualCard>
              <Zoom triggerOnce>
                <VisualBanner>
                  <img
                    src={crypto}
                    alt="Cryptocurrency digital wallet and blockchain exchange"
                  />
                  <BannerOverlay>
                    <OverlayTopRow>
                      <OverlayBadge>
                        <FaCheckCircle size={12} />
                        <span>24/7 Automated Crypto Desk</span>
                      </OverlayBadge>
                      <LiveStatusPill>
                        <LivePulseDot />
                        <span>Rates Active</span>
                      </LiveStatusPill>
                    </OverlayTopRow>
                    <strong>Instant Naira &harr; Crypto Conversion</strong>
                  </BannerOverlay>
                </VisualBanner>

                {/* ACCURATE BI-DIRECTIONAL LIVE CRYPTO CALCULATOR */}
                <EstimatorBox>
<h2 style={{ fontWeight:900}}>Crypto Calculator</h2>

   {/* LIVE MARKET TICKER BAR */}
        {/* <TickerBar style={{display:"flex", flexWrap:"wrap", width:"100%"}}>
          <TickerLabel>
            <LivePulseDot />
            <span>{isLiveApi ? "LIVE MARKET RATES" : "MARKET RATES"}</span>
          </TickerLabel>
          <TickerItems>
            {coins.map((c) => (
              <TickerChip
                key={c.symbol}
                type="button"
                $active={selectedSymbol === c.symbol}
                onClick={() => handleSelectCoin(c)}
              >
                <img src={c.logo} alt={c.symbol} />
                <strong>{c.symbol}</strong>
                <span>₦{Math.round(c.rateNgn).toLocaleString()}</span>
                <ChangeTag $positive={c.change >= 0}>
                  {c.change >= 0 ? `+${c.change}%` : `${c.change}%`}
                </ChangeTag>
              </TickerChip>
            ))}
          </TickerItems>
        </TickerBar> */}

        <TickerBar $compact>
  <TickerLabel $compact>
    <LivePulseDot />
    <span>{isLiveApi ? "LIVE MARKET RATES" : "MARKET RATES"}</span>
  </TickerLabel>
  <TickerItems $compact>
    {coins.map((c) => (
      <TickerChip
        key={c.symbol}
        type="button"
        $compact
        $active={selectedSymbol === c.symbol}
        onClick={() => handleSelectCoin(c)}
      >
        <img src={c.logo} alt={c.symbol} />
        <strong>{c.symbol}</strong>
        <span>₦{Math.round(c.rateNgn).toLocaleString()}</span>
        <ChangeTag $positive={c.change >= 0}>
          {c.change >= 0 ? `+${c.change}%` : `${c.change}%`}
        </ChangeTag>
      </TickerChip>
    ))}
  </TickerItems>
</TickerBar>

                  <CalcHeader>
                    <ModeSwitch>
                      <ModeBtn
                        type="button"
                        $active={mode === "buy"}
                        onClick={() => setMode("buy")}
                      >
                        Buy {activeCoin.symbol}
                      </ModeBtn>
                      <ModeBtn
                        type="button"
                        $active={mode === "sell"}
                        onClick={() => setMode("sell")}
                      >
                        Sell {activeCoin.symbol}
                      </ModeBtn>
                    </ModeSwitch>

                    <RefreshBtn
                      type="button"
                      onClick={fetchLiveRates}
                      title="Refresh live rates"
                      $spinning={isLoadingRates}
                    >
                      <FaSyncAlt size={11} />
                      <span>{isLoadingRates ? "Updating..." : "Live"}</span>
                    </RefreshBtn>
                  </CalcHeader>

                  {/* QUICK PRESET NGN AMOUNTS */}
                  <PresetRow>
                    {QUICK_AMOUNTS.map((amt) => (
                      <PresetPill
                        key={amt}
                        type="button"
                        $active={Number(ngnAmount) === amt}
                        onClick={() => handleNgnChange(amt.toString())}
                      >
                        ₦{amt.toLocaleString()}
                      </PresetPill>
                    ))}
                  </PresetRow>

                  {/* BI-DIRECTIONAL INPUT FIELDS */}
                  <CalcInputsWrapper>
                    <CalcInputGroup>
                      <InputLabelRow>
                        <label htmlFor="ngn-estimate">
                          {mode === "buy" ? "You Pay (NGN)" : "You Receive (NGN)"}
                        </label>
                        <span>&asymp; ${Number(usdEquivalent).toLocaleString()} USD</span>
                      </InputLabelRow>
                      <InputFieldRow>
                        <CurrencyPrefix>₦</CurrencyPrefix>
                        <input
                          id="ngn-estimate"
                          type="number"
                          min="0"
                          value={ngnAmount}
                          onChange={(e) => handleNgnChange(e.target.value)}
                          placeholder="50000"
                        />
                      </InputFieldRow>
                    </CalcInputGroup>

                    <SwapDivider>
                      <SwapIconBtn
                        type="button"
                        onClick={() => setMode((m) => (m === "buy" ? "sell" : "buy"))}
                        title="Switch Buy / Sell"
                      >
                        <FaExchangeAlt size={13} />
                      </SwapIconBtn>
                    </SwapDivider>

                    <CalcInputGroup>
                      <InputLabelRow>
                        <label htmlFor="crypto-estimate">
                          {mode === "buy" ? "You Get" : "You Sell"} ({activeCoin.symbol})
                        </label>
                        <NetworkSelector
                          value={selectedNetwork}
                          onChange={(e) => setSelectedNetwork(e.target.value)}
                          aria-label="Select Blockchain Network"
                        >
                          {activeCoin.networks.map((net) => (
                            <option key={net} value={net}>
                              {net}
                            </option>
                          ))}
                        </NetworkSelector>
                      </InputLabelRow>
                      <InputFieldRow>
                        <CoinInlineLogo src={activeCoin.logo} alt={activeCoin.symbol} />
                        <input
                          id="crypto-estimate"
                          type="number"
                          step="any"
                          min="0"
                          value={cryptoAmount}
                          onChange={(e) => handleCryptoChange(e.target.value)}
                          placeholder="0.000000"
                        />
                        <CoinSelectDropdown
                          value={selectedSymbol}
                          onChange={(e) => {
                            const found = coins.find((c) => c.symbol === e.target.value);
                            if (found) handleSelectCoin(found);
                          }}
                          aria-label="Select Cryptocurrency"
                        >
                          {coins.map((c) => (
                            <option key={c.symbol} value={c.symbol}>
                              {c.symbol}
                            </option>
                          ))}
                        </CoinSelectDropdown>
                      </InputFieldRow>
                    </CalcInputGroup>
                  </CalcInputsWrapper>

                  <RateMeta>
                    <RateInfo>
                      <FaChartLine size={12} />
                      <span>
                        1 {activeCoin.symbol} = ₦
                        {Math.round(effectiveRate).toLocaleString()}
                      </span>
                      <UpdatedText>• {lastUpdated}</UpdatedText>
                    </RateInfo>

                    <ActionLink href="/userlogin">
                      {mode === "buy" ? `Buy ${activeCoin.symbol}` : `Sell ${activeCoin.symbol}`}
                      <FaArrowRight size={11} />
                    </ActionLink>
                  </RateMeta>
                </EstimatorBox>
              </Zoom>
            </VisualCard>
          </TopGrid>

          {/* BOTTOM 4-CARD GRID WITH VISUAL HEADERS: BUY, SELL, SEND, RECEIVE */}
          <ActionsGrid>
            {CRYPTO_ACTIONS.map((item) => {
              const IconComponent = item.icon;
              return (
                <ActionCard key={item.id}>
                  <CardImageHeader>
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <CardImageOverlay>
                      <IconSquare $bg={item.bg} $color={item.accent}>
                        <IconComponent size={16} />
                      </IconSquare>
                      <ActionBadge $bg={item.bg} $color={item.accent}>
                        {item.badge}
                      </ActionBadge>
                    </CardImageOverlay>
                  </CardImageHeader>

                  <CardContent>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <CardCta href="/userlogin">
                      Get Started <FaArrowRight size={12} />
                    </CardCta>
                  </CardContent>
                </ActionCard>
              );
            })}
          </ActionsGrid>

          {/* VISUAL SECURITY & MULTI-CHAIN SHOWCASE BANNER */}
          <BottomShowcase>
            <ShowcaseContent>
              <ShowcasePill>
                <FaLock size={11} />
                <span>INSTITUTIONAL-GRADE PROTECTION</span>
              </ShowcasePill>
              <h3>Built for Speed, Transparency &amp; Total Asset Control</h3>
              <p>
                Every transaction on Elexdon Pay is protected with two-factor authentication,
                encrypted address generation, and real-time blockchain confirmation tracking—so
                you always know where your funds are.
              </p>

              <ShowcaseHighlights>
                <HighlightItem>
                  <FaNetworkWired size={14} />
                  <span>Auto-detected TRC20 &amp; BEP20 network routing</span>
                </HighlightItem>
                <HighlightItem>
                  <FaShieldAlt size={14} />
                  <span>24/7 automated fraud &amp; wallet monitoring</span>
                </HighlightItem>
              </ShowcaseHighlights>
            </ShowcaseContent>

            <ShowcaseImageGrid>
              <ShowcasePhotoLarge>
                <img
                  src="https://images.unsplash.com/photo-1639762681057-408e52192e55?auto=format&fit=crop&w=800&q=80"
                  alt="Digital crypto portfolio analytics and blockchain security"
                  loading="lazy"
                />
                <PhotoCaption>
                  <strong>Real-Time Portfolio Tracking</strong>
                  <span>Monitor NGN &amp; crypto balances side by side</span>
                </PhotoCaption>
              </ShowcasePhotoLarge>

              <ShowcasePhotoStack>
                <SmallPhotoCard>
                  <img
                    src="https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&w=600&q=80"
                    alt="Mobile crypto payment QR scan"
                    loading="lazy"
                  />
                  <span>Scan &amp; Pay QR</span>
                </SmallPhotoCard>
                <SmallPhotoCard>
                  <img
                    src="https://images.unsplash.com/photo-1640340434855-6084b1f4901c?auto=format&fit=crop&w=600&q=80"
                    alt="Live cryptocurrency market chart"
                    loading="lazy"
                  />
                  <span>Zero Hidden Spreads</span>
                </SmallPhotoCard>
              </ShowcasePhotoStack>
            </ShowcaseImageGrid>
          </BottomShowcase>
        </MainCard>
      </ContentWrapper>
    </SectionContainer>
  );
};

export default CryptoServicesSection;

/* -------------------------------------------------------------------------- */
/* ANIMATIONS & STYLED COMPONENTS (NORMAL, BREATHABLE SPACING)                */
/* -------------------------------------------------------------------------- */

const pulse = keyframes`
  0% { transform: scale(0.95); opacity: 0.7; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.7; }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const SectionContainer = styled.section`
  width: 100%;
  background: #f8fafc;
  padding: 48px 24px 64px;
  box-sizing: border-box;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: #0f172a;

  @media (max-width: 640px) {
    padding: 28px 16px 48px;
  }
`;

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const LivePulseDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  flex-shrink: 0;
  animation: ${pulse} 1.8s infinite ease-in-out;
`;

/* LIVE MARKET TICKER */
// const TickerBar = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 16px;
//   background: #ffffff;
//   border: 1px solid #e2e8f0;
//   border-radius: 14px;
//   padding: 12px 18px;
//   margin-bottom: 24px;
//   overflow-x: auto;
//   box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);

//   &::-webkit-scrollbar {
//     height: 4px;
//   }
// `;

// const TickerLabel = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   font-size: 11px;
//   font-weight: 800;
//   letter-spacing: 0.04em;
//   color: #16a34a;
//   white-space: nowrap;
//   padding-right: 14px;
//   border-right: 1px solid #e2e8f0;
// `;


const TickerBar = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${(props) => (props.$compact ? "8px" : "16px")};
  background: ${(props) => (props.$compact ? "#ffffff" : "#ffffff")};
  border: 1px solid #e2e8f0;
  border-radius: ${(props) => (props.$compact ? "12px" : "14px")};
  padding: ${(props) => (props.$compact ? "10px 12px" : "12px 18px")};
  margin-bottom: ${(props) => (props.$compact ? "0" : "24px")};
  width: 100%;
  box-sizing: border-box;
  overflow-x: ${(props) => (props.$compact ? "visible" : "auto")};
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.03);
`;

const TickerItems = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: ${(props) => (props.$compact ? "6px" : "12px")};
  width: ${(props) => (props.$compact ? "100%" : "auto")};
`;


const TickerLabel = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: ${(props) => (props.$compact ? "10px" : "11px")};
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #16a34a;
  white-space: nowrap;
  padding-right: ${(props) => (props.$compact ? "8px" : "14px")};
  border-right: ${(props) => (props.$compact ? "none" : "1px solid #e2e8f0")};
`;


// const TickerItems = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;
// `;

// const TickerChip = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   padding: 7px 12px;
//   border-radius: 8px;
//   border: 1px solid ${(props) => (props.$active ? "#2563eb" : "#f1f5f9")};
//   background: ${(props) => (props.$active ? "#eff6ff" : "#f8fafc")};
//   cursor: pointer;
//   white-space: nowrap;
//   transition: all 0.15s ease;

//   img {
//     width: 18px;
//     height: 18px;
//     border-radius: 50%;
//   }

//   strong {
//     font-size: 12.5px;
//     color: #0f172a;
//   }

//   span {
//     font-size: 12.5px;
//     font-weight: 600;
//     color: #475569;
//   }
// `;


const TickerChip = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${(props) => (props.$compact ? "5px" : "8px")};
  padding: ${(props) => (props.$compact ? "5px 8px" : "7px 12px")};
  border-radius: 8px;
  border: 1px solid ${(props) => (props.$active ? "#2563eb" : "#f1f5f9")};
  background: ${(props) => (props.$active ? "#eff6ff" : "#f8fafc")};
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;

  img {
    width: ${(props) => (props.$compact ? "14px" : "18px")};
    height: ${(props) => (props.$compact ? "14px" : "18px")};
    border-radius: 50%;
  }

  strong {
    font-size: ${(props) => (props.$compact ? "11px" : "12.5px")};
    color: #0f172a;
  }

  span {
    font-size: ${(props) => (props.$compact ? "11px" : "12.5px")};
    font-weight: 600;
    color: #475569;
  }
`;

const ChangeTag = styled.small`
  font-size: 11px;
  font-weight: 700;
  color: ${(props) => (props.$positive ? "#16a34a" : "#dc2626")};
`;

/* MAIN CONTAINER CARD */
const MainCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 22px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  box-shadow: 0 20px 40px -12px rgba(15, 23, 42, 0.06);

  @media (max-width: 640px) {
    padding: 20px;
    gap: 24px;
  }
`;

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 28px;
  align-items: stretch;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
  }
`;

const PromoBlock = styled.div`
  background: linear-gradient(145deg, #f0fdf4 0%, #f8fafc 100%);
  border: 1px solid #bbf7d0;
  border-radius: 18px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  h2 {
    margin: 16px 0 14px;
    font-size: clamp(1.65rem, 2.8vw, 2.25rem);
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.025em;
    line-height: 1.18;
  }

  p {
    margin: 0 0 22px;
    font-size: 15px;
    color: #475569;
    line-height: 1.65;
  }

  @media (max-width: 640px) {
    padding: 20px;
  }
`;

const TopPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  background: #ffffff;
  border: 1px solid #bbf7d0;
  color: #15803d;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.03em;
  padding: 7px 12px;
  border-radius: 8px;

  svg {
    color: #2563eb;
  }
`;

const CoinSelectorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 20px;

  @media (min-width: 540px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const CoinChip = styled.button`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  background: ${(props) => (props.$active ? "#0f172a" : "#ffffff")};
  color: ${(props) => (props.$active ? "#ffffff" : "#0f172a")};
  border: 1px solid ${(props) => (props.$active ? "#0f172a" : "#cbd5e1")};
  border-radius: 12px;
  padding: 12px;
  cursor: pointer;
  transition: all 0.18s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #0f172a;
  }
`;

const CoinChipTop = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  img {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    object-fit: contain;
  }

  span {
    font-size: 13.5px;
    font-weight: 800;
  }
`;

const CoinChipBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 4px;

  small {
    font-size: 11px;
    opacity: 0.85;
  }
`;

/* MINI IMAGE PREVIEW CARDS INSIDE PROMO BLOCK */
const HeroVisualStrip = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 20px;

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const MiniPreviewCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 10px;

  img {
    width: 52px;
    height: 52px;
    border-radius: 10px;
    object-fit: cover;
    flex-shrink: 0;
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  strong {
    font-size: 13px;
    font-weight: 800;
    color: #0f172a;
  }

  span {
    font-size: 11.5px;
    color: #64748b;
  }
`;

const TrustRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const TrustItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background: rgba(22, 163, 74, 0.1);
  color: #166534;
  font-size: 12px;
  font-weight: 700;
  padding: 7px 12px;
  border-radius: 8px;
`;

/* RIGHT CALCULATOR COLUMN */
const VisualCard = styled.div`
  display: flex;
  flex-direction: column;
`;

const VisualBanner = styled.div`
  position: relative;
  width: 100%;
  height: 165px;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  margin-bottom: 18px;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const BannerOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.15) 0%, rgba(15, 23, 42, 0.88) 100%);
  padding: 18px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  strong {
    color: #ffffff;
    font-size: 17px;
    font-weight: 800;
  }
`;

const OverlayTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
`;

const OverlayBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(37, 99, 235, 0.92);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 6px;
`;

const LiveStatusPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(15, 23, 42, 0.78);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 999px;
`;

const EstimatorBox = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const CalcHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const ModeSwitch = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  background: #e2e8f0;
  padding: 4px;
  border-radius: 10px;
`;

const ModeBtn = styled.button`
  border: none;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;
  background: ${(props) => (props.$active ? "#ffffff" : "transparent")};
  color: ${(props) => (props.$active ? "#2563eb" : "#475569")};
  box-shadow: ${(props) => (props.$active ? "0 2px 6px rgba(0,0,0,0.06)" : "none")};
`;

const RefreshBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 9px 12px;
  font-size: 12px;
  font-weight: 700;
  color: #16a34a;
  cursor: pointer;

  svg {
    animation: ${(props) => (props.$spinning ? spin : "none")} 1s linear infinite;
  }
`;

const PresetRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const PresetPill = styled.button`
  background: ${(props) => (props.$active ? "#2563eb" : "#ffffff")};
  color: ${(props) => (props.$active ? "#ffffff" : "#475569")};
  border: 1px solid ${(props) => (props.$active ? "#2563eb" : "#cbd5e1")};
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #2563eb;
  }
`;

const CalcInputsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const CalcInputGroup = styled.div`
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: border-color 0.15s ease;

  &:focus-within {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const InputLabelRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11.5px;
  color: #64748b;

  label {
    font-weight: 600;
  }

  span {
    font-weight: 600;
    color: #16a34a;
  }
`;

const NetworkSelector = styled.select`
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 700;
  color: #334155;
  cursor: pointer;
`;

const InputFieldRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  input {
    flex: 1;
    width: 100%;
    border: none;
    outline: none;
    font-size: 18px;
    font-weight: 800;
    color: #0f172a;
    background: transparent;
  }
`;

const CurrencyPrefix = styled.span`
  font-size: 18px;
  font-weight: 800;
  color: #64748b;
`;

const CoinInlineLogo = styled.img`
  width: 24px;
  height: 24px;
  border-radius: 50%;
`;

const CoinSelectDropdown = styled.select`
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 13px;
  font-weight: 800;
  color: #0f172a;
  cursor: pointer;
`;

const SwapDivider = styled.div`
  display: flex;
  justify-content: center;
  margin: -6px 0;
  z-index: 2;
`;

const SwapIconBtn = styled.button`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease;

  &:hover {
    transform: rotate(180deg);
    border-color: #2563eb;
  }
`;

const RateMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 4px;
`;

const RateInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #475569;

  svg {
    color: #16a34a;
  }
`;

const UpdatedText = styled.span`
  font-size: 11px;
  color: #94a3b8;
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  padding: 10px 18px;
  border-radius: 10px;
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 6px 14px rgba(37, 99, 235, 0.25);
  }
`;

/* BOTTOM 4-COLUMN SERVICE CARDS WITH IMAGES */
const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;

  @media (min-width: 920px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

const ActionCard = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all 0.2s ease;

  &:hover {
    background: #ffffff;
    border-color: #93c5fd;
    transform: translateY(-4px);
    box-shadow: 0 14px 28px -8px rgba(15, 23, 42, 0.1);
  }
`;

const CardImageHeader = styled.div`
  position: relative;
  width: 100%;
  height: 120px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.35s ease;
  }

  ${ActionCard}:hover & img {
    transform: scale(1.05);
  }
`;

const CardImageOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.1) 0%, rgba(15, 23, 42, 0.65) 100%);
  padding: 12px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
`;

const IconSquare = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: ${(props) => props.$bg};
  color: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
`;

const ActionBadge = styled.span`
  background: ${(props) => props.$bg};
  color: ${(props) => props.$color};
  font-size: 11px;
  font-weight: 700;
  padding: 5px 10px;
  border-radius: 6px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
`;

const CardContent = styled.div`
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;

  h3 {
    margin: 0;
    font-size: 17px;
    font-weight: 800;
    color: #0f172a;
  }

  p {
    margin: 0;
    font-size: 13.5px;
    color: #475569;
    line-height: 1.6;
  }
`;

const CardCta = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 13.5px;
  font-weight: 700;
  color: #2563eb;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

/* BOTTOM VISUAL SECURITY SHOWCASE */
const BottomShowcase = styled.div`
  background: #0f172a;
  color: #ffffff;
  border-radius: 18px;
  padding: 28px;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 28px;
  align-items: center;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 22px;
  }
`;

const ShowcaseContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;

  h3 {
    margin: 0;
    font-size: clamp(1.35rem, 2.2vw, 1.75rem);
    font-weight: 800;
    line-height: 1.25;
  }

  p {
    margin: 0;
    font-size: 14px;
    color: #cbd5e1;
    line-height: 1.65;
  }
`;

const ShowcasePill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  width: fit-content;
  background: rgba(37, 99, 235, 0.25);
  border: 1px solid rgba(96, 165, 250, 0.4);
  color: #93c5fd;
  font-size: 11px;
  font-weight: 800;
  padding: 6px 12px;
  border-radius: 6px;
`;

const ShowcaseHighlights = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 4px;
`;

const HighlightItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  font-weight: 600;
  color: #e2e8f0;

  svg {
    color: #22c55e;
    flex-shrink: 0;
  }
`;

const ShowcaseImageGrid = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 14px;

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

const ShowcasePhotoLarge = styled.div`
  position: relative;
  height: 210px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const PhotoCaption = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 35%, rgba(15, 23, 42, 0.92) 100%);
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 3px;

  strong {
    font-size: 14px;
    font-weight: 800;
    color: #ffffff;
  }

  span {
    font-size: 11.5px;
    color: #cbd5e1;
  }
`;

const ShowcasePhotoStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const SmallPhotoCard = styled.div`
  position: relative;
  height: 98px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  span {
    position: absolute;
    left: 10px;
    bottom: 8px;
    background: rgba(15, 23, 42, 0.82);
    backdrop-filter: blur(4px);
    color: #ffffff;
    font-size: 11px;
    font-weight: 700;
    padding: 4px 9px;
    border-radius: 6px;
  }
`;