import React, { useContext, useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { publicAxios } from "../axiosInstance";
import { toast } from "react-toastify";
import AuthContext from "../Context/AuthContext";
import Spinner from "../components/HelperComponents/spinner";
import PasswordInput from "../components/PasswordInput";
import "../assets/css/Authentication/AuthForms.css";

function ActivateAccount() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { loggedIn, setLogOut } = useContext(AuthContext);
  const token = searchParams.get("token");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (loggedIn) {
      setLogOut({ redirect: false });
    }
  }, []);

  useEffect(() => {
    if (!token) {
      setError("Invalid or missing activation link.");
      setLoading(false);
      return;
    }
    publicAxios
      .get(`/users_api/registration_key/${token}`)
      .then((res) => {
        const data = res.data || {};
        const fullName = [data.first_name, data.last_name].filter(Boolean).join(" ").trim();
        const displayName =
          (data.name ?? data.first_name ?? (fullName || null) ?? data.email) || "there";
        setName(displayName);
        setError(null);
      })
      .catch((err) => {
        const msg =
          err.response?.data?.detail ??
          err.response?.data?.message ??
          err.response?.data?.error ??
          (Array.isArray(err.response?.data?.errors)
            ? err.response.data.errors.map((e) => e.message || e).join(", ")
            : null) ??
          "This activation link is invalid or has expired.";
        setError(msg);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [token]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const password = watch("password");

  const onSubmit = (data) => {
    setSubmitting(true);
    publicAxios
      .post("/users_api/activate_user", {
        token,
        password: data.password,
      })
      .then(() => {
        toast.success("Password set successfully. Please log in.");
        navigate("/");
      })
      .catch((err) => {
        const msg =
          err.response?.data?.detail ??
          err.response?.data?.message ??
          err.message ??
          "Failed to set password.";
        toast.error(msg);
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const pageWrap = "min-h-screen w-full flex flex-col items-center justify-center bg-[#f3f2fb] px-4 md:px-6 py-8";
  const card =
    "w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200/70 overflow-hidden";

  const inputClass =
    "h-10 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 bg-slate-50/70 w-full";
  const inputErrorClass = "border-red-400 focus:ring-red-500/60 focus:border-red-500";

  if (loading) {
    return (
      <div className={pageWrap}>
        <div className={card + " p-6 md:p-8"}>
          <div className="flex flex-col items-center justify-center gap-3">
            <Spinner />
            <p className="text-xs text-slate-500">Loading…</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !token) {
    return (
      <div className={pageWrap}>
        <div className={card + " p-6 md:p-8"}>
          <h2 className="text-base font-semibold text-red-600 text-center mb-1.5">
            Activation link invalid
          </h2>
          <p className="text-xs text-slate-500 text-center mb-5">
            {error || "Missing token."}
          </p>
          <button
            type="button"
            className="h-9 w-full rounded-xl bg-violet-600 text-white text-sm font-semibold shadow-md hover:bg-violet-700 disabled:opacity-50"
            onClick={() => navigate("/")}
          >
            Go to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={pageWrap}>
      <div className={card + " max-w-md"}>
        <div className="px-6 pt-6 pb-4">
          <h2 className="text-base font-semibold text-slate-900 tracking-tight">
            Welcome, {name}!
          </h2>
          <p className="text-[11px] text-slate-500 mt-1">
            Set your password to activate your account.
          </p>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="px-6 pb-6 flex flex-col gap-5"
          noValidate
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="activate-password" className="text-[11px] font-medium text-slate-600">
              Password
            </label>
            <PasswordInput
              id="activate-password"
              autoComplete="new-password"
              placeholder="Enter password"
              className={`${inputClass} ${errors.password ? inputErrorClass : ""}`}
              {...register("password", {
                required: "Password is required",
                minLength: { value: 6, message: "At least 6 characters" },
              })}
            />
            {errors.password && (
              <span className="text-[11px] text-red-500">{errors.password.message}</span>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="activate-confirm" className="text-[11px] font-medium text-slate-600">
              Confirm password
            </label>
            <PasswordInput
              id="activate-confirm"
              autoComplete="new-password"
              placeholder="Confirm password"
              className={`${inputClass} ${errors.confirmPassword ? inputErrorClass : ""}`}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) => value === password || "Passwords do not match",
              })}
            />
            {errors.confirmPassword && (
              <span className="text-[11px] text-red-500">{errors.confirmPassword.message}</span>
            )}
          </div>
          <button
            type="submit"
            className="h-9 w-full rounded-xl bg-violet-600 text-white text-sm font-semibold shadow-md hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-h-[36px] mt-1"
            disabled={submitting}
          >
            {submitting ? <Spinner /> : "Set password"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ActivateAccount;
