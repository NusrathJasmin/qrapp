import React, { useContext } from "react";
import { useState } from "react";
import Spinner from "../HelperComponents/spinner";
import { useForm } from "react-hook-form";
import { publicAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import AuthContext from "../../Context/AuthContext";
import "../../assets/css/Authentication/AuthForms.css";

const blockedDomains = [
  "gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "aol.com", "icloud.com",
];

const ForgotPasswordForm = ({ setAction }) => {
  const [waitingForAxios, setWaitingForAxios] = useState(false);
  const { setForgotEmail } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const validateEmail = (value) => {
    if (!value) return "Email is required";
    const domain = value.split("@")[1];
    if (domain && blockedDomains.includes(domain)) {
      return "Please use your company email";
    }
    return true;
  };

  const onSubmit = (data) => {
    setForgotEmail(data.email);
    setWaitingForAxios(true);
    publicAxios
      .post("users_api/send_forgot_password_otp", { email: data.email })
      .then((response) => {
        if (response.status === 200) {
          setAction("otp");
        } else {
          toast.error("Email does not exist");
        }
        setWaitingForAxios(false);
      })
      .catch(() => {
        setWaitingForAxios(false);
        toast.error("Email does not exist");
      });
  };

  return (
    <div className="auth-form-wrap">
      <div className="auth-form-header">
        <p className="auth-form-switch">
          Back to{" "}
          <button type="button" className="auth-form-link" onClick={() => setAction("login")}>
            Log in
          </button>
        </p>
        <h2 className="auth-form-title">Forgot password?</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <div className="auth-form-field">
          <label htmlFor="forgot-email">Email</label>
          <input
            id="forgot-email"
            type="email"
            autoComplete="email"
            className="auth-form-input-native"
            {...register("email", { validate: validateEmail })}
          />
          {errors.email && (
            <span className="auth-form-error">{errors.email.message}</span>
          )}
        </div>
        <button type="submit" className="auth-form-submit" disabled={waitingForAxios}>
          {waitingForAxios ? <Spinner /> : "Send reset code"}
        </button>
      </form>
      <button
        type="button"
        className="auth-form-link-text"
        onClick={() => setAction("login")}
      >
        Back to Log in
      </button>
    </div>
  );
};

export default ForgotPasswordForm;
