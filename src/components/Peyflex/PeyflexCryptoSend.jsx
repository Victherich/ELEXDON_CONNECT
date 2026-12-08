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
`;

const ButtonRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
`;

const QuoteButton = styled.button`
  width: 100%;
  padding: 10px;
  border: 1px solid #0284c7;
  border-radius: 4px;
  background: #0284c7;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    background: #94a3b8;
    border-color: #94a3b8;
    cursor: not-allowed;
  }
`;

const ConfirmButton = styled.button`
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 4px;
  background: #16a34a;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }
`;

const QuoteBox = styled.div`
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #bae6fd;
  background: #f0f9ff;
  font-size: 12px;
  color: #0c4a6e;
`;

const InfoLine = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 2px 0;
`;

const OrdersFilterRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 10px;
`;

const OrderItem = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 4px;
  padding: 10px;
  margin-bottom: 10px;
  font-size: 12px;
  background: #ffffff;
`;

const ASSET_NETWORKS = {
  USDT: ['TRC20', 'ERC20', 'BEP20', 'POLYGON'],
  BTC: ['BITCOIN'],
  ETH: ['ERC20', 'ARBITRUM', 'BASE'],
  BNB: ['BEP20'],
};

const formatNaira = (value) =>
  `₦${Number(value || 0).toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export default function PeyflexCryptoSend() {
  const { api_url, user } = useContext(Context);
  const userId = user?.id;
  const apiBaseUrl = `${api_url}/peyflex`;

  const [asset, setAsset] = useState('USDT');
  const [network, setNetwork] = useState('TRC20');
  const [address, setAddress] = useState('');
  const [amount, setAmount] = useState('');

  const [quoteData, setQuoteData] = useState(null);
  const [quoting, setQuoting] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const [balance, setBalance] = useState(0);
  const [loadingWallet, setLoadingWallet] = useState(false);

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [sideFilter, setSideFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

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

  const loadOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
      const params = new URLSearchParams({ page: '1', limit: '20' });
      if (sideFilter) params.set('side', sideFilter);
      if (statusFilter) params.set('status', statusFilter);

      const res = await fetch(`${apiBaseUrl}/crypto_orders.php?${params.toString()}`, {
        cache: 'no-store',
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.data?.orders)) {
        setOrders(data.data.orders);
      }
    } catch (err) {
      console.error('Orders load error:', err);
    } finally {
      setLoadingOrders(false);
    }
  }, [apiBaseUrl, sideFilter, statusFilter]);

  useEffect(() => {
    loadWalletBalance();
  }, [loadWalletBalance]);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleAssetChange = (nextAsset) => {
    setAsset(nextAsset);
    const availableNetworks = ASSET_NETWORKS[nextAsset] || [];
    setNetwork(availableNetworks[0] || '');
    setQuoteData(null);
  };

  const handleGetQuote = async (e) => {
    e.preventDefault();
    const cleanAddr = address.trim();
    const numAmt = Number(amount);

    if (!cleanAddr || cleanAddr.length < 12) {
      Swal.fire({ icon: 'warning', title: 'Invalid Address', text: 'Enter a valid recipient wallet address.' });
      return;
    }
    if (!network) {
      Swal.fire({ icon: 'warning', title: 'Network Required', text: 'Select a blockchain network.' });
      return;
    }
    if (!numAmt || numAmt <= 0) {
      Swal.fire({ icon: 'warning', title: 'Invalid Amount', text: 'Enter a valid coin amount greater than 0.' });
      return;
    }

    setQuoting(true);
    setQuoteData(null);
    try {
      const res = await fetch(`${apiBaseUrl}/crypto_quote.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: Number(userId),
          side: 'send',
          asset,
          amount: String(numAmt),
          network,
          address: cleanAddr,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to fetch crypto quote.');
      }
      setQuoteData(data);
      Swal.fire({
        icon: 'success',
        title: 'Quote Ready',
        text: `Send ${numAmt} ${asset} on ${network}. Confirm promptly to lock execution.`,
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Quote Error', text: err.message });
    } finally {
      setQuoting(false);
    }
  };

  const handleConfirmSend = async () => {
    if (!quoteData) return;

    setConfirming(true);
    try {
      const res = await fetch(`${apiBaseUrl}/crypto_confirm.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: Number(userId),
          quote_ref: quoteData.quote_ref || '',
          client_reference: quoteData.client_reference,
          asset: quoteData.asset,
          network: quoteData.network,
          address: quoteData.address,
          coin_amount: quoteData.coin_amount,
          ngn_amount: quoteData.ngn_amount,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to confirm crypto send.');
      }

      if (typeof data.new_balance === 'number') {
        setBalance(data.new_balance);
      } else {
        loadWalletBalance();
      }

      setQuoteData(null);
      setAddress('');
      setAmount('');
      loadOrders();

      Swal.fire({
        icon: 'success',
        title: 'Crypto Order Confirmed',
        text: `Reference: ${data.order_ref}`,
      });
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Confirm Failed', text: err.message });
    } finally {
      setConfirming(false);
    }
  };

  return (
    <PageWrapper>
      <GridLayout>
        <Card>
          <HeaderRow>
            <Title>Send Crypto to Wallet</Title>
            <BalanceBadge>
              {loadingWallet ? 'Loading...' : `Wallet: ${formatNaira(balance)}`}
            </BalanceBadge>
          </HeaderRow>

          <form onSubmit={handleGetQuote}>
            <FieldGroup>
              <Label htmlFor="crypto-asset">Asset</Label>
              <Select
                id="crypto-asset"
                value={asset}
                onChange={(e) => handleAssetChange(e.target.value)}
              >
                {Object.keys(ASSET_NETWORKS).map((coin) => (
                  <option key={coin} value={coin}>
                    {coin}
                  </option>
                ))}
              </Select>
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="crypto-network">Network</Label>
              <Select
                id="crypto-network"
                value={network}
                onChange={(e) => {
                  setNetwork(e.target.value);
                  setQuoteData(null);
                }}
              >
                {(ASSET_NETWORKS[asset] || []).map((net) => (
                  <option key={net} value={net}>
                    {net}
                  </option>
                ))}
              </Select>
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="recipient-address">Recipient Wallet Address</Label>
              <Input
                id="recipient-address"
                type="text"
                placeholder="Paste destination address"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                  setQuoteData(null);
                }}
                required
              />
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="coin-amount">Amount ({asset})</Label>
              <Input
                id="coin-amount"
                type="number"
                step="any"
                min="0.00000001"
                placeholder={`Enter amount in ${asset}`}
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setQuoteData(null);
                }}
                required
              />
            </FieldGroup>

            {quoteData && (
              <QuoteBox>
                <InfoLine>
                  <strong>Client Ref</strong>
                  <span>{quoteData.client_reference}</span>
                </InfoLine>
                {quoteData.quote_ref && (
                  <InfoLine>
                    <strong>Quote Ref</strong>
                    <span>{quoteData.quote_ref}</span>
                  </InfoLine>
                )}
                <InfoLine>
                  <strong>Send Amount</strong>
                  <span>{quoteData.coin_amount} {quoteData.asset} ({quoteData.network})</span>
                </InfoLine>
                {quoteData.ngn_amount > 0 && (
                  <InfoLine>
                    <strong>Estimated NGN</strong>
                    <span>{formatNaira(quoteData.ngn_amount)}</span>
                  </InfoLine>
                )}
                {quoteData.rate && (
                  <InfoLine>
                    <strong>Rate</strong>
                    <span>{quoteData.rate}</span>
                  </InfoLine>
                )}
              </QuoteBox>
            )}

            <ButtonRow>
              <QuoteButton type="submit" disabled={quoting || confirming}>
                {quoting ? 'Getting Quote...' : '1. Get Quote'}
              </QuoteButton>
              <ConfirmButton
                type="button"
                disabled={!quoteData || confirming || quoting}
                onClick={handleConfirmSend}
              >
                {confirming ? 'Confirming...' : '2. Confirm Send'}
              </ConfirmButton>
            </ButtonRow>
          </form>
        </Card>

        <Card>
          <HeaderRow>
            <Title>Crypto Orders</Title>
            <QuoteButton
              type="button"
              style={{ width: 'auto', padding: '4px 10px' }}
              onClick={loadOrders}
              disabled={loadingOrders}
            >
              {loadingOrders ? 'Refreshing...' : 'Refresh'}
            </QuoteButton>
          </HeaderRow>

          <OrdersFilterRow>
            <Select value={sideFilter} onChange={(e) => setSideFilter(e.target.value)}>
              <option value="">All Sides</option>
              <option value="send">Send</option>
              <option value="buy">Buy</option>
              <option value="receive">Receive</option>
            </Select>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">All Statuses</option>
              <option value="success">Success</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </Select>
          </OrdersFilterRow>

          {orders.length === 0 ? (
            <div style={{ fontSize: '12px', color: '#64748b' }}>
              {loadingOrders ? 'Loading orders...' : 'No crypto orders found.'}
            </div>
          ) : (
            orders.map((ord, idx) => (
              <OrderItem key={ord.order_ref || idx}>
                <InfoLine>
                  <strong>{ord.order_ref || 'Order'}</strong>
                  <span>{ord.status || 'UNKNOWN'}</span>
                </InfoLine>
                <InfoLine>
                  <span>Side / Asset</span>
                  <span>{(ord.side || '').toUpperCase()} · {(ord.asset || '').toUpperCase()}</span>
                </InfoLine>
                {ord.you_paid?.amount && (
                  <InfoLine>
                    <span>Paid</span>
                    <span>{ord.you_paid.amount} {ord.you_paid.currency || 'NGN'}</span>
                  </InfoLine>
                )}
                {ord.you_got?.amount && (
                  <InfoLine>
                    <span>Got</span>
                    <span>{ord.you_got.amount} {ord.you_got.currency || ''}</span>
                  </InfoLine>
                )}
                {ord.to_address && (
                  <InfoLine>
                    <span>To</span>
                    <span>{ord.to_address}</span>
                  </InfoLine>
                )}
              </OrderItem>
            ))
          )}
        </Card>
      </GridLayout>
    </PageWrapper>
  );
}