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

function SmallNumber({ label, value, onChange }) {
  return (
    <div className="space-y-1">
      <label className={bcLabel}>{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={bcInput}
        type="number"
      />
    </div>
  );
}

function CardStyleSettings() {
  const {
    updateCardPrimaryColor,
    updateCardSecondaryColor,
    tempData,
    updateBorderRange,
    updateBoxShadowColor,
    updateBoxShadowRange,
  } = useContext(TemplateContext);
  const handleSliderChange = (e) => {
    updateBorderRange(e.target.value);
  };
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ColorRow
          label="Primary Color"
          value={tempData.card.primaryColor}
          onChange={updateCardPrimaryColor}
        />
        <ColorRow
          label="Secondary Color"
          value={tempData.card.secondaryColor}
          onChange={updateCardSecondaryColor}
        />
      </div>

      <div className="space-y-2">
        <label className={bcLabel}>Border Range</label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="0"
            max="100"
            className="w-full accent-violet-600"
            onChange={handleSliderChange}
            value={tempData.card.borderRange}
          />
          <span className="min-w-12 text-right text-xs font-semibold text-slate-600">
            {tempData.card.borderRange}%
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <ColorRow
          label="Drop Shadow Color"
          value={tempData.card.shadow.color}
          onChange={updateBoxShadowColor}
        />
        <div className="grid grid-cols-2 gap-4">
          <SmallNumber
            label="X"
            value={tempData.card.shadow.range.x}
            onChange={(x) =>
              updateBoxShadowRange(
                x,
                tempData.card.shadow.range.y,
                tempData.card.shadow.range.blur,
                tempData.card.shadow.range.spread
              )
            }
          />
          <SmallNumber
            label="Y"
            value={tempData.card.shadow.range.y}
            onChange={(y) =>
              updateBoxShadowRange(
                tempData.card.shadow.range.x,
                y,
                tempData.card.shadow.range.blur,
                tempData.card.shadow.range.spread
              )
            }
          />
          <SmallNumber
            label="Blur"
            value={tempData.card.shadow.range.blur}
            onChange={(blur) =>
              updateBoxShadowRange(
                tempData.card.shadow.range.x,
                tempData.card.shadow.range.y,
                blur,
                tempData.card.shadow.range.spread
              )
            }
          />
          <SmallNumber
            label="Spread"
            value={tempData.card.shadow.range.spread}
            onChange={(spread) =>
              updateBoxShadowRange(
                tempData.card.shadow.range.x,
                tempData.card.shadow.range.y,
                tempData.card.shadow.range.blur,
                spread
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
export default CardStyleSettings;
