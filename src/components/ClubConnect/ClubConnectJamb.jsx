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

// const BalanceBadge = styled.div`
//   background: #eff6ff;
//   border: 1px solid #bfdbfe;
//   color: #1d4ed8;
//   padding: 4px 10px;
//   border-radius: 4px;
//   font-size: 12px;
//   font-weight: 700;
// `;

// const FieldGroup = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 4px;
//   margin-bottom: 10px;
// `;

// const Label = styled.label`
//   font-size: 12px;
//   font-weight: 600;
//   color: #334155;
// `;

// const Select = styled.select`
//   width: 100%;
//   box-sizing: border-box;
//   padding: 10px;
//   border: 1px solid #cbd5e1;
//   border-radius: 4px;
//   font-size: 12px;
//   color: #0f172a;
//   background: #ffffff;
//   color-scheme: light;
// `;

// const Input = styled.input`
//   width: 100%;
//   box-sizing: border-box;
//   padding: 10px;
//   border: 1px solid #cbd5e1;
//   border-radius: 4px;
//   font-size: 13px;
//   color: #0f172a;
//   background: #ffffff;
//   color-scheme: light;
// `;

// const ProfileRow = styled.div`
//   display: flex;
//   gap: 10px;
//   align-items: stretch;
// `;

// const VerifyButton = styled.button`
//   padding: 10px;
//   border-radius: 4px;
//   border: 1px solid #0284c7;
//   background: #0284c7;
//   color: #ffffff;
//   font-size: 12px;
//   font-weight: 700;
//   white-space: nowrap;
//   cursor: pointer;

//   &:disabled {
//     background: #94a3b8;
//     border-color: #94a3b8;
//     cursor: not-allowed;
//   }
// `;

// const VerifiedBox = styled.div`
//   padding: 10px;
//   border-radius: 4px;
//   border: 1px solid #bae6fd;
//   background: #f0f9ff;
//   color: #0369a1;
//   font-size: 12px;
//   font-weight: 600;
// `;

// const PriceBox = styled.div`
//   padding: 10px;
//   border-radius: 4px;
//   border: 1px solid #e2e8f0;
//   background: #f8fafc;
//   font-size: 12px;
//   margin-bottom: 10px;
// `;

// const SubmitButton = styled.button`
//   width: 100%;
//   padding: 10px;
//   border: none;
//   border-radius: 4px;
//   background: #16a34a;
//   color: #ffffff;
//   font-size: 13px;
//   font-weight: 700;
//   cursor: pointer;

//   &:disabled {
//     background: #94a3b8;
//     cursor: not-allowed;
//   }
// `;

// const ReceiptBox = styled.div`
//   margin-top: 10px;
//   padding: 10px;
//   border-radius: 4px;
//   border: 1px solid #86efac;
//   background: #f0fdf4;
//   font-size: 12px;
//   color: #14532d;
// `;

// const ReceiptLine = styled.div`
//   display: flex;
//   justify-content: space-between;
//   gap: 10px;
//   padding: 2px 0;
// `;

// const formatNaira = (val) =>
//   `₦${Number(val || 0).toLocaleString('en-NG', {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   })}`;

// const createRequestId = (uid) =>
//   `jamb-${uid || 'u'}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

// export default function ClubConnectJamb() {
//   const { api_url, user } = useContext(Context);
//   const userId = user?.id;
//   const apiBaseUrl = `${api_url}/club_connect`;

//   const [packages, setPackages] = useState([]);
//   const [loadingPackages, setLoadingPackages] = useState(false);
//   const [selectedExamCode, setSelectedExamCode] = useState('');

//   const [profileId, setProfileId] = useState('');
//   const [verifiedName, setVerifiedName] = useState('');
//   const [isVerified, setIsVerified] = useState(false);
//   const [verifying, setVerifying] = useState(false);

//   const [phoneNo, setPhoneNo] = useState('');
//   const [requestId, setRequestId] = useState('');
//   const [balance, setBalance] = useState(0);
//   const [loadingWallet, setLoadingWallet] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [lastReceipt, setLastReceipt] = useState(null);

//   const loadWalletBalance = useCallback(async () => {
//     if (!userId) return;
//     setLoadingWallet(true);
//     try {
//       const res = await fetch(
//         `${apiBaseUrl}/get_wallet_summary.php?userId=${encodeURIComponent(userId)}`,
//         { cache: 'no-store' }
//       );
//       const data = await res.json();
//       if (data.success) {
//         setBalance(Number(data.balance ?? 0));
//       }
//     } catch (err) {
//       console.error('Wallet load error:', err);
//     } finally {
//       setLoadingWallet(false);
//     }
//   }, [apiBaseUrl, userId]);

//   const loadJambPackages = useCallback(async () => {
//     setLoadingPackages(true);
//     try {
//       const res = await fetch(`${apiBaseUrl}/jamb_packages.php`, { cache: 'no-store' });
//       const data = await res.json();
//       const list = Array.isArray(data.EXAM_TYPE) ? data.EXAM_TYPE : [];
//       if (!res.ok || !data.success || list.length === 0) {
//         throw new Error(data.error || 'Failed to load JAMB packages.');
//       }
//       setPackages(list);
//       setSelectedExamCode((prev) => prev || list[0].PRODUCT_CODE);
//     } catch (err) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Packages Unavailable',
//         text: err.message,
//       });
//     } finally {
//       setLoadingPackages(false);
//     }
//   }, [apiBaseUrl]);

//   useEffect(() => {
//     loadWalletBalance();
//     loadJambPackages();
//   }, [loadWalletBalance, loadJambPackages]);

//   const selectedPkg = packages.find((p) => p.PRODUCT_CODE === selectedExamCode) || null;
//   const packagePrice = selectedPkg ? Number(selectedPkg.PRODUCT_AMOUNT || 0) : 0;

//   const resetVerificationAndRef = () => {
//     setIsVerified(false);
//     setVerifiedName('');
//     setRequestId('');
//   };

//   const handleVerifyProfile = async () => {
//     const cleanExam = selectedExamCode.trim();
//     const cleanProfile = profileId.trim();

//     if (!cleanExam) {
//       Swal.fire({ icon: 'warning', title: 'Select Package', text: 'Select a JAMB examination product first.' });
//       return;
//     }
//     if (!cleanProfile) {
//       Swal.fire({ icon: 'warning', title: 'Profile ID Required', text: 'Enter the JAMB Profile ID to verify.' });
//       return;
//     }

//     setVerifying(true);
//     setIsVerified(false);
//     setVerifiedName('');
//     try {
//       const res = await fetch(`${apiBaseUrl}/verify_jamb_profile.php`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           ExamType: cleanExam,
//           ProfileID: cleanProfile,
//         }),
//       });
//       const data = await res.json();

//       if (!res.ok || !data.success || data.valid === false) {
//         throw new Error(data.error || 'JAMB profile verification failed.');
//       }

//       setIsVerified(true);
//       setVerifiedName(data.customer_name || 'Verified Profile');
//       Swal.fire({
//         icon: 'success',
//         title: 'Profile Verified',
//         text: data.customer_name ? `Candidate: ${data.customer_name}` : 'JAMB Profile ID verified.',
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Verification Failed',
//         text: err.message,
//       });
//     } finally {
//       setVerifying(false);
//     }
//   };

//   const handlePurchaseJamb = async (e) => {
//     e.preventDefault();
//     const cleanPhone = phoneNo.replace(/[^\d+]/g, '').trim();
//     const cleanProfile = profileId.trim();

//     if (!selectedPkg || !selectedExamCode) {
//       Swal.fire({ icon: 'warning', title: 'Select Package', text: 'Choose a JAMB package.' });
//       return;
//     }
//     if (!cleanProfile || !isVerified) {
//       Swal.fire({ icon: 'warning', title: 'Verify Profile', text: 'Verify the JAMB Profile ID before purchasing.' });
//       return;
//     }
//     if (!cleanPhone) {
//       Swal.fire({ icon: 'warning', title: 'Phone Required', text: 'Enter a valid phone number.' });
//       return;
//     }
//     if (packagePrice > 0 && packagePrice > balance) {
//       Swal.fire({ icon: 'warning', title: 'Insufficient Balance', text: 'Your wallet balance is lower than the package amount.' });
//       return;
//     }

//     const activeReqId = requestId || createRequestId(userId);
//     if (!requestId) {
//       setRequestId(activeReqId);
//     }

//     setSubmitting(true);
//     try {
//       const res = await fetch(`${apiBaseUrl}/purchase_jamb.php`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           userId: Number(userId),
//           ExamType: selectedExamCode,
//           ProfileID: cleanProfile,
//           PhoneNo: cleanPhone,
//           RequestID: activeReqId,
//           amount: packagePrice,
//           product_description: selectedPkg.PRODUCT_DESCRIPTION,
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok || !data.success) {
//         if (data.outcome === 'UNKNOWN') {
//           Swal.fire({
//             icon: 'warning',
//             title: 'Status Uncertain — Do Not Resubmit Yet',
//             text: `${data.error} Retained RequestID: ${data.requestid || activeReqId}`,
//           });
//           return;
//         }
//         throw new Error(data.error || 'JAMB order failed.');
//       }

//       if (typeof data.new_balance === 'number') {
//         setBalance(data.new_balance);
//       } else {
//         loadWalletBalance();
//       }

//       setLastReceipt(data.transaction || null);
//       // Clear RequestID only after a recorded transaction response so a fresh order gets a new ID
//       setRequestId('');

//       const provStatus = data.provider_status || data.status || 'ORDER_RECEIVED';
//       Swal.fire({
//         icon: data.is_completed ? 'success' : 'info',
//         title: data.is_completed ? 'JAMB Order Completed' : `Order Status: ${provStatus}`,
//         text: `RequestID: ${data.requestid || activeReqId}`,
//       });
//     } catch (err) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Purchase Failed',
//         text: err.message,
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <PageWrapper>
//       <GridLayout>
//         <Card>
//           <HeaderRow>
//             <Title>JAMB PIN / e-PIN Purchase</Title>
//             <BalanceBadge>
//               {loadingWallet ? 'Loading...' : `Wallet: ${formatNaira(balance)}`}
//             </BalanceBadge>
//           </HeaderRow>

//           <form onSubmit={handlePurchaseJamb}>
//             <FieldGroup>
//               <Label htmlFor="jamb-package">JAMB Package (ExamType)</Label>
//               <Select
//                 id="jamb-package"
//                 value={selectedExamCode}
//                 disabled={loadingPackages || packages.length === 0}
//                 onChange={(e) => {
//                   setSelectedExamCode(e.target.value);
//                   resetVerificationAndRef();
//                 }}
//               >
//                 {packages.length === 0 ? (
//                   <option value="">
//                     {loadingPackages ? 'Loading packages...' : 'No JAMB packages available'}
//                   </option>
//                 ) : (
//                   packages.map((pkg) => (
//                     <option key={pkg.PRODUCT_CODE} value={pkg.PRODUCT_CODE}>
//                       {pkg.PRODUCT_DESCRIPTION} ({pkg.PRODUCT_CODE}) — {formatNaira(pkg.PRODUCT_AMOUNT)}
//                     </option>
//                   ))
//                 )}
//               </Select>
//             </FieldGroup>

//             <FieldGroup>
//               <Label htmlFor="jamb-profile-id">JAMB Profile ID</Label>
//               <ProfileRow>
//                 <Input
//                   id="jamb-profile-id"
//                   type="text"
//                   placeholder="Enter JAMB Profile ID"
//                   value={profileId}
//                   onChange={(e) => {
//                     setProfileId(e.target.value);
//                     resetVerificationAndRef();
//                   }}
//                   required
//                 />
//                 <VerifyButton
//                   type="button"
//                   disabled={verifying || !selectedExamCode}
//                   onClick={handleVerifyProfile}
//                 >
//                   {verifying ? 'Verifying...' : 'Verify Profile'}
//                 </VerifyButton>
//               </ProfileRow>
//               {isVerified && (
//                 <VerifiedBox>
//                   Verified: {verifiedName}
//                 </VerifiedBox>
//               )}
//             </FieldGroup>

//             <FieldGroup>
//               <Label htmlFor="jamb-phone">Phone Number</Label>
//               <Input
//                 id="jamb-phone"
//                 type="tel"
//                 placeholder="08012345678 or +2348012345678"
//                 value={phoneNo}
//                 onChange={(e) => setPhoneNo(e.target.value)}
//                 required
//               />
//             </FieldGroup>

//             {selectedPkg && (
//               <PriceBox>
//                 <ReceiptLine>
//                   <strong>ExamType</strong>
//                   <span>{selectedPkg.PRODUCT_CODE}</span>
//                 </ReceiptLine>
//                 <ReceiptLine>
//                   <strong>Amount</strong>
//                   <span>{formatNaira(selectedPkg.PRODUCT_AMOUNT)}</span>
//                 </ReceiptLine>
//                 {requestId && (
//                   <ReceiptLine>
//                     <strong>Retained RequestID</strong>
//                     <span>{requestId}</span>
//                   </ReceiptLine>
//                 )}
//               </PriceBox>
//             )}

//             <SubmitButton
//               type="submit"
//               disabled={submitting || !isVerified || !selectedPkg}
//             >
//               {submitting
//                 ? 'Processing JAMB Order...'
//                 : `Buy JAMB${packagePrice > 0 ? ` (${formatNaira(packagePrice)})` : ''}`}
//             </SubmitButton>
//           </form>

//           {lastReceipt && (
//             <ReceiptBox>
//               <ReceiptLine>
//                 <strong>Service</strong>
//                 <span>{lastReceipt.service}</span>
//               </ReceiptLine>
//               <ReceiptLine>
//                 <strong>Profile ID</strong>
//                 <span>{lastReceipt.recipient}</span>
//               </ReceiptLine>
//               <ReceiptLine>
//                 <strong>Provider Status</strong>
//                 <span>{lastReceipt.provider_status || lastReceipt.status}</span>
//               </ReceiptLine>
//               <ReceiptLine>
//                 <strong>Order ID</strong>
//                 <span>{lastReceipt.orderid || lastReceipt.reference}</span>
//               </ReceiptLine>
//               <ReceiptLine>
//                 <strong>RequestID</strong>
//                 <span>{lastReceipt.reference}</span>
//               </ReceiptLine>
//               {lastReceipt.carddetails && (
//                 <ReceiptLine>
//                   <strong>PIN / Details</strong>
//                   <span>{lastReceipt.carddetails}</span>
//                 </ReceiptLine>
//               )}
//               {lastReceipt.remark && (
//                 <ReceiptLine>
//                   <strong>Remark</strong>
//                   <span>{lastReceipt.remark}</span>
//                 </ReceiptLine>
//               )}
//               <ReceiptLine>
//                 <strong>Amount</strong>
//                 <span>{formatNaira(lastReceipt.amount)}</span>
//               </ReceiptLine>
//               <ReceiptLine>
//                 <strong>New Balance</strong>
//                 <span>{formatNaira(lastReceipt.final_balance)}</span>
//               </ReceiptLine>
//             </ReceiptBox>
//           )}
//         </Card>
//       </GridLayout>
//     </PageWrapper>
//   );
// }







import React, { useCallback, useContext, useEffect, useState } from 'react';
import styled from 'styled-components';
import Swal from 'sweetalert2';
import { Context } from '../Context';

const PageWrapper = styled.div`
  max-width: 900px;
  margin: 0 auto;
  padding: 10px;
  background: #f8fafc;
  color: #0f172a;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const GridLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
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

const BalanceBadge = styled.div`
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  color: #1d4ed8;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 10px;
`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 600;
  color: #334155;
`;

const Select = styled.select`
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  font-size: 12px;
  color: #0f172a;
  background: #ffffff;
  color-scheme: light;
`;

const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  font-size: 13px;
  color: #0f172a;
  background: #ffffff;
  color-scheme: light;
`;

const ProfileRow = styled.div`
  display: flex;
  gap: 10px;
  align-items: stretch;
`;

const VerifyButton = styled.button`
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #0284c7;
  background: #0284c7;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;

  &:disabled {
    background: #94a3b8;
    border-color: #94a3b8;
    cursor: not-allowed;
  }
`;

const VerifiedBox = styled.div`
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #bae6fd;
  background: #f0f9ff;
  color: #0369a1;
  font-size: 12px;
  font-weight: 600;
`;

const PriceBox = styled.div`
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  font-size: 12px;
  margin-bottom: 10px;
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 4px;
  background: #16a34a;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }
`;

const ReceiptBox = styled.div`
  margin-top: 10px;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #86efac;
  background: #f0fdf4;
  font-size: 12px;
  color: #14532d;
`;

const ReceiptLine = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 2px 0;
`;

const formatNaira = (val) =>
  `₦${Number(val || 0).toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const createRequestId = (uid) =>
  `jamb-${uid || 'u'}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

// Adjust this matcher if your PRODUCT_CODE values use specific codes (e.g. 'UTME', 'DE', 'MOCK')


const JAMB_PRICE_ID_BY_CODE = {
  utme: '38',
    'utme-mock': '39',
  'utme-no-mock': '40',
  mock: '41', // Replace '10' with the exact p.id you set for Mock in `prices`
};

function getCustomerPriceForPkg(pkg, prices = []) {
  const apiFallback = Number(pkg?.PRODUCT_AMOUNT || 0);
  if (!pkg) return apiFallback;

  const code = String(pkg.PRODUCT_CODE || '').trim().toLowerCase();
  const targetId = JAMB_PRICE_ID_BY_CODE[code];
  if (!targetId) return apiFallback;

  const list = Array.isArray(prices) ? prices : [];
  const matched = list.find((p) => String(p.id) === targetId);
  if (!matched) {
    console.warn(`No price item found in Context for id="${targetId}" (${code}); using API fallback.`);
    return apiFallback;
  }

  const rawPrice = matched.price ?? matched.amount;
  const parsed = Number(rawPrice);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    console.warn(`Invalid price value for id="${targetId}" (${code}); using API fallback.`);
    return apiFallback;
  }

  return parsed;
}



export default function ClubConnectJamb() {
  const { api_url, user, prices = [] } = useContext(Context);
  const userId = user?.id;
  const apiBaseUrl = `${api_url}/club_connect`;

  const [packages, setPackages] = useState([]);
  const [loadingPackages, setLoadingPackages] = useState(false);
  const [selectedExamCode, setSelectedExamCode] = useState('');

  const [profileId, setProfileId] = useState('');
  const [verifiedName, setVerifiedName] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const [phoneNo, setPhoneNo] = useState('');
  const [requestId, setRequestId] = useState('');
  const [balance, setBalance] = useState(0);
  const [loadingWallet, setLoadingWallet] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);

  console.log(packages)

  const loadWalletBalance = useCallback(async () => {
    if (!userId) return;
    setLoadingWallet(true);
    try {
      const res = await fetch(
        `${apiBaseUrl}/get_wallet_summary.php?userId=${encodeURIComponent(userId)}`,
        { cache: 'no-store' }
      );
      const data = await res.json();
      if (data.success) {
        setBalance(Number(data.balance ?? 0));
      }
    } catch (err) {
      console.error('Wallet load error:', err);
    } finally {
      setLoadingWallet(false);
    }
  }, [apiBaseUrl, userId]);

  const loadJambPackages = useCallback(async () => {
    setLoadingPackages(true);
    try {
      const res = await fetch(`${apiBaseUrl}/jamb_packages.php`, { cache: 'no-store' });
      const data = await res.json();
      const list = Array.isArray(data.EXAM_TYPE) ? data.EXAM_TYPE : [];
      if (!res.ok || !data.success || list.length === 0) {
        throw new Error(data.error || 'Failed to load JAMB packages.');
      }
      setPackages(list);
    //   setSelectedExamCode((prev) => prev || list[0].PRODUCT_CODE);
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Packages Unavailable',
        text: err.message,
      });
    } finally {
      setLoadingPackages(false);
    }
  }, [apiBaseUrl]);

  useEffect(() => {
    loadWalletBalance();
    loadJambPackages();
  }, [loadWalletBalance, loadJambPackages]);

  const selectedPkg = packages.find((p) => p.PRODUCT_CODE === selectedExamCode) || null;
  const apiPackagePrice = selectedPkg ? Number(selectedPkg.PRODUCT_AMOUNT || 0) : 0;
  const customerPrice = selectedPkg ? getCustomerPriceForPkg(selectedPkg, prices) : 0;

  const resetVerificationAndRef = () => {
    setIsVerified(false);
    setVerifiedName('');
    setRequestId('');
  };

  const handleVerifyProfile = async () => {
    const cleanExam = selectedExamCode.trim();
    const cleanProfile = profileId.trim();

    if (!cleanExam) {
      Swal.fire({ icon: 'warning', title: 'Select Package', text: 'Select a JAMB examination product first.' });
      return;
    }
    if (!cleanProfile) {
      Swal.fire({ icon: 'warning', title: 'Profile ID Required', text: 'Enter the JAMB Profile ID to verify.' });
      return;
    }

    setVerifying(true);
    setIsVerified(false);
    setVerifiedName('');
    try {
      const res = await fetch(`${apiBaseUrl}/verify_jamb_profile.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ExamType: cleanExam,
          ProfileID: cleanProfile,
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success || data.valid === false) {
        throw new Error(data.error || 'JAMB profile verification failed.');
      }

      setIsVerified(true);
      setVerifiedName(data.customer_name || 'Verified Profile');
      Swal.fire({
        icon: 'success',
        title: 'Profile Verified',
        text: data.customer_name ? `Candidate: ${data.customer_name}` : 'JAMB Profile ID verified.',
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Verification Failed',
        text: err.message,
      });
    } finally {
      setVerifying(false);
    }
  };

  const handlePurchaseJamb = async (e) => {
    e.preventDefault();
    const cleanPhone = phoneNo.replace(/[^\d+]/g, '').trim();
    const cleanProfile = profileId.trim();

    if (!selectedPkg || !selectedExamCode) {
      Swal.fire({ icon: 'warning', title: 'Select Package', text: 'Choose a JAMB package.' });
      return;
    }
    if (!cleanProfile || !isVerified) {
      Swal.fire({ icon: 'warning', title: 'Verify Profile', text: 'Verify the JAMB Profile ID before purchasing.' });
      return;
    }
    if (!cleanPhone) {
      Swal.fire({ icon: 'warning', title: 'Phone Required', text: 'Enter a valid phone number.' });
      return;
    }
    if (customerPrice > 0 && customerPrice > balance) {
      Swal.fire({
        icon: 'warning',
        title: 'Insufficient Balance',
        text: `Your wallet balance (${formatNaira(balance)}) is lower than ${formatNaira(customerPrice)}.`,
      });
      return;
    }

    const activeReqId = requestId || createRequestId(userId);
    if (!requestId) {
      setRequestId(activeReqId);
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${apiBaseUrl}/purchase_jamb.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: Number(userId),
          ExamType: selectedExamCode,
          ProfileID: cleanProfile,
          PhoneNo: cleanPhone,
          RequestID: activeReqId,
          amount: customerPrice,
          provider_amount: apiPackagePrice,
          product_description: selectedPkg.PRODUCT_DESCRIPTION,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        if (data.outcome === 'UNKNOWN') {
          Swal.fire({
            icon: 'warning',
            title: 'Status Uncertain — Do Not Resubmit Yet',
            text: `${data.error} Retained RequestID: ${data.requestid || activeReqId}`,
          });
          return;
        }
        throw new Error(data.error || 'JAMB order failed.');
      }

      if (typeof data.new_balance === 'number') {
        setBalance(data.new_balance);
      } else {
        loadWalletBalance();
      }

      setLastReceipt(data.transaction || null);
      setRequestId('');

      const provStatus = data.provider_status || data.status || 'ORDER_RECEIVED';
      Swal.fire({
        icon: data.is_completed ? 'success' : 'info',
        title: data.is_completed ? 'JAMB Order Completed' : `Order Status: ${provStatus}`,
        text: `RequestID: ${data.requestid || activeReqId}`,
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Purchase Failed',
        text: err.message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const visiblePackages = packages.filter(
  (_, index) => index !== 0 && index !== packages.length - 1
);

  return (
    <PageWrapper>
      <GridLayout>
        <Card>
          <HeaderRow>
            <Title>JAMB PIN / e-PIN Purchase</Title>
            <BalanceBadge>
              {loadingWallet ? 'Loading...' : `Wallet: ${formatNaira(balance)}`}
            </BalanceBadge>
          </HeaderRow>

          <form onSubmit={handlePurchaseJamb}>
            {/* <FieldGroup>
              <Label htmlFor="jamb-package">JAMB Package (ExamType)</Label>
              <Select
                id="jamb-package"
                value={selectedExamCode}
                disabled={loadingPackages || packages.length === 0}
                onChange={(e) => {
                  setSelectedExamCode(e.target.value);
                  resetVerificationAndRef();
                }}
              >
                
                {packages.length === 0 ? (
                  <option value="">
                    {loadingPackages ? 'Loading packages...' : 'No JAMB packages available'}
                  </option>
                ) : (
                    <option value="">-- Select a JAMB package --</option>
                //   packages.map((pkg) => {
                //     const pkgCustomerPrice = getCustomerPriceForPkg(pkg, prices);
                //     return (
                //       <option key={pkg.PRODUCT_CODE} value={pkg.PRODUCT_CODE}>
                //         {pkg.PRODUCT_DESCRIPTION} ({pkg.PRODUCT_CODE}) — {formatNaira(pkgCustomerPrice)}
                //       </option>
                //     );
                //   })

                packages
  .filter((_, index) => index !== 0 && index !== packages.length - 1)
  .map((pkg) => {
    const pkgCustomerPrice = getCustomerPriceForPkg(pkg, prices);
    return (
      <option key={pkg.PRODUCT_CODE} value={pkg.PRODUCT_CODE}>
        {pkg.PRODUCT_DESCRIPTION} ({pkg.PRODUCT_CODE}) — {formatNaira(pkgCustomerPrice)}
      </option>
    );
  })
                )}
              </Select>
            </FieldGroup> */}

            <FieldGroup>
  <Label htmlFor="jamb-package">JAMB Package (ExamType)</Label>
  <Select
    id="jamb-package"
    value={selectedExamCode}
    disabled={loadingPackages || visiblePackages.length === 0}
    onChange={(e) => {
      setSelectedExamCode(e.target.value);
      resetVerificationAndRef();
    }}
  >
    {visiblePackages.length === 0 ? (
      <option value="">
        {loadingPackages ? 'Loading packages...' : 'No JAMB packages available'}
      </option>
    ) : (
      <>
        <option value="">-- Select a JAMB package --</option>
        {visiblePackages.map((pkg) => {
          const pkgCustomerPrice = getCustomerPriceForPkg(pkg, prices);
          return (
            <option key={pkg.PRODUCT_CODE} value={pkg.PRODUCT_CODE}>
              {pkg.PRODUCT_DESCRIPTION} ({pkg.PRODUCT_CODE}) — {formatNaira(pkgCustomerPrice)}
            </option>
          );
        })}
      </>
    )}
  </Select>
</FieldGroup>

            <FieldGroup>
              <Label htmlFor="jamb-profile-id">JAMB Profile ID</Label>
              <ProfileRow>
                <Input
                  id="jamb-profile-id"
                  type="text"
                  placeholder="Enter JAMB Profile ID"
                  value={profileId}
                  onChange={(e) => {
                    setProfileId(e.target.value);
                    resetVerificationAndRef();
                  }}
                  required
                />
                <VerifyButton
                  type="button"
                  disabled={verifying || !selectedExamCode}
                  onClick={handleVerifyProfile}
                >
                  {verifying ? 'Verifying...' : 'Verify Profile'}
                </VerifyButton>
              </ProfileRow>
              {isVerified && (
                <VerifiedBox>
                  Verified: {verifiedName}
                </VerifiedBox>
              )}
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="jamb-phone">Phone Number</Label>
              <Input
                id="jamb-phone"
                type="tel"
                placeholder="08012345678 or +2348012345678"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
                required
              />
            </FieldGroup>

            {selectedPkg && (
              <PriceBox>
                <ReceiptLine>
                  <strong>ExamType</strong>
                  <span>{selectedPkg.PRODUCT_CODE}</span>
                </ReceiptLine>
                <ReceiptLine>
                  <strong>Amount</strong>
                  <span>{formatNaira(customerPrice)}</span>
                </ReceiptLine>
                {requestId && (
                  <ReceiptLine>
                    <strong>Retained RequestID</strong>
                    <span>{requestId}</span>
                  </ReceiptLine>
                )}
              </PriceBox>
            )}

            <SubmitButton
              type="submit"
              disabled={submitting || !isVerified || !selectedPkg}
            >
              {submitting
                ? 'Processing JAMB Order...'
                : `Buy JAMB${customerPrice > 0 ? ` (${formatNaira(customerPrice)})` : ''}`}
            </SubmitButton>
          </form>

          {lastReceipt && (
            <ReceiptBox>
              <ReceiptLine>
                <strong>Service</strong>
                <span>{lastReceipt.service}</span>
              </ReceiptLine>
              <ReceiptLine>
                <strong>Profile ID</strong>
                <span>{lastReceipt.recipient}</span>
              </ReceiptLine>
              <ReceiptLine>
                <strong>Provider Status</strong>
                <span>{lastReceipt.provider_status || lastReceipt.status}</span>
              </ReceiptLine>
              <ReceiptLine>
                <strong>Order ID</strong>
                <span>{lastReceipt.orderid || lastReceipt.reference}</span>
              </ReceiptLine>
              <ReceiptLine>
                <strong>RequestID</strong>
                <span>{lastReceipt.reference}</span>
              </ReceiptLine>
              {lastReceipt.carddetails && (
                <ReceiptLine>
                  <strong>PIN / Details</strong>
                  <span>{lastReceipt.carddetails}</span>
                </ReceiptLine>
              )}
              {lastReceipt.remark && (
                <ReceiptLine>
                  <strong>Remark</strong>
                  <span>{lastReceipt.remark}</span>
                </ReceiptLine>
              )}
              <ReceiptLine>
                <strong>Amount</strong>
                <span>{formatNaira(lastReceipt.amount)}</span>
              </ReceiptLine>
              <ReceiptLine>
                <strong>New Balance</strong>
                <span>{formatNaira(lastReceipt.final_balance)}</span>
              </ReceiptLine>
            </ReceiptBox>
          )}
        </Card>
      </GridLayout>
    </PageWrapper>
  );
}