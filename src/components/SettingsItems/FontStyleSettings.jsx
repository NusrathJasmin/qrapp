import { useContext } from "react";
import TemplateContext from "../../Context/TemplateContext";

const fonts = [
  { name: "Default", className: "", size: "" },
  { name: "Roboto", className: "font-roboto", size: "" },
  { name: "Poppins", className: "font-poppins", size: "" },
  { name: "Lora", className: "font-lora", size: "" },
  { name: "Montserrat", className: "font-montserrat", size: "" },
  { name: "Playfair Display", className: "font-playfair", size: "" },
  { name: "Oswald", className: "font-oswald", size: "" },
  { name: "Open Sans", className: "font-opensans", size: "" },
  { name: "Raleway", className: "font-raleway", size: "" },
  { name: "Quicksand", className: "font-quicksand", size: "" },
  { name: "Ubuntu", className: "font-ubuntu", size: "" },
  { name: "Inter", className: "font-inter", size: "" },
  { name: "DM Sans", className: "font-dm-sans", size: "" },
  { name: "Spectral", className: "font-spectral", size: "" },
  { name: "Manrope", className: "font-manrope", size: "" },
  { name: "Mukta", className: "font-mukta", size: "" },
  { name: "Marcellus", className: "font-marcellus", size: "" },
  { name: "Mulish", className: "font-mulish", size: "" },
  { name: "DM Serif Display", className: "font-dm-serif-display", size: "" },
  { name: "Be Vietnam Pro", className: "font-be-vietnam-pro", size: "" },
  { name: "Fira Sans", className: "font-fira-sans", size: "" },
  { name: "Josefin Sans", className: "font-josefin-sans", size: "" },
];

function FontStyleSettings() {
  const { updateFontStyle } = useContext(TemplateContext);

  return (
    <div className="p-4">
      <p className="text-slate-700 text-xs md:text-base">Font</p>
      <div className="w-full flex flex-wrap gap-4">
        {fonts.map((font, index) => (
          <div
            key={index}
            className={`w-[200px] p-4 border rounded-md text-center ${font.className} ${font.size} hover:bg-gray-200 transition cursor-pointer`}
            onClick={() =>
              updateFontStyle(font.name, font.className, font.size)
            }
            title={`Apply ${font.name}`}
          >
            {font.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default FontStyleSettings;
