import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import TemplateContext from "../../../Context/TemplateContext";
import Heading from "../../TemplateItems/Heading";
import SubHeading from "../../TemplateItems/SubHeading";

function ResultImages() {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const aboutImageItem = items.find((item) => item.name === "Images");
  const aboutImages = aboutImageItem?.fields?.aboutImages || [];
  const about = aboutImageItem?.about || {};
  const showAbout = about?.enableAbout && (about?.title || about?.description);

  return (
    aboutImages.length > 0 && (
      <div key="Images" className="w-full space-y-2">
        {showAbout ? (
          <div className="mb-2">
            {about?.title ? (
              <Heading
                text={about.title}
                color={tempData.colors.secondaryTextColor}
                fontName={tempData.fonts.className}
                size={tempData.fonts.size}
              />
            ) : null}
            {about?.description ? (
              <SubHeading
                text={about.description}
                color={tempData.colors.secondaryTextColor}
                fontName={tempData.fonts.className}
                size={tempData.fonts.size}
              />
            ) : null}
          </div>
        ) : null}
        {aboutImages.map((imageItem, index) => (
          <img key={index} src={imageItem.image} alt="?" className="w-full " />
        ))}
      </div>
    )
  );
}

export default ResultImages;
