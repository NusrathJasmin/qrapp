import { useContext, useEffect } from "react";
import { FormContext } from "../../Context/DataContext";
import TemplateContext from "../../Context/TemplateContext";
import HeadImg from "../../assets/images/Templates/temp-one-head-img.jpg";
import { useLocation } from "react-router-dom";
import convertToBase64 from "../../helpers/ImageInBase64";
import tempLogo from "../../assets/images/Templates/twitr.png";
import ProfileIcon from "../TemplateItems/ProfileIcon";
import SubHeading from "../TemplateItems/SubHeading";
import Heading from "../TemplateItems/Heading";
import MainHeading from "../TemplateItems/MainHeading";

function TemplateFive({ items: passedItems }) {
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
  const handleImageChange = async (e) => {
    const convertedfile = await convertToBase64(HeadImg);
    updateImage("profileImage", convertedfile);
  };

  useEffect(() => {
    if (!pathName) {
      setTempData((prevState) => ({
        ...prevState,
        colors: {
          primaryColor: "#111827",
          secondaryColor: "#10b981",
          primaryProfileTextColor: "#f9fafb",
          secondaryProfileTextColor: "#d1d5db",
          primaryTextColor: "#0f172a",
          secondaryTextColor: "#334155",
        },
        card: {
          ...prevState.card,
          primaryColor: "#ffffff",
          secondaryColor: "#e5e7eb",
          borderRange: "10",
        },
      }));
    }
    if (images.profileImage === "") {
      handleImageChange();
    }
  }, []);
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
            <div className="absolute -top-14 left-8 w-52 h-52 rounded-full bg-emerald-300/15 blur-3xl" />
            <div className="absolute -bottom-20 right-0 w-56 h-56 rounded-full bg-cyan-300/10 blur-3xl" />
          </div>

          <div className="relative p-4 md:p-5">
            <div className="rounded-2xl border border-white/15 bg-slate-900/45 backdrop-blur-md shadow-[0_16px_44px_rgba(2,6,23,0.45)] p-5 md:p-6">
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
                    color={tempData.colors.secondaryProfileTextColor}
                    fontName={tempData.fonts.className}
                    size={tempData.fonts.size}
                  />
                </div>

                {images.logoShow && (
                  <div className="rounded-xl border border-white/20 bg-white/90 p-1.5 shadow-sm shrink-0 mt-0.5">
                    <img
                      src={`${images.logoImage === "" ? tempLogo : images.logoImage}`}
                      className="object-cover w-10 h-10 md:w-11 md:h-11 rounded-lg"
                    />
                  </div>
                )}
              </div>

              {images.profileShow && profileItem.isEnabled && (
                <div className="mt-4">
                  <img
                    src={`${
                      images.profileImage === "" && pathName
                        ? ""
                        : images.profileImage
                        ? images.profileImage
                        : HeadImg
                    }`}
                    className="w-full h-44 md:h-52 object-cover rounded-xl border border-white/20"
                  />
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-white/20 flex gap-3 flex-wrap">
                {profileData.profileIcon &&
                  profileConnectData.map((item, idx) => (
                    <ProfileIcon
                      key={`${item?.type || "icon"}-${idx}`}
                      bgColor="rgba(226,232,240,0.95)"
                      name={item.name}
                      icon={item.icon}
                      item={item}
                      iconColor={tempData.colors.primaryColor}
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
export default TemplateFive;
