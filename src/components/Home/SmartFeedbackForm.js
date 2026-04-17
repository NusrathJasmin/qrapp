import React, { useContext, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";
import { QRContext } from "../../Context/QRContext";
import { buildPagesDestinationUrl } from "../../helpers/baseURL";
import { buildQrStylePayload } from "../../helpers/buildQrStylePayload";
import Spinner from "../HelperComponents/spinner";
import ModernButton from "../ui/ModernButton";

function createDefaultField() {
  return {
    label: "",
    type: "text",
    required: false,
    error_message: "",
  };
}

const FIELD_TYPE_OPTIONS = ["text", "email", "phone", "textarea", "number", "url"];

const initialFeedbackState = {
  enable_component: true,
  order: 1,
  header_image: "",
  title: "How was your experience?",
  description: "Your feedback helps us serve you better.",
  rating_question: "Please rate your level of satisfaction with our services.",
  max_rating: 5,
  rating_type: "stars",
  lowest_rating_label: "Very Unsatisfied",
  highest_rating_label: "Very Satisfied",
  dont_show_multiple_times: true,
  collect_low_rating_only: true,
  high_rating_threshold: 4,
  ty_heading: "Thank you for your valuable review!",
  ty_description: "We're glad you had a great experience. See you again soon!",
  ty_cta_text: "Leave a Google Review",
  ty_redirect_url: "",
  ty_auto_redirect_seconds: 5,
  form_header_image: "",
  form_title: "We'd love to hear more",
  form_description:
    "We're sorry our services didn't meet your expectations. Please share more details with us.",
  form_fields: [
    {
      label: "Your Name",
      type: "text",
      required: true,
      error_message: "Name is required",
    },
    {
      label: "Your Email",
      type: "email",
      required: true,
      error_message: "Please enter a valid email",
    },
    {
      label: "Tell us what went wrong",
      type: "textarea",
      required: true,
      error_message: "Please share your feedback",
    },
  ],
  terms_label: "I agree to the Terms and Privacy Policy",
  terms_url: "",
  privacy_url: "",
  support_email: "",
  form_button_label: "Submit Feedback",
  cm_heading: "Feedback Received!",
  cm_description: "Your feedback has been received successfully. We'll be in touch soon.",
  cm_cta_text: "Visit our website",
  cm_redirect_url: "",
  cm_auto_redirect_seconds: 3,
  invoke_api: false,
  api_url: "",
  invoke_sms: false,
  sms_number: "",
  email_on_submission: true,
  notification_email: "",
  show_card_background: true,
};

function normalizeNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function SmartFeedbackForm({ onPreviewChange }) {
  const { qrProps, updateQRProps, resetState } = useContext(QRContext);
  const [qrName, setQrName] = useState("");
  const [feedback, setFeedback] = useState(initialFeedbackState);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (typeof onPreviewChange === "function") {
      onPreviewChange(feedback);
    }
  }, [feedback, onPreviewChange]);

  const canSubmit = useMemo(() => {
    return (
      String(qrName || "").trim() &&
      String(feedback.title || "").trim() &&
      String(feedback.notification_email || "").trim()
    );
  }, [qrName, feedback.title, feedback.notification_email]);

  const updateField = (key, value) => {
    setFeedback((prev) => ({ ...prev, [key]: value }));
  };

  const updateFormField = (index, key, value) => {
    setFeedback((prev) => ({
      ...prev,
      form_fields: prev.form_fields.map((row, i) =>
        i === index ? { ...row, [key]: value } : row
      ),
    }));
  };

  const addFormField = () => {
    setFeedback((prev) => ({
      ...prev,
      form_fields: [...(prev.form_fields || []), createDefaultField()],
    }));
  };

  const removeFormField = (index) => {
    setFeedback((prev) => ({
      ...prev,
      form_fields: prev.form_fields.filter((_, i) => i !== index),
    }));
  };

  const buildFeedbackPayload = () => {
    const formFields = (feedback.form_fields || [])
      .map((row) => ({
        label: String(row?.label || "").trim(),
        type: String(row?.type || "text").trim() || "text",
        required: Boolean(row?.required),
        error_message: String(row?.error_message || "").trim(),
      }))
      .filter((row) => row.label);

    return {
      enable_component: Boolean(feedback.enable_component),
      order: normalizeNumber(feedback.order, 1),
      header_image: String(feedback.header_image || "").trim() || null,
      title: String(feedback.title || "").trim(),
      description: String(feedback.description || "").trim(),
      rating_question: String(feedback.rating_question || "").trim(),
      max_rating: normalizeNumber(feedback.max_rating, 5),
      rating_type: String(feedback.rating_type || "stars").trim(),
      lowest_rating_label: String(feedback.lowest_rating_label || "").trim(),
      highest_rating_label: String(feedback.highest_rating_label || "").trim(),
      dont_show_multiple_times: Boolean(feedback.dont_show_multiple_times),
      collect_low_rating_only: Boolean(feedback.collect_low_rating_only),
      high_rating_threshold: normalizeNumber(feedback.high_rating_threshold, 4),
      ty_heading: String(feedback.ty_heading || "").trim(),
      ty_description: String(feedback.ty_description || "").trim(),
      ty_cta_text: String(feedback.ty_cta_text || "").trim(),
      ty_redirect_url: String(feedback.ty_redirect_url || "").trim() || null,
      ty_auto_redirect_seconds: normalizeNumber(feedback.ty_auto_redirect_seconds, 5),
      form_header_image: String(feedback.form_header_image || "").trim() || null,
      form_title: String(feedback.form_title || "").trim(),
      form_description: String(feedback.form_description || "").trim(),
      form_fields: formFields,
      terms_label: String(feedback.terms_label || "").trim(),
      terms_url: String(feedback.terms_url || "").trim(),
      privacy_url: String(feedback.privacy_url || "").trim(),
      support_email: String(feedback.support_email || "").trim(),
      form_button_label: String(feedback.form_button_label || "").trim(),
      cm_heading: String(feedback.cm_heading || "").trim(),
      cm_description: String(feedback.cm_description || "").trim(),
      cm_cta_text: String(feedback.cm_cta_text || "").trim(),
      cm_redirect_url: String(feedback.cm_redirect_url || "").trim() || null,
      cm_auto_redirect_seconds: normalizeNumber(feedback.cm_auto_redirect_seconds, 3),
      invoke_api: Boolean(feedback.invoke_api),
      api_url: String(feedback.api_url || "").trim() || null,
      invoke_sms: Boolean(feedback.invoke_sms),
      sms_number: String(feedback.sms_number || "").trim() || null,
      email_on_submission: Boolean(feedback.email_on_submission),
      notification_email: String(feedback.notification_email || "").trim() || null,
      show_card_background: Boolean(feedback.show_card_background),
    };
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const name = String(qrName || "").trim();
    if (!name) {
      toast.error("Please enter a QR name.");
      return;
    }

    const smartFeedback = buildFeedbackPayload();
    if (!smartFeedback.title) {
      toast.error("Please add a feedback title.");
      return;
    }
    if (!smartFeedback.notification_email) {
      toast.error("Please enter a notification email.");
      return;
    }

    setSaving(true);
    try {
      const codeRes = await authAxios.get(
        "/api/qrcode_contact_app/generate_short_url_code"
      );
      const shortCode = String(codeRes?.data?.short_url_code || "").trim();
      if (!shortCode) {
        toast.error("Unable to generate short URL code.");
        return;
      }

      const payload = {
        page: "Feedback",
        name,
        qr_type: "Dynamic",
        short_url: buildPagesDestinationUrl(shortCode),
        short_url_code: shortCode,
        style: buildQrStylePayload(qrProps),
        smart_feedback: smartFeedback,
      };

      await authAxios.post("/api/qrcode_contact_app/qrcode_list_create", payload);
      toast.success("Smart Feedback QR saved.");
      resetState();
      setQrName("");
      setFeedback(initialFeedbackState);
      updateQRProps("data", "");
    } catch (error) {
      const msg =
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        "Error saving Smart Feedback QR.";
      toast.error(String(msg));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="h-full w-full min-w-0">
      <div className="p-4 md:p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
            <span className="text-violet-700 font-bold">SF</span>
          </div>
          <div>
            <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
              Smart Feedback QR
            </h2>
            <p className="text-xs md:text-sm text-slate-500 mt-0.5">
              Collect ratings and route low scores to a detailed feedback form.
            </p>
          </div>
        </div>

        <div className="w-full h-px bg-slate-200/80 mt-5" />

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div className="p-4 bg-violet-50/60 rounded-2xl border border-violet-200/60 space-y-3">
            <p className="text-sm font-semibold tracking-wider text-violet-700">GENERAL</p>
            <input
              type="text"
              value={qrName}
              onChange={(e) => setQrName(e.target.value)}
              placeholder="QR name"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-base focus:outline-none focus:ring-2 focus:ring-violet-300"
            />
            <input
              type="text"
              value={feedback.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Feedback page title"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-base focus:outline-none focus:ring-2 focus:ring-violet-300"
            />
            <textarea
              value={feedback.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Description"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-base focus:outline-none focus:ring-2 focus:ring-violet-300 min-h-20"
            />
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold tracking-wider text-violet-700">
                FEEDBACK FORM FIELDS
              </p>
              <button
                type="button"
                onClick={addFormField}
                className="text-sm font-semibold text-violet-700 hover:text-violet-900"
              >
                + Add field
              </button>
            </div>
            {feedback.form_fields.map((row, index) => (
              <div
                key={`feedback-field-${index}`}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-700">Field {index + 1}</p>
                  {feedback.form_fields.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removeFormField(index)}
                      className="text-sm font-semibold text-rose-600 hover:text-rose-700"
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
                <input
                  type="text"
                  value={row.label}
                  onChange={(e) => updateFormField(index, "label", e.target.value)}
                  placeholder="Label"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-base"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <select
                    value={row.type}
                    onChange={(e) => updateFormField(index, "type", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-base"
                  >
                    {FIELD_TYPE_OPTIONS.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(row.required)}
                      onChange={(e) =>
                        updateFormField(index, "required", e.target.checked)
                      }
                    />
                    Required
                  </label>
                </div>
                <input
                  type="text"
                  value={row.error_message}
                  onChange={(e) =>
                    updateFormField(index, "error_message", e.target.value)
                  }
                  placeholder="Error message"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-base"
                />
              </div>
            ))}
          </div>

          <div className="p-4 bg-white rounded-2xl border border-slate-200/80 space-y-3">
            <p className="text-sm font-semibold tracking-wider text-violet-700">
              FORM SETTINGS
            </p>
            <input
              type="text"
              value={feedback.form_title}
              onChange={(e) => updateField("form_title", e.target.value)}
              placeholder="Form title"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-base"
            />
            <textarea
              value={feedback.form_description}
              onChange={(e) => updateField("form_description", e.target.value)}
              placeholder="Form description"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-base min-h-20"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={feedback.form_button_label}
                onChange={(e) => updateField("form_button_label", e.target.value)}
                placeholder="Form button label"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-base"
              />
              <input
                type="email"
                value={feedback.notification_email}
                onChange={(e) => updateField("notification_email", e.target.value)}
                placeholder="Notification email"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-base"
              />
            </div>
            <p className="text-xs text-slate-500">
              Feedback submissions will be sent to this email address.
            </p>
          </div>

          <ModernButton
            type="submit"
            size="lg"
            variant="landingPrimary"
            fullWidth
            disabled={saving || !canSubmit}
          >
            {saving ? <Spinner /> : "Save Smart Feedback QR"}
          </ModernButton>
        </form>
      </div>
    </div>
  );
}

export default SmartFeedbackForm;
