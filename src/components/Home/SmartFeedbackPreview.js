import React, { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { publicAxios } from "../../axiosInstance";
import Spinner from "../HelperComponents/spinner";

const fallbackFeedback = {
  title: "How was your experience?",
  description: "Your feedback helps us serve you better.",
  rating_question: "Please rate your level of satisfaction with our services.",
  max_rating: 5,
  lowest_rating_label: "Very Unsatisfied",
  highest_rating_label: "Very Satisfied",
  form_title: "We'd love to hear more",
  form_description:
    "We're sorry our services didn't meet your expectations. Please share more details with us.",
  form_fields: [
    { label: "Your Name", type: "text", required: true },
    { label: "Your Email", type: "email", required: true },
    { label: "Tell us what went wrong", type: "textarea", required: true },
  ],
  form_button_label: "Submit Feedback",
};

const PUBLIC_SMART_FEEDBACK_SUBMIT = "/api/qrcode_contact_app/public_smart_feedback_submit";

/** Maps configured field labels to keys inside `respones` (API spelling). */
function fieldLabelToResponseKey(label, index) {
  const raw = String(label || "").trim().toLowerCase();
  if (!raw) return `field_${index}`;
  if (raw.includes("email") || raw.includes("e-mail")) return "email";
  if (raw.includes("phone") || raw.includes("mobile") || raw.includes("tel")) return "phone";
  if (/\bname\b/.test(raw) && !raw.includes("company") && !raw.includes("business")) return "name";
  return raw.replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || `field_${index}`;
}

function SmartFeedbackPreview({ feedback, shortUrlCode }) {
  const f = {
    ...fallbackFeedback,
    ...(feedback || {}),
  };

  const maxRating = Math.max(3, Math.min(10, Number(f.max_rating) || 5));
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [textValues, setTextValues] = useState([]);

  const fields = Array.isArray(f.form_fields) && f.form_fields.length > 0
    ? f.form_fields
    : fallbackFeedback.form_fields;

  const isPublic = Boolean(String(shortUrlCode || "").trim());
  const visibleFields = isPublic ? fields : fields.slice(0, 3);
  const fieldsSignature = `${isPublic}|${visibleFields
    .map((row) => `${row?.label}|${row?.type}`)
    .join("~")}`;

  useEffect(() => {
    setTextValues((prev) =>
      visibleFields.map((_, i) => (i < prev.length ? prev[i] : ""))
    );
  }, [fieldsSignature]);

  const activeRating = hoverRating || selectedRating;
  const formButtonLabel = useMemo(
    () => String(f.form_button_label || "").trim() || fallbackFeedback.form_button_label,
    [f.form_button_label]
  );

  const setFieldValue = (index, value) => {
    setTextValues((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
    setIsSubmitted(false);
  };

  const buildResponesPayload = () => {
    const respones = { rating: selectedRating };
    visibleFields.forEach((row, index) => {
      const key = fieldLabelToResponseKey(row?.label, index);
      respones[key] = String(textValues[index] ?? "").trim();
    });
    return respones;
  };

  const validatePublicForm = () => {
    if (!selectedRating) {
      toast.error("Please choose a rating.");
      return false;
    }
    for (let i = 0; i < visibleFields.length; i += 1) {
      const row = visibleFields[i];
      if (!row?.required) continue;
      const v = String(textValues[i] ?? "").trim();
      if (!v) {
        toast.error(
          String(row.error_message || "").trim() ||
            `Please fill in: ${String(row?.label || "this field").trim()}`
        );
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!selectedRating) {
      return;
    }

    if (!isPublic) {
      setIsSubmitted(true);
      return;
    }

    if (!validatePublicForm()) return;

    setSubmitting(true);
    try {
      await publicAxios.post(PUBLIC_SMART_FEEDBACK_SUBMIT, {
        short_url_code: String(shortUrlCode).trim(),
        respones: buildResponesPayload(),
      });
      toast.success(
        String(f.cm_description || "").trim() ||
          "Your feedback has been received. Thank you!"
      );
      setIsSubmitted(true);
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.response?.data?.detail ||
        error?.response?.data?.error ||
        "Could not submit feedback. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Could not submit feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-200";

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200/70 shadow-xl overflow-hidden">
      <div className="p-4 md:p-5 bg-[#f7f5ff]">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 md:p-5 space-y-4">
          <div className="text-center">
            <h3 className="text-base font-semibold text-slate-900">
              {String(f.title || "").trim() || fallbackFeedback.title}
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              {String(f.description || "").trim() || fallbackFeedback.description}
            </p>
          </div>

          <div className="rounded-xl bg-violet-50/70 border border-violet-100 p-3">
            <p className="text-xs font-medium text-slate-800">
              {String(f.rating_question || "").trim() || fallbackFeedback.rating_question}
            </p>
            <div className="mt-2 flex items-center justify-center gap-1 text-amber-400">
              {Array.from({ length: maxRating }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`text-2xl leading-none transition-colors p-0.5 ${
                    i < activeRating ? "text-amber-400" : "text-slate-300"
                  }`}
                  onMouseEnter={() => setHoverRating(i + 1)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => {
                    setSelectedRating(i + 1);
                    setIsSubmitted(false);
                  }}
                  disabled={isSubmitted && isPublic}
                  aria-label={`Rate ${i + 1} out of ${maxRating}`}
                >
                  ★
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
              <span>{String(f.lowest_rating_label || "").trim() || fallbackFeedback.lowest_rating_label}</span>
              <span>{String(f.highest_rating_label || "").trim() || fallbackFeedback.highest_rating_label}</span>
            </div>
            <p className="mt-2 text-[11px] text-center text-slate-500">
              {selectedRating
                ? `Selected: ${selectedRating}/${maxRating}`
                : "Tap a star to rate"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-3 space-y-2.5">
            <p className="text-xs font-semibold text-slate-800">
              {String(f.form_title || "").trim() || fallbackFeedback.form_title}
            </p>
            <p className="text-[11px] text-slate-600">
              {String(f.form_description || "").trim() || fallbackFeedback.form_description}
            </p>

            {visibleFields.map((row, index) => (
              <div key={`preview-field-${fieldsSignature}-${index}`} className="space-y-1">
                <label className="block text-[11px] font-medium text-slate-700" htmlFor={`sf-field-${index}`}>
                  {String(row?.label || "").trim() || `Field ${index + 1}`}
                  {row?.required ? <span className="text-rose-500"> *</span> : null}
                </label>
                {isPublic ? (
                  String(row?.type || "").trim() === "textarea" ? (
                    <textarea
                      id={`sf-field-${index}`}
                      className={`${inputClass} min-h-[4rem] resize-y`}
                      value={textValues[index] ?? ""}
                      onChange={(e) => setFieldValue(index, e.target.value)}
                      disabled={isSubmitted}
                      rows={3}
                    />
                  ) : (
                    <input
                      id={`sf-field-${index}`}
                      type={(() => {
                        const t = String(row?.type || "text").trim().toLowerCase();
                        if (t === "number") return "number";
                        if (t === "email") return "email";
                        if (t === "url") return "url";
                        if (t === "phone") return "tel";
                        return "text";
                      })()}
                      className={inputClass}
                      value={textValues[index] ?? ""}
                      onChange={(e) => setFieldValue(index, e.target.value)}
                      disabled={isSubmitted}
                      autoComplete="off"
                    />
                  )
                ) : String(row?.type || "").trim() === "textarea" ? (
                  <div className="h-16 rounded-lg border border-slate-200 bg-slate-50" />
                ) : (
                  <div className="h-9 rounded-lg border border-slate-200 bg-slate-50" />
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={(!selectedRating || submitting) || (isPublic && isSubmitted)}
              className="w-full mt-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
            >
              {submitting ? <Spinner /> : formButtonLabel}
            </button>
            {isSubmitted ? (
              <p className="text-[11px] text-emerald-600 text-center">
                {isPublic
                  ? String(f.cm_heading || "").trim() || "Thanks! Your feedback was submitted."
                  : "Thanks! Your feedback was submitted."}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SmartFeedbackPreview;
