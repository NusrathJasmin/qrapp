import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Spinner from "../HelperComponents/spinner";
import { publicAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import "../../assets/css/Authentication/AuthForms.css";

const blockedDomains = [
  "gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "aol.com", "icloud.com",
];

const CreateAccountForm = ({ setAction, setEmail, showLoginSwitch = true }) => {
  const [waitingForAxios, setWaitingForAxios] = useState(false);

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
    setWaitingForAxios(true);
    publicAxios
      .post("/public_api/check_email_domain", data)
      .then(() => {
        setWaitingForAxios(false);
        setEmail(data.email);
        setAction("register");
      })
      .catch((error) => {
        setWaitingForAxios(false);
        toast.error(error?.message || "Something went wrong");
      });
  };

  return (
    <div className="auth-form-wrap">
      <div className="auth-form-header">
        {showLoginSwitch && (
          <p className="auth-form-switch">
            Already a member?{" "}
            <button type="button" className="auth-form-link" onClick={() => setAction("login")}>
              Log in
            </button>
          </p>
        )}
        <h2 className="auth-form-title">Welcome to QRApp</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <div className="auth-form-field">
          <label htmlFor="signup-email">Email</label>
          <input
            id="signup-email"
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
          {waitingForAxios ? <Spinner /> : "Continue"}
        </button>
      </form>
    </div>
  );
};

export default CreateAccountForm;
