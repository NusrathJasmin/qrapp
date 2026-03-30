import React, { useMemo, useState } from "react";
import useClickOutside from "../HelperComponents/useClickOutside";

/**
 * Custom select to avoid native <select> OS styling (blue hover, etc).
 * Options: [{ value: string, label: string, disabled?: boolean }]
 */
export default function SelectField({
  value,
  onChange,
  options = [],
  placeholder = "Select…",
  disabled = false,
  className = "",
  buttonClassName = "",
  menuClassName = "",
  optionClassName = "",
  maxMenuHeight = 260,
}) {
  const [open, setOpen] = useState(false);
  const domNode = useClickOutside(() => setOpen(false));

  const selected = useMemo(
    () => options.find((o) => String(o.value) === String(value)),
    [options, value]
  );

  const label = selected?.label ?? (value ? String(value) : "");

  return (
    <div ref={domNode} className={`relative w-full ${className}`}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => (disabled ? null : setOpen((v) => !v))}
        className={`w-full cursor-pointer rounded-xl border border-slate-300 bg-white px-3 py-2 pr-9 text-left text-xs text-slate-700 outline-none transition-shadow focus:ring-2 focus:ring-violet-400/40 disabled:cursor-not-allowed disabled:opacity-60 ${buttonClassName}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={`${label ? "text-slate-700" : "text-slate-400"}`}>
          {label || placeholder}
        </span>
        <span className="pointer-events-none absolute inset-y-0 right-2 flex items-center text-slate-400 text-xs">
          ▾
        </span>
      </button>

      {open ? (
        <div
          role="listbox"
          className={`absolute z-50 mt-2 w-full overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg ${menuClassName}`}
          style={{ maxHeight: maxMenuHeight }}
        >
          {options.map((opt) => {
            const isActive = String(opt.value) === String(value);
            const isDisabled = opt.disabled === true;
            return (
              <button
                key={`${opt.value}`}
                type="button"
                role="option"
                aria-selected={isActive}
                disabled={isDisabled}
                onClick={() => {
                  if (isDisabled) return;
                  onChange?.(opt.value);
                  setOpen(false);
                }}
                className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                  isActive
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-700 hover:bg-slate-50"
                } ${optionClassName}`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

