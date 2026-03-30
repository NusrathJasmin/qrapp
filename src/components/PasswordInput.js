import React, { forwardRef, useState } from "react";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";

/**
 * Password input with show/hide toggle. Forwards ref to the underlying input.
 * Use className to style the input; wrapper gets "relative", input gets "pr-10" by default.
 */
const PasswordInput = forwardRef(
  (
    {
      className,
      inputClassName = "",
      wrapperClassName = "",
      ...inputProps
    },
    ref
  ) => {
    const [visible, setVisible] = useState(false);
    const baseClass = className || inputClassName;
    const inputClass = `${baseClass} pr-10`.trim();
    return (
      <div className={`relative ${wrapperClassName}`.trim()}>
        <input
          ref={ref}
          type={visible ? "text" : "password"}
          className={inputClass}
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1.5 text-slate-500 hover:text-slate-700 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-violet-400/50 flex items-center justify-center"
          aria-label={visible ? "Hide password" : "Show password"}
          tabIndex={-1}
        >
          {visible ? (
            <VisibilityOff style={{ fontSize: 20 }} />
          ) : (
            <Visibility style={{ fontSize: 20 }} />
          )}
        </button>
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
