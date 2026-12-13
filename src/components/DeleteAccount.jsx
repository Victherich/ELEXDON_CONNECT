import React, { useContext, useState } from "react";
import styled from "styled-components";
import {
  FaEnvelope,
  FaPhone,
  FaUser,
  FaGlobeAfrica,
  FaTrashAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaShieldAlt,
  FaInfoCircle,
  FaListUl
} from "react-icons/fa";
import { Fade, Zoom } from "react-awesome-reveal";
import { Context } from "./Context";

const DeleteAccount = () => {
  const { api_url } = useContext(Context);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    reason: "",
    confirmDelete: false
  });
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.confirmDelete) {
      setErrorMessage("Please confirm that you understand account deletion is permanent.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch(`${api_url}/request_account_deletion.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store, no-cache"
        },
        body: JSON.stringify({
          ...formData,
          reference: `DEL-${Date.now()}`
        })
      });

      const result = await response.json();

      if (result.success) {
        setSuccessMessage(
          result.message ||
            "Your account deletion request has been submitted to info@elexdontech.com. Processing completes within 30 days."
        );
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          reason: "",
          confirmDelete: false
        });
      } else {
        setErrorMessage(result.error || "Unable to submit deletion request.");
      }
    } catch (error) {
      setErrorMessage("System pipeline gateway connection error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <SplitWrapper>
        {/* LEFT COMPLIANCE & DATA RETENTION PANEL */}
        <InfoPanel>
          <Fade triggerOnce>
            <Logo href="/">
              <FaGlobeAfrica size={22} /> ELEXDON PAY<span>CONNECT</span>
            </Logo>

            <h2>Account &amp; Data Deletion Policy</h2>
            <p>
              Official account deletion portal for <strong>Elexdon Pay</strong> (operated by{" "}
              <strong>Elexdon Tech</strong>). You may request permanent deletion of your account
              and personal data whether or not you still have the app installed.
            </p>

            <PolicyCard>
              <PolicyTitle>
                <FaListUl size={12} /> Steps to Request Deletion
              </PolicyTitle>
              <PolicyList>
                <li>
                  <strong>In-App:</strong> Open <em>Elexdon Pay &rarr; Profile &rarr; Settings &rarr; Delete Account</em> and confirm with your PIN.
                </li>
                <li>
                  <strong>Web Portal:</strong> Complete the form on this page with your registered email and phone number, or email{" "}
                  <strong>info@elexdontech.com</strong> directly.
                </li>
                <li>
                  <strong>Verification:</strong> Our compliance team verifies ownership and processes the deletion within <strong>30 days</strong>.
                </li>
              </PolicyList>
            </PolicyCard>

            <PolicyCard>
              <PolicyTitle>
                <FaInfoCircle size={12} /> Data Deleted vs. Data Retained
              </PolicyTitle>
              <PolicyList>
                <li>
                  <strong>Permanently Deleted:</strong> Full name, email address, phone number, login credentials, security PIN, and saved VTU/meter beneficiaries.
                </li>
                <li>
                  <strong>Retained Temporarily:</strong> Financial transaction logs (airtime, data, electricity, exam PINs, and crypto settlement records) are retained in encrypted form for up to <strong>5 years</strong> solely to comply with Nigerian financial regulations, tax audits, and anti-fraud obligations.
                </li>
              </PolicyList>
            </PolicyCard>

            <SecurityBadgeGroup>
              <FaShieldAlt size={12} /> <span>Verified Privacy Compliance &bull; info@elexdontech.com</span>
            </SecurityBadgeGroup>
          </Fade>
        </InfoPanel>

        {/* RIGHT DELETION REQUEST FORM */}
        <FormPanel>
          <Zoom triggerOnce>
            <FormWrapper onSubmit={handleSubmit}>
              <FormTitleHeader>
                <h3>Request Account Deletion</h3>
                <p>Submit your registered Elexdon Pay details below.</p>
              </FormTitleHeader>

              {errorMessage && (
                <AlertBanner variant="error">
                  <FaExclamationCircle size={14} /> <span>{errorMessage}</span>
                </AlertBanner>
              )}

              {successMessage && (
                <AlertBanner variant="success">
                  <FaCheckCircle size={14} /> <span>{successMessage}</span>
                </AlertBanner>
              )}

              {/* FULL NAME */}
              <InputGroupField>
                <label htmlFor="fullName">Registered Full Name</label>
                <InputWrapperInner>
                  <FaUser className="input-icon" />
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </InputWrapperInner>
              </InputGroupField>

              {/* EMAIL */}
              <InputGroupField>
                <label htmlFor="email">Registered Email Address</label>
                <InputWrapperInner>
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </InputWrapperInner>
              </InputGroupField>

              {/* PHONE */}
              <InputGroupField>
                <label htmlFor="phone">Registered Phone Number</label>
                <InputWrapperInner>
                  <FaPhone className="input-icon" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="08012345678"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </InputWrapperInner>
              </InputGroupField>

              {/* REASON */}
              <InputGroupField>
                <label htmlFor="reason">Reason for Deletion (Optional)</label>
                <TextAreaWrapper>
                  <textarea
                    id="reason"
                    name="reason"
                    rows="3"
                    placeholder="Let us know why you are closing your Elexdon Pay account..."
                    value={formData.reason}
                    onChange={handleChange}
                  />
                </TextAreaWrapper>
              </InputGroupField>

              {/* CONFIRMATION CHECKBOX */}
              <CheckboxRow>
                <input
                  type="checkbox"
                  id="confirmDelete"
                  name="confirmDelete"
                  checked={formData.confirmDelete}
                  onChange={handleChange}
                  required
                />
                <label htmlFor="confirmDelete">
                  I understand that deleting my <strong>Elexdon Pay</strong> account is permanent,
                  any remaining wallet balance should be withdrawn beforehand, and my profile data
                  will be erased within 30 days.
                </label>
              </CheckboxRow>

              <SubmitButton type="submit" disabled={loading}>
                {loading ? (
                  "Submitting Deletion Request..."
                ) : (
                  <>
                    Submit Deletion Request <FaTrashAlt />
                  </>
                )}
              </SubmitButton>

              <FormFooterRoute>
                Need help? Contact <a href="mailto:info@elexdontech.com">info@elexdontech.com</a> or{" "}
                <a href="/userlogin">Sign in</a>
              </FormFooterRoute>
            </FormWrapper>
          </Zoom>
        </FormPanel>
      </SplitWrapper>
    </PageContainer>
  );
};

export default DeleteAccount;

/* -------------------------------------------------------------------------- */
/* STYLED COMPONENTS SCHEMES (CRISP LIGHT DESIGN SYSTEM)                      */
/* (CRITICAL CONSTRAINT: MAX 10PX APPLIED TO ALL GAPS, MARGINS, PADDINGS)     */
/* -------------------------------------------------------------------------- */

const PageContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  padding-top:100px;
  box-sizing: border-box;
  font-family: system-ui, -apple-system, sans-serif;
`;

const SplitWrapper = styled.div`
  width: 100%;
  max-width: 960px;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 10px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  padding: 10px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.02);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const InfoPanel = styled.div`
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  border: 1px solid #bbf7d0;
  border-radius: 10px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;

  h2 {
    margin: 0;
    font-size: clamp(1.3rem, 2.3vw, 1.75rem);
    font-weight: 800;
    color: #14532d;
    letter-spacing: -0.02em;
    line-height: 1.15;
  }

  p {
    margin: 0;
    font-size: 12.5px;
    color: #15803d;
    line-height: 1.45;
  }
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 900;
  color: #0f172a;
  text-decoration: none;
  letter-spacing: -0.03em;

  svg {
    color: #2563eb;
  }
  span {
    background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const PolicyCard = styled.div`
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid #bbf7d0;
  border-radius: 8px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const PolicyTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 800;
  color: #14532d;
`;

const PolicyList = styled.ul`
  margin: 0;
  padding-left: 16px;
  display: flex;
  flex-direction: column;
  gap: 4px;

  li {
    font-size: 11.5px;
    color: #166534;
    line-height: 1.4;
  }
`;

const SecurityBadgeGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  background: rgba(22, 163, 74, 0.12);
  color: #16a34a;
  font-size: 11px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 4px;
`;

const FormPanel = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
`;

const FormWrapper = styled.form`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const FormTitleHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  h3 {
    margin: 0;
    font-size: clamp(1.25rem, 2.2vw, 1.65rem);
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.02em;
  }

  p {
    margin: 0;
    font-size: 12.5px;
    color: #64748b;
  }
`;

const InputGroupField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    font-size: 12px;
    font-weight: 600;
    color: #334155;
  }
`;

const InputWrapperInner = styled.div`
  display: flex;
  align-items: center;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 4px 10px;
  gap: 8px;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  &:focus-within {
    border-color: #2563eb;
    background: #ffffff;
  }

  .input-icon {
    color: #94a3b8;
    flex-shrink: 0;
  }

  input {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    font-size: 13px;
    color: #0f172a;
    padding: 6px 0;

    &::placeholder {
      color: #94a3b8;
    }
  }
`;

const TextAreaWrapper = styled.div`
  display: flex;
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 6px 10px;
  transition: border-color 0.15s ease, background-color 0.15s ease;

  &:focus-within {
    border-color: #2563eb;
    background: #ffffff;
  }

  textarea {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    resize: vertical;
    font-family: inherit;
    font-size: 13px;
    color: #0f172a;

    &::placeholder {
      color: #94a3b8;
    }
  }
`;

const CheckboxRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 8px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 6px;
  padding: 8px 10px;

  input[type="checkbox"] {
    margin-top: 2px;
    accent-color: #dc2626;
    cursor: pointer;
    flex-shrink: 0;
  }

  label {
    font-size: 11.5px;
    color: #7f1d1d;
    line-height: 1.4;
    cursor: pointer;
  }
`;

const AlertBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1.4;

  background: ${(props) => (props.variant === "error" ? "#fef2f2" : "#f0fdf4")};
  border: 1px solid ${(props) => (props.variant === "error" ? "#fca5a5" : "#86efac")};
  color: ${(props) => (props.variant === "error" ? "#b91c1c" : "#166534")};
`;

const SubmitButton = styled.button`
  border: none;
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
  color: #ffffff;
  font-weight: 600;
  font-size: 13px;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.95;
  }
  &:disabled {
    background: #cbd5e1;
    color: #94a3b8;
    cursor: not-allowed;
  }
`;

const FormFooterRoute = styled.p`
  margin: 0;
  font-size: 12px;
  color: #64748b;
  text-align: center;

  a {
    color: #2563eb;
    text-decoration: none;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
`;