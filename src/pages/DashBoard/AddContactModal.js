import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";

const defaultValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function AddContactModal({ open, onClose, onSuccess }) {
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
      name: data.name.trim(),
      email: data.email.trim(),
      phone: (data.phone || "").trim(),
      enquiry: (data.message || "").trim(),
    };

    return authAxios
      .post("/api/qrcode_contact_app/contact_enquiry_manual", payload)
      .then(() => {
        toast.success("Contact added successfully.");
        reset(defaultValues);
        onSuccess?.();
        onClose?.();
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to add contact.";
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
    "h-10 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 bg-slate-50/70";
  const textareaClass =
    "min-h-[100px] py-2.5 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 bg-slate-50/70 resize-y transition-[box-shadow,border-color] placeholder:text-slate-400";
  const inputErrorClass = "border-red-400 focus:ring-red-500/60 focus:border-red-500";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-contact-modal-title"
    >
      <div
        className="bg-white rounded-2xl shadow-xl border border-slate-200/70 w-full max-w-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-8 pt-8 pb-6">
          <h3
            id="add-contact-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            Add contact
          </h3>
          <p className="text-xs text-slate-500 mt-1.5">
            Add a contact to your enquiry list. Name and email are required.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="px-8 pb-8 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-600">Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className={`${inputClass} ${errors.name ? inputErrorClass : ""}`}
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">Email</label>
            <input
              type="email"
              placeholder="john@example.com"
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
              <p className="text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-slate-600">
              Phone <span className="text-slate-400">(optional)</span>
            </label>
            <input
              type="tel"
              placeholder="+1 234 567 8900"
              className={inputClass}
              {...register("phone")}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-600">
              Enquiry <span className="text-slate-400">(optional)</span>
            </label>
            <textarea
              placeholder="e.g. I would like to know more about your services."
              rows={4}
              className={textareaClass}
              {...register("message")}
            />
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
              {isSubmitting ? "Adding…" : "Add contact"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddContactModal;
