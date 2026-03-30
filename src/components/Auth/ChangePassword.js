import React, { useContext } from "react";
import { useState } from "react";
import Spinner from "../HelperComponents/spinner";
import { useForm } from "react-hook-form";
import { publicAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import AuthContext from "../../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import PasswordInput from "../PasswordInput";
import "../../assets/css/Authentication/AuthForms.css";

const ChangePassword = ({ setAction }) => {
  const [waitingForAxios, setWaitingForAxios] = useState(false);
  const { forgotEmail, setForgotEmail } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const newPassword = watch("new_password");

  const onSubmit = (data) => {
    setForgotEmail?.();
    setWaitingForAxios(true);
    publicAxios
      .post("users_api/update_new_password", {
        email: forgotEmail,
        password: data.new_password,
      })
      .then(() => {
        toast.success("Password updated");
        setAction("login");
      })
      .catch((error) => {
        if (error.response?.status === 404) {
          toast.error(error.response?.data?.message || "Error");
          navigate("/");
        } else {
          toast.error(error.response?.data?.message || "Something went wrong");
          navigate("/");
        }
      })
      .finally(() => {
        setWaitingForAxios(false);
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
        <h2 className="auth-form-title">Reset password</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <div className="auth-form-field">
          <label htmlFor="change-new-password">New password</label>
          <PasswordInput
            id="change-new-password"
            autoComplete="new-password"
            className="auth-form-input-native"
            {...register("new_password", {
              required: "Password is required",
              minLength: { value: 6, message: "At least 6 characters" },
            })}
          />
          {errors.new_password && (
            <span className="auth-form-error">{errors.new_password.message}</span>
          )}
        </div>
        <div className="auth-form-field">
          <label htmlFor="change-confirm-password">Confirm password</label>
          <PasswordInput
            id="change-confirm-password"
            autoComplete="new-password"
            className="auth-form-input-native"
            {...register("confirm_password", {
              required: "Please confirm your password",
              validate: (value) => value === newPassword || "Passwords do not match",
            })}
          />
          {errors.confirm_password && (
            <span className="auth-form-error">{errors.confirm_password.message}</span>
          )}
        </div>
        <button type="submit" className="auth-form-submit" disabled={waitingForAxios}>
          {waitingForAxios ? <Spinner /> : "Save password"}
        </button>
      </form>
      <button type="button" className="auth-form-link-text" onClick={() => setAction("login")}>
        Back to Log in
      </button>
    </div>
  );
};

export default ChangePassword;
