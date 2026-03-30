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
import PasswordInput from "../PasswordInput";
import "../../assets/css/Authentication/AuthForms.css";

const LoginForm = ({ setAction }) => {
  const navigate = useNavigate();
  const { setUser, setUserData, setLoggedIn, userData } = useContext(AuthContext);
  const [waitingForAxios, setWaitingForAxios] = useState(false);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { ref: emailRef, ...emailRegister } = register("username", { required: "Email is required" });
  const { ref: passwordRef, ...passwordRegister } = register("password", { required: "Password is required" });

  useEffect(() => {
    if (userData !== null) {
      if (Object.keys(userData).length === 0) {
        return;
      }
      navigate("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userData]);

  const onSubmit = (data) => {
    const dataToBeSend = { password: data.password, email: data.username };
    setWaitingForAxios(true);
    publicAxios
      .post("users_api/login", dataToBeSend)
      .then((response) => {
        const tenant = response.data?.tenants?.[0];
        Cookies.set("tenant", tenant);
        if (response.statusText === "OK") {
          setUser(response.data.user.email);
          setUserData(response.data.user);
          setLoggedIn(true);
          setWaitingForAxios(false);
          // When publicAxios has withCredentials: false, the browser may not store
          // Set-Cookie from login response. Use token from response body when present.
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
      })
      .catch((error) => {
        setWaitingForAxios(false);
        const errorMessage =
          error.response?.status === 403
            ? error?.response?.data?.detail
            : "Error occurred, please check your connection and try again!";
        toast.error(errorMessage);
      });
  };

  return (
    <div className="auth-form-wrap">
      <div className="auth-form-header">
        <p className="auth-form-switch">
          Not a member?{" "}
          <button type="button" className="auth-form-link" onClick={() => setAction("signup")}>
            Register now
          </button>
        </p>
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
        <div className="auth-form-field">
          <label htmlFor="login-password" onClick={() => passwordInputRef.current?.focus()}>Password</label>
          <PasswordInput
            id="login-password"
            autoComplete="current-password"
            className="auth-form-input-native"
            tabIndex={0}
            ref={(el) => {
              passwordInputRef.current = el;
              passwordRef(el);
            }}
            {...passwordRegister}
          />
          {errors.password && (
            <span className="auth-form-error">{errors.password.message}</span>
          )}
        </div>
        <button type="submit" className="auth-form-submit" disabled={waitingForAxios}>
          {waitingForAxios ? <Spinner /> : "Log in"}
        </button>
      </form>
      <button
        type="button"
        className="auth-form-link-text"
        onClick={() => setAction("forgotpassword")}
      >
        Forgot password?
      </button>
    </div>
  );
};

export default LoginForm;
