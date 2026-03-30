import { useContext } from "react";
import TemplateContext from "../../Context/TemplateContext";
import { bcInput, bcLabel } from "../BusinessCard/Contents/formTheme";

function ColorRow({ label, value, onChange }) {
  return (
    <div className="space-y-1">
      <label className={bcLabel}>{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-12 cursor-pointer rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
          aria-label={`${label} picker`}
        />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={bcInput}
          type="text"
          inputMode="text"
          placeholder="#RRGGBB"
        />
      </div>
    </div>
  );
}

function ColorSettings() {
  const {
    tempData,
    updatePrimaryColor,
    updatePrimaryTextColor,
    updateSecondaryColor,
    updateSecondaryTextColor,
    updatePrimaryProfileTextColor,
    updateSecondaryProfileTextColor,
  } = useContext(TemplateContext);
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <ColorRow
        label="Primary Color"
        value={tempData.colors.primaryColor}
        onChange={updatePrimaryColor}
      />
      <ColorRow
        label="Secondary Color"
        value={tempData.colors.secondaryColor}
        onChange={updateSecondaryColor}
      />
      <ColorRow
        label="Primary Profile Text Color"
        value={tempData.colors.primaryProfileTextColor}
        onChange={updatePrimaryProfileTextColor}
      />
      <ColorRow
        label="Secondary Profile Text Color"
        value={tempData.colors.secondaryProfileTextColor}
        onChange={updateSecondaryProfileTextColor}
      />
      <ColorRow
        label="Primary Text Color"
        value={tempData.colors.primaryTextColor}
        onChange={updatePrimaryTextColor}
      />
      <ColorRow
        label="Secondary Text Color"
        value={tempData.colors.secondaryTextColor}
        onChange={updateSecondaryTextColor}
      />
    </div>
  );
}
export default ColorSettings;
