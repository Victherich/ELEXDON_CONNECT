import React, { useContext, useState } from "react";
import styled from "styled-components";
import {
  FaEnvelope,
  FaGlobeAfrica,
  FaArrowRight,
  FaCheckCircle,
  FaExclamationCircle,
  FaShieldAlt,
} from "react-icons/fa";
import { Fade, Zoom } from "react-awesome-reveal";
import { useNavigate } from "react-router-dom";
import { Context } from "./Context";
import Swal from "sweetalert2";

const ForgotPassword = () => {
  const { api_url } = useContext(Context);
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setErrorMessage("Please enter your account email address.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const baseUrl = String(api_url || "").replace(/\/+$/, "");
      const response = await fetch(`${baseUrl}/forgot_password.php`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: cleanEmail }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
         navigate("/reset-password", { state: { email: email.trim() } })
        // setSuccessMessage(
        //   result.message ||
        //     "If an account exists with that email, a 6-digit reset code has been sent."
        // );
        Swal.fire({
          icon: "success",
          title: "Reset Code Sent",
          text: "Please check your email inbox or spam folder for the 6-digit reset code.",
        });
      } else {
        setErrorMessage(result.error || "Unable to send reset code.");
      }
    } catch (error) {
      setErrorMessage("System pipeline gateway connection error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContainer>
      <SplitWrapper>
        <MarketingPanel>
          <Fade triggerOnce>
            <Logo href="/">
              <FaGlobeAfrica size={22} /> ELEXDON PAY<span>CONNECT</span>
            </Logo>
            <h2>Recover Your Account Access</h2>
            <p>
              Request a permanent 6-digit verification code sent straight to your
              registered email. It stays valid until used.
            </p>
            <SecurityBadgeGroup>
              <FaShieldAlt size={12} /> <span>SHA-256 Hashed Code Storage</span>
            </SecurityBadgeGroup>
          </Fade>
        </MarketingPanel>

        <FormPanel>
          <Zoom triggerOnce>
            <FormWrapper onSubmit={handleSubmit}>
              <FormTitleHeader>
                <h3>Forgot Password</h3>
                <p>Enter your email to receive a 6-digit reset code.</p>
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

              <InputGroupField>
                <label htmlFor="forgot-email">Email Address</label>
                <InputWrapperInner>
                  <FaEnvelope className="input-icon" />
                  <input
                    type="email"
                    id="forgot-email"
                    name="email"
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMessage) setErrorMessage("");
                    }}
                    required
                  />
                </InputWrapperInner>
              </InputGroupField>

              <SubmitButton type="submit" disabled={loading}>
                {loading ? (
                  "Sending Reset Code..."
                ) : (
                  <>
                    Send Reset Code <FaArrowRight />
                  </>
                )}
              </SubmitButton>

              {successMessage && (
                <SecondaryActionButton
                  type="button"
                  onClick={() =>
                    navigate("/reset-password", { state: { email: email.trim() } })
                  }
                >
                  Continue to Reset Password <FaArrowRight />
                </SecondaryActionButton>
              )}

              <FormFooterRoute>
                Already have a code?{" "}
                <button
                  type="button"
                  className="link-btn"
                  onClick={() =>
                    navigate("/reset-password", { state: { email: email.trim() } })
                  }
                >
                  Reset password
                </button>
              </FormFooterRoute>

              <FormFooterRoute>
                Remembered it? <a href="/userlogin">Sign in</a>
              </FormFooterRoute>
            </FormWrapper>
          </Zoom>
        </FormPanel>
      </SplitWrapper>
    </AuthContainer>
  );
};

export default ForgotPassword;

const AuthContainer = styled.div`
  width: 100%;
  min-height: 100vh;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  box-sizing: border-box;
  font-family: system-ui, -apple-system, sans-serif;
`;

const SplitWrapper = styled.div`
  width: 100%;
  max-width: 900px;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 10px;
  background: #ffffff;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  padding: 10px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MarketingPanel = styled.div`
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
    font-size: clamp(1.4rem, 2.5vw, 2rem);
    font-weight: 800;
    color: #14532d;
    letter-spacing: -0.02em;
    line-height: 1.15;
  }

  p {
    margin: 0;
    font-size: 13px;
    color: #15803d;
    line-height: 1.5;
  }

  @media (max-width: 768px) {
    display: none;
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

const SecurityBadgeGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  background: rgba(22, 163, 74, 0.1);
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
    font-size: clamp(1.3rem, 2.5vw, 1.8rem);
    font-weight: 800;
    color: #0f172a;
    letter-spacing: -0.02em;
  }

  p {
    margin: 0;
    font-size: 13px;
    color: #64748b;
  }
`;

const InputGroupField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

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
  border: 1px solid
    ${(props) => (props.variant === "error" ? "#fca5a5" : "#86efac")};
  color: ${(props) => (props.variant === "error" ? "#b91c1c" : "#166534")};
`;

const SubmitButton = styled.button`
  border: none;
  background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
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

  &:disabled {
    background: #cbd5e1;
    color: #94a3b8;
    cursor: not-allowed;
  }
`;

const SecondaryActionButton = styled.button`
  border: 1px solid #2563eb;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 600;
  font-size: 13px;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const FormFooterRoute = styled.p`
  margin: 0;
  font-size: 12px;
  color: #64748b;
  text-align: center;

  a,
  .link-btn {
    color: #2563eb;
    text-decoration: none;
    font-weight: 600;
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    font-size: 12px;

    &:hover {
      text-decoration: underline;
    }
  }
`;