// import React, { useState } from "react";
// import styled from "styled-components";
// import {
//   FaGlobeAfrica,
//   FaGooglePlay,
//   FaShieldAlt,
//   FaBolt,
//   FaWifi,
//   FaPhoneAlt,
//   FaIdCard,
//   FaBuilding,
//   FaCoins,
//   FaPlus,
//   FaArrowRight,
//   FaCheckCircle,
//   FaClock,
//   FaUser
// } from "react-icons/fa";
// import { Fade, Zoom } from "react-awesome-reveal";

// const SERVICE_TABS = {
//   vtu: {
//     label: "VTU & Bills",
//     items: [
//       { name: "Airtime", icon: FaPhoneAlt },
//       { name: "Data", icon: FaWifi },
//       { name: "Electricity", icon: FaBolt },
//       { name: "Crypto", icon: FaCoins }
//     ]
//   },
//   identity: {
//     label: "ID & CAC",
//     items: [
//       { name: "Print NIN", icon: FaIdCard },
//       { name: "NIN Slip", icon: FaIdCard },
//       { name: "CAC Reg", icon: FaBuilding },
//       { name: "Exam PINs", icon: FaCheckCircle }
//     ]
//   }
// };

// const DownloadAppBanner = ({ playStoreUrl = "#download" }) => {
//   const [activeTab, setActiveTab] = useState("vtu");
//   const [activeNav, setActiveNav] = useState("home");

//   return (
//     <SectionWrapper id="download-app">
//       <BannerContainer>
//         {/* LEFT PROMO & GOOGLE PLAY CTA PANEL */}
//         <PromoPanel>
//           <Fade triggerOnce>
//             <BrandRow>
//               <FaGlobeAfrica size={18} />
//               <span>
//                 ELEXDON PAY <strong>CONNECT</strong>
//               </span>
//             </BrandRow>

//             <h2>Download Elexdon Pay &amp; Transact Smarter</h2>

//             <p>
//               Buy airtime, cheap data, electricity tokens, JAMB/WAEC/NECO PINs, print ID slips,
//               register CAC businesses, and buy crypto from one fast mobile app.
//             </p>

//             <FeaturePillList>
//               <FeaturePill>
//                 <FaBolt size={11} /> <span>Instant Automated Delivery</span>
//               </FeaturePill>
//               <FeaturePill>
//                 <FaShieldAlt size={11} /> <span>Protected Wallet &amp; PIN</span>
//               </FeaturePill>
//             </FeaturePillList>

//             <ActionRow>
//               <PlayStoreButton
//                 href={playStoreUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <FaGooglePlay size={18} />
//                 <PlayTextGroup>
//                   <small>GET IT ON</small>
//                   <strong>Google Play</strong>
//                 </PlayTextGroup>
//                 <FaArrowRight size={12} />
//               </PlayStoreButton>

//               <SecondaryLink href="/usersignup">
//                 Create Web Account
//               </SecondaryLink>
//             </ActionRow>
//           </Fade>
//         </PromoPanel>

//         {/* RIGHT INTERACTIVE PHONE SHOWCASE */}
//         <DevicePanel>
//           <Zoom triggerOnce>
//             <PhoneFrame>
//               <PhoneNotch />

//               <PhoneScreen>
//                 {/* TOP APP HEADER */}
//                 <AppTopBar>
//                   <GreetingGroup>
//                     <small>Elexdon Pay Mobile</small>
//                     <strong>Victor Kalu</strong>
//                   </GreetingGroup>
//                   <StatusChip>
//                     <FaBolt size={9} /> <span>Live</span>
//                   </StatusChip>
//                 </AppTopBar>

//                 {/* WALLET BALANCE CARD */}
//                 <WalletCard>
//                   <WalletTopRow>
//                     <span>AVAILABLE BALANCE</span>
//                     <FundBadge type="button">
//                       <FaPlus size={9} /> Fund
//                     </FundBadge>
//                   </WalletTopRow>

//                   <BalanceAmount>NGN 31,251.00</BalanceAmount>

//                   <WalletMetaRow>
//                     <span>VTU &bull; Bills &bull; ID &bull; Crypto</span>
//                     <strong>24/7 Ready</strong>
//                   </WalletMetaRow>
//                 </WalletCard>

//                 {/* TAB SWITCHER INSIDE PHONE */}
//                 <TabBar>
//                   <TabButton
//                     type="button"
//                     $active={activeTab === "vtu"}
//                     onClick={() => setActiveTab("vtu")}
//                   >
//                     VTU &amp; Crypto
//                   </TabButton>
//                   <TabButton
//                     type="button"
//                     $active={activeTab === "identity"}
//                     onClick={() => setActiveTab("identity")}
//                   >
//                     ID, CAC &amp; Exam
//                   </TabButton>
//                 </TabBar>

//                 {/* SERVICE GRID */}
//                 <ServiceGrid>
//                   {SERVICE_TABS[activeTab].items.map((service) => {
//                     const IconComponent = service.icon;
//                     return (
//                       <ServiceTile key={service.name}>
//                         <IconBadge>
//                           <IconComponent size={13} />
//                         </IconBadge>
//                         <span>{service.name}</span>
//                       </ServiceTile>
//                     );
//                   })}
//                 </ServiceGrid>

//                 {/* BOTTOM APP NAV */}
//                 <BottomNavBar>
//                   <NavBtn
//                     type="button"
//                     $active={activeNav === "home"}
//                     onClick={() => setActiveNav("home")}
//                   >
//                     <FaGlobeAfrica size={12} />
//                     <span>Home</span>
//                   </NavBtn>
//                   <NavBtn
//                     type="button"
//                     $active={activeNav === "history"}
//                     onClick={() => setActiveNav("history")}
//                   >
//                     <FaClock size={12} />
//                     <span>Orders</span>
//                   </NavBtn>
//                   <NavBtn
//                     type="button"
//                     $active={activeNav === "profile"}
//                     onClick={() => setActiveNav("profile")}
//                   >
//                     <FaUser size={12} />
//                     <span>Account</span>
//                   </NavBtn>
//                 </BottomNavBar>
//               </PhoneScreen>
//             </PhoneFrame>
//           </Zoom>
//         </DevicePanel>
//       </BannerContainer>
//     </SectionWrapper>
//   );
// };

// export default DownloadAppBanner;

// /* -------------------------------------------------------------------------- */
// /* STYLED COMPONENTS (CRISP LIGHT THEME • MAX 10PX GAP/MARGIN/PADDING)        */
// /* -------------------------------------------------------------------------- */

// const SectionWrapper = styled.section`
//   width: 100%;
//   background: #f8fafc;
//   padding: 10px;
//   box-sizing: border-box;
//   font-family: system-ui, -apple-system, sans-serif;
// `;

// const BannerContainer = styled.div`
//   max-width: 960px;
//   margin: 0 auto;
//   background: #ffffff;
//   border: 1px solid #e2e8f0;
//   border-radius: 12px;
//   padding: 10px;
//   display: grid;
//   grid-template-columns: 1.2fr 0.8fr;
//   gap: 10px;
//   box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.02);

//   @media (max-width: 768px) {
//     grid-template-columns: 1fr;
//   }
// `;

// const PromoPanel = styled.div`
//   background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
//   border: 1px solid #bbf7d0;
//   border-radius: 10px;
//   padding: 10px;
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   gap: 10px;

//   h2 {
//     margin: 0;
//     font-size: clamp(1.35rem, 2.5vw, 1.9rem);
//     font-weight: 800;
//     color: #14532d;
//     letter-spacing: -0.02em;
//     line-height: 1.15;
//   }

//   p {
//     margin: 0;
//     font-size: 13px;
//     color: #15803d;
//     line-height: 1.45;
//   }
// `;

// const BrandRow = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 6px;
//   font-size: 13px;
//   font-weight: 800;
//   color: #0f172a;
//   letter-spacing: -0.02em;

//   svg {
//     color: #2563eb;
//   }

//   strong {
//     background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
//     -webkit-background-clip: text;
//     -webkit-text-fill-color: transparent;
//   }
// `;

// const FeaturePillList = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 8px;
// `;

// const FeaturePill = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 6px;
//   background: rgba(255, 255, 255, 0.85);
//   border: 1px solid #bbf7d0;
//   color: #166534;
//   font-size: 11px;
//   font-weight: 700;
//   padding: 5px 8px;
//   border-radius: 6px;
// `;

// const ActionRow = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   align-items: center;
//   gap: 10px;
// `;

// const PlayStoreButton = styled.a`
//   display: inline-flex;
//   align-items: center;
//   gap: 8px;
//   background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
//   color: #ffffff;
//   text-decoration: none;
//   padding: 8px 10px;
//   border-radius: 8px;
//   font-size: 12px;
//   font-weight: 600;
//   transition: opacity 0.15s ease;

//   &:hover {
//     opacity: 0.95;
//   }
// `;

// const PlayTextGroup = styled.div`
//   display: flex;
//   flex-direction: column;
//   line-height: 1.1;

//   small {
//     font-size: 9px;
//     letter-spacing: 0.04em;
//     opacity: 0.9;
//   }

//   strong {
//     font-size: 13px;
//     font-weight: 800;
//   }
// `;

// const SecondaryLink = styled.a`
//   font-size: 12px;
//   font-weight: 700;
//   color: #14532d;
//   text-decoration: none;
//   padding: 8px 10px;
//   border-radius: 8px;
//   background: rgba(255, 255, 255, 0.7);
//   border: 1px solid #86efac;

//   &:hover {
//     background: #ffffff;
//   }
// `;

// const DevicePanel = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   padding: 6px;
// `;

// const PhoneFrame = styled.div`
//   width: 100%;
//   max-width: 280px;
//   background: #0f172a;
//   border-radius: 10px;
//   padding: 6px;
//   box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.14);
// `;

// const PhoneNotch = styled.div`
//   width: 72px;
//   height: 6px;
//   background: #334155;
//   border-radius: 4px;
//   margin: 0 auto 6px auto;
// `;

// const PhoneScreen = styled.div`
//   background: #f8fafc;
//   border-radius: 8px;
//   padding: 8px;
//   display: flex;
//   flex-direction: column;
//   gap: 8px;
// `;

// const AppTopBar = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 6px;
// `;

// const GreetingGroup = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 2px;

//   small {
//     font-size: 10px;
//     color: #64748b;
//   }

//   strong {
//     font-size: 12px;
//     font-weight: 800;
//     color: #0f172a;
//   }
// `;

// const StatusChip = styled.div`
//   display: inline-flex;
//   align-items: center;
//   gap: 4px;
//   background: #dcfce7;
//   color: #15803d;
//   font-size: 10px;
//   font-weight: 700;
//   padding: 4px 6px;
//   border-radius: 4px;
// `;

// const WalletCard = styled.div`
//   background: linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #7c3aed 100%);
//   border-radius: 8px;
//   padding: 10px;
//   color: #ffffff;
//   display: flex;
//   flex-direction: column;
//   gap: 6px;
// `;

// const WalletTopRow = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 6px;

//   span {
//     font-size: 9.5px;
//     font-weight: 600;
//     letter-spacing: 0.04em;
//     opacity: 0.9;
//   }
// `;

// const FundBadge = styled.button`
//   display: inline-flex;
//   align-items: center;
//   gap: 4px;
//   border: none;
//   background: rgba(255, 255, 255, 0.2);
//   color: #ffffff;
//   font-size: 10px;
//   font-weight: 700;
//   padding: 4px 8px;
//   border-radius: 4px;
//   cursor: pointer;

//   &:hover {
//     background: rgba(255, 255, 255, 0.3);
//   }
// `;

// const BalanceAmount = styled.div`
//   font-size: 17px;
//   font-weight: 800;
//   letter-spacing: -0.02em;
// `;

// const WalletMetaRow = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 6px;
//   font-size: 9.5px;
//   opacity: 0.9;

//   strong {
//     font-weight: 700;
//   }
// `;

// const TabBar = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 6px;
//   background: #e2e8f0;
//   padding: 3px;
//   border-radius: 6px;
// `;

// const TabButton = styled.button`
//   border: none;
//   border-radius: 4px;
//   padding: 5px 6px;
//   font-size: 10.5px;
//   font-weight: 700;
//   cursor: pointer;
//   background: ${(props) => (props.$active ? "#ffffff" : "transparent")};
//   color: ${(props) => (props.$active ? "#2563eb" : "#475569")};
// `;

// const ServiceGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr 1fr;
//   gap: 6px;
// `;

// const ServiceTile = styled.div`
//   background: #ffffff;
//   border: 1px solid #e2e8f0;
//   border-radius: 6px;
//   padding: 8px;
//   display: flex;
//   align-items: center;
//   gap: 6px;

//   span {
//     font-size: 11px;
//     font-weight: 700;
//     color: #0f172a;
//   }
// `;

// const IconBadge = styled.div`
//   width: 24px;
//   height: 24px;
//   border-radius: 6px;
//   background: #eff6ff;
//   color: #2563eb;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-shrink: 0;
// `;

// const BottomNavBar = styled.div`
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 4px;
//   background: #ffffff;
//   border: 1px solid #e2e8f0;
//   border-radius: 6px;
//   padding: 4px;
// `;

// const NavBtn = styled.button`
//   border: none;
//   background: ${(props) => (props.$active ? "#eff6ff" : "transparent")};
//   color: ${(props) => (props.$active ? "#2563eb" : "#64748b")};
//   border-radius: 4px;
//   padding: 5px 4px;
//   display: flex;
//   flex-direction: column;
//   align-items: center;
//   gap: 2px;
//   cursor: pointer;

//   span {
//     font-size: 9.5px;
//     font-weight: 700;
//   }
// `;




import React, { useState } from "react";
import styled from "styled-components";
import {
  FaGlobeAfrica,
  FaShieldAlt,
  FaBolt,
  FaWifi,
  FaPhoneAlt,
  FaIdCard,
  FaBuilding,
  FaCoins,
  FaPlus,
  FaCheckCircle,
  FaClock,
  FaUser,
  FaGraduationCap,
  FaExchangeAlt,
  FaBell,
  FaSignal,
  FaBatteryFull
} from "react-icons/fa";
import { Fade, Zoom } from "react-awesome-reveal";

const SERVICE_TABS = {
  vtu: [
    { name: "Airtime", icon: FaPhoneAlt, tag: "2% Off" },
    { name: "Cheap Data", icon: FaWifi, tag: "Instant" },
    { name: "Electricity", icon: FaBolt, tag: "All Discos" },
    { name: "Exam PINs", icon: FaGraduationCap, tag: "JAMB/WAEC" },
    { name: "Buy Crypto", icon: FaCoins, tag: "USDT/BTC" },
    { name: "Transfer", icon: FaExchangeAlt, tag: "Zero Fee" }
  ],
  identity: [
    { name: "Print NIN", icon: FaIdCard, tag: "By ID" },
    { name: "NIN Slip", icon: FaIdCard, tag: "Demography" },
    { name: "CAC Reg", icon: FaBuilding, tag: "Verified" },
    { name: "TIN Service", icon: FaCheckCircle, tag: "JTB/FIRS" },
    { name: "BVN Print", icon: FaIdCard, tag: "Instant" },
    { name: "SCUML", icon: FaShieldAlt, tag: "Filing" }
  ]
};

const RECENT_ACTIVITY = [
  { title: "MTN 5GB SME Data", time: "Today, 5:42 AM", amount: "-NGN 1,450", status: "Success" },
  { title: "IKEDC Prepaid Token", time: "Yesterday", amount: "-NGN 10,000", status: "Delivered" },
  { title: "Wallet Funding (Paystack)", time: "Dec 9", amount: "+NGN 25,000", status: "Credited" }
];

const DownloadAppBanner = ({
  playStoreUrl = "https://play.google.com/store/apps/details?id=com.elexdonpay.app",
  appStoreUrl = "#app-store"
}) => {
  const [activeTab, setActiveTab] = useState("vtu");
  const [activeNav, setActiveNav] = useState("home");

  return (
    <SectionWrapper id="download-app">
      <BannerContainer>
        {/* LEFT PROMO & OFFICIAL STORE BADGES PANEL */}
        <PromoPanel>
          <Fade triggerOnce>
            <BrandRow>
              <FaGlobeAfrica size={18} />
              <span>
                ELEXDON PAY <strong>CONNECT</strong>
              </span>
            </BrandRow>

            <h2>Download the Elexdon Pay App on Android &amp; iOS</h2>

            <p>
              Experience faster airtime top-ups, discounted mobile data, instant electricity
              tokens, JAMB/WAEC/NECO PINs, NIN/CAC verification services, and seamless crypto
              purchases right from your pocket.
            </p>

            <FeatureGrid>
              <FeatureItem>
                <FaBolt size={12} /> <span>24/7 Automated Instant Vending</span>
              </FeatureItem>
              <FeatureItem>
                <FaShieldAlt size={12} /> <span>Biometric &amp; Transaction PIN Lock</span>
              </FeatureItem>
              <FeatureItem>
                <FaCheckCircle size={12} /> <span>Real-Time Receipts &amp; Slip Printing</span>
              </FeatureItem>
            </FeatureGrid>

            <StoreBadgesRow>
              <StoreBadgeLink
                href={playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get it on Google Play"
              >
                <img
                  src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                  alt="Get it on Google Play"
                />
              </StoreBadgeLink>

              <StoreBadgeLink
                href={appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on the App Store"
              >
                <img
                  src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                  alt="Download on the App Store"
                />
              </StoreBadgeLink>
            </StoreBadgesRow>

            <WebFallbackNote>
              Prefer using your browser? <a href="/usersignup">Create a Free Account</a> or{" "}
              <a href="/userlogin">Sign In on Web</a>
            </WebFallbackNote>
          </Fade>
        </PromoPanel>

        {/* RIGHT TALL REALISTIC PHONE SHOWCASE */}
        <DevicePanel>
          <Zoom triggerOnce>
            <PhoneFrame>
              {/* PHONE TOP STATUS & SPEAKER */}
              <PhoneStatusBar>
                <span>5:50</span>
                <DynamicIsland />
                <StatusIcons>
                  <FaSignal size={10} />
                  <FaWifi size={10} />
                  <FaBatteryFull size={11} />
                </StatusIcons>
              </PhoneStatusBar>

              <PhoneScreen>
                {/* APP HEADER */}
                <AppTopBar>
                  <GreetingGroup>
                    <small>Welcome back,</small>
                    <strong>Victor Kalu</strong>
                  </GreetingGroup>
                  <HeaderActions>
                    <StatusChip>
                      <FaBolt size={9} /> <span>Active</span>
                    </StatusChip>
                    <BellCircle>
                      <FaBell size={11} />
                    </BellCircle>
                  </HeaderActions>
                </AppTopBar>

                {/* WALLET BALANCE CARD */}
                <WalletCard>
                  <WalletTopRow>
                    <span>AVAILABLE WALLET BALANCE</span>
                    <FundBadge type="button">
                      <FaPlus size={9} /> Fund Wallet
                    </FundBadge>
                  </WalletTopRow>

                  <BalanceAmount>NGN 31,251.00</BalanceAmount>

                  <WalletDivider />

                  <WalletMetaRow>
                    <div>
                      <small>TOTAL SPENT</small>
                      <strong>NGN 626,149.00</strong>
                    </div>
                    <div>
                      <small>CASHBACK</small>
                      <strong>NGN 2,450.00</strong>
                    </div>
                  </WalletMetaRow>
                </WalletCard>

                {/* NOTICE STRIP */}
                <NoticeBanner>
                  <FaBolt size={11} />
                  <span>Instant delivery active across all networks &amp; utilities.</span>
                </NoticeBanner>

                {/* SERVICE CATEGORY TABS */}
                <TabBar>
                  <TabButton
                    type="button"
                    $active={activeTab === "vtu"}
                    onClick={() => setActiveTab("vtu")}
                  >
                    VTU, Bills &amp; Crypto
                  </TabButton>
                  <TabButton
                    type="button"
                    $active={activeTab === "identity"}
                    onClick={() => setActiveTab("identity")}
                  >
                    ID &amp; CAC Services
                  </TabButton>
                </TabBar>

                {/* 6-ITEM SERVICE GRID */}
                <ServiceGrid>
                  {SERVICE_TABS[activeTab].map((service) => {
                    const IconComponent = service.icon;
                    return (
                      <ServiceTile key={service.name}>
                        <IconBadge>
                          <IconComponent size={13} />
                        </IconBadge>
                        <ServiceInfo>
                          <strong>{service.name}</strong>
                          <small>{service.tag}</small>
                        </ServiceInfo>
                      </ServiceTile>
                    );
                  })}
                </ServiceGrid>

                {/* RECENT TRANSACTIONS LIST (ADDS REALISTIC PHONE HEIGHT) */}
                <RecentSection>
                  <RecentHeader>
                    <strong>Recent Transactions</strong>
                    <span>See All</span>
                  </RecentHeader>

                  <RecentList>
                    {RECENT_ACTIVITY.map((tx) => (
                      <RecentRow key={tx.title}>
                        <TxLeft>
                          <strong>{tx.title}</strong>
                          <small>{tx.time}</small>
                        </TxLeft>
                        <TxRight>
                          <strong>{tx.amount}</strong>
                          <small>{tx.status}</small>
                        </TxRight>
                      </RecentRow>
                    ))}
                  </RecentList>
                </RecentSection>

                {/* BOTTOM NAVIGATION + HOME INDICATOR */}
                <BottomNavBar>
                  <NavBtn
                    type="button"
                    $active={activeNav === "home"}
                    onClick={() => setActiveNav("home")}
                  >
                    <FaGlobeAfrica size={12} />
                    <span>Home</span>
                  </NavBtn>
                  <NavBtn
                    type="button"
                    $active={activeNav === "history"}
                    onClick={() => setActiveNav("history")}
                  >
                    <FaClock size={12} />
                    <span>History</span>
                  </NavBtn>
                  <NavBtn
                    type="button"
                    $active={activeNav === "profile"}
                    onClick={() => setActiveNav("profile")}
                  >
                    <FaUser size={12} />
                    <span>Profile</span>
                  </NavBtn>
                </BottomNavBar>
              </PhoneScreen>

              <HomeIndicatorBar />
            </PhoneFrame>
          </Zoom>
        </DevicePanel>
      </BannerContainer>
    </SectionWrapper>
  );
};

export default DownloadAppBanner;

/* -------------------------------------------------------------------------- */
/* STYLED COMPONENTS (CRISP LIGHT THEME • MAX 10PX GAP/MARGIN/PADDING)        */
/* -------------------------------------------------------------------------- */

const SectionWrapper = styled.section`
  width: 100%;
  background: #f8fafc;
  padding: 10px;
  box-sizing: border-box;
  font-family: system-ui, -apple-system, sans-serif;
`;

const BannerContainer = styled.div`
//   max-width: 980px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 10px;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 10px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.02);

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const PromoPanel = styled.div`
//   background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
//    background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%);
//   border: 1px solid #bbf7d0;
//   border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;

  h2 {
    margin: 0;
    font-size: clamp(1.4rem, 2.5vw, 2rem);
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

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 900;
  color: #0f172a;
  letter-spacing: -0.02em;

  svg {
    color: #2563eb;
  }

  strong {
    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const FeatureGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #bbf7d0;
  color: #166534;
  font-size: 12px;
  font-weight: 600;
  padding: 7px 10px;
  border-radius: 6px;

  svg {
    color: #16a34a;
    flex-shrink: 0;
  }
`;

const StoreBadgesRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
`;

const StoreBadgeLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  border-radius: 6px;
  transition: transform 0.15s ease, opacity 0.15s ease;

  img {
    height: 60px;
    width: 200px;
    display: block;
    object-fit: cover;
  }

  &:hover {
    transform: translateY(-1px);
    opacity: 0.92;
  }
`;

const WebFallbackNote = styled.p`
  margin: 0;
  font-size: 12px !important;
  color: #166534 !important;

  a {
    color: #2563eb;
    font-weight: 700;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const DevicePanel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
`;

/* TALL SMARTPHONE CHASSIS */
const PhoneFrame = styled.div`
  width: 295px;
  max-width: 100%;
  background: #0f172a;
  border: 2px solid #334155;
  border-radius: 10px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-shadow: 0 12px 28px -6px rgba(15, 23, 42, 0.22);
`;

const PhoneStatusBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
  color: #f8fafc;
  font-size: 10px;
  font-weight: 700;
`;

const DynamicIsland = styled.div`
  width: 74px;
  height: 12px;
  background: #020617;
  border-radius: 6px;
  border: 1px solid #1e293b;
`;

const StatusIcons = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: #e2e8f0;
`;

const PhoneScreen = styled.div`
  background: #f8fafc;
  border-radius: 8px;
  padding: 8px;
  min-height: 515px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
`;

const AppTopBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
`;

const GreetingGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;

  small {
    font-size: 10px;
    color: #64748b;
  }

  strong {
    font-size: 13px;
    font-weight: 800;
    color: #0f172a;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

const StatusChip = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: #dcfce7;
  color: #15803d;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 6px;
  border-radius: 4px;
`;

const BellCircle = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  color: #334155;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const WalletCard = styled.div`
  background: linear-gradient(135deg, #1d4ed8 0%, #4338ca 55%, #7c3aed 100%);
  border-radius: 8px;
  padding: 10px;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

const WalletTopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;

  span {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.04em;
    opacity: 0.9;
  }
`;

const FundBadge = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: none;
  background: rgba(255, 255, 255, 0.22);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
`;

const BalanceAmount = styled.div`
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.02em;
`;

const WalletDivider = styled.div`
  height: 1px;
  background: rgba(255, 255, 255, 0.18);
`;

const WalletMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;

  div {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  small {
    font-size: 8.5px;
    opacity: 0.82;
    letter-spacing: 0.03em;
  }

  strong {
    font-size: 10.5px;
    font-weight: 700;
  }
`;

const NoticeBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
  border-radius: 6px;
  padding: 6px 8px;
  font-size: 10px;
  font-weight: 600;
  line-height: 1.3;

  svg {
    flex-shrink: 0;
  }
`;

const TabBar = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  background: #e2e8f0;
  padding: 3px;
  border-radius: 6px;
`;

const TabButton = styled.button`
  border: none;
  border-radius: 4px;
  padding: 5px 6px;
  font-size: 10px;
  font-weight: 700;
  cursor: pointer;
  background: ${(props) => (props.$active ? "#ffffff" : "transparent")};
  color: ${(props) => (props.$active ? "#2563eb" : "#475569")};
`;

const ServiceGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
`;

const ServiceTile = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 6px 8px;
  display: flex;
  align-items: center;
  gap: 6px;
`;

const IconBadge = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: #eff6ff;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

const ServiceInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;

  strong {
    font-size: 10.5px;
    font-weight: 700;
    color: #0f172a;
    line-height: 1.15;
  }

  small {
    font-size: 9px;
    color: #16a34a;
    font-weight: 600;
  }
`;

const RecentSection = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 7px 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const RecentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  strong {
    font-size: 10.5px;
    font-weight: 800;
    color: #0f172a;
  }

  span {
    font-size: 9.5px;
    font-weight: 700;
    color: #2563eb;
  }
`;

const RecentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const RecentRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 4px;
  border-top: 1px solid #f1f5f9;

  &:first-child {
    border-top: none;
    padding-top: 0;
  }
`;

const TxLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1px;

  strong {
    font-size: 10px;
    font-weight: 700;
    color: #1e293b;
  }

  small {
    font-size: 8.5px;
    color: #64748b;
  }
`;

const TxRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1px;

  strong {
    font-size: 10px;
    font-weight: 700;
    color: #0f172a;
  }

  small {
    font-size: 8.5px;
    font-weight: 700;
    color: #16a34a;
  }
`;

const BottomNavBar = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 4px;
`;

const NavBtn = styled.button`
  border: none;
  background: ${(props) => (props.$active ? "#eff6ff" : "transparent")};
  color: ${(props) => (props.$active ? "#2563eb" : "#64748b")};
  border-radius: 4px;
  padding: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  cursor: pointer;

  span {
    font-size: 9px;
    font-weight: 700;
  }
`;

const HomeIndicatorBar = styled.div`
  width: 96px;
  height: 4px;
  background: #475569;
  border-radius: 4px;
  margin: 0 auto;
`;