import React, { useContext, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { authAxios } from "../../axiosInstance";
import { QRContext } from "../../Context/QRContext";
import { buildPagesDestinationUrl } from "../../helpers/baseURL";
import { buildQrStylePayload } from "../../helpers/buildQrStylePayload";
import Spinner from "../HelperComponents/spinner";
import ModernButton from "../ui/ModernButton";

const DAY_OPTIONS = [
  { value: "", label: "Any day" },
  { value: "monday", label: "Monday" },
  { value: "tuesday", label: "Tuesday" },
  { value: "wednesday", label: "Wednesday" },
  { value: "thursday", label: "Thursday" },
  { value: "friday", label: "Friday" },
  { value: "saturday", label: "Saturday" },
  { value: "sunday", label: "Sunday" },
];

const DEVICE_OPTIONS = [
  { value: "", label: "Any device" },
  { value: "android", label: "Android" },
  { value: "ios", label: "iOS" },
  { value: "desktop", label: "Desktop" },
];

function normalizeTimeValue(value) {
  const raw = String(value || "").trim();
  if (!raw) return null;
  if (/^\d{2}:\d{2}$/.test(raw)) return `${raw}:00`;
  if (/^\d{2}:\d{2}:\d{2}$/.test(raw)) return raw;
  return null;
}

function createRule(order = 1) {
  return {
    order,
    destination_type: "url",
    destination_url: "",
    device: "",
    day: "",
    time_from: "",
    time_to: "",
  };
}

function SmartQrForm() {
  const { qrProps, updateQRProps, resetState } = useContext(QRContext);
  const [fallbackUrl, setFallbackUrl] = useState("");
  const [qrName, setQrName] = useState("");
  const [rules, setRules] = useState([createRule(1)]);
  const [saving, setSaving] = useState(false);

  const canSubmit = useMemo(
    () =>
      String(qrName || "").trim() &&
      String(fallbackUrl || "").trim() &&
      rules.some((rule) => String(rule.destination_url || "").trim()),
    [qrName, fallbackUrl, rules]
  );

  const handleFallbackChange = (value) => {
    setFallbackUrl(value);
    updateQRProps("data", value);
  };

  const updateRule = (index, key, value) => {
    setRules((prev) =>
      prev.map((rule, i) => (i === index ? { ...rule, [key]: value } : rule))
    );
  };

  const addRule = () => {
    setRules((prev) => [...prev, createRule(prev.length + 1)]);
  };

  const removeRule = (index) => {
    setRules((prev) =>
      prev
        .filter((_, i) => i !== index)
        .map((rule, i) => ({ ...rule, order: i + 1 }))
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const fallback = String(fallbackUrl || "").trim();
    const name = String(qrName || "").trim();
    if (!fallback) {
      toast.error("Please enter a fallback URL.");
      return;
    }
    if (!name) {
      toast.error("Please enter a QR name.");
      return;
    }

    const normalizedRules = rules
      .map((rule, index) => {
        const destinationUrl = String(rule.destination_url || "").trim();
        if (!destinationUrl) return null;
        const from = normalizeTimeValue(rule.time_from);
        const to = normalizeTimeValue(rule.time_to);
        if ((rule.time_from && !from) || (rule.time_to && !to)) return "__invalid_time__";
        return {
          order: index + 1,
          destination_type: "url",
          destination_url: destinationUrl,
          device: String(rule.device || "").trim() || null,
          day: String(rule.day || "").trim() || null,
          time_from: from,
          time_to: to,
        };
      })
      .filter(Boolean);

    if (normalizedRules.includes("__invalid_time__")) {
      toast.error("Use valid time values for rule windows.");
      return;
    }
    if (normalizedRules.length === 0) {
      toast.error("Add at least one rule with a destination URL.");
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
        page: "Smart QR",
        name,
        qr_type: "Dynamic",
        short_url: buildPagesDestinationUrl(shortCode),
        short_url_code: shortCode,
        style: buildQrStylePayload(qrProps),
        smart_qr: {
          fallback_url: fallback,
          rules: normalizedRules,
        },
      };

      await authAxios.post("/api/qrcode_contact_app/qrcode_list_create", payload);
      toast.success("Smart QR saved.");
      resetState();
      setFallbackUrl("");
      setQrName("");
      setRules([createRule(1)]);
      updateQRProps("data", "");
    } catch (error) {
      const msg =
        error?.response?.data?.detail ||
        error?.response?.data?.message ||
        "Error saving Smart QR.";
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
            <span className="text-violet-700 font-bold">SQ</span>
          </div>
          <div>
            <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
              Smart QR code
            </h2>
            <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
              Redirect users to different URLs by device, day, and time.
            </p>
          </div>
        </div>

        <div className="w-full h-px bg-slate-200/80 mt-5" />

        <form onSubmit={handleSave} className="mt-6 space-y-6">
          <div className="p-4 md:p-5 bg-violet-50/60 rounded-2xl border border-violet-200/60 space-y-4">
            <p className="text-xs font-semibold tracking-wider text-violet-700">
              BASE SETTINGS
            </p>
            <div>
              <label className="block text-slate-700 text-xs md:text-sm font-medium mb-2">
                QR name
              </label>
              <input
                type="text"
                value={qrName}
                onChange={(e) => setQrName(e.target.value)}
                placeholder="e.g. App download smart QR"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
              />
            </div>
            <div>
              <label className="block text-slate-700 text-xs md:text-sm font-medium mb-2">
                Fallback URL
              </label>
              <input
                type="url"
                value={fallbackUrl}
                onChange={(e) => handleFallbackChange(e.target.value)}
                placeholder="https://myapp.com/download"
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
              />
            </div>
          </div>

          <div className="p-4 md:p-5 bg-white rounded-2xl border border-slate-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                RULES
              </p>
              <button
                type="button"
                onClick={addRule}
                className="text-xs font-semibold text-violet-700 hover:text-violet-900"
              >
                + Add rule
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              Rules are checked by order. First match wins.
            </p>

            <div className="space-y-3">
              {rules.map((rule, index) => (
                <div
                  key={`smart-rule-${index}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3 md:p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-800">Rule {index + 1}</p>
                    {rules.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => removeRule(index)}
                        className="text-xs font-semibold text-rose-600 hover:text-rose-700"
                      >
                        Remove
                      </button>
                    ) : null}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Destination URL
                      </label>
                      <input
                        type="url"
                        value={rule.destination_url}
                        onChange={(e) =>
                          updateRule(index, "destination_url", e.target.value)
                        }
                        placeholder="https://example.com/path"
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Device
                      </label>
                      <select
                        value={rule.device}
                        onChange={(e) => updateRule(index, "device", e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                      >
                        {DEVICE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Day
                      </label>
                      <select
                        value={rule.day}
                        onChange={(e) => updateRule(index, "day", e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                      >
                        {DAY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Time from
                      </label>
                      <input
                        type="time"
                        value={String(rule.time_from || "").slice(0, 5)}
                        onChange={(e) => updateRule(index, "time_from", e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Time to
                      </label>
                      <input
                        type="time"
                        value={String(rule.time_to || "").slice(0, 5)}
                        onChange={(e) => updateRule(index, "time_to", e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ModernButton
            type="submit"
            size="lg"
            variant="landingPrimary"
            fullWidth
            disabled={saving || !canSubmit}
          >
            {saving ? <Spinner /> : "Save Smart QR"}
          </ModernButton>
        </form>
      </div>
    </div>
  );
}

export default SmartQrForm;
