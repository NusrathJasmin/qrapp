import React, { useContext, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { publicAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import AuthContext from "../../Context/AuthContext";
import Spinner from "../HelperComponents/spinner";
import "../../assets/css/Authentication/AuthForms.css";

const OTP_LENGTH = 6;

function OtpValidation({ setAction }) {
  const [waitingForAxios, setWaitingForAxios] = useState(false);
  const { forgotEmail } = useContext(AuthContext);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const enteredOtp = Object.keys(data)
      .sort()
      .map((k) => data[k])
      .join("");
    if (enteredOtp.length !== OTP_LENGTH) return;
    setWaitingForAxios(true);
    publicAxios
      .post("users_api/validate_forgot_password_otp", {
        otp: enteredOtp,
        email: forgotEmail,
      })
      .then(() => {
        setAction("passwordchange");
      })
      .catch((error) => {
        toast.error(error.response?.data?.error || "Invalid OTP");
      })
      .finally(() => {
        setWaitingForAxios(false);
      });
  };

  return (
    <div className="auth-form-wrap">
      <div className="auth-form-header">
        <h2 className="auth-form-title">Verify your email</h2>
        <p className="auth-form-switch" style={{ marginTop: 8 }}>
          Enter the 6-digit code sent to your email
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form" noValidate>
        <div className="auth-form-field" style={{ alignItems: "center" }}>
          <div className="auth-otp-inputs">
            {Array.from({ length: OTP_LENGTH }, (_, i) => (
              <Controller
                key={i}
                name={`otp${i}`}
                control={control}
                defaultValue=""
                rules={{
                  required: "Required",
                  minLength: { value: 1, message: "" },
                  maxLength: { value: 1, message: "" },
                }}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    maxLength={1}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    className="auth-form-otp-digit"
                    id={`otp${i}`}
                    onChange={(e) => {
                      field.onChange(e);
                      if (e.target.value && i < OTP_LENGTH - 1) {
                        document.getElementById(`otp${i + 1}`)?.focus();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !field.value && i > 0) {
                        document.getElementById(`otp${i - 1}`)?.focus();
                      }
                    }}
                  />
                )}
              />
            ))}
          </div>
          {(errors.otp0 || errors.otp1) && (
            <span className="auth-form-error">Enter all digits</span>
          )}
        </div>
        <button type="submit" className="auth-form-submit" disabled={waitingForAxios}>
          {waitingForAxios ? <Spinner /> : "Verify OTP"}
        </button>
      </form>
      <button type="button" className="auth-form-link-text" onClick={() => setAction("login")}>
        Back to Log in
      </button>
    </div>
  );
}

export default OtpValidation;
