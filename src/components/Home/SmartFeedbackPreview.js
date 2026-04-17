import React, { useMemo, useState } from "react";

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

function SmartFeedbackPreview({ feedback }) {
  const f = {
    ...fallbackFeedback,
    ...(feedback || {}),
  };

  const maxRating = Math.max(3, Math.min(10, Number(f.max_rating) || 5));
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fields = Array.isArray(f.form_fields) && f.form_fields.length > 0
    ? f.form_fields
    : fallbackFeedback.form_fields;
  const activeRating = hoverRating || selectedRating;
  const formButtonLabel = useMemo(
    () => String(f.form_button_label || "").trim() || fallbackFeedback.form_button_label,
    [f.form_button_label]
  );

  const handleSubmit = () => {
    if (!selectedRating) {
      return;
    }
    setIsSubmitted(true);
  };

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

            {fields.slice(0, 3).map((row, index) => (
              <div key={`preview-field-${index}`} className="space-y-1">
                <p className="text-[11px] font-medium text-slate-700">
                  {String(row?.label || "").trim() || `Field ${index + 1}`}
                  {row?.required ? <span className="text-rose-500"> *</span> : null}
                </p>
                {String(row?.type || "").trim() === "textarea" ? (
                  <div className="h-16 rounded-lg border border-slate-200 bg-slate-50" />
                ) : (
                  <div className="h-9 rounded-lg border border-slate-200 bg-slate-50" />
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={handleSubmit}
              disabled={!selectedRating}
              className="w-full mt-1 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white"
            >
              {formButtonLabel}
            </button>
            {isSubmitted ? (
              <p className="text-[11px] text-emerald-600 text-center">
                Thanks! Your feedback was submitted.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SmartFeedbackPreview;
