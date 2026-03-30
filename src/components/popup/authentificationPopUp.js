import { useState } from "react";
import { createPortal } from "react-dom";
import { Player } from "@lottiefiles/react-lottie-player";
import qr_lottie from "../../assets/lottie/QR-lottie.json";
import CreateAccountForm from "../Auth/Signup";
import LoginForm from "../Auth/Login";
import ForgotPasswordForm from "../Auth/ForgotPassword";
import OtpValidation from "../Auth/OtpValidation";
import ChangePassword from "../Auth/ChangePassword";
import Register from "../Auth/Register";

const AuthPopUp = ({ action, setAction, open, close }) => {
  const [emailforRegistration, setEmail] = useState("");

  const renderForm = () => {
    switch (action) {
      case "forgotpassword":
        return <ForgotPasswordForm setAction={setAction} />;
      case "signup":
        return <CreateAccountForm setAction={setAction} setEmail={setEmail} />;
      case "login":
        return <LoginForm setAction={setAction} />;
      case "otp":
        return <OtpValidation setAction={setAction} />;
      case "passwordchange":
        return <ChangePassword setAction={setAction} />;
      case "register":
        return <Register email={emailforRegistration} setAction={setAction} />;
      default:
        return <LoginForm setAction={setAction} />;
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
