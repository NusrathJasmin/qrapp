import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import next from "../../../assets/images/svg/next-28.svg";
import pdf from "../../../assets/images/Templates/pdf.png";
import TemplateContext from "../../../Context/TemplateContext";
function ResultPdf() {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const pdfItem = items.find((item) => item.name === "PDF Gallery");
  if (!pdfItem?.isEnabled) return null;
  const useCardBg = pdfItem?.show_card_background ?? true;
  const primaryTextColor =
    tempData?.colors?.primaryTextColor ||
    tempData?.colors?.primaryProfileTextColor ||
    "#0f172a";
  const secondaryTextColor =
    tempData?.colors?.secondaryTextColor ||
    tempData?.colors?.secondaryProfileTextColor ||
    "#334155";
  const cardBg = tempData?.card?.primaryColor || "#ffffff";
  const cardRadius = tempData?.card?.borderRange ?? 10;
  const shadow = tempData?.card?.shadow?.range || {};
  const shadowColor = tempData?.card?.shadow?.color || "rgba(0,0,0,0.2)";

  return (
    <div className="w-full py-4">
      <div
        className="flex items-center justify-center p-3 flex-col gap-4"
        style={{
          backgroundColor: useCardBg ? cardBg : "",
          borderRadius: `${cardRadius}px`,
          boxShadow: `${shadow.x ?? 0}px ${shadow.y ?? 0}px ${shadow.blur ?? 0}px ${shadow.spread ?? 0}px ${shadowColor}`,
        }}
      >
        <h2
          className={`w-full min-w-0 text-center font-bold text-lg ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{
            color: primaryTextColor,
            whiteSpace: "normal",
            overflowWrap: "anywhere",
            wordBreak: "break-word",
          }}
        >
          {pdfItem?.fields?.title}
        </h2>
        <p
          className={`w-full min-w-0 text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{
            color: secondaryTextColor,
            whiteSpace: "normal",
            overflowWrap: "anywhere",
            wordBreak: "break-word",
          }}
        >
          {pdfItem?.fields?.description}
        </p>

        {(pdfItem.pdfList || []).map((info, index) => (
          <div key={index} className="w-full">
            <div className="w-full h-[0.5px] bg-slate-300"></div>
            <div
              onClick={() => window.open(info.pdfLink || info.pdf_file)}
              className="w-full justify-between p-3 flex"
            >
              <div className="flex items-center min-w-0 flex-1" style={{ maxWidth: "100%" }}>
                <div className="">
                  <img src={pdf} className="w-16" />
                </div>
                <div className="min-w-0" style={{ maxWidth: "100%" }}>
                  <p
                    className={`text-lg ${tempData.fonts.className} ${tempData.fonts.size} whitespace-normal break-words [overflow-wrap:anywhere]`}
                    style={{
                      color: primaryTextColor,
                    }}
                  >
                    {info.pdfTitle}
                  </p>
                  <p
                    className={`${tempData.fonts.className} ${tempData.fonts.size} whitespace-normal break-words [overflow-wrap:anywhere]`}
                    style={{
                      color: secondaryTextColor,
                    }}
                  >
                    {info.subTitle}
                  </p>
                </div>
              </div>
              <img src={next} className="w-6" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResultPdf;
