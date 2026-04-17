import React, { useContext, useState } from "react";
import { FormContext } from "../../../Context/DataContext";
import star from "../../../assets/images/Templates/rating.png";
import TemplateContext from "../../../Context/TemplateContext";

function ResultRating() {
  const { items } = useContext(FormContext);
  const rating = items.find((item) => item.name === "Rating");
  const [selectedRating, setSelectedRating] = useState(0);
  const { tempData } = useContext(TemplateContext);

  const handleStarClick = (ratingValue) => {
    setSelectedRating(ratingValue);
  };
  if (!rating?.isEnabled) return null;
  return (
    (
      <div className="w-full py-4 ">
        <div
          className="flex items-center justify-center flex-col  py-6 gap-3 px-4 "
          style={{
            backgroundColor: rating?.show_card_background
              ? tempData.card.primaryColor
              : "",
            borderRadius: `${tempData.card.borderRange}px`,
            boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
          }}
        >
          <img src={star} className="w-24" alt="Star icon" />

          <h3
            className={`w-full min-w-0 font-bold text-lg text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
            style={{
              color: tempData.colors.primaryTextColor,
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
          >
            {rating.fields.title}
          </h3>
          <p
            className={`w-full min-w-0 text-center ${tempData.fonts.className} ${tempData.fonts.size}`}
            style={{
              color: tempData.colors.secondaryTextColor,
              whiteSpace: "normal",
              overflowWrap: "anywhere",
              wordBreak: "break-word",
            }}
          >
            {rating.fields.description}
          </p>

          {/* Star Rating Input */}
          <div className="flex gap-5 mt-3">
            {[1, 2, 3, 4, 5].map((starValue) => (
              <svg
                key={starValue}
                onClick={() => handleStarClick(starValue)}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="48px"
                height="48px"
                className="cursor-pointer transition-colors duration-200"
                style={{
                  fill: starValue <= selectedRating ? "gold" : "gray",
                  transform: "scale(2)",
                }}
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    )
  );
}

export default ResultRating;
