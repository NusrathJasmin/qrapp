import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import TemplateContext from "../../../Context/TemplateContext";
import { resolveUserMediaFileUrl } from "../../../helpers/UrlMaker";

function logoDisplaySrc(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || /^data:/i.test(s)) return s;
  return resolveUserMediaFileUrl(s) || s;
}

function ResultEventTicket() {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const ticket = items.find((item) => item.name === "Event Ticket");
  if (!ticket?.isEnabled) return null;
  const fields = ticket.fields || {};
  const logoSrc =
    fields.show_logo_on_ticket === true ? logoDisplaySrc(fields.logo_photo) : "";

  return (
    <div className="w-full py-4">
      <div
        className="flex justify-center flex-col p-3 gap-3 px-4"
        style={{
          backgroundColor: ticket?.show_card_background ? tempData.card.primaryColor : "",
          borderRadius: `${tempData.card.borderRange}px`,
          boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px ${tempData.card.shadow.color}`,
        }}
      >
        {logoSrc ? (
          <div className="flex justify-center w-full">
            <img src={logoSrc} alt="" className="h-14 w-auto max-w-[200px] object-contain" />
          </div>
        ) : null}
        {fields.event_photo ? (
          <img
            src={fields.event_photo}
            alt="Event"
            className="w-full max-h-40 object-cover rounded-lg"
          />
        ) : null}
        <h3
          className={`w-full min-w-0 font-bold text-lg ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{
            color: tempData.colors.primaryTextColor,
            whiteSpace: "normal",
            overflowWrap: "anywhere",
            wordBreak: "break-word",
          }}
        >
          {fields.event_name}
        </h3>
        <p
          className={`w-full min-w-0 ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{ color: tempData.colors.secondaryTextColor }}
        >
          {fields.description}
        </p>
        <p className={`text-sm ${tempData.fonts.className} ${tempData.fonts.size}`} style={{ color: tempData.colors.primaryTextColor }}>
          {fields.customer_name}
        </p>
        <p className={`text-sm ${tempData.fonts.className} ${tempData.fonts.size}`} style={{ color: tempData.colors.secondaryTextColor }}>
          {fields.venue}
        </p>
        <p className={`text-xs ${tempData.fonts.className} ${tempData.fonts.size}`} style={{ color: tempData.colors.secondaryTextColor }}>
          {fields.start_time} - {fields.end_time}
        </p>
      </div>
    </div>
  );
}

export default ResultEventTicket;

