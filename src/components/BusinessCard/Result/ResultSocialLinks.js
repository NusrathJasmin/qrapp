import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import TemplateContext from "../../../Context/TemplateContext";

function ResultSocialLinks() {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const socialLinkItem = items.find((item) => item.name === "Social Links");
  const backgroundStatus = socialLinkItem?.show_card_background;

  const socialLink = socialLinkItem?.fields?.socialLink || [];

  return (
    socialLink.length > 0 && (
      <div className="w-full py-4">
        <div key="Social Links">
          <div
            className="w-full  p-3 "
            style={{
              backgroundColor: socialLinkItem?.show_card_background
                ? tempData.card.primaryColor
                : "",
              borderRadius: `${tempData.card.borderRange}px`,
            boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,

            }}
          >
            <h2
              className={`font-bold text-lg pb-2 ${tempData.fonts.className} ${tempData.fonts.size}`}
              style={{ color: tempData.colors.primaryTextColor }}
            >
              Social Links
            </h2>
            <div className="w-full h-[1px] bg-slate-200"></div>
            {socialLink.map((socialItem, index) => (
              <div
                key={index}
                className="flex gap-3 py-3 cursor-pointer"
                onClick={() => window.open(socialItem.value, "_blank")}
              >
                <div
                  className="w-full  rounded-lg flex p-3 gap-3"
                  style={{ background: tempData.card.secondaryColor }}
                >
                  <img
                    className="w-12"
                    src={socialItem.icon}
                    alt={socialItem.name}
                  />
                  <p style={{ color: tempData.colors.primaryTextColor }}>
                    {socialItem.name} <br />
                    <span
                      className="text-xs text-slate-500"
                      style={{ color: tempData.colors.secondaryTextColor }}
                    >
                      {socialItem.subtitle}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  );
}

export default ResultSocialLinks;
