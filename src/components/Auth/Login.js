import React, { useContext, useEffect, useRef } from "react";
import { useState } from "react";
import Spinner from "../HelperComponents/spinner";
import { useForm } from "react-hook-form";
import { publicAxios } from "../../axiosInstance";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../Context/AuthContext";
import { updateToken } from "../../axiosInstance";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import "../../assets/css/Authentication/AuthForms.css";

const SEND_OTP_ENDPOINT = "users_api/send_login_otp";
const VERIFY_OTP_ENDPOINT = "users_api/login";

const OTP_LENGTH = 6;

const LoginForm = ({ setAction, showSignupSwitch = true }) => {
  const navigate = useNavigate();
  const { setUser, setUserData, setLoggedIn, userData } = useContext(AuthContext);
  const [waitingForAxios, setWaitingForAxios] = useState(false);
  const [otpRequested, setOtpRequested] = useState(false);
  const emailInputRef = useRef(null);
  const otpInputRef = useRef(null);

  const {
    register,
    handleSubmit,
    trigger,
    getValues,
    formState: { errors },
  } = useForm();

  const { ref: emailRef, ...emailRegister } = register("username", {
    required: "Email is required",
  });
  const { ref: otpRef, ...otpRegister } = register("otp", {
    validate: (value) => {
      if (!otpRequested) return true;
      if (!value) return "OTP is required";
      if (value.length !== OTP_LENGTH) return `OTP must be ${OTP_LENGTH} digits`;
      return true;
    },
  });

  useEffect(() => {
    if (userData !== null) {
      if (Object.keys(userData).length === 0) {
        return;
      }
      navigate("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userData]);

  const handleLoginSuccess = (response) => {
    const tenant = response.data?.tenants?.[0];
    Cookies.set("tenant", tenant);
    if (response.status >= 200 && response.status < 300) {
      setUser(response.data.user?.email);
      setUserData(response.data.user);
      setLoggedIn(true);
      const authToken =
        response.data?.token ??
        response.data?.access ??
        response.data?.access_token ??
        Cookies.get("token");
      if (authToken) {
        Cookies.set("token", authToken);
        updateToken(authToken, tenant);
      } else {
        updateToken(Cookies.get("token"), tenant);
      }
      navigate("/home");
    }
  };

  const handleSendOtp = async () => {
    const isEmailValid = await trigger("username");
    if (!isEmailValid) return;
    const email = getValues("username");
    setWaitingForAxios(true);
    try {
      await publicAxios.post(SEND_OTP_ENDPOINT, { email });
      setOtpRequested(true);
      toast.success("OTP sent to your email");
    } catch (error) {
      const errorMessage =
        error.response?.status === 403
          ? error?.response?.data?.detail
          : error?.response?.data?.error || "Unable to send OTP. Please try again.";
      toast.error(errorMessage);
    } finally {
      setWaitingForAxios(false);
    }
  };

  const onSubmit = async (data) => {
    if (!otpRequested) {
      await handleSendOtp();
      return;
    }
    const dataToBeSend = { otp: data.otp, email: data.username };
    setWaitingForAxios(true);
    try {
      const response = await publicAxios.post(VERIFY_OTP_ENDPOINT, dataToBeSend);
      handleLoginSuccess(response);
    } catch (error) {
      const errorMessage =
        error.response?.status === 403
          ? error?.response?.data?.detail
          : error?.response?.data?.error || "Invalid OTP or login failed.";
      toast.error(errorMessage);
    } finally {
      setWaitingForAxios(false);
    }
  };

  return (
    <div className="auth-form-wrap">
      <div className="auth-form-header">
        {/* {showSignupSwitch && (
          <p className="auth-form-switch">
            Not a member?{" "}
            <button type="button" className="auth-form-link" onClick={() => setAction("signup")}>
              Register now
            </button>
          </p>
        )} */}
        <h2 className="auth-form-title">Welcome to QRApp</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <div className="auth-form-field">
          <label htmlFor="login-email" onClick={() => emailInputRef.current?.focus()}>Email</label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            className="auth-form-input-native"
            tabIndex={0}
            ref={(el) => {
              emailInputRef.current = el;
              emailRef(el);
            }}
            {...emailRegister}
          />
          {errors.username && (
            <span className="auth-form-error">{errors.username.message}</span>
          )}
        </div>
        {otpRequested && (
          <div className="auth-form-field">
            <label htmlFor="login-otp" onClick={() => otpInputRef.current?.focus()}>
              OTP
            </label>
            <input
              id="login-otp"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={OTP_LENGTH}
              autoComplete="one-time-code"
              className="auth-form-input-native"
              tabIndex={0}
              ref={(el) => {
                otpInputRef.current = el;
                otpRef(el);
              }}
              {...otpRegister}
            />
            {errors.otp && (
              <span className="auth-form-error">{errors.otp.message}</span>
            )}
          </div>
        )}
        <button type="submit" className="auth-form-submit" disabled={waitingForAxios}>
          {waitingForAxios ? <Spinner /> : otpRequested ? "Verify OTP" : "Send OTP"}
        </button>
        {otpRequested && (
          <button
            type="button"
            className="auth-form-link-text"
            onClick={handleSendOtp}
            disabled={waitingForAxios}
          >
            Resend OTP
          </button>
        )}
      </form>
      {/* <button
        type="button"
        className="auth-form-link-text"
        onClick={() => setAction("forgotpassword")}
      >
        Forgot password?
      </button> */}
    </div>
  );
};

export default LoginForm;
