import React from "react";
import styled from "styled-components";
import {
  FaArrowRight,
  FaShieldAlt,
  FaBolt,
  FaGlobeAfrica,
  FaCheckCircle
} from "react-icons/fa";
import { Fade, Zoom } from "react-awesome-reveal";
import cryptoImg from "../Images/crypto.png";
import cryptoImg2 from "../Images/crypto.jpeg";

const CryptoIntroShowcase = () => {
  return (
    <ShowcaseSection>
      <Container>
        <SplitCard>
          {/* LEFT: IMAGE SHOWCASE */}
          <ImageColumn>
            <Zoom triggerOnce>
              <ImageWrapper>
                <img
                  src={cryptoImg2}
                  alt="Elexdon Pay digital assets and cryptocurrency trading"
                />
                <ImageBadge>
                  <FaCheckCircle size={13} />
                  <span>Instant NGN &harr; Crypto Settlement</span>
                </ImageBadge>
              </ImageWrapper>
            </Zoom>
          </ImageColumn>

          {/* RIGHT: WRITE-UP & HIGHLIGHTS */}
          <ContentColumn>
            <Fade triggerOnce>
              <EyebrowPill>
                <FaGlobeAfrica size={13} />
                <span>DIGITAL ASSETS MADE SIMPLE</span>
              </EyebrowPill>

              <h2>
                Your Gateway to Fast, Secure &amp; Borderless Crypto Transactions
              </h2>

              <p>
                Whether you are buying your first Bitcoin, cashing out USDT to Naira
                in seconds, or receiving global payments from clients across borders,
                Elexdon Pay puts complete control in your hands. No complicated order
                books, no hidden charges—just transparent rates and instant execution.
              </p>

              <FeatureList>
                <FeatureItem>
                  <IconBox $bg="#f0fdf4" $color="#16a34a">
                    <FaBolt size={14} />
                  </IconBox>
                  <div>
                    <strong>Lightning-Fast Conversions</strong>
                    <span>Swap between Naira and top cryptocurrencies in seconds.</span>
                  </div>
                </FeatureItem>

                <FeatureItem>
                  <IconBox $bg="#eff6ff" $color="#2563eb">
                    <FaShieldAlt size={14} />
                  </IconBox>
                  <div>
                    <strong>Bank-Grade Asset Protection</strong>
                    <span>Protected by multi-layer encryption and real-time monitoring.</span>
                  </div>
                </FeatureItem>
              </FeatureList>

              <ButtonRow>
                <PrimaryBtn href="/userlogin">
                  Start Trading Crypto <FaArrowRight size={12} />
                </PrimaryBtn>
                <SecondaryBtn href="#crypto-services">
                  Check Live Rates
                </SecondaryBtn>
              </ButtonRow>
            </Fade>
          </ContentColumn>
        </SplitCard>
      </Container>
    </ShowcaseSection>
  );
};

export default CryptoIntroShowcase;

/* -------------------------------------------------------------------------- */
/* STYLED COMPONENTS                                                          */
/* -------------------------------------------------------------------------- */

const ShowcaseSection = styled.section`
  width: 100%;
  background: #f8fafc;
  padding: 56px 24px;
  box-sizing: border-box;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  @media (max-width: 640px) {
    padding: 36px 16px;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const SplitCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 24px;
  padding: 36px;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 40px;
  align-items: center;
  box-shadow: 0 20px 40px -15px rgba(15, 23, 42, 0.06);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 24px;
  }
`;

const ImageColumn = styled.div`
  width: 100%;
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 380px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  box-shadow: 0 12px 24px -8px rgba(15, 23, 42, 0.12);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
  }

  &:hover img {
    transform: scale(1.03);
  }

  @media (max-width: 640px) {
    height: 260px;
  }
`;

const ImageBadge = styled.div`
  position: absolute;
  left: 16px;
  bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(8px);
  color: #ffffff;
  font-size: 12.5px;
  font-weight: 700;
  padding: 9px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.15);

  svg {
    color: #22c55e;
  }
`;

const ContentColumn = styled.div`
  display: flex;
  flex-direction: column;

  h2 {
    margin: 16px 0;
    font-size: clamp(1.65rem, 2.8vw, 2.3rem);
    font-weight: 800;
    color: #0f172a;
    line-height: 1.2;
    letter-spacing: -0.025em;
  }

  p {
    margin: 0 0 24px;
    font-size: 15.5px;
    color: #475569;
    line-height: 1.7;
  }
`;

const EyebrowPill = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
  font-size: 11.5px;
  font-weight: 800;
  letter-spacing: 0.04em;
  padding: 7px 14px;
  border-radius: 999px;
`;

const FeatureList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;

  div {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  strong {
    font-size: 14.5px;
    font-weight: 800;
    color: #0f172a;
  }

  span {
    font-size: 13.5px;
    color: #64748b;
    line-height: 1.5;
  }
`;

const IconBox = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${(props) => props.$bg};
  color: ${(props) => props.$color};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`;

const PrimaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  padding: 13px 22px;
  border-radius: 10px;
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 18px rgba(37, 99, 235, 0.25);
  }
`;

const SecondaryBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  padding: 13px 22px;
  border-radius: 10px;
  transition: background 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: #f1f5f9;
    border-color: #94a3b8;
  }
`;