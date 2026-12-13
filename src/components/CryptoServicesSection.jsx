import React, { useState } from "react";
import styled from "styled-components";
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
  FaCheckCircle
} from "react-icons/fa";
import { Fade, Zoom } from "react-awesome-reveal";
import crypto from '../Images/crypto.png';

const CRYPTO_ACTIONS = [
  {
    id: "buy",
    title: "Buy Crypto",
    badge: "Instant NGN",
    description:
      "Fund your Elexdon Pay wallet in Naira and purchase BTC, USDT, ETH, or SOL instantly at competitive market rates.",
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
    icon: FaQrcode,
    accent: "#0891b2",
    bg: "#ecfeff"
  }
];

const SUPPORTED_COINS = [
  {
    symbol: "USDT",
    name: "Tether (TRC20 / BEP20)",
    rateNgn: 1585,
    change: "+0.4%",
    logo: "https://assets.coingecko.com/coins/images/325/large/Tether.png"
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    rateNgn: 152400000,
    change: "+2.8%",
    logo: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    rateNgn: 5420000,
    change: "+1.9%",
    logo: "https://assets.coingecko.com/coins/images/279/large/ethereum.png"
  },
  {
    symbol: "SOL",
    name: "Solana",
    rateNgn: 318000,
    change: "+4.2%",
    logo: "https://assets.coingecko.com/coins/images/4128/large/solana.png"
  }
];

const CryptoServicesSection = () => {
  const [mode, setMode] = useState("buy");
  const [selectedSymbol, setSelectedSymbol] = useState("USDT");
  const [ngnAmount, setNgnAmount] = useState("50000");

  const activeCoin =
    SUPPORTED_COINS.find((c) => c.symbol === selectedSymbol) || SUPPORTED_COINS[0];

  const numericAmount = parseFloat(ngnAmount) || 0;
  const estimatedCrypto =
    activeCoin.rateNgn > 0 ? (numericAmount / activeCoin.rateNgn).toFixed(6) : "0.000000";

  return (
    <SectionContainer id="crypto-services">
      <MainCard>
        {/* TOP SPLIT HERO: LEFT VALUE PROP + RIGHT VISUAL SHOWCASE */}
        <TopGrid>
          <PromoBlock>
            <Fade triggerOnce>
              <TopPill>
                <FaGlobeAfrica size={12} /> <span>ELEXDON PAY DIGITAL ASSETS</span>
              </TopPill>

              <h2>Buy, Sell, Send &amp; Receive Crypto Seamlessly</h2>

              <p>
                Manage your Naira bills and cryptocurrency portfolio in one unified platform.
                Trade top digital assets instantly with transparent exchange rates, multi-network
                support, and bank-grade wallet security.
              </p>

              {/* SUPPORTED COINS STRIP WITH REAL LOGOS */}
              <CoinStrip>
                {SUPPORTED_COINS.map((coin) => (
                  <CoinChip
                    key={coin.symbol}
                    type="button"
                    $active={selectedSymbol === coin.symbol}
                    onClick={() => setSelectedSymbol(coin.symbol)}
                  >
                    <img src={coin.logo} alt={coin.symbol} />
                    <span>{coin.symbol}</span>
                    <small>{coin.change}</small>
                  </CoinChip>
                ))}
              </CoinStrip>

              <TrustRow>
                <TrustItem>
                  <FaBolt size={11} /> <span>Instant Settlement</span>
                </TrustItem>
                <TrustItem>
                  <FaShieldAlt size={11} /> <span>Encrypted Cold &amp; Hot Custody</span>
                </TrustItem>
              </TrustRow>
            </Fade>
          </PromoBlock>

          {/* RIGHT VISUAL + LIVE QUICK CALCULATOR */}
          <VisualCard>
            <Zoom triggerOnce>
              <VisualBanner>
                <img
                  src={crypto}
                  alt="Cryptocurrency digital wallet and blockchain exchange"
                />
                <BannerOverlay>
                  <OverlayBadge>
                    <FaCheckCircle size={11} /> <span>24/7 Automated Crypto Desk</span>
                  </OverlayBadge>
                  <strong>Zero Hassle NGN &harr; Crypto</strong>
                </BannerOverlay>
              </VisualBanner>

              {/* INTERACTIVE RATE PREVIEW WIDGET */}
              <EstimatorBox>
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

                <CalcRow>
                  <CalcInputGroup>
                    <label htmlFor="ngn-estimate">
                      {mode === "buy" ? "You Pay (NGN)" : "Payout Value (NGN)"}
                    </label>
                    <input
                      id="ngn-estimate"
                      type="number"
                      min="1000"
                      value={ngnAmount}
                      onChange={(e) => setNgnAmount(e.target.value)}
                      placeholder="50000"
                    />
                  </CalcInputGroup>

                  <SwapIconBox>
                    <FaExchangeAlt size={12} />
                  </SwapIconBox>

                  <CalcOutputGroup>
                    <small>
                      {mode === "buy" ? "You Receive" : "Crypto Amount"} ({activeCoin.symbol})
                    </small>
                    <strong>
                      {estimatedCrypto} {activeCoin.symbol}
                    </strong>
                  </CalcOutputGroup>
                </CalcRow>

                <RateMeta>
                  <span>
                    Indicative Rate: 1 {activeCoin.symbol} &asymp; NGN{" "}
                    {activeCoin.rateNgn.toLocaleString()}
                  </span>
                  <ActionLink href="/userlogin">
                    Trade Now <FaArrowRight size={10} />
                  </ActionLink>
                </RateMeta>
              </EstimatorBox>
            </Zoom>
          </VisualCard>
        </TopGrid>

        {/* BOTTOM 4-CARD GRID: BUY, SELL, SEND, RECEIVE */}
        <ActionsGrid>
          {CRYPTO_ACTIONS.map((item) => {
            const IconComponent = item.icon;
            return (
              <ActionCard key={item.id}>
                <CardTopRow>
                  <IconSquare $bg={item.bg} $color={item.accent}>
                    <IconComponent size={15} />
                  </IconSquare>
                  <ActionBadge $bg={item.bg} $color={item.accent}>
                    {item.badge}
                  </ActionBadge>
                </CardTopRow>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <CardCta href="/userlogin">
                  Get Started <FaArrowRight size={11} />
                </CardCta>
              </ActionCard>
            );
          })}
        </ActionsGrid>
      </MainCard>
    </SectionContainer>
  );
};

export default CryptoServicesSection;

/* -------------------------------------------------------------------------- */
/* STYLED COMPONENTS (CRISP LIGHT THEME • MAX 10PX GAP/MARGIN/PADDING)        */
/* -------------------------------------------------------------------------- */

const SectionContainer = styled.section`
  width: 100%;
  background: #f8fafc;
  padding: 10px;
  box-sizing: border-box;
  font-family: system-ui, -apple-system, sans-serif;
`;

const MainCard = styled.div`
//   max-width: 1040px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.02);
`;

const TopGrid = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 10px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const PromoBlock = styled.div`
//   background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  border: 1px solid #bbf7d0;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;

  h2 {
    margin: 0;
    font-size: clamp(1.35rem, 2.5vw, 1.95rem);
    font-weight: 800;
    // color: #14532d;
    letter-spacing: -0.02em;
    line-height: 1.15;
  }

  p {
    margin: 0;
    font-size: 13px;
    // color: #15803d;
    line-height: 1.5;
  }
`;

const TopPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #bbf7d0;
  color: #14532d;
  font-size: 11px;
  font-weight: 800;
  padding: 5px 9px;
  border-radius: 6px;

  svg {
    color: #2563eb;
  }
`;

const CoinStrip = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;

  @media (min-width: 520px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const CoinChip = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  background: ${(props) => (props.$active ? "#0f172a" : "#ffffff")};
  color: ${(props) => (props.$active ? "#ffffff" : "#0f172a")};
  border: 1px solid ${(props) => (props.$active ? "#0f172a" : "#bbf7d0")};
  border-radius: 8px;
  padding: 7px 8px;
  cursor: pointer;
  transition: all 0.15s ease;

  img {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    object-fit: contain;
    flex-shrink: 0;
  }

  span {
    font-size: 12px;
    font-weight: 800;
  }

  small {
    font-size: 10px;
    font-weight: 700;
    color: #16a34a;
  }
`;

const TrustRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const TrustItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(22, 163, 74, 0.12);
  color: #166534;
  font-size: 11px;
  font-weight: 700;
  padding: 5px 8px;
  border-radius: 4px;
`;

const VisualCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const VisualBanner = styled.div`
  position: relative;
  width: 100%;
  height: 150px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e2e8f0;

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
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.15) 0%, rgba(15, 23, 42, 0.85) 100%);
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 4px;

  strong {
    color: #ffffff;
    font-size: 15px;
    font-weight: 800;
    letter-spacing: -0.01em;
  }
`;

const OverlayBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  width: fit-content;
  background: rgba(37, 99, 235, 0.9);
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 4px;
`;

const EstimatorBox = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const ModeSwitch = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  background: #e2e8f0;
  padding: 3px;
  border-radius: 6px;
`;

const ModeBtn = styled.button`
  border: none;
  border-radius: 4px;
  padding: 6px 8px;
  font-size: 11.5px;
  font-weight: 700;
  cursor: pointer;
  background: ${(props) => (props.$active ? "#ffffff" : "transparent")};
  color: ${(props) => (props.$active ? "#2563eb" : "#475569")};
`;

const CalcRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 8px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const CalcInputGroup = styled.div`
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  label {
    font-size: 10px;
    font-weight: 600;
    color: #64748b;
  }

  input {
    width: 100%;
    border: none;
    outline: none;
    font-size: 13px;
    font-weight: 800;
    color: #0f172a;
    background: transparent;
  }
`;

const SwapIconBox = styled.div`
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
`;

const CalcOutputGroup = styled.div`
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  small {
    font-size: 10px;
    font-weight: 600;
    color: #64748b;
  }

  strong {
    font-size: 13px;
    font-weight: 800;
    color: #16a34a;
  }
`;

const RateMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: #475569;
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 6px;
  flex-shrink: 0;

  &:hover {
    opacity: 0.94;
  }
`;

/* 4-COLUMN SERVICE CARDS (2 PER ROW ON MOBILE) */
const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;

  @media (min-width: 820px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const ActionCard = styled.div`
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  &:hover {
    background: #ffffff;
    border-color: #93c5fd;
  }

  h3 {
    margin: 0;
    font-size: 14px;
    font-weight: 800;
    color: #0f172a;
  }

  p {
    margin: 0;
    font-size: 12px;
    color: #475569;
    line-height: 1.45;
  }
`;

const CardTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
`;

const IconSquare = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${(props) => props.$bg};
  color: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ActionBadge = styled.span`
  background: ${(props) => props.$bg};
  color: ${(props) => props.$color};
  font-size: 10px;
  font-weight: 700;
  padding: 4px 7px;
  border-radius: 4px;
`;

const CardCta = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 700;
  color: #2563eb;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;