import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import Heading from "../../TemplateItems/Heading";
import SubHeading from "../../TemplateItems/SubHeading";
import TemplateContext from "../../../Context/TemplateContext";

function ResultHeading() {
  const { items } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);

  const aboutItem = items.find((item) => item.name === "Heading + Text");
  let about = {};

  if (aboutItem && aboutItem.fields) {
    about = aboutItem.fields.about;
  }
  return (
    <div>
      <Heading
        text={about.title}
        color={tempData.colors.secondaryProfileTextColor}
        fontName={tempData.fonts.className}
        size={tempData.fonts.size}
      />
      <SubHeading
        text={about.description}
        color={ tempData.colors.secondaryProfileTextColor}
        fontName={tempData.fonts.className}
        size={tempData.fonts.size}
      />
    </div>
  );
}

export default ResultHeading;
