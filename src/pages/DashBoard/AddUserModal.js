import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";

const defaultValues = {
  firstName: "",
  lastName: "",
  email: "",
};

function AddUserModal({ open, onClose, onSuccess }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
  });

  const handleClose = () => {
    if (!isSubmitting) {
      reset(defaultValues);
      onClose?.();
    }
  };

  const onSubmit = (data) => {
    const payload = {
      email: data.email.trim(),
      first_name: data.firstName.trim(),
      last_name: (data.lastName || "").trim(),
      user_type: "User",
    };

    return authAxios
      .post("/api/users_api/invite", payload)
      .then(() => {
        toast.success("User invited successfully.");
        reset(defaultValues);
        onSuccess?.();
        onClose?.();
      })
      .catch((err) => {
        const responseData = err.response?.data;
        const status = err.response?.status;

        let message =
          responseData?.detail ||
          responseData?.message ||
          err.message ||
          "Failed to invite user.";

        if (status === 400 && responseData && typeof responseData === "object") {
          const fieldMessages = Object.values(responseData).flatMap((value) => {
            if (Array.isArray(value)) return value;
            if (typeof value === "string") return [value];
            return [];
          });

          if (fieldMessages.length > 0) {
            message = fieldMessages[0];
          }
        }

        toast.error(message);
      });
  };

  useEffect(() => {
    if (!open) return;
    const onEscape = (e) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [open, isSubmitting]);

  if (!open) return null;

  const inputClass =
    "h-12 rounded-xl border border-slate-200 px-4 text-base outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 bg-slate-50/70";
  const inputErrorClass = "border-red-400 focus:ring-red-500/60 focus:border-red-500";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-user-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-xl border border-slate-200/70 w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-8 pt-8 pb-6">
          <h3
            id="add-user-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            Add user
          </h3>
          <p className="text-xs text-slate-500 mt-1.5">
            Invite a teammate. First name and email are required.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="px-8 pb-8 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              First name
            </label>
            <input
              type="text"
              placeholder="Jane"
              className={`${inputClass} ${errors.firstName ? inputErrorClass : ""}`}
              {...register("firstName", { required: "First name is required" })}
            />
            {errors.firstName && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Last name <span className="text-slate-400">(optional)</span>
            </label>
            <input
              type="text"
              placeholder="Doe"
              className={inputClass}
              {...register("lastName")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Email
            </label>
            <input
              type="email"
              placeholder="jane@example.com"
              className={`${inputClass} ${errors.email ? inputErrorClass : ""}`}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <p className="text-xs text-red-500 mt-0.5">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="flex gap-3 justify-end pt-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="h-9 px-5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-9 px-5 rounded-xl bg-violet-600 text-white text-sm font-semibold shadow-md hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Adding…" : "Add user"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUserModal;
