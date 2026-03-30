import React, { useState } from "react";
import PasswordInput from "../../../components/PasswordInput";

function Password({ data, handleSubmitOtp, passcodeIncorrect }) {
  const [code, setCode] = useState("");

  const title = data?.passcode_prompt_title || "Password";
  const description =
    data?.passcode_prompt_desc || "Enter password to continue";
  const inputLabel = data?.passcode_prompt_input_label;
  const submitLabel = data?.passcode_prompt_btn_label || "Submit";

  return (
    <div
      className="qr-result-passcode min-h-screen w-full flex items-center justify-center px-4 py-10 md:py-14"
      style={{ backgroundColor: "#2b2f4a" }}
    >
      <div className="w-full max-w-[440px]">
        <div className="rounded-[24px] border border-white/10 bg-white/95 backdrop-blur-sm shadow-2xl p-8 md:p-10">
          <div className="flex items-start gap-3 mb-6">
            <div className="h-11 w-11 rounded-2xl bg-violet-500/15 border border-violet-200 flex items-center justify-center shrink-0">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgb(109 40 217)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-violet-700"
                aria-hidden
              >
                <rect x="5" y="11" width="14" height="10" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            </div>
            <div className="min-w-0 pt-0.5">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-violet-700 uppercase">
                Secured Content
              </p>
              <h1 className="text-lg md:text-xl font-semibold text-slate-900 tracking-tight mt-1">
                {title}
              </h1>
            </div>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            {description}
          </p>

          <div className="space-y-2">
            {inputLabel ? (
              <label
                htmlFor="result-passcode-input"
                className="block text-xs font-medium text-slate-700"
              >
                {inputLabel}
              </label>
            ) : null}
            <PasswordInput
              id="result-passcode-input"
              autoComplete="current-password"
              className="w-full px-3.5 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-400/40 focus:border-violet-400 transition"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter password"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmitOtp(code);
              }}
            />
          </div>

          {passcodeIncorrect?.status ? (
            <p
              className="mt-3 text-sm text-red-600 font-medium"
              role="alert"
            >
              {passcodeIncorrect.message ||
                "Something went wrong. Please try again."}
            </p>
          ) : null}

          <button
            type="button"
            className="mt-6 w-full rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold py-3 px-4 shadow-md shadow-violet-600/25 transition colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            onClick={() => handleSubmitOtp(code)}
          >
            {submitLabel}
          </button>
        </div>

        <p className="text-center text-[11px] text-white/45 mt-6 max-w-xs mx-auto leading-relaxed">
          This page is protected. Your password is only used to unlock this
          content.
        </p>
      </div>
    </div>
  );
}

export default Password;
