import { useContext, useEffect } from "react";
import { FormContext } from "../../Context/DataContext";
import TemplateContext from "../../Context/TemplateContext";
import HeadImg from "../../assets/images/Templates/temp-one-head-img.jpg";
import { useLocation } from "react-router-dom";
import convertToBase64 from "../../helpers/ImageInBase64";
import tempLogo from "../../assets/images/Templates/twitr.png";
import MainHeading from "../TemplateItems/MainHeading";
import Heading from "../TemplateItems/Heading";
import SubHeading from "../TemplateItems/SubHeading";
import ProfileIcon from "../TemplateItems/ProfileIcon";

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
          primaryColor: "#f8fafc",
          secondaryColor: "#0f172a",
          primaryProfileTextColor: "#0f172a",
          secondaryProfileTextColor: "#475569",
          primaryTextColor: "#0f172a",
          secondaryTextColor: "#334155",
        },
        card: {
          ...prevState.card,
          primaryColor: "#ffffff",
          secondaryColor: "#e2e8f0",
          borderRange: "10",
        },
      }));
    }
  }, []);

  const handleLogoChange = async (e) => {
    const convertedfile = await convertToBase64(tempLogo);
    updateImage("logoImage", convertedfile);
  };

  const handleImageChange = async (e) => {
    const convertedfile = await convertToBase64(HeadImg);
    updateImage("profileImage", convertedfile);
  };

  useEffect(() => {
    if (images.logoImage === "") {
      handleLogoChange();
    }
    if (images.profileImage === "") {
      handleImageChange();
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
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-200/70 blur-3xl" />
            <div className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-indigo-200/50 blur-3xl" />
          </div>

          <div className="relative p-4 md:p-5">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.12)] overflow-hidden">
              {images.profileShow && profileItem.isEnabled && (
                <div className="relative h-44 md:h-52">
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
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/45 via-slate-800/20 to-transparent" />
                </div>
              )}

              <div className="px-5 pb-5 pt-4 md:px-6 md:pb-6">
                <div className="flex items-start justify-between gap-2">
                  <div className={`${images.profileShow ? "-mt-8" : "mt-0"} flex items-center gap-2 min-w-0 flex-1`}>
                    <div className="min-w-0 flex-1 mt-4">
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
                  </div>

                  {images.logoShow ? (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-1.5 shadow-sm shrink-0 mt-0.5">
                      <img
                        src={`${images.logoImage === "" ? tempLogo : images.logoImage}`}
                        className="w-10 h-10 md:w-11 md:h-11 object-cover rounded-lg"
                        alt="Logo"
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 md:w-11 md:h-11 shrink-0" />
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-200 flex gap-3 flex-wrap">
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
        </div>
      )}
    </>
  );
}
export default TemplateTWo;
