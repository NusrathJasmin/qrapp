import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Player } from "@lottiefiles/react-lottie-player";
import qr_lottie from "../../assets/lottie/QR-lottie.json";
import CreateAccountForm from "../Auth/Signup";
import LoginForm from "../Auth/Login";
import ForgotPasswordForm from "../Auth/ForgotPassword";
import OtpValidation from "../Auth/OtpValidation";
import ChangePassword from "../Auth/ChangePassword";
import Register from "../Auth/Register";
import Spinner from "../HelperComponents/spinner";
import { publicAxios } from "../../axiosInstance";
import { getHostInfo, getPreferredAuthAction } from "../../helpers/hostMode";

const AuthPopUp = ({ action, setAction, open, close }) => {
  const [emailforRegistration, setEmail] = useState("");
  const [validationState, setValidationState] = useState({
    checking: false,
    isValid: null,
    message: "",
  });
  const { isSubdomain, subdomain } = getHostInfo();
  const authMode = isSubdomain ? "loginOnly" : "signupOnly";
  const preferredAction = getPreferredAuthAction();

  const requestedAction = action || preferredAction;
  const effectiveAction =
    authMode === "loginOnly" && ["signup", "register"].includes(requestedAction)
      ? "login"
      : authMode === "signupOnly" &&
        ["login", "forgotpassword", "otp", "passwordchange"].includes(
          requestedAction
        )
      ? "signup"
      : requestedAction;

  const validateSubdomain = useCallback(async () => {
    if (!isSubdomain) {
      setValidationState({ checking: false, isValid: true, message: "" });
      return;
    }

    if (!subdomain) {
      setValidationState({
        checking: false,
        isValid: false,
        message: "Invalid workspace URL. Please check your subdomain.",
      });
      return;
    }

    setValidationState({ checking: true, isValid: null, message: "" });
    try {
      const response = await publicAxios.post("/public_api/check_subdomain", {
        subdomain,
      });
      const isValid = Boolean(response?.data?.is_valid);
      setValidationState({
        checking: false,
        isValid,
        message: response?.data?.message || "",
      });
    } catch (error) {
      setValidationState({
        checking: false,
        isValid: false,
        message:
          error?.response?.data?.message ||
          "Workspace not found for this subdomain.",
      });
    }
  }, [isSubdomain, subdomain]);

  useEffect(() => {
    if (!open) return;
    validateSubdomain();
  }, [open, validateSubdomain]);

  const renderForm = () => {
    if (authMode === "loginOnly" && validationState.checking) {
      return (
        <div className="auth-form-wrap">
          <div className="auth-form-header">
            <h2 className="auth-form-title">Checking workspace</h2>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Spinner />
          </div>
        </div>
      );
    }

    if (authMode === "loginOnly" && validationState.isValid === false) {
      return (
        <div className="auth-form-wrap">
          <div className="auth-form-header">
            <h2 className="auth-form-title">Workspace unavailable</h2>
          </div>
          <p className="auth-form-switch">
            {validationState.message ||
              "This subdomain is not registered. Please contact support."}
          </p>
          <button
            type="button"
            className="auth-form-submit"
            onClick={validateSubdomain}
          >
            Retry
          </button>
        </div>
      );
    }

    switch (effectiveAction) {
      case "forgotpassword":
        return <ForgotPasswordForm setAction={setAction} />;
      case "signup":
        return (
          <CreateAccountForm
            setAction={setAction}
            setEmail={setEmail}
            showLoginSwitch={authMode !== "signupOnly"}
          />
        );
      case "login":
        return <LoginForm setAction={setAction} showSignupSwitch={authMode !== "loginOnly"} />;
      case "otp":
        return <OtpValidation setAction={setAction} />;
      case "passwordchange":
        return <ChangePassword setAction={setAction} />;
      case "register":
        return (
          <Register
            email={emailforRegistration}
            setAction={setAction}
            showLoginSwitch={authMode !== "signupOnly"}
          />
        );
      default:
        return effectiveAction === "signup" ? (
          <CreateAccountForm
            setAction={setAction}
            setEmail={setEmail}
            showLoginSwitch={authMode !== "signupOnly"}
          />
        ) : (
          <LoginForm
            setAction={setAction}
            showSignupSwitch={authMode !== "loginOnly"}
          />
        );
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) close();
  };

  if (!open) return null;
  if (typeof document === "undefined" || !document.body) return null;

  const modalContent = (
    <div
      className="auth-modal-portal"
      style={{ position: "fixed", inset: 0, zIndex: 99999 }}
    >
      <div
        className={`orido_tm_modalbox auth-modal opened`}
        onClick={handleOverlayClick}
        role="dialog"
        aria-modal="true"
        style={{ position: "fixed", inset: 0 }}
      >
        <div
          className="box_inner auth-modal_card"
          onMouseDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="auth-modal_close"
            onClick={close}
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="auth-modal_body">
            <div className="auth-modal_visual">
              <div className="auth-modal_visual-inner">
                <Player autoplay loop src={qr_lottie} style={{ width: "100%", maxWidth: 280 }} />
              </div>
            </div>
            <div className="auth-modal_form">
              {renderForm()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AuthPopUp;
