import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import Link from "../../../assets/images/svg/QR/Link.svg";
import TemplateContext from "../../../Context/TemplateContext";

function ResultWebLinks() {
  const { items } = useContext(FormContext);
  const webLinkItem = items.find((item) => item.name === "Links");
  const WebLink = webLinkItem?.fields?.WebLink || [];
  const { tempData } = useContext(TemplateContext);
  return (
    WebLink.length > 0 && (
      <div className="w-full py-4 ">
        <div
          key="Links"
          className="w-full p-3"
          style={{
            backgroundColor: webLinkItem?.show_card_background
              ? tempData.card.primaryColor
              : "",
            borderRadius: `${tempData.card.borderRange}px`,
            boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
          }}
        >
          <h2
            className={`font-bold text-lg ${tempData.fonts.className} ${tempData.fonts.size}`}
            style={{ color: tempData.colors.primaryTextColor }}
          >
            Web Links
          </h2>
          {WebLink.map((linkItem, index) => (
            <div
              key={index}
              className="flex flex-col  p-5 cursor-pointer text-blue-700"
              onClick={() => window.open(linkItem.link, "_blank")}
            >
              <div className="flex gap-4">
                <img src={Link} className="w-8" />
                <div className="max-w-full min-w-0 pr-8">
                  <p
                    className="font-medium whitespace-normal break-words [overflow-wrap:anywhere]"
                    style={{ color: tempData.colors.primaryTextColor }}
                  >
                    {linkItem.title}
                  </p>
                  <p
                    className="text-xs mt-0.5 whitespace-normal break-words [overflow-wrap:anywhere]"
                    style={{ color: tempData.colors.secondaryTextColor }}
                  >
                    {linkItem.subTitle}
                  </p>
                </div>
              </div>
              <div className="w-full h-[1px] bg-slate-200"></div>
            </div>
          ))}
        </div>
      </div>
    )
  );
}

export default ResultWebLinks;
