import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { authAxios } from "../axiosInstance";
import { toast } from "react-toastify";
import AuthContext from "./AuthContext";

const SETTINGS_URL = "/api/customers_api/settings";
const QR_TEMPLATES_URL = "/api/qrcode_contact_app/qr_templates";

const DashboardSettingsContext = createContext({});

const normalizeQrTemplateList = (data) => {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (Array.isArray(data.results)) return data.results;
  if (Array.isArray(data.data)) return data.data;
  if (Array.isArray(data.templates)) return data.templates;
  if (typeof data === "object" && (data.id != null || data.template_id != null)) {
    return [data];
  }
  return [];
};

const pickFirstTemplateRecord = (list) => {
  if (!Array.isArray(list) || !list.length) return null;
  return list[0];
};

const extractTemplateState = (record) => {
  if (!record || typeof record !== "object") {
    return { defaultTemplateId: null, defaultTemplateData: null, defaultDbcItems: [] };
  }
  const id = record.id ?? record.template_id ?? record.pk ?? null;
  const src =
    record.schema && typeof record.schema === "object" ? record.schema : record;
  const dbcItems =
    src.default_dbc_items ?? src.dbc_items ?? record.default_dbc_items ?? record.dbc_items ?? [];
  const templateData =
    src.default_template_data ??
    src.template_data ??
    record.default_template_data ??
    record.template_data ??
    null;
  return {
    defaultTemplateId: id,
    defaultTemplateData: templateData,
    defaultDbcItems: Array.isArray(dbcItems) ? dbcItems : [],
  };
};

const pickDefaultQrStylingProps = (qrProps) => {
  if (!qrProps || typeof qrProps !== "object") return null;
  const allowedKeys = [
    // Keep this list in sync with what's read in `src/components/QRTypes/Simple.js`
    // (Preview derives `dotColor` from `color`, etc.)
    "color",
    "bgColor",
    "dotType",
    "cornerSquareType",
    "cornerSquareColor",
    "cornerDotType",
    "cornerDotColor",
    "qrOutlineShape",
    "qrOutlineColor",
    "qrOutlineThickness",
    "qrOutlineDasharray",
    "qrOutlineRound",
    "logo",
    "frameSvgUrl",
  ];

  const next = {};
  for (const key of allowedKeys) {
    if (Object.prototype.hasOwnProperty.call(qrProps, key)) {
      next[key] = qrProps[key];
    }
  }
  return next;
};

export const DashboardSettingsProvider = ({ children }) => {
  const { loggedIn } = useContext(AuthContext);
  const [fixTemplate, setFixTemplateState] = useState(false);
  const [fixQRDesign, setFixQRDesignState] = useState(false);
  const [defaultQrProps, setDefaultQrPropsState] = useState(null);
  const [defaultDbcItems, setDefaultDbcItemsState] = useState([]);
  const [defaultTemplateId, setDefaultTemplateIdState] = useState(null);
  const [defaultTemplateData, setDefaultTemplateDataState] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const applyQrTemplatesResponse = useCallback((data) => {
    const list = normalizeQrTemplateList(data);
    const rec = pickFirstTemplateRecord(list);
    if (!rec) {
      setDefaultTemplateIdState(null);
      setDefaultTemplateDataState(null);
      setDefaultDbcItemsState([]);
      return;
    }
    const s = extractTemplateState(rec);
    setDefaultTemplateIdState(s.defaultTemplateId);
    setDefaultTemplateDataState(s.defaultTemplateData);
    setDefaultDbcItemsState(s.defaultDbcItems);
  }, []);

  const refreshQrTemplates = useCallback(() => {
    return authAxios.get(QR_TEMPLATES_URL).then((res) => {
      applyQrTemplatesResponse(res.data);
    });
  }, [applyQrTemplatesResponse]);

  useEffect(() => {
    if (!loggedIn) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const loadQrTemplates = authAxios.get(QR_TEMPLATES_URL).catch((err) => {
      console.warn("GET qr_templates failed:", err?.message || err);
      return { data: [] };
    });
    Promise.all([authAxios.get(SETTINGS_URL), loadQrTemplates])
      .then(([settingsRes, qrRes]) => {
        const ts = settingsRes.data?.tenant_settings ?? {};
        setFixTemplateState(Boolean(ts.fix_template));
        setFixQRDesignState(Boolean(ts.fix_qr_design));
        setDefaultQrPropsState(ts.default_qr_props ?? null);
        applyQrTemplatesResponse(qrRes.data);
        setError(null);
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to load settings.";
        setError(message);
        toast.error(message);
      })
      .finally(() => setLoading(false));
  }, [loggedIn, applyQrTemplatesResponse]);

  const patchSettings = useCallback((payload) => {
    return authAxios.patch(SETTINGS_URL, { tenant_settings: payload });
  }, []);

  const setFixTemplate = useCallback((value) => {
    const next = Boolean(value);
    setFixTemplateState(next);
    patchSettings({
      fix_template: next,
      fix_qr_design: fixQRDesign,
      default_qr_props: defaultQrProps,
    })
      .then(() => {
        toast.success("Settings updated.");
      })
      .catch((err) => {
        setFixTemplateState((prev) => !next); // revert
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to update settings.";
        toast.error(message);
      });
  }, [defaultQrProps, fixQRDesign, patchSettings]);

  const setFixQRDesign = useCallback((value) => {
    const next = Boolean(value);
    setFixQRDesignState(next);
    patchSettings({
      fix_template: fixTemplate,
      fix_qr_design: next,
      default_qr_props: defaultQrProps,
    })
      .then(() => {
        toast.success("Settings updated.");
      })
      .catch((err) => {
        setFixQRDesignState((prev) => !next); // revert
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to update settings.";
        toast.error(message);
      });
  }, [defaultQrProps, fixTemplate, patchSettings]);

  const setDefaultQrProps = useCallback((qrProps) => {
    const next = pickDefaultQrStylingProps(qrProps);
    setDefaultQrPropsState(next);
    return patchSettings({
      fix_template: fixTemplate,
      fix_qr_design: fixQRDesign,
      default_qr_props: next,
    })
      .then(() => toast.success("Default QR design saved."))
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to save default QR design.";
        toast.error(message);
      });
  }, [fixQRDesign, fixTemplate, patchSettings]);

  const value = useMemo(
    () => ({
      fixTemplate,
      setFixTemplate,
      fixQRDesign,
      setFixQRDesign,
      defaultQrProps,
      setDefaultQrProps,
      defaultDbcItems,
      defaultTemplateId,
      defaultTemplateData,
      refreshQrTemplates,
      loading,
      error,
    }),
    [
      fixTemplate,
      fixQRDesign,
      defaultQrProps,
      defaultDbcItems,
      defaultTemplateId,
      defaultTemplateData,
      loading,
      error,
      refreshQrTemplates,
      setFixTemplate,
      setFixQRDesign,
      setDefaultQrProps,
    ]
  );

  return (
    <DashboardSettingsContext.Provider value={value}>
      {children}
    </DashboardSettingsContext.Provider>
  );
};

DashboardSettingsProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default DashboardSettingsContext;
