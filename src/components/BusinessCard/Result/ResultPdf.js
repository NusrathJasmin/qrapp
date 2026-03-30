import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import next from "../../../assets/images/svg/next-28.svg";
import pdf from "../../../assets/images/Templates/pdf.png";
import TemplateContext from "../../../Context/TemplateContext";
function ResultPdf() {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const pdfItem = items.find((item) => item.name === "PDF Gallery");

  return (
    <div className="w-full py-4">
      <div
        className="flex items-center justify-center p-3 flex-col gap-4"
        style={{
          backgroundColor: pdfItem?.show_card_background
            ? tempData.card.primaryColor
            : "",
          borderRadius: `${tempData.card.borderRange}px`,
          boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
        }}
      >
        <h2
          className={`font-bold text-lg ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{ color: tempData.colors.primaryTextColor, maxWidth: "100%" }}
        >
          {pdfItem.fields.title}
        </h2>
        <p
          style={{
            color: tempData.colors.secondaryTextColor,
            maxWidth: "100%",
          }}
        >
          {pdfItem.fields.description}
        </p>

        {pdfItem.pdfList.map((info, index) => (
          <div className="w-full">
            <div className="w-full h-[0.5px] bg-slate-300"></div>
            <div
              onClick={() => window.open(info.pdfLink || info.pdf_file)}
              className="w-full justify-between p-3 flex"
            >
              <div className="flex items-center" style={{ maxWidth: "100%" }}>
                <div className="">
                  <img src={pdf} className="w-16" />
                </div>
                <div style={{ maxWidth: "100%" }}>
                  <p
                    className="text-lg"
                    style={{
                      color: tempData.colors.primaryTextColor,
                    }}
                  >
                    {info.pdfTitle}
                  </p>
                  <p
                    style={{
                      color: tempData.colors.secondaryTextColor,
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
