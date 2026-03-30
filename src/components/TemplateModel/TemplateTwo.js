import { useContext, useEffect } from "react";
import { FormContext } from "../../Context/DataContext";
import TemplateContext from "../../Context/TemplateContext";
import HeadImg from "../../assets/images/Templates/temp-one-head-img.jpg";
import { useLocation } from "react-router-dom";
import convertToBase64 from "../../helpers/ImageInBase64";
import tempLogo from "../../assets/images/Templates/twitr.png";
import MainHeading from "../TemplateItems/MainHeading";
import ProfileIcon from "../TemplateItems/ProfileIcon";
import Heading from "../TemplateItems/Heading";
import SubHeading from "../TemplateItems/SubHeading";

function TemplateTWo({ items: passedItems }) {
  const { items, updateImage } = useContext(FormContext);
  const resolvedItems = passedItems || items;
  const { setTempData, tempData } = useContext(TemplateContext);
  const location = useLocation();
  const pathName = location.pathname.includes("pages");
  const profileItem = resolvedItems.find((item) => item.name === "Profile");
  let profileData = {};
  let images = {};
  let profileConnectData = [];
  if (profileItem && profileItem.fields) {
    ({ profileData, images, profileConnectData } = profileItem.fields);
  }

  useEffect(() => {
    if (!pathName) {
      setTempData((prevState) => ({
        ...prevState,
        colors: {
          primaryColor: "#0b1220",
          secondaryColor: "#94a3b8",
          primaryProfileTextColor: "#0f172a",
          secondaryProfileTextColor: "#475569",
          primaryTextColor: "#0f172a",
          secondaryTextColor: "#475569",
        },
        card: {
          ...prevState.card,
          primaryColor: "#f8fafc",
          secondaryColor: "#e2e8f0",
          borderRange: "12",
        },
      }));
    }
    if (images.profileImage === "") {
      handleImageChange();
    }
  }, []);
  const handleImageChange = async (e) => {
    const convertedfile = await convertToBase64(HeadImg);
    updateImage("profileImage", convertedfile);
  };

  const handleLogoChange = async (e) => {
    const convertedfile = await convertToBase64(tempLogo);
    updateImage("logoImage", convertedfile);
  };
  useEffect(() => {
    if (images.logoImage === "") {
      handleLogoChange();
    }
  }, []);

  return (
    <>
      {profileItem?.isEnabled && (
        <div
          className={`relative flex-1 w-full overflow-hidden ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{ backgroundColor: tempData.colors.primaryColor }}
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-56 h-56 bg-sky-400/20 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 blur-3xl rounded-full" />
          </div>

          {images.profileShow ? (
            <div className="relative h-82  w-full overflow-hidden">
              <img
                src={`${
                  images.profileImage === "" && pathName
                    ? ""
                    : images.profileImage
                    ? images.profileImage
                    : HeadImg
                }`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-900/20 to-transparent" />
            </div>
          ) : (
            <div className="h-16" />
          )}

          <div className="relative px-4 pb-6">
            <div className={`${images.profileShow ? "-mt-16" : "mt-4"} rounded-2xl border border-slate-200/80 bg-white/95 shadow-[0_18px_45px_rgba(15,23,42,0.25)] p-5 md:p-6`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <MainHeading
                    fontName={tempData.fonts.className}
                    size={tempData.fonts.size}
                    text={profileData.name}
                    color={tempData.colors.primaryProfileTextColor}
                  />
                  <Heading
                    fontName={tempData.fonts.className}
                    size={tempData.fonts.size}
                    text={profileData.heading}
                    color={tempData.colors.secondaryProfileTextColor}
                  />
                  <SubHeading
                    text={profileData.subHeading}
                    color={tempData.colors.secondaryTextColor}
                    fontName={tempData.fonts.className}
                    size={tempData.fonts.size}
                  />
                </div>

                {images.logoShow && (
                  <div className="rounded-xl p-1 bg-slate-100 border border-slate-200 shadow-sm shrink-0 mt-0.5">
                    <img
                      src={`${images.logoImage === "" ? tempLogo : images.logoImage}`}
                      className="w-11 h-11 md:w-12 md:h-12 object-cover rounded-lg"
                    />
                  </div>
                )}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 flex gap-3 flex-wrap">
                {profileData.profileIcon &&
                  profileConnectData.map((item, idx) => (
                    <ProfileIcon
                      key={`${item?.type || "icon"}-${idx}`}
                      bgColor="#f1f5f9"
                      name={item.name}
                      icon={item.icon}
                      item={item}
                      iconColor={tempData.colors.primaryTextColor}
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default TemplateTWo;
