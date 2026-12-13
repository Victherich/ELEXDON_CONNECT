import React, { useState } from 'react';
import styled from 'styled-components';

const SupportWrapper = styled.section`
//   max-width: 900px;
  margin: 0 auto;
  padding: 10px;
  background: #f8fafc;
  color: #0f172a;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const SupportCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
`;

const StatusBadge = styled.span`
  background: #f0fdf4;
  border: 1px solid #86efac;
  color: #15803d;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 12px;
  color: #475569;
  line-height: 1.45;
`;

const ChannelsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 10px;
`;

const ChannelBox = styled.div`
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  border-radius: 5px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const ChannelLabel = styled.span`
  font-size: 11px;
  font-weight: 700;
  color: #2563eb;
  text-transform: uppercase;
`;

const ChannelValue = styled.div`
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  word-break: break-word;
`;

const ChannelMeta = styled.span`
  font-size: 11px;
  color: #64748b;
`;

const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 2px;
`;

const ActionLink = styled.a`
  text-decoration: none;
  padding: 6px 10px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 700;
  color: #ffffff;
  background: ${({ $variant }) =>
    $variant === 'whatsapp' ? '#16a34a' : '#2563eb'};
  cursor: pointer;

  &:hover {
    opacity: 0.92;
  }
`;

const CopyButton = styled.button`
  padding: 6px 10px;
  border-radius: 4px;
  border: 1px solid #cbd5e1;
  background: ${({ $copied }) => ($copied ? '#eff6ff' : '#ffffff')};
  color: ${({ $copied }) => ($copied ? '#1d4ed8' : '#0f172a')};
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    border-color: #2563eb;
  }
`;

const GuideBox = styled.div`
  border: 1px solid #e2e8f0;
  background: #f8fafc;
  border-radius: 5px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const GuideTitle = styled.h3`
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
`;

const GuideList = styled.ol`
  margin: 0;
  padding-left: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  color: #334155;
  line-height: 1.4;
`;

const NoteBanner = styled.div`
  border: 1px solid #bfdbfe;
  background: #eff6ff;
  color: #1e3a8a;
  border-radius: 5px;
  padding: 10px;
  font-size: 12px;
  line-height: 1.4;
`;

const SUPPORT_CONFIG = {
  phoneDisplay: '+234 706 691 1338',
  phoneHref: 'tel:+2347066911338',
  whatsappHref:
    'https://wa.me/2347066911338?text=Hello%20Support%2C%20I%20need%20help%20with%20my%20transaction.',
  email: 'info@elexdontech.com',
  hours: 'Mon – Sun, 7:00 AM – 10:00 PM WAT',
};

export default function SupportSection() {
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_CONFIG.phoneDisplay);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      setCopiedPhone(false);
    }
  };

  return (
    <SupportWrapper id="support">
      <SupportCard>
        <HeaderRow>
          <Title>Customer Support & Help Desk</Title>
          <StatusBadge>Support Active</StatusBadge>
        </HeaderRow>

        <Subtitle>
          Having trouble with a wallet top-up, electricity meter token, cable TV
          subscription, or account access? Reach our support team directly using
          any channel below.
        </Subtitle>

        <ChannelsGrid>
          <ChannelBox>
            <ChannelLabel>Phone & WhatsApp</ChannelLabel>
            <ChannelValue>{SUPPORT_CONFIG.phoneDisplay}</ChannelValue>
            <ChannelMeta>{SUPPORT_CONFIG.hours}</ChannelMeta>
            <ActionsRow>
              <ActionLink href={SUPPORT_CONFIG.phoneHref}>Call Now</ActionLink>
              <ActionLink
                href={SUPPORT_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                $variant="whatsapp"
              >
                WhatsApp Chat
              </ActionLink>
              <CopyButton
                type="button"
                $copied={copiedPhone}
                onClick={handleCopyPhone}
              >
                {copiedPhone ? 'Copied!' : 'Copy Number'}
              </CopyButton>
            </ActionsRow>
          </ChannelBox>

          <ChannelBox>
            <ChannelLabel>Email Support</ChannelLabel>
            <ChannelValue>{SUPPORT_CONFIG.email}</ChannelValue>
            <ChannelMeta>Best for receipts, statements, and screenshots</ChannelMeta>
            <ActionsRow>
              <ActionLink
                href={`mailto:${SUPPORT_CONFIG.email}?subject=Support%20Request`}
              >
                Send Email
              </ActionLink>
            </ActionsRow>
          </ChannelBox>
        </ChannelsGrid>

        <GuideBox>
          <GuideTitle>How to Contact Support When Reporting an Issue</GuideTitle>
          <GuideList>
            <li>
              <strong>Include your Transaction Reference:</strong> Copy the
              reference ID from your receipt or transaction history so we can
              trace the payment immediately.
            </li>
            <li>
              <strong>Share key account & meter/IUC details:</strong> State your
              registered phone number/user ID, service type (Electricity, Cable
              TV, or Wallet), and meter or smartcard number.
            </li>
            <li>
              <strong>Attach a screenshot if available:</strong> Include a clear
              screenshot of any error message, wallet debit, or payment prompt.
            </li>
            <li>
              <strong>Give pending transactions a few minutes:</strong> If a
              provider or bank network is delayed, wait briefly before sending a
              duplicate retry.
            </li>
          </GuideList>
        </GuideBox>

        <NoteBanner>
          <strong>Security Reminder:</strong> Our support team will never ask for
          your password, PIN, or one-time verification codes.
        </NoteBanner>
      </SupportCard>
    </SupportWrapper>
  );
}