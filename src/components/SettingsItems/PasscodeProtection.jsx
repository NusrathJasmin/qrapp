import { useContext } from "react";
import TemplateContext from "../../Context/TemplateContext";
import { bcInput, bcLabel, bcTextarea, bcHelpText } from "../BusinessCard/Contents/formTheme";

function PasscodeProtection() {
  const { tempData, updatePasscodeData } = useContext(TemplateContext);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <label className={bcLabel}>Enter the passcode *</label>
          <input
            value={tempData.passcode.code}
            onChange={(e) => updatePasscodeData("code", e.target.value)}
            className={bcInput}
            type="text"
            autoComplete="off"
          />
          <p className={bcHelpText}>Users will need this to open the card.</p>
        </div>

        <div className="space-y-1">
          <label className={bcLabel}>Session Timeout (minutes) *</label>
          <input
            value={tempData.passcode.timeout}
            onChange={(e) => updatePasscodeData("timeout", e.target.value)}
            className={bcInput}
            type="number"
            min={0}
          />
          <p className={bcHelpText}>How long the unlock stays valid.</p>
        </div>
      </div>

      <div className="space-y-1">
        <label className={bcLabel}>Heading</label>
        <input
          value={tempData.passcode.heading}
          onChange={(e) => updatePasscodeData("heading", e.target.value)}
          className={bcInput}
          type="text"
        />
      </div>

      <div className="space-y-1">
        <label className={bcLabel}>Description</label>
        <textarea
          value={tempData.passcode.description}
          onChange={(e) => updatePasscodeData("description", e.target.value)}
          className={bcTextarea}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <label className={bcLabel}>Passcode Input Label</label>
          <input
            value={tempData.passcode.inputLabel}
            onChange={(e) => updatePasscodeData("inputLabel", e.target.value)}
            className={bcInput}
            type="text"
          />
        </div>
        <div className="space-y-1">
          <label className={bcLabel}>Button Label</label>
          <input
            value={tempData.passcode.buttonLabel}
            onChange={(e) => updatePasscodeData("buttonLabel", e.target.value)}
            className={bcInput}
            type="text"
          />
        </div>
      </div>
    </div>
  );
}
export default PasscodeProtection;
