// import React, { useCallback, useContext, useEffect, useState } from 'react';
// import styled from 'styled-components';
// import Swal from 'sweetalert2';
// import { Context } from '../Context';

// const PageWrapper = styled.div`
//   max-width: 900px;
//   margin: 0 auto;
//   padding: 10px;
//   background: #f8fafc;
//   color: #0f172a;
//   font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
// `;

// const GridLayout = styled.div`
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: 10px;
// `;

// const Card = styled.section`
//   background: #ffffff;
//   border: 1px solid #e2e8f0;
//   border-radius: 5px;
//   padding: 10px;
// `;

// const HeaderRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   gap: 10px;
//   margin-bottom: 10px;
// `;

// const Title = styled.h2`
//   margin: 0;
//   font-size: 15px;
//   font-weight: 700;
//   color: #0f172a;
// `;

// const MetaBadge = styled.div`
//   background: #eff6ff;
//   border: 1px solid #bfdbfe;
//   color: #1d4ed8;
//   padding: 4px 10px;
//   border-radius: 4px;
//   font-size: 11px;
//   font-weight: 700;
// `;

// const ToolbarRow = styled.div`
//   display: flex;
//   gap: 10px;
//   margin-bottom: 10px;
// `;

// const SearchInput = styled.input`
//   flex: 1;
//   box-sizing: border-box;
//   padding: 10px;
//   border: 1px solid #cbd5e1;
//   border-radius: 4px;
//   font-size: 12px;
//   color: #0f172a;
//   background: #ffffff;

//   &:focus {
//     outline: none;
//     border-color: #2563eb;
//   }
// `;

// const RefreshButton = styled.button`
//   padding: 10px;
//   border: 1px solid #0284c7;
//   border-radius: 4px;
//   background: #0284c7;
//   color: #ffffff;
//   font-size: 12px;
//   font-weight: 700;
//   cursor: pointer;
//   white-space: nowrap;

//   &:disabled {
//     background: #94a3b8;
//     border-color: #94a3b8;
//     cursor: not-allowed;
//   }
// `;

// const AssetGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
//   gap: 10px;
// `;

// const AssetCard = styled.div`
//   border: 1px solid ${({ $active }) => ($active ? '#2563eb' : '#e2e8f0')};
//   background: ${({ $active }) => ($active ? '#f0f9ff' : '#ffffff')};
//   border-radius: 4px;
//   padding: 10px;
//   cursor: pointer;
//   display: flex;
//   flex-direction: column;
//   gap: 6px;
// `;

// const AssetTopRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   gap: 10px;
// `;

// const AssetIdentity = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
// `;

// const AssetLogo = styled.img`
//   width: 24px;
//   height: 24px;
//   border-radius: 50%;
//   object-fit: contain;
//   background: #f1f5f9;
// `;

// const AssetSymbol = styled.div`
//   font-size: 13px;
//   font-weight: 700;
//   color: #0f172a;
// `;

// const RateRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   gap: 10px;
//   font-size: 12px;
//   color: #334155;
// `;

// const BadgeRow = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 4px;
// `;

// const CapBadge = styled.span`
//   padding: 2px 6px;
//   border-radius: 3px;
//   font-size: 10px;
//   font-weight: 700;
//   background: ${({ $enabled }) => ($enabled ? '#dcfce7' : '#f1f5f9')};
//   color: ${({ $enabled }) => ($enabled ? '#166534' : '#94a3b8')};
// `;

// const DetailHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   gap: 10px;
//   margin-bottom: 10px;
// `;

// const InfoGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
//   gap: 10px;
//   margin-bottom: 10px;
// `;

// const InfoBox = styled.div`
//   padding: 10px;
//   border: 1px solid #e2e8f0;
//   border-radius: 4px;
//   background: #f8fafc;
//   font-size: 12px;
// `;

// const NetworkSectionTitle = styled.div`
//   font-size: 12px;
//   font-weight: 700;
//   color: #334155;
//   margin-bottom: 6px;
// `;

// const NetworkTable = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   font-size: 12px;
//   margin-bottom: 10px;

//   th,
//   td {
//     text-align: left;
//     padding: 6px 8px;
//     border: 1px solid #e2e8f0;
//   }

//   th {
//     background: #f1f5f9;
//     font-weight: 700;
//     color: #334155;
//   }
// `;

// const ActionGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(4, 1fr);
//   gap: 10px;
// `;

// const ActionButton = styled.button`
//   padding: 10px;
//   border: none;
//   border-radius: 4px;
//   font-size: 12px;
//   font-weight: 700;
//   color: #ffffff;
//   background: ${({ $variant }) => {
//     if ($variant === 'buy') return '#16a34a';
//     if ($variant === 'sell') return '#dc2626';
//     if ($variant === 'send') return '#2563eb';
//     return '#0284c7';
//   }};
//   cursor: pointer;

//   &:disabled {
//     background: #cbd5e1;
//     color: #64748b;
//     cursor: not-allowed;
//   }
// `;

// const formatNairaRate = (value) => {
//   if (value === null || value === undefined || value === '') return 'N/A';
//   return `₦${Number(value).toLocaleString('en-NG', {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;
// };

// const formatLimitRange = (limitsObj) => {
//   if (!limitsObj || (!limitsObj.min && !limitsObj.max)) return 'No fixed limit';
//   const minText = limitsObj.min ? formatNairaRate(limitsObj.min) : 'Any';
//   const maxText = limitsObj.max ? formatNairaRate(limitsObj.max) : 'Any';
//   return `${minText} – ${maxText}`;
// };

// export const CRYPTO_HANDOFF_KEY = 'peyflex_selected_crypto_asset';

// export default function PeyflexCryptoMarkets({ onSelectAction }) {
//   const { api_url } = useContext(Context);
//   const apiBaseUrl = `${api_url}/peyflex`;

//   const [assets, setAssets] = useState([]);
//   const [quoteValidSeconds, setQuoteValidSeconds] = useState(45);
//   const [loadingList, setLoadingList] = useState(false);
//   const [search, setSearch] = useState('');

//   const [selectedAssetCode, setSelectedAssetCode] = useState('');
//   const [selectedAssetDetail, setSelectedAssetDetail] = useState(null);
//   const [loadingDetail, setLoadingDetail] = useState(false);

//   // 1b: Fetch single asset + live network fees
//   const loadSingleAssetDetail = useCallback(
//     async (assetCode) => {
//       if (!assetCode) return;
//       setSelectedAssetCode(assetCode);
//       setLoadingDetail(true);

//       try {
//         const res = await fetch(
//           `${apiBaseUrl}/crypto_markets.php?asset=${encodeURIComponent(assetCode)}`,
//           { cache: 'no-store' }
//         );
//         const data = await res.json();

//         if (!res.ok || !data.success || !Array.isArray(data.assets) || data.assets.length === 0) {
//           throw new Error(data.error || 'Unable to fetch live network fees for asset.');
//         }

//         const detail = data.assets[0];
//         const validSecs = Number(data.quote_valid_seconds || quoteValidSeconds || 45);
//         setQuoteValidSeconds(validSecs);
//         setSelectedAssetDetail(detail);

//         // Persist latest 1b payload for seamless handoff to next page
//         sessionStorage.setItem(
//           CRYPTO_HANDOFF_KEY,
//           JSON.stringify({
//             quote_valid_seconds: validSecs,
//             asset_data: detail,
//             fetched_at: Date.now(),
//           })
//         );
//       } catch (err) {
//         Swal.fire({
//           icon: 'error',
//           title: 'Asset Details Error',
//           text: err.message,
//         });
//       } finally {
//         setLoadingDetail(false);
//       }
//     },
//     [apiBaseUrl, quoteValidSeconds]
//   );

//   // 1a: Fetch all markets
//   const loadAllMarkets = useCallback(async () => {
//     setLoadingList(true);
//     try {
//       const res = await fetch(`${apiBaseUrl}/crypto_markets.php`, {
//         cache: 'no-store',
//       });
//       const data = await res.json();

//       if (!res.ok || !data.success) {
//         throw new Error(data.error || 'Failed to load crypto markets.');
//       }

//       const list = Array.isArray(data.assets) ? data.assets : [];
//       setAssets(list);
//       setQuoteValidSeconds(Number(data.quote_valid_seconds || 45));

//       if (list.length > 0) {
//         const defaultCode = selectedAssetCode || list[0].asset;
//         loadSingleAssetDetail(defaultCode);
//       }
//     } catch (err) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Markets Load Failed',
//         text: err.message,
//       });
//     } finally {
//       setLoadingList(false);
//     }
//   }, [apiBaseUrl, loadSingleAssetDetail, selectedAssetCode]);

//   useEffect(() => {
//     loadAllMarkets();
//   }, [loadAllMarkets]);

//   const handleProceedToAction = (actionSide) => {
//     if (!selectedAssetDetail) return;

//     const handoffPayload = {
//       action: actionSide, // 'buy' | 'sell' | 'send' | 'receive'
//       quote_valid_seconds: quoteValidSeconds,
//       asset_data: selectedAssetDetail,
//       fetched_at: Date.now(),
//     };

//     sessionStorage.setItem(CRYPTO_HANDOFF_KEY, JSON.stringify(handoffPayload));

//     if (typeof onSelectAction === 'function') {
//       onSelectAction(handoffPayload);
//     }
//   };

//   const filteredAssets = assets.filter((item) => {
//     const q = search.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       item.asset.toLowerCase().includes(q) ||
//       item.name.toLowerCase().includes(q)
//     );
//   });

//   return (
//     <PageWrapper>
//       <GridLayout>
//         {/* 1A: ALL MARKETS */}
//         <Card>
//           <HeaderRow>
//             <Title>Crypto Markets (Step 1)</Title>
//             <MetaBadge>Quote Window: {quoteValidSeconds}s</MetaBadge>
//           </HeaderRow>

//           <ToolbarRow>
//             <SearchInput
//               type="text"
//               placeholder="Search asset (e.g., USDT, BTC, ETH, SOL)..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//             <RefreshButton type="button" onClick={loadAllMarkets} disabled={loadingList}>
//               {loadingList ? 'Loading...' : 'Refresh Markets'}
//             </RefreshButton>
//           </ToolbarRow>

//           <AssetGrid>
//             {filteredAssets.map((item) => (
//               <AssetCard
//                 key={item.asset}
//                 $active={selectedAssetCode === item.asset}
//                 onClick={() => loadSingleAssetDetail(item.asset)}
//               >
//                 <AssetTopRow>
//                   <AssetIdentity>
//                     {item.logo && <AssetLogo src={item.logo} alt={item.name} />}
//                     <AssetSymbol>{item.name}</AssetSymbol>
//                   </AssetIdentity>
//                   <span style={{ fontSize: '11px', color: '#64748b' }}>
//                     {item.asset.toUpperCase()}
//                   </span>
//                 </AssetTopRow>

//                 <RateRow>
//                   <span>Buy Rate:</span>
//                   <strong>{formatNairaRate(item.buy_rate)}</strong>
//                 </RateRow>
//                 <RateRow>
//                   <span>Sell Rate:</span>
//                   <strong>{formatNairaRate(item.sell_rate)}</strong>
//                 </RateRow>

//                 <BadgeRow>
//                   <CapBadge $enabled={item.can_buy}>BUY</CapBadge>
//                   <CapBadge $enabled={item.can_sell}>SELL</CapBadge>
//                   <CapBadge $enabled={item.can_send}>SEND</CapBadge>
//                   <CapBadge $enabled={item.can_receive}>RECEIVE</CapBadge>
//                 </BadgeRow>
//               </AssetCard>
//             ))}
//           </AssetGrid>
//         </Card>

//         {/* 1B: SELECTED ASSET + LIVE NETWORK FEES & HANDOFF */}
//         <Card>
//           <DetailHeader>
//             <Title>
//               {selectedAssetDetail
//                 ? `${selectedAssetDetail.name} — Live Rates, Limits & Network Fees`
//                 : 'Select an Asset Above'}
//             </Title>
//             {selectedAssetCode && (
//               <RefreshButton
//                 type="button"
//                 onClick={() => loadSingleAssetDetail(selectedAssetCode)}
//                 disabled={loadingDetail}
//               >
//                 {loadingDetail ? 'Fetching Fees...' : 'Refresh Fees'}
//               </RefreshButton>
//             )}
//           </DetailHeader>

//           {loadingDetail && !selectedAssetDetail && (
//             <div style={{ fontSize: '12px', color: '#64748b' }}>
//               Loading live network fees...
//             </div>
//           )}

//           {selectedAssetDetail && (
//             <>
//               <InfoGrid>
//                 <InfoBox>
//                   <div style={{ color: '#64748b' }}>Buy Rate (NGN)</div>
//                   <strong>{formatNairaRate(selectedAssetDetail.buy_rate)}</strong>
//                   <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
//                     Limits: {formatLimitRange(selectedAssetDetail.buy_limits_ngn)}
//                   </div>
//                 </InfoBox>

//                 <InfoBox>
//                   <div style={{ color: '#64748b' }}>Sell Rate (NGN)</div>
//                   <strong>{formatNairaRate(selectedAssetDetail.sell_rate)}</strong>
//                   <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
//                     Limits: {formatLimitRange(selectedAssetDetail.sell_limits_ngn)}
//                   </div>
//                 </InfoBox>

//                 <InfoBox>
//                   <div style={{ color: '#64748b' }}>Send Limits ({selectedAssetDetail.name})</div>
//                   <strong>
//                     {selectedAssetDetail.send_limits?.min || selectedAssetDetail.send_limits?.max
//                       ? `${selectedAssetDetail.send_limits.min ?? '0'} – ${selectedAssetDetail.send_limits.max ?? '∞'}`
//                       : 'Dynamic per network'}
//                   </strong>
//                   <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
//                     Quote TTL: {quoteValidSeconds} seconds
//                   </div>
//                 </InfoBox>
//               </InfoGrid>

//               <NetworkSectionTitle>Send Networks & Live Fees</NetworkSectionTitle>
//               <NetworkTable>
//                 <thead>
//                   <tr>
//                     <th>Network ID</th>
//                     <th>Network Name</th>
//                     <th>Live Send Fee ({selectedAssetDetail.name})</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(selectedAssetDetail.networks?.send || []).length === 0 ? (
//                     <tr>
//                       <td colSpan={3}>No outbound send networks listed.</td>
//                     </tr>
//                   ) : (
//                     selectedAssetDetail.networks.send.map((net) => (
//                       <tr key={net.id}>
//                         <td>{net.id}</td>
//                         <td>{net.name}</td>
//                         <td>
//                           {net.fee !== null && net.fee !== ''
//                             ? `${net.fee} ${selectedAssetDetail.name}`
//                             : 'Calculated at quote'}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </NetworkTable>

//               <NetworkSectionTitle>Supported Receive (Deposit) Networks</NetworkSectionTitle>
//               <NetworkTable>
//                 <thead>
//                   <tr>
//                     <th>Network ID</th>
//                     <th>Network Name</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(selectedAssetDetail.networks?.receive || []).length === 0 ? (
//                     <tr>
//                       <td colSpan={2}>No receive networks listed.</td>
//                     </tr>
//                   ) : (
//                     selectedAssetDetail.networks.receive.map((net) => (
//                       <tr key={net.id}>
//                         <td>{net.id}</td>
//                         <td>{net.name}</td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </NetworkTable>

//               <ActionGrid>
//                 <ActionButton
//                   type="button"
//                   $variant="buy"
//                   disabled={!selectedAssetDetail.can_buy || loadingDetail}
//                   onClick={() => handleProceedToAction('buy')}
//                 >
//                   Buy {selectedAssetDetail.name}
//                 </ActionButton>
//                 <ActionButton
//                   type="button"
//                   $variant="sell"
//                   disabled={!selectedAssetDetail.can_sell || loadingDetail}
//                   onClick={() => handleProceedToAction('sell')}
//                 >
//                   Sell {selectedAssetDetail.name}
//                 </ActionButton>
//                 <ActionButton
//                   type="button"
//                   $variant="send"
//                   disabled={!selectedAssetDetail.can_send || loadingDetail}
//                   onClick={() => handleProceedToAction('send')}
//                 >
//                   Send {selectedAssetDetail.name}
//                 </ActionButton>
//                 <ActionButton
//                   type="button"
//                   $variant="receive"
//                   disabled={!selectedAssetDetail.can_receive || loadingDetail}
//                   onClick={() => handleProceedToAction('receive')}
//                 >
//                   Receive {selectedAssetDetail.name}
//                 </ActionButton>
//               </ActionGrid>
//             </>
//           )}
//         </Card>
//       </GridLayout>
//     </PageWrapper>
//   );
// }





// 'use client'
// import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
// import styled from 'styled-components';
// import Swal from 'sweetalert2';
// import { Context } from '../Context';
// import { useRouter } from 'next/navigation'; // Use 'next/router' if using Pages Router

// const PageWrapper = styled.div`
//   max-width: 900px;
//   margin: 0 auto;
//   padding: 10px;
//   background: #f8fafc;
//   color: #0f172a;
//   font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
// `;

// const GridLayout = styled.div`
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: 10px;
// `;

// const Card = styled.section`
//   background: #ffffff;
//   border: 1px solid #e2e8f0;
//   border-radius: 5px;
//   padding: 10px;
// `;

// const HeaderRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   gap: 10px;
//   margin-bottom: 10px;
// `;

// const Title = styled.h2`
//   margin: 0;
//   font-size: 15px;
//   font-weight: 700;
//   color: #0f172a;
// `;

// const MetaBadge = styled.div`
//   background: #eff6ff;
//   border: 1px solid #bfdbfe;
//   color: #1d4ed8;
//   padding: 4px 10px;
//   border-radius: 4px;
//   font-size: 11px;
//   font-weight: 700;
// `;

// const ToolbarRow = styled.div`
//   display: flex;
//   gap: 10px;
//   margin-bottom: 10px;
// `;

// const SearchInput = styled.input`
//   flex: 1;
//   box-sizing: border-box;
//   padding: 10px;
//   border: 1px solid #cbd5e1;
//   border-radius: 4px;
//   font-size: 12px;
//   color: #0f172a;
//   background: #ffffff;

//   &:focus {
//     outline: none;
//     border-color: #2563eb;
//   }
// `;

// const RefreshButton = styled.button`
//   padding: 10px;
//   border: 1px solid #0284c7;
//   border-radius: 4px;
//   background: #0284c7;
//   color: #ffffff;
//   font-size: 12px;
//   font-weight: 700;
//   cursor: pointer;
//   white-space: nowrap;

//   &:disabled {
//     background: #94a3b8;
//     border-color: #94a3b8;
//     cursor: not-allowed;
//   }
// `;

// const AssetGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
//   gap: 10px;
// `;

// const AssetCard = styled.div`
//   border: 1px solid ${({ $active }) => ($active ? '#2563eb' : '#e2e8f0')};
//   background: ${({ $active }) => ($active ? '#f0f9ff' : '#ffffff')};
//   border-radius: 4px;
//   padding: 10px;
//   cursor: pointer;
//   display: flex;
//   flex-direction: column;
//   gap: 6px;
// `;

// const AssetTopRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   gap: 10px;
// `;

// const AssetIdentity = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
// `;

// const AssetLogo = styled.img`
//   width: 24px;
//   height: 24px;
//   border-radius: 50%;
//   object-fit: contain;
//   background: #f1f5f9;
// `;

// const AssetSymbol = styled.div`
//   font-size: 13px;
//   font-weight: 700;
//   color: #0f172a;
// `;

// const RateRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   gap: 10px;
//   font-size: 12px;
//   color: #334155;
// `;

// const BadgeRow = styled.div`
//   display: flex;
//   flex-wrap: wrap;
//   gap: 4px;
// `;

// const CapBadge = styled.span`
//   padding: 2px 6px;
//   border-radius: 3px;
//   font-size: 10px;
//   font-weight: 700;
//   background: ${({ $enabled }) => ($enabled ? '#dcfce7' : '#f1f5f9')};
//   color: ${({ $enabled }) => ($enabled ? '#166534' : '#94a3b8')};
// `;

// const DetailHeader = styled.div`
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   gap: 10px;
//   margin-bottom: 10px;
// `;

// const InfoGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
//   gap: 10px;
//   margin-bottom: 10px;
// `;

// const InfoBox = styled.div`
//   padding: 10px;
//   border: 1px solid #e2e8f0;
//   border-radius: 4px;
//   background: #f8fafc;
//   font-size: 12px;
// `;

// const NetworkSectionTitle = styled.div`
//   font-size: 12px;
//   font-weight: 700;
//   color: #334155;
//   margin-bottom: 6px;
// `;

// const NetworkTable = styled.table`
//   width: 100%;
//   border-collapse: collapse;
//   font-size: 12px;
//   margin-bottom: 10px;

//   th,
//   td {
//     text-align: left;
//     padding: 6px 8px;
//     border: 1px solid #e2e8f0;
//   }

//   th {
//     background: #f1f5f9;
//     font-weight: 700;
//     color: #334155;
//   }
// `;

// const ActionGrid = styled.div`
//   display: grid;
//   grid-template-columns: repeat(4, 1fr);
//   gap: 10px;

//   @media (max-width: 600px) {
//     grid-template-columns: repeat(2, 1fr);
//   }
// `;

// const ActionButton = styled.button`
//   padding: 10px;
//   border: none;
//   border-radius: 4px;
//   font-size: 12px;
//   font-weight: 700;
//   color: #ffffff;
//   background: ${({ $variant }) => {
//     if ($variant === 'buy') return '#16a34a';
//     if ($variant === 'sell') return '#dc2626';
//     if ($variant === 'send') return '#2563eb';
//     return '#0284c7';
//   }};
//   cursor: pointer;

//   &:disabled {
//     background: #cbd5e1;
//     color: #64748b;
//     cursor: not-allowed;
//   }
// `;

// const formatNairaRate = (value) => {
//   if (value === null || value === undefined || value === '') return 'N/A';
//   const num = Number(value);
//   if (!Number.isFinite(num)) return 'N/A';
//   return `₦${num.toLocaleString('en-NG', {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;
// };

// const formatLimitRange = (limitsObj) => {
//   if (!limitsObj || (!limitsObj.min && !limitsObj.max)) return 'No fixed limit';
//   const minText = limitsObj.min ? formatNairaRate(limitsObj.min) : 'Any';
//   const maxText = limitsObj.max ? formatNairaRate(limitsObj.max) : 'Any';
//   return `${minText} – ${maxText}`;
// };

// export const CRYPTO_HANDOFF_KEY = 'peyflex_selected_crypto_asset';

// export default function PeyflexCryptoMarkets({ onSelectAction, nextRoute }) {
//   const { api_url } = useContext(Context);
//   const apiBaseUrl = `${api_url}/peyflex`;
// const router = useRouter();
//   const [assets, setAssets] = useState([]);
//   const [quoteValidSeconds, setQuoteValidSeconds] = useState(45);
//   const [loadingList, setLoadingList] = useState(false);
//   const [search, setSearch] = useState('');

//   const [selectedAssetCode, setSelectedAssetCode] = useState('');
//   const [selectedAssetDetail, setSelectedAssetDetail] = useState(null);
//   const [loadingDetail, setLoadingDetail] = useState(false);

//   const selectedAssetRef = useRef('');
//   selectedAssetRef.current = selectedAssetCode;

//   // 1b: Fetch single asset + live network fees
//   const loadSingleAssetDetail = useCallback(
//     async (assetCode) => {
//       if (!assetCode) return;
//       setSelectedAssetCode(assetCode);
//       setLoadingDetail(true);

//       try {
//         const res = await fetch(
//           `${apiBaseUrl}/crypto_markets.php?asset=${encodeURIComponent(assetCode)}`,
//           { cache: 'no-store' }
//         );
//         const data = await res.json();

//         if (!res.ok || !data.success || !Array.isArray(data.assets) || data.assets.length === 0) {
//           throw new Error(data.error || 'Unable to fetch live network fees for asset.');
//         }

//         const detail = data.assets[0];
//         let resolvedValidSecs = 45;
//         setQuoteValidSeconds((prev) => {
//           resolvedValidSecs = Number(data.quote_valid_seconds || prev || 45);
//           return resolvedValidSecs;
//         });
//         setSelectedAssetDetail(detail);

//         sessionStorage.setItem(
//           CRYPTO_HANDOFF_KEY,
//           JSON.stringify({
//             action: null,
//             asset: detail.asset,
//             quote_valid_seconds: resolvedValidSecs,
//             asset_data: detail,
//             fetched_at: Date.now(),
//           })
//         );
//       } catch (err) {
//         Swal.fire({
//           icon: 'error',
//           title: 'Asset Details Error',
//           text: err.message,
//         });
//       } finally {
//         setLoadingDetail(false);
//       }
//     },
//     [apiBaseUrl]
//   );

//   // 1a: Fetch all markets
//   const loadAllMarkets = useCallback(async () => {
//     setLoadingList(true);
//     try {
//       const res = await fetch(`${apiBaseUrl}/crypto_markets.php`, {
//         cache: 'no-store',
//       });
//       const data = await res.json();

//       if (!res.ok || !data.success) {
//         throw new Error(data.error || 'Failed to load crypto markets.');
//       }

//       const list = Array.isArray(data.assets) ? data.assets : [];
//       setAssets(list);
//       setQuoteValidSeconds(Number(data.quote_valid_seconds || 45));

//       if (list.length > 0) {
//         const currentSelected = selectedAssetRef.current;
//         const stillExists = list.some((a) => a.asset === currentSelected);
//         const targetCode = stillExists ? currentSelected : list[0].asset;
//         await loadSingleAssetDetail(targetCode);
//       }
//     } catch (err) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Markets Load Failed',
//         text: err.message,
//       });
//     } finally {
//       setLoadingList(false);
//     }
//   }, [apiBaseUrl, loadSingleAssetDetail]);

//   useEffect(() => {
//     loadAllMarkets();
//   }, [loadAllMarkets]);

//   // Handoff to the next step (Quote / Send / Receive page)
//   // const handleProceedToAction = (actionSide) => {
//   //   if (!selectedAssetDetail) return;

//   //   const handoffPayload = {
//   //     action: actionSide, // 'buy' | 'sell' | 'send' | 'receive'
//   //     asset: selectedAssetDetail.asset,
//   //     quote_valid_seconds: quoteValidSeconds,
//   //     asset_data: selectedAssetDetail,
//   //     fetched_at: Date.now(),
//   //   };

//   //   sessionStorage.setItem(CRYPTO_HANDOFF_KEY, JSON.stringify(handoffPayload));

//   //   if (typeof onSelectAction === 'function') {
//   //     onSelectAction(handoffPayload);
//   //     return;
//   //   }

//   //   if (typeof nextRoute === 'string' && nextRoute.trim() !== '') {
//   //     const separator = nextRoute.includes('?') ? '&' : '?';
//   //     window.location.href = `${nextRoute}${separator}action=${encodeURIComponent(actionSide)}&asset=${encodeURIComponent(selectedAssetDetail.asset)}`;
//   //     return;
//   //   }

//   //   Swal.fire({
//   //     icon: 'info',
//   //     title: `${actionSide.toUpperCase()} ${selectedAssetDetail.name} Selected`,
//   //     text: 'Asset selection saved. Connect onSelectAction or nextRoute to navigate to the next step.',
//   //   });
//   // };


// //   const handleProceedToAction = (actionSide) => {
// //   if (!selectedAssetDetail) return;

// //   const isReceive = actionSide === 'receive';
// //   const targetRoute = isReceive
// //     ? '/dashbaord/service/crypto-receive'
// //     : '/dashboard/service/crypto-send';

// //   const handoffPayload = {
// //     action: actionSide, // 'buy' | 'sell' | 'send' | 'receive'
// //     asset: selectedAssetDetail.asset,
// //     quote_valid_seconds: quoteValidSeconds,
// //     asset_data: selectedAssetDetail,
// //     fetched_at: Date.now(),
// //   };

// //   sessionStorage.setItem(CRYPTO_HANDOFF_KEY, JSON.stringify(handoffPayload));

// //   if (typeof onSelectAction === 'function') {
// //     onSelectAction(handoffPayload);
// //     return;
// //   }

// //   router.push(
// //     `${targetRoute}?action=${encodeURIComponent(actionSide)}&asset=${encodeURIComponent(selectedAssetDetail.asset)}`
// //   );
// // };


// const handleProceedToAction = (actionSide) => {

//   console.log(actionSide, selectedAssetDetail);

//   if (!selectedAssetDetail) {
//     Swal.fire({
//       icon: 'warning',
//       title: 'No Asset Selected',
//       text: 'Select an asset first before proceeding.',
//     });
//     return;
//   }


//   const isReceive = actionSide === 'receive';
//   const targetRoute = isReceive
//     ? '/dashbaord/service/crypto-receive'
//     : '/dashboard/service/crypto-send';

//   const handoffPayload = {
//     action: actionSide,
//     asset: selectedAssetDetail.asset,
//     quote_valid_seconds: quoteValidSeconds,
//     asset_data: selectedAssetDetail,
//     fetched_at: Date.now(),
//   };

//   try {
//     sessionStorage.setItem(CRYPTO_HANDOFF_KEY, JSON.stringify(handoffPayload));
//   } catch (e) {
//     console.warn('sessionStorage write failed:', e);
//   }

//   if (typeof onSelectAction === 'function') {
//     onSelectAction(handoffPayload);
//   }

//   const url = `${targetRoute}?action=${encodeURIComponent(actionSide)}&asset=${encodeURIComponent(selectedAssetDetail.asset)}`;

//   try {
//     router.push(url);
//   } catch (err) {
//     window.location.assign(url);
//   }
// };

//   const filteredAssets = assets.filter((item) => {
//     const q = search.trim().toLowerCase();
//     if (!q) return true;
//     return (
//       item.asset.toLowerCase().includes(q) ||
//       item.name.toLowerCase().includes(q)
//     );
//   });

//   return (
//     <PageWrapper>
//       <GridLayout>
//         {/* 1A: ALL MARKETS */}
//         <Card>
//           <HeaderRow>
//             <Title>Crypto Markets (Step 1)</Title>
//             <MetaBadge>Quote Window: {quoteValidSeconds}s</MetaBadge>
//           </HeaderRow>

//           <ToolbarRow>
//             <SearchInput
//               type="text"
//               placeholder="Search asset (e.g., USDT, BTC, ETH, SOL)..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//             <RefreshButton type="button" onClick={loadAllMarkets} disabled={loadingList}>
//               {loadingList ? 'Loading...' : 'Refresh Markets'}
//             </RefreshButton>
//           </ToolbarRow>

//           <AssetGrid>
//             {filteredAssets.map((item) => (
//               <AssetCard
//                 key={item.asset}
//                 $active={selectedAssetCode === item.asset}
//                 onClick={() => loadSingleAssetDetail(item.asset)}
//               >
//                 <AssetTopRow>
//                   <AssetIdentity>
//                     {item.logo && <AssetLogo src={item.logo} alt={item.name} />}
//                     <AssetSymbol>{item.name}</AssetSymbol>
//                   </AssetIdentity>
//                   <span style={{ fontSize: '11px', color: '#64748b' }}>
//                     {item.asset.toUpperCase()}
//                   </span>
//                 </AssetTopRow>

//                 <RateRow>
//                   <span>Buy Rate:</span>
//                   <strong>{formatNairaRate(item.buy_rate)}</strong>
//                 </RateRow>
//                 <RateRow>
//                   <span>Sell Rate:</span>
//                   <strong>{formatNairaRate(item.sell_rate)}</strong>
//                 </RateRow>

//                 <BadgeRow>
//                   <CapBadge $enabled={item.can_buy}>BUY</CapBadge>
//                   <CapBadge $enabled={item.can_sell}>SELL</CapBadge>
//                   <CapBadge $enabled={item.can_send}>SEND</CapBadge>
//                   <CapBadge $enabled={item.can_receive}>RECEIVE</CapBadge>
//                 </BadgeRow>
//               </AssetCard>
//             ))}
//           </AssetGrid>
//         </Card>

//         {/* 1B: SELECTED ASSET + LIVE NETWORK FEES & HANDOFF */}
//         <Card>
//           <DetailHeader>
//             <Title>
//               {selectedAssetDetail
//                 ? `${selectedAssetDetail.name} — Live Rates, Limits & Network Fees`
//                 : 'Select an Asset Above'}
//             </Title>
//             {selectedAssetCode && (
//               <RefreshButton
//                 type="button"
//                 onClick={() => loadSingleAssetDetail(selectedAssetCode)}
//                 disabled={loadingDetail}
//               >
//                 {loadingDetail ? 'Fetching Fees...' : 'Refresh Fees'}
//               </RefreshButton>
//             )}
//           </DetailHeader>

//           {loadingDetail && !selectedAssetDetail && (
//             <div style={{ fontSize: '12px', color: '#64748b' }}>
//               Loading live network fees...
//             </div>
//           )}

//           {selectedAssetDetail && (
//             <>
//               <InfoGrid>
//                 <InfoBox>
//                   <div style={{ color: '#64748b' }}>Buy Rate (NGN)</div>
//                   <strong>{formatNairaRate(selectedAssetDetail.buy_rate)}</strong>
//                   <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
//                     Limits: {formatLimitRange(selectedAssetDetail.buy_limits_ngn)}
//                   </div>
//                 </InfoBox>

//                 <InfoBox>
//                   <div style={{ color: '#64748b' }}>Sell Rate (NGN)</div>
//                   <strong>{formatNairaRate(selectedAssetDetail.sell_rate)}</strong>
//                   <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
//                     Limits: {formatLimitRange(selectedAssetDetail.sell_limits_ngn)}
//                   </div>
//                 </InfoBox>

//                 <InfoBox>
//                   <div style={{ color: '#64748b' }}>Send Limits ({selectedAssetDetail.name})</div>
//                   <strong>
//                     {selectedAssetDetail.send_limits?.min || selectedAssetDetail.send_limits?.max
//                       ? `${selectedAssetDetail.send_limits.min ?? '0'} – ${selectedAssetDetail.send_limits.max ?? '∞'}`
//                       : 'Dynamic per network'}
//                   </strong>
//                   <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
//                     Quote TTL: {quoteValidSeconds} seconds
//                   </div>
//                 </InfoBox>
//               </InfoGrid>

//               <NetworkSectionTitle>Send Networks & Live Fees</NetworkSectionTitle>
//               <NetworkTable>
//                 <thead>
//                   <tr>
//                     <th>Network ID</th>
//                     <th>Network Name</th>
//                     <th>Live Send Fee ({selectedAssetDetail.name})</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(selectedAssetDetail.networks?.send || []).length === 0 ? (
//                     <tr>
//                       <td colSpan={3}>No outbound send networks listed.</td>
//                     </tr>
//                   ) : (
//                     selectedAssetDetail.networks.send.map((net) => (
//                       <tr key={net.id}>
//                         <td>{net.id}</td>
//                         <td>{net.name}</td>
//                         <td>
//                           {net.fee !== null && net.fee !== ''
//                             ? `${net.fee} ${selectedAssetDetail.name}`
//                             : 'Calculated at quote'}
//                         </td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </NetworkTable>

//               <NetworkSectionTitle>Supported Receive (Deposit) Networks</NetworkSectionTitle>
//               <NetworkTable>
//                 <thead>
//                   <tr>
//                     <th>Network ID</th>
//                     <th>Network Name</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {(selectedAssetDetail.networks?.receive || []).length === 0 ? (
//                     <tr>
//                       <td colSpan={2}>No receive networks listed.</td>
//                     </tr>
//                   ) : (
//                     selectedAssetDetail.networks.receive.map((net) => (
//                       <tr key={net.id}>
//                         <td>{net.id}</td>
//                         <td>{net.name}</td>
//                       </tr>
//                     ))
//                   )}
//                 </tbody>
//               </NetworkTable>

//               <ActionGrid>
//                 <ActionButton
//                   type="button"
//                   $variant="buy"
//                   disabled={!selectedAssetDetail.can_buy || loadingDetail}
//                   onClick={() => handleProceedToAction('buy')}
//                 >
//                   Buy {selectedAssetDetail.name}
//                 </ActionButton>
//                 <ActionButton
//                   type="button"
//                   $variant="sell"
//                   disabled={!selectedAssetDetail.can_sell || loadingDetail}
//                   onClick={() => handleProceedToAction('sell')}
//                 >
//                   Sell {selectedAssetDetail.name}
//                 </ActionButton>
//                 <ActionButton
//                   type="button"
//                   $variant="send"
//                   disabled={!selectedAssetDetail.can_send || loadingDetail}
//                   onClick={() => handleProceedToAction('send')}
//                 >
//                   Send {selectedAssetDetail.name}
//                 </ActionButton>
//                 <ActionButton
//                   type="button"
//                   $variant="receive"
//                   disabled={!selectedAssetDetail.can_receive || loadingDetail}
//                   onClick={() => handleProceedToAction('receive')}
//                 >
//                   Receive {selectedAssetDetail.name}
//                 </ActionButton>
//               </ActionGrid>
//             </>
//           )}
//         </Card>
//       </GridLayout>
//     </PageWrapper>
//   );
// }





import React, { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import Swal from 'sweetalert2';
import { Context } from '../Context';
import { useNavigate } from 'react-router-dom';

/* ---------- Styles ---------- */

const PageWrapper = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 10px;
  background: #f8fafc;
  color: #0f172a;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const Card = styled.section`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 5px;
  padding: 10px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
`;

const MetaBadge = styled.div`
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
`;

const ToolbarRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
`;

const SearchInput = styled.input`
  flex: 1;
  box-sizing: border-box;
  padding: 10px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  font-size: 12px;
  color: #0f172a;
  background: #ffffff;

  &:focus {
    outline: none;
    border-color: #2563eb;
  }
`;

const RefreshButton = styled.button`
  padding: 10px;
  border: 1px solid #0284c7;
  border-radius: 4px;
  background: #0284c7;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;

  &:disabled {
    background: #94a3b8;
    border-color: #94a3b8;
    cursor: not-allowed;
  }
`;

const AssetGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 10px;
`;

/* Not clickable anymore */
const AssetCard = styled.div`
  border: 1px solid #e2e8f0;
  background: #ffffff;
  border-radius: 4px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const AssetTopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
`;

const AssetIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const AssetLogo = styled.img`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  object-fit: contain;
  background: #f1f5f9;
`;

const AssetSymbol = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
`;

const RateRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 12px;
  color: #334155;
`;

const ActionRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
`;

const ActionButton = styled.button`
  padding: 6px 2px;
  border: none;
  border-radius: 3px;
  font-size: 10px;
  font-weight: 700;
  color: #ffffff;
  cursor: pointer;
  background: ${({ $variant }) => {
    if ($variant === 'buy') return '#16a34a';
    if ($variant === 'sell') return '#dc2626';
    if ($variant === 'send') return '#2563eb';
    return '#0284c7';
  }};

  &:disabled {
    background: #e2e8f0;
    color: #94a3b8;
    cursor: not-allowed;
  }
`;

const ViewRatesButton = styled.button`
  padding: 8px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  background: #f8fafc;
  color: #0f172a;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: #f1f5f9;
  }
`;

/* Modal */

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  z-index: 3000;
`;

const ModalBox = styled.div`
  background: #ffffff;
  border-radius: 6px;
  width: 100%;
  max-width: 720px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 12px;
  box-sizing: border-box;
  color: #0f172a;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
`;

const HeaderButtons = styled.div`
  display: flex;
  gap: 6px;
`;

const CloseButton = styled.button`
  padding: 10px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  background: #ffffff;
  color: #334155;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
  margin-bottom: 10px;
`;

const InfoBox = styled.div`
  padding: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  background: #f8fafc;
  font-size: 12px;
`;

const NetworkSectionTitle = styled.div`
  font-size: 12px;
  font-weight: 700;
  color: #334155;
  margin-bottom: 6px;
`;

const TableScroll = styled.div`
  overflow-x: auto;
  margin-bottom: 10px;
`;

const NetworkTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;

  th,
  td {
    text-align: left;
    padding: 6px 8px;
    border: 1px solid #e2e8f0;
  }

  th {
    background: #f1f5f9;
    font-weight: 700;
    color: #334155;
  }
`;

const StatusText = styled.div`
  font-size: 12px;
  color: ${({ $error }) => ($error ? '#dc2626' : '#64748b')};
  padding: 10px 0;
`;

/* ---------- Helpers ---------- */

const formatNairaRate = (value) => {
  if (value === null || value === undefined || value === '') return 'N/A';
  const num = Number(value);
  if (!Number.isFinite(num)) return 'N/A';
  return `₦${num.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const formatLimitRange = (limitsObj) => {
  if (!limitsObj || (!limitsObj.min && !limitsObj.max)) return 'No fixed limit';
  const minText = limitsObj.min ? formatNairaRate(limitsObj.min) : 'Any';
  const maxText = limitsObj.max ? formatNairaRate(limitsObj.max) : 'Any';
  return `${minText} – ${maxText}`;
};

export const CRYPTO_HANDOFF_KEY = 'peyflex_selected_crypto_asset';

// Adjust these to match your real page paths
const ACTION_ROUTES = {
  buy: '/userdashboard/service/crypto-buy',
  sell: '/userdashboard/service/crypto-sell',
  send: '/userdashboard/service/crypto-send',
  receive: '/userdashboard/service/crypto-receive',
};

/* ---------- Component ---------- */

export default function PeyflexCryptoMarkets({ onSelectAction }) {
  const { api_url } = useContext(Context);
  const apiBaseUrl = `${api_url}/peyflex`;
  const navigate = useNavigate();

  const [assets, setAssets] = useState([]);
  const [quoteValidSeconds, setQuoteValidSeconds] = useState(45);
  const [loadingList, setLoadingList] = useState(false);
  const [search, setSearch] = useState('');

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [modalAssetCode, setModalAssetCode] = useState('');
  const [modalAssetName, setModalAssetName] = useState('');
  const [assetDetail, setAssetDetail] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState('');

  // Guards against stale responses when switching assets quickly
  const latestRequestRef = useRef(0);

  /* Fetch all markets */
  const loadAllMarkets = useCallback(async () => {
    setLoadingList(true);
    try {
      const res = await fetch(`${apiBaseUrl}/crypto_markets.php`, { cache: 'no-store' });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to load crypto markets.');
      }

      setAssets(Array.isArray(data.assets) ? data.assets : []);
      setQuoteValidSeconds(Number(data.quote_valid_seconds || 45));
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Markets Load Failed', text: err.message });
    } finally {
      setLoadingList(false);
    }
  }, [apiBaseUrl]);

  useEffect(() => {
    loadAllMarkets();
  }, [loadAllMarkets]);

  /* Fetch live details + network fees for one asset (used by the modal) */
  const fetchAssetDetail = useCallback(
    async (assetCode) => {
      if (!assetCode) return;
      const requestId = ++latestRequestRef.current;
      setLoadingDetail(true);
      setDetailError('');

      try {
        const res = await fetch(
          `${apiBaseUrl}/crypto_markets.php?asset=${encodeURIComponent(assetCode)}`,
          { cache: 'no-store' }
        );
        const data = await res.json();

        if (!res.ok || !data.success || !Array.isArray(data.assets) || data.assets.length === 0) {
          throw new Error(data.error || 'Unable to fetch live network fees for asset.');
        }

        if (requestId !== latestRequestRef.current) return; // stale

        setAssetDetail(data.assets[0]);
        if (data.quote_valid_seconds) {
          setQuoteValidSeconds(Number(data.quote_valid_seconds));
        }
      } catch (err) {
        if (requestId !== latestRequestRef.current) return;
        setDetailError(err.message || 'Unable to fetch live network fees.');
      } finally {
        if (requestId === latestRequestRef.current) setLoadingDetail(false);
      }
    },
    [apiBaseUrl]
  );

  const openRatesModal = (item) => {
    setModalAssetCode(item.asset);
    setModalAssetName(item.name);
    setAssetDetail(null);
    setDetailError('');
    setModalOpen(true);
    fetchAssetDetail(item.asset);
  };

  const closeModal = useCallback(() => {
    latestRequestRef.current++; // cancel any in-flight response
    setModalOpen(false);
    setAssetDetail(null);
    setDetailError('');
    setLoadingDetail(false);
  }, []);

  // Close modal on Escape
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => e.key === 'Escape' && closeModal();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen, closeModal]);

  /* Navigate to buy / sell / send / receive page */
  const handleProceedToAction = (actionSide, item) => {
    if (!item) return;

    const handoffPayload = {
      action: actionSide,
      asset: item.asset,
      quote_valid_seconds: quoteValidSeconds,
      asset_data: item,
      fetched_at: Date.now(),
    };

    try {
      sessionStorage.setItem(CRYPTO_HANDOFF_KEY, JSON.stringify(handoffPayload));
    } catch (e) {
      console.warn('sessionStorage write failed:', e);
    }

    if (typeof onSelectAction === 'function') {
      onSelectAction(handoffPayload);
    }

    const targetRoute = ACTION_ROUTES[actionSide] || ACTION_ROUTES.send;
    const url = `${targetRoute}?action=${encodeURIComponent(actionSide)}&asset=${encodeURIComponent(item.asset)}`;

    try {
      navigate(url);
    } catch (err) {
      window.location.assign(url);
    }
  };

  const filteredAssets = assets.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      String(item.asset || '').toLowerCase().includes(q) ||
      String(item.name || '').toLowerCase().includes(q)
    );
  });

  return (
    <PageWrapper>
      <Card>
        <HeaderRow>
          <Title>Crypto Markets</Title>
          <MetaBadge>Quote Window: {quoteValidSeconds}s</MetaBadge>
        </HeaderRow>

        <ToolbarRow>
          <SearchInput
            type="text"
            placeholder="Search asset (e.g., USDT, BTC, ETH, SOL)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <RefreshButton type="button" onClick={loadAllMarkets} disabled={loadingList}>
            {loadingList ? 'Loading...' : 'Refresh Markets'}
          </RefreshButton>
        </ToolbarRow>

        <AssetGrid>
          {filteredAssets.map((item) => (
            <AssetCard key={item.asset}>
              <AssetTopRow>
                <AssetIdentity>
                  {item.logo && <AssetLogo src={item.logo} alt={item.name} />}
                  <AssetSymbol>{item.name}</AssetSymbol>
                </AssetIdentity>
                <span style={{ fontSize: '11px', color: '#64748b' }}>
                  {String(item.asset || '').toUpperCase()}
                </span>
              </AssetTopRow>

              <RateRow>
                <span>Buy Rate:</span>
                <strong>{formatNairaRate(item.buy_rate)}</strong>
              </RateRow>
              <RateRow>
                <span>Sell Rate:</span>
                <strong>{formatNairaRate(item.sell_rate)}</strong>
              </RateRow>

              <ActionRow>
                <ActionButton
                  type="button"
                  $variant="buy"
                  disabled={!item.can_buy}
                  onClick={() => handleProceedToAction('buy', item)}
                >
                  BUY
                </ActionButton>
                <ActionButton
                  type="button"
                  $variant="sell"
                  disabled={!item.can_sell}
                  onClick={() => handleProceedToAction('sell', item)}
                >
                  SELL
                </ActionButton>
                <ActionButton
                  type="button"
                  $variant="send"
                  disabled={!item.can_send}
                  onClick={() => handleProceedToAction('send', item)}
                >
                  SEND
                </ActionButton>
                <ActionButton
                  type="button"
                  $variant="receive"
                  disabled={!item.can_receive}
                  onClick={() => handleProceedToAction('receive', item)}
                >
                  RECEIVE
                </ActionButton>
              </ActionRow>

              <ViewRatesButton type="button" onClick={() => openRatesModal(item)}>
                View network rates and limits
              </ViewRatesButton>
            </AssetCard>
          ))}
        </AssetGrid>
      </Card>

      {/* Network rates & limits modal */}
      {modalOpen && createPortal(
        <Overlay onClick={closeModal}>
          <ModalBox onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
            <ModalHeader>
              <Title>
                {(assetDetail?.name || modalAssetName) + ' — Live Rates, Limits & Network Fees'}
              </Title>
              <HeaderButtons>
                <RefreshButton
                  type="button"
                  onClick={() => fetchAssetDetail(modalAssetCode)}
                  disabled={loadingDetail}
                >
                  {loadingDetail ? 'Fetching...' : 'Refresh'}
                </RefreshButton>
                <CloseButton type="button" onClick={closeModal}>
                  Close
                </CloseButton>
              </HeaderButtons>
            </ModalHeader>

            {loadingDetail && !assetDetail && (
              <StatusText>Loading live network fees...</StatusText>
            )}

            {detailError && <StatusText $error>{detailError}</StatusText>}

            {assetDetail && (
              <>
                <InfoGrid>
                  <InfoBox>
                    <div style={{ color: '#64748b' }}>Buy Rate (NGN)</div>
                    <strong>{formatNairaRate(assetDetail.buy_rate)}</strong>
                    <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
                      Limits: {formatLimitRange(assetDetail.buy_limits_ngn)}
                    </div>
                  </InfoBox>

                  <InfoBox>
                    <div style={{ color: '#64748b' }}>Sell Rate (NGN)</div>
                    <strong>{formatNairaRate(assetDetail.sell_rate)}</strong>
                    <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
                      Limits: {formatLimitRange(assetDetail.sell_limits_ngn)}
                    </div>
                  </InfoBox>

                  <InfoBox>
                    <div style={{ color: '#64748b' }}>Send Limits ({assetDetail.name})</div>
                    <strong>
                      {assetDetail.send_limits?.min || assetDetail.send_limits?.max
                        ? `${assetDetail.send_limits.min ?? '0'} – ${assetDetail.send_limits.max ?? '∞'}`
                        : 'Dynamic per network'}
                    </strong>
                    <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
                      Quote TTL: {quoteValidSeconds} seconds
                    </div>
                  </InfoBox>
                </InfoGrid>

                <NetworkSectionTitle>Send Networks & Live Fees</NetworkSectionTitle>
                <TableScroll>
                  <NetworkTable>
                    <thead>
                      <tr>
                        <th>Network ID</th>
                        <th>Network Name</th>
                        <th>Live Send Fee ({assetDetail.name})</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(assetDetail.networks?.send || []).length === 0 ? (
                        <tr>
                          <td colSpan={3}>No outbound send networks listed.</td>
                        </tr>
                      ) : (
                        assetDetail.networks.send.map((net) => (
                          <tr key={net.id}>
                            <td>{net.id}</td>
                            <td>{net.name}</td>
                            <td>
                              {net.fee !== null && net.fee !== undefined && net.fee !== ''
                                ? `${net.fee} ${assetDetail.name}`
                                : 'Calculated at quote'}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </NetworkTable>
                </TableScroll>

                <NetworkSectionTitle>Supported Receive (Deposit) Networks</NetworkSectionTitle>
                <TableScroll>
                  <NetworkTable>
                    <thead>
                      <tr>
                        <th>Network ID</th>
                        <th>Network Name</th>
                      </tr>
                    </thead>
                    <tbody>
                      {(assetDetail.networks?.receive || []).length === 0 ? (
                        <tr>
                          <td colSpan={2}>No receive networks listed.</td>
                        </tr>
                      ) : (
                        assetDetail.networks.receive.map((net) => (
                          <tr key={net.id}>
                            <td>{net.id}</td>
                            <td>{net.name}</td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </NetworkTable>
                </TableScroll>
              </>
            )}
          </ModalBox>
        </Overlay>,
        document.body
      )}
    </PageWrapper>
  );
}
