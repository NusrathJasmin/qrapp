import React, { useContext, useState } from "react";
import { FormContext } from "../../Context/DataContext";
import TemplateContext from "../../Context/TemplateContext";
import ColorSettings from "../SettingsItems/ColorSettings";
import CardStyleSettings from "../SettingsItems/CardStyleSettings";
import FontStyleSettings from "../SettingsItems/FontStyleSettings";
import PasscodeProtection from "../SettingsItems/PasscodeProtection";
import ToggleButton from "../../helpers/ToggleButton";

function Design() {
  useContext(FormContext);
  const [settingsItems, setSettingsItem] = useState([
    { name: "Colors", open: true, type: "color" },
    { name: "Card Style", open: false, type: "card-style" },
    { name: "Font Style", open: false, type: "font-style" },
    { name: "Passcode Protection", open: false, type: "passcode-protection" },
  ]);
  const { tempData, updatePasscodeData } = useContext(TemplateContext);

  const handleClickItem = (type) => {
    setSettingsItem((prevState) =>
      prevState.map((item) =>
        item.type === type ? { ...item, open: !item.open } : item
      )
    );
  };
  const handleToggle = () => {
    updatePasscodeData("passcodeEnable", !tempData.passcode.passcodeEnable);
  };
  return (
    <div className="mt-5 flex flex-col gap-4">
      <div>
        <p className="text-xs font-semibold text-slate-800 md:text-sm">
          Design
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500 md:text-xs">
          Customize colors, card style, typography, and protection.
        </p>
      </div>

      {settingsItems.map((item) => {
        return (
          <div
            key={item.type}
            className={[
              "rounded-2xl border border-slate-200 bg-white shadow-sm",
              "transition-shadow hover:shadow-md",
            ].join(" ")}
          >
            <div className="flex items-center justify-between gap-3 p-4 md:p-5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800">
                  {item.name}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500 md:text-xs">
                  {item.type === "color"
                    ? "Primary + background colors"
                    : item.type === "card-style"
                      ? "Corners, spacing, layout feel"
                      : item.type === "font-style"
                        ? "Typography and text sizing"
                        : item.type === "passcode-protection"
                          ? "Lock access to your card"
                          : ""}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                {item.type === "passcode-protection" ? (
                  <ToggleButton
                    isToggled={tempData.passcode.passcodeEnable}
                    onClick={handleToggle}
                  />
                ) : null}

                <button
                  type="button"
                  onClick={() => handleClickItem(item.type)}
                  className={[
                    "inline-flex h-9 w-9 items-center justify-center rounded-full",
                    "border border-slate-200 bg-white text-base font-semibold text-slate-700 shadow-sm",
                    "transition hover:bg-slate-50 active:scale-[0.98]",
                    "focus:outline-none focus:ring-2 focus:ring-indigo-500/40",
                  ].join(" ")}
                  aria-expanded={item.open}
                  aria-controls={`design-section-${item.type}`}
                >
                  {item.open ? "−" : "+"}
                </button>
              </div>
            </div>

            {/* {selectedItems?.includes(item.name) && ( */}
            {item.open && (
              <div
                id={`design-section-${item.type}`}
                className="border-t border-slate-200 p-4 md:p-5"
              >
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 shadow-sm">
                  {item.type === "color" ? (
                    <ColorSettings />
                  ) : item.type === "card-style" ? (
                    <CardStyleSettings />
                  ) : item.type === "font-style" ? (
                    <FontStyleSettings />
                  ) : item.type === "passcode-protection" ? (
                    <PasscodeProtection />
                  ) : null}
                </div>
              </div>
            )}
            {/* )} */}
          </div>
        );
      })}
    </div>
  );
}

export default Design;
