import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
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
  background: #0284c7;
  cursor: pointer;

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }
`;

const AddressBox = styled.div`
  margin-top: 10px;
  padding: 10px;
  border: 1px solid #bae6fd;
  background: #f0f9ff;
  border-radius: 4px;
  font-size: 12px;
`;

const CopyButton = styled.button`
  margin-top: 8px;
  padding: 8px 10px;
  border: 1px solid #0284c7;
  border-radius: 4px;
  background: #ffffff;
  color: #0369a1;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
`;

const readReceiveHandoff = () => {
  try {
    const params = new URLSearchParams(window.location.search);
    const qAsset = (params.get('asset') || '').toLowerCase();
    const raw = sessionStorage.getItem(CRYPTO_HANDOFF_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return {
      asset: qAsset || parsed?.asset || parsed?.asset_data?.asset || 'usdt',
      assetData: parsed?.asset_data || null,
    };
  } catch {
    return { asset: 'usdt', assetData: null };
  }
};

export default function PeyflexCryptoReceive({ onBack }) {
  const { api_url } = useContext(Context);
  const apiBaseUrl = `${api_url}/peyflex`;

  const initial = useMemo(() => readReceiveHandoff(), []);

  const [asset, setAsset] = useState(initial.asset);
  const [assetData, setAssetData] = useState(initial.assetData);
  const [network, setNetwork] = useState('');
  const [loading, setLoading] = useState(false);
  const [deposit, setDeposit] = useState(null);

  const receiveNetworks = useMemo(() => {
    const list = assetData?.networks?.receive;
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
        const nets = Array.isArray(detail.networks?.receive) ? detail.networks.receive : [];
        if (nets.length > 0) {
          setNetwork((prev) => (prev && nets.some((n) => n.id === prev) ? prev : nets[0].id));
        }
      } catch {
        // Keep handoff data
      }
    })();
    return () => {
      active = false;
    };
  }, [apiBaseUrl, asset]);

  useEffect(() => {
    if (receiveNetworks.length > 0 && !receiveNetworks.some((n) => n.id === network)) {
      setNetwork(receiveNetworks[0].id);
    }
  }, [receiveNetworks, network]);

  const handleGetDepositAddress = useCallback(async (e) => {
    if (e) e.preventDefault();
    const cleanAsset = asset.trim().toLowerCase();
    const cleanNetwork = network.trim();

    if (!cleanAsset || !cleanNetwork) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Selection',
        text: 'Select both an asset and a deposit network.',
      });
      return;
    }

    setLoading(true);
    setDeposit(null);
    try {
      const res = await fetch(`${apiBaseUrl}/crypto_receive.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          asset: cleanAsset,
          network: cleanNetwork,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.deposit?.address) {
        throw new Error(data.error || 'Could not retrieve deposit address.');
      }
      setDeposit(data.deposit);
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Deposit Address Error', text: err.message });
    } finally {
      setLoading(false);
    }
  }, [apiBaseUrl, asset, network]);

  const handleCopyAddress = async () => {
    if (!deposit?.address) return;
    try {
      await navigator.clipboard.writeText(deposit.address);
      Swal.fire({ icon: 'success', title: 'Copied', text: 'Deposit address copied to clipboard.' });
    } catch {
      Swal.fire({ icon: 'info', title: 'Copy Manually', text: deposit.address });
    }
  };

  const handleBackClick = () => {
    if (typeof onBack === 'function') {
      onBack();
      return;
    }
    window.history.back();
  };

  return (
    <PageWrapper>
      <Card>
        <HeaderRow>
          <Title>Receive {asset.toUpperCase()} — Deposit Address (Step 3)</Title>
          <BackButton type="button" onClick={handleBackClick}>
            Back to Markets
          </BackButton>
        </HeaderRow>

        <form onSubmit={handleGetDepositAddress}>
          <FieldGroup>
            <Label htmlFor="recv-asset">Asset Symbol</Label>
            <Input
              id="recv-asset"
              type="text"
              value={asset}
              onChange={(e) => setAsset(e.target.value.toLowerCase())}
              placeholder="e.g., usdt, btc, eth"
            />
          </FieldGroup>

          <FieldGroup>
            <Label htmlFor="recv-network">Deposit Network</Label>
            {receiveNetworks.length > 0 ? (
              <Select
                id="recv-network"
                value={network}
                onChange={(e) => setNetwork(e.target.value)}
              >
                {receiveNetworks.map((net) => (
                  <option key={net.id} value={net.id}>
                    {net.name} ({net.id})
                  </option>
                ))}
              </Select>
            ) : (
              <Input
                id="recv-network"
                type="text"
                value={network}
                onChange={(e) => setNetwork(e.target.value)}
                placeholder="e.g., bep20, trc20, bitcoin network"
              />
            )}
          </FieldGroup>

          <PrimaryButton type="submit" disabled={loading}>
            {loading ? 'Fetching Address...' : 'Get Deposit Address'}
          </PrimaryButton>
        </form>

        {deposit && (
          <AddressBox>
            <div>
              Asset: <strong>{deposit.asset.toUpperCase()}</strong> | Network:{' '}
              <strong>{deposit.network}</strong>
            </div>
            <div style={{ marginTop: '6px', wordBreak: 'break-all' }}>
              Address: <strong>{deposit.address}</strong>
            </div>
            {deposit.tag && (
              <div style={{ marginTop: '4px', wordBreak: 'break-all' }}>
                Tag / Memo: <strong>{deposit.tag}</strong>
              </div>
            )}
            <CopyButton type="button" onClick={handleCopyAddress}>
              Copy Address
            </CopyButton>
          </AddressBox>
        )}
      </Card>
    </PageWrapper>
  );
}