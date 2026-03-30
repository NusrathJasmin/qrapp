import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";

function ResultImages() {
  const { items } = useContext(FormContext);
  const aboutImageItem = items.find((item) => item.name === "Images");
  const aboutImages = aboutImageItem?.fields?.aboutImages || [];

  return (
    aboutImages.length > 0 && (
      <div key="Images" className="w-full space-y-2">
        {aboutImages.map((imageItem, index) => (
          <img key={index} src={imageItem.image} alt="?" className="w-full " />
        ))}
      </div>
    )
  );
}

export default ResultImages;
