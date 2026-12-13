import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import styled from 'styled-components';
import Swal from 'sweetalert2';
import { Context } from '../Context';
import { CRYPTO_HANDOFF_KEY } from './PeyflexCryptoMarkets';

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
  margin-bottom: 10px;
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

const BackButton = styled.button`
  padding: 8px 10px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  background: #ffffff;
  color: #0f172a;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`;

const ModeTabs = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-bottom: 10px;
`;

const ModeTab = styled.button`
  padding: 9px 10px;
  border-radius: 4px;
  border: 1px solid ${({ $active }) => ($active ? '#2563eb' : '#cbd5e1')};
  background: ${({ $active }) => ($active ? '#2563eb' : '#f8fafc')};
  color: ${({ $active }) => ($active ? '#ffffff' : '#334155')};
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`;

const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 10px;
`;

const Label = styled.label`
  font-size: 12px;
  font-weight: 700;
  color: #334155;
`;

const Input = styled.input`
  box-sizing: border-box;
  width: 100%;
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

const Select = styled.select`
  box-sizing: border-box;
  width: 100%;
  padding: 10px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  font-size: 12px;
  color: #0f172a;
  background: #ffffff;
`;

const PrimaryButton = styled.button`
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  background: ${({ $variant }) => ($variant === 'confirm' ? '#16a34a' : '#2563eb')};
  cursor: pointer;

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }
`;

const QuoteBox = styled.div`
  border: 1px solid #bfdbfe;
  background: #f0f9ff;
  border-radius: 4px;
  padding: 10px;
  margin-top: 10px;
  font-size: 12px;
`;

const QuoteRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 4px 0;
  border-bottom: 1px solid #dbeafe;

  &:last-child {
    border-bottom: none;
  }
`;

const TimerBadge = styled.span`
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
  background: ${({ $expired }) => ($expired ? '#fee2e2' : '#dcfce7')};
  color: ${({ $expired }) => ($expired ? '#991b1b' : '#166534')};
`;

const StatusBanner = styled.div`
  padding: 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  margin-bottom: 10px;
`;

const readHandoff = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const qAction = (params.get('action') || '').toLowerCase();
    const qAsset = (params.get('asset') || '').toLowerCase();

    const raw = sessionStorage.getItem(CRYPTO_HANDOFF_KEY);
    const parsed = raw ? JSON.parse(raw) : null;

    const validSides = ['buy', 'sell', 'send'];
    const action = validSides.includes(qAction)
      ? qAction
      : validSides.includes(parsed?.action)
      ? parsed.action
      : 'buy';

    const asset = qAsset || parsed?.asset || parsed?.asset_data?.asset || 'usdt';

    return {
      action,
      asset,
      assetData: parsed?.asset_data || null,
      quoteValidSeconds: Number(parsed?.quote_valid_seconds || 45),
    };
  } catch {
    return { action: 'buy', asset: 'usdt', assetData: null, quoteValidSeconds: 45 };
  }
};

const createClientRef = (quoteRef = '') => {
  const cleanTag = String(quoteRef || 'order')
    .replace(/[^A-Za-z0-9]/g, '')
    .slice(-12);
  return `cx-${cleanTag || Date.now()}`;
};

export default function PeyflexCryptoQuote({ onBack }) {
  const { api_url } = useContext(Context);
  const apiBaseUrl = `${api_url}/peyflex`;

  const initial = useMemo(() => readHandoff(), []);

  const [side, setSide] = useState(initial.action); // 'buy' | 'sell' | 'send'
  const [asset, setAsset] = useState(initial.asset);
  const [assetData, setAssetData] = useState(initial.assetData);
  const [amount, setAmount] = useState(initial.action === 'buy' ? '2000' : '1');
  const [network, setNetwork] = useState('');
  const [address, setAddress] = useState('');

  const [loadingQuote, setLoadingQuote] = useState(false);
  const [quote, setQuote] = useState(null);
  const [clientRef, setClientRef] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(0);

  const [confirming, setConfirming] = useState(false);
  const [orderRef, setOrderRef] = useState('');
  const [orderStatus, setOrderStatus] = useState(null);
  const [polling, setPolling] = useState(false);

  const pollTimerRef = useRef(null);

  const sendNetworks = useMemo(() => {
    const list = assetData?.networks?.send;
    return Array.isArray(list) ? list : [];
  }, [assetData]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(
          `${apiBaseUrl}/crypto_markets.php?asset=${encodeURIComponent(asset)}`,
          { cache: 'no-store' }
        );
        const data = await res.json();
        if (!active || !res.ok || !data.success || !Array.isArray(data.assets) || !data.assets[0]) {
          return;
        }
        const detail = data.assets[0];
        setAssetData(detail);
        const nets = Array.isArray(detail.networks?.send) ? detail.networks.send : [];
        if (nets.length > 0) {
          setNetwork((prev) => (prev && nets.some((n) => n.id === prev) ? prev : nets[0].id));
        }
      } catch {
        // Keep existing handoff data
      }
    })();
    return () => {
      active = false;
    };
  }, [apiBaseUrl, asset]);

  useEffect(() => {
    if (sendNetworks.length > 0 && !sendNetworks.some((n) => n.id === network)) {
      setNetwork(sendNetworks[0].id);
    }
  }, [sendNetworks, network]);

  useEffect(() => {
    if (!quote || secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [quote, secondsLeft]);

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    };
  }, []);

  const stopPolling = () => {
    if (pollTimerRef.current) {
      clearInterval(pollTimerRef.current);
      pollTimerRef.current = null;
    }
    setPolling(false);
  };

  // Step 6: Poll order status every 4 seconds until final === true
  const startOrderPolling = useCallback(
    (ref) => {
      if (!ref) return;
      stopPolling();
      setPolling(true);

      const checkStatus = async () => {
        try {
          const res = await fetch(
            `${apiBaseUrl}/crypto_order_status.php?order_ref=${encodeURIComponent(ref)}`,
            { cache: 'no-store' }
          );
          const data = await res.json();
          if (res.ok && data.success && data.order) {
            setOrderStatus(data.order);
            if (data.order.final === true) {
              stopPolling();
            }
          }
        } catch {
          // Keep polling during active execution window
        }
      };

      checkStatus();
      pollTimerRef.current = setInterval(checkStatus, 4000);
    },
    [apiBaseUrl]
  );

  // Step 4a / 4b / 4c: Request Quote
  const handleGetQuote = async (e) => {
    e.preventDefault();
    stopPolling();
    setOrderRef('');
    setOrderStatus(null);

    const cleanAsset = asset.trim().toLowerCase();
    const numericAmount = Number(amount);

    if (!cleanAsset) {
      Swal.fire({ icon: 'warning', title: 'Missing Asset', text: 'Enter an asset code.' });
      return;
    }
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Amount',
        text:
          side === 'buy'
            ? 'Enter a valid NGN amount greater than 0.'
            : `Enter a valid ${cleanAsset.toUpperCase()} amount greater than 0.`,
      });
      return;
    }
    if (side === 'send') {
      if (!network.trim()) {
        Swal.fire({ icon: 'warning', title: 'Network Required', text: 'Select a send network.' });
        return;
      }
      if (!address.trim() || address.trim().length < 10) {
        Swal.fire({
          icon: 'warning',
          title: 'Recipient Address Required',
          text: 'Enter a valid recipient wallet address.',
        });
        return;
      }
    }

    setLoadingQuote(true);
    try {
      const body =
        side === 'send'
          ? {
              side: 'send',
              asset: cleanAsset,
              amount: String(amount).trim(),
              network: network.trim(),
              address: address.trim(),
            }
          : {
              side,
              asset: cleanAsset,
              amount: String(amount).trim(),
            };

      const res = await fetch(`${apiBaseUrl}/crypto_quote.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.quote?.quote_ref) {
        throw new Error(data.error || 'Could not generate quote.');
      }

      const ttl = Number(data.quote.expires_in_seconds || initial.quoteValidSeconds || 45);
      setQuote(data.quote);
      setClientRef(createClientRef(data.quote.quote_ref));
      setSecondsLeft(ttl);
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Quote Failed', text: err.message });
    } finally {
      setLoadingQuote(false);
    }
  };

  // Step 5: Confirm quote with idempotent client_reference
  const handleConfirmQuote = async () => {
    if (!quote?.quote_ref || secondsLeft <= 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Quote Expired',
        text: 'Request a fresh quote before confirming.',
      });
      return;
    }

    const refToUse = clientRef || createClientRef(quote.quote_ref);
    setClientRef(refToUse);
    setConfirming(true);

    try {
      const res = await fetch(`${apiBaseUrl}/crypto_confirm.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          quote_ref: quote.quote_ref,
          client_reference: refToUse,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to confirm quote.');
      }

      const resolvedOrderRef = data.order_ref || data.order?.order_ref || refToUse;
      setOrderRef(resolvedOrderRef);
      setOrderStatus(data.order || { order_ref: resolvedOrderRef, status: 'PENDING', final: false });
      startOrderPolling(resolvedOrderRef);

      Swal.fire({
        icon: 'success',
        title: 'Quote Confirmed',
        text: `Submitted with reference ${resolvedOrderRef}. Polling status...`,
      });
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Confirm Failed', text: err.message });
    } finally {
      setConfirming(false);
    }
  };

  const handleBackClick = () => {
    stopPolling();
    if (typeof onBack === 'function') {
      onBack();
      return;
    }
    window.history.back();
  };

  const isExpired = Boolean(quote) && secondsLeft <= 0;
  const selectedNetworkMeta = sendNetworks.find((n) => n.id === network);

  const headingText =
    side === 'buy'
      ? `Buy ${asset.toUpperCase()} with Naira (Step 4a)`
      : side === 'sell'
      ? `Sell ${asset.toUpperCase()} for Naira (Step 4b)`
      : `Send ${asset.toUpperCase()} to Address (Step 4c)`;

  return (
    <PageWrapper>
      <Card>
        <HeaderRow>
          <Title>{headingText}</Title>
          <BackButton type="button" onClick={handleBackClick}>
            Back to Markets
          </BackButton>
        </HeaderRow>

        <ModeTabs>
          <ModeTab
            type="button"
            $active={side === 'buy'}
            onClick={() => {
              setSide('buy');
              setAmount('2000');
              setQuote(null);
            }}
          >
            Buy (4a)
          </ModeTab>
          <ModeTab
            type="button"
            $active={side === 'sell'}
            onClick={() => {
              setSide('sell');
              setAmount('1');
              setQuote(null);
            }}
          >
            Sell (4b)
          </ModeTab>
          <ModeTab
            type="button"
            $active={side === 'send'}
            onClick={() => {
              setSide('send');
              setAmount('1');
              setQuote(null);
            }}
          >
            Send (4c)
          </ModeTab>
        </ModeTabs>

        <form onSubmit={handleGetQuote}>
          <FieldGroup>
            <Label htmlFor="crypto-asset">Asset Symbol</Label>
            <Input
              id="crypto-asset"
              type="text"
              value={asset}
              onChange={(e) => setAsset(e.target.value.toLowerCase())}
              placeholder="e.g., usdt, btc, eth, sol"
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="crypto-amount">
              {side === 'buy' ? 'Amount (in NGN)' : `Amount (in ${asset.toUpperCase()})`}
            </Label>
            <Input
              id="crypto-amount"
              type="number"
              step="any"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={side === 'buy' ? 'e.g., 2000' : 'e.g., 1'}
            />
          </FieldGroup>

          {side === 'send' && (
            <>
              <FieldGroup>
                <Label htmlFor="crypto-network">Send Network</Label>
                {sendNetworks.length > 0 ? (
                  <Select
                    id="crypto-network"
                    value={network}
                    onChange={(e) => setNetwork(e.target.value)}
                  >
                    {sendNetworks.map((net) => (
                      <option key={net.id} value={net.id}>
                        {net.name} ({net.id})
                        {net.fee !== null && net.fee !== undefined
                          ? ` — Fee: ${net.fee} ${asset.toUpperCase()}`
                          : ''}
                      </option>
                    ))}
                  </Select>
                ) : (
                  <Input
                    id="crypto-network"
                    type="text"
                    value={network}
                    onChange={(e) => setNetwork(e.target.value)}
                    placeholder="e.g., bep20, trc20, bitcoin network"
                  />
                )}
                {selectedNetworkMeta?.fee !== null &&
                  selectedNetworkMeta?.fee !== undefined && (
                    <span style={{ fontSize: '11px', color: '#475569' }}>
                      Indicative network fee: {selectedNetworkMeta.fee} {asset.toUpperCase()}
                    </span>
                  )}
              </FieldGroup>

              <FieldGroup>
                <Label htmlFor="crypto-address">Recipient Wallet Address</Label>
                <Input
                  id="crypto-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter destination address"
                />
              </FieldGroup>
            </>
          )}

          <PrimaryButton type="submit" disabled={loadingQuote}>
            {loadingQuote
              ? 'Requesting Quote...'
              : side === 'buy'
              ? 'Get Buy Quote'
              : side === 'sell'
              ? 'Get Sell Quote'
              : 'Get Send Quote'}
          </PrimaryButton>
        </form>

        {quote && (
          <QuoteBox>
            <HeaderRow style={{ marginBottom: '6px' }}>
              <strong>Quote: {quote.quote_ref}</strong>
              <TimerBadge $expired={isExpired}>
                {isExpired ? 'Expired' : `Expires in ${secondsLeft}s`}
              </TimerBadge>
            </HeaderRow>

            {quote.you_pay && (
              <QuoteRow>
                <span>You Pay</span>
                <strong>
                  {quote.you_pay.amount} {quote.you_pay.currency}
                </strong>
              </QuoteRow>
            )}
            {quote.you_get && (
              <QuoteRow>
                <span>You Get</span>
                <strong>
                  {quote.you_get.amount} {quote.you_get.currency}
                </strong>
              </QuoteRow>
            )}
            {quote.rate && (
              <QuoteRow>
                <span>Rate</span>
                <strong>{quote.rate}</strong>
              </QuoteRow>
            )}
            {quote.network && (
              <QuoteRow>
                <span>Network</span>
                <strong>{quote.network}</strong>
              </QuoteRow>
            )}
            {quote.network_fee !== null && quote.network_fee !== undefined && (
              <QuoteRow>
                <span>Network Fee</span>
                <strong>{quote.network_fee}</strong>
              </QuoteRow>
            )}
            {quote.to_address && (
              <QuoteRow>
                <span>Recipient Address</span>
                <strong style={{ wordBreak: 'break-all' }}>{quote.to_address}</strong>
              </QuoteRow>
            )}

            <div style={{ marginTop: '10px' }}>
              <PrimaryButton
                type="button"
                $variant="confirm"
                disabled={confirming || isExpired}
                onClick={handleConfirmQuote}
              >
                {confirming
                  ? 'Confirming Quote...'
                  : isExpired
                  ? 'Quote Expired — Get New Quote'
                  : 'Confirm & Execute Quote (Step 5)'}
              </PrimaryButton>
            </div>
          </QuoteBox>
        )}
      </Card>

      {(orderRef || orderStatus) && (
        <Card>
          <Title style={{ marginBottom: '8px' }}>Order Execution Status (Step 6)</Title>
          <StatusBanner>
            Order Ref: <strong>{orderRef || orderStatus?.order_ref}</strong> | Status:{' '}
            <strong>{orderStatus?.status || 'PENDING'}</strong> | Final:{' '}
            <strong>{orderStatus?.final ? 'true' : polling ? 'polling...' : 'false'}</strong>
          </StatusBanner>
          {orderStatus?.blockchain_hash && (
            <div style={{ fontSize: '12px', wordBreak: 'break-all' }}>
              Tx Hash: <strong>{orderStatus.blockchain_hash}</strong>
            </div>
          )}
        </Card>
      )}
    </PageWrapper>
  );
}