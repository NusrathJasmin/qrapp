import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import YoutubeEmbed from "../YoutubeEmbed";
import TemplateContext from "../../../Context/TemplateContext";

function ResultVideo({ vidName }) {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const vid = items.find((item) => item.name === vidName);
  if (!vid?.isEnabled) return null;
  return (
    (
      <div className="w-full py-4 ">
        <div
          className="flex items-center justify-center flex-col p-2"
          style={{
            backgroundColor: vid?.show_card_background
              ? tempData.card.primaryColor
              : "",
            borderRadius: `${tempData.card.borderRange}px`,
            boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
          }}
        >
          <h3
            className={`w-full min-w-0 font-bold text-lg text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
            style={{
              color: tempData.colors.primaryTextColor,
              paddingInline: "15px",
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
          >
            {vid.fields.title}
          </h3>
          <p
            className={`w-full min-w-0 text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
            style={{
              color: tempData.colors.secondaryTextColor,
              paddingInline: "15px",
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
          >
            {vid.fields.description}
          </p>
          <YoutubeEmbed
            embedId={vid.fields.embedId}
            bg={vid.show_card_background}
          />
        </div>
      </div>
    )
  );
}

export default ResultVideo;
