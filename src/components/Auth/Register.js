import React from "react";
import { useState } from "react";
import Spinner from "../HelperComponents/spinner";
import { useForm } from "react-hook-form";
import { publicAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import {
  buildTenantUrl,
  extractSubdomainFromSignupResponse,
} from "../../helpers/hostMode";
import "../../assets/css/Authentication/AuthForms.css";

const Register = ({ email, setAction, showLoginSwitch = true }) => {
  const [waitingForAxios, setWaitingForAxios] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: email || "" } });

  const onSubmit = (data) => {
    setWaitingForAxios(true);
    publicAxios
      .post("/public_api/register", data)
      .then((response) => {
        setWaitingForAxios(false);
        toast.success("You're ready to go!");
        const subdomain = extractSubdomainFromSignupResponse(response, data.email);
        const redirectUrl = buildTenantUrl(subdomain);
        if (redirectUrl) {
          window.location.assign(redirectUrl);
          return;
        }
        setAction("login");
      })
      .catch((error) => {
        setWaitingForAxios(false);
        const msg = error.response?.status === 403
          ? error.response?.data?.detail
          : "Something went wrong. Please try again.";
        toast.error(msg);
      });
  };

  const fields = [
    { id: "reg-email", name: "email", label: "Email", type: "email", required: true },
    { id: "reg-first", name: "first_name", label: "First name", type: "text", required: true },
    { id: "reg-last", name: "last_name", label: "Last name", type: "text", required: true },
    { id: "reg-org", name: "organization", label: "Organization", type: "text", required: true },
    { id: "reg-address", name: "address", label: "Address", type: "text", required: true },
    { id: "reg-country", name: "country", label: "Country", type: "text", required: true },
    { id: "reg-industry", name: "industry", label: "Industry", type: "text", required: true },
    // {
    //   id: "reg-password",
    //   name: "password",
    //   label: "Password",
    //   type: "password",
    //   required: true,
    //   rules: { required: "Password is required", minLength: { value: 6, message: "At least 6 characters" } },
    // },
  ];

  return (
    <div className="auth-form-wrap auth-form-wrap--register">
      <div className="auth-form-header">
        {showLoginSwitch && (
          <p className="auth-form-switch">
            Already have an account?{" "}
            <button type="button" className="auth-form-link" onClick={() => setAction("login")}>
              Log in
            </button>
          </p>
        )}
        <h2 className="auth-form-title">Company details</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form " noValidate>
        {fields.map((f) => (
          <div key={f.name} className="auth-form-field">
            <label htmlFor={f.id}>{f.label}</label>
            <input
              id={f.id}
              type={f.type}
              className="auth-form-input-native"
              readOnly={f.readOnly}
              defaultValue={f.name === "email" ? email : undefined}
              {...register(f.name, f.rules || (f.required ? { required: `${f.label} is required` } : {}))}
            />
            {errors[f.name] && (
              <span className="auth-form-error">{errors[f.name].message}</span>
            )}
          </div>
        ))}
        <div className="auth-form-field auth-form-field--checkbox">
          <label className="auth-form-checkbox-label">
            <input
              type="checkbox"
              className="auth-form-checkbox"
              {...register("acceptance_to_tc", { required: "You must accept the terms" })}
            />
            <span>I accept the Terms and Conditions</span>
          </label>
          {errors.acceptance_to_tc && (
            <span className="auth-form-error">{errors.acceptance_to_tc.message}</span>
          )}
        </div>
        <button type="submit" className="auth-form-submit" disabled={waitingForAxios}>
          {waitingForAxios ? <Spinner /> : "Sign up"}
        </button>
      </form>
    </div>
  );
};

export default Register;
