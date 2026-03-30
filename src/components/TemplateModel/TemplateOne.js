import { useContext, useEffect, useState } from "react";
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
  const handleImageChange = async (e) => {
    const convertedfile = await convertToBase64(HeadImg);
    updateImage("profileImage", convertedfile);
  };

  useEffect(() => {
    if (!pathName) {
      setTempData((prevState) => ({
        ...prevState,
        colors: {
          primaryColor: "#0f172a",
          secondaryColor: "#e2e8f0",
          primaryProfileTextColor: "#f8fafc",
          secondaryProfileTextColor: "#cbd5e1",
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
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-12 -left-16 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-16 -right-10 w-56 h-56 rounded-full bg-sky-300/20 blur-2xl" />
          </div>

          <div className="relative px-5 py-6 md:px-6 md:py-8">
            <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-5 md:p-6 shadow-[0_18px_50px_rgba(0,0,0,0.28)]">
              <div className="flex flex-col items-center text-center">
                {images.profileShow && profileItem.isEnabled && (
                  <div className="relative mb-4">
                    <div className="absolute inset-0 rounded-full bg-sky-300/35 blur-lg" />
                    <img
                      src={`${
                        images.profileImage === "" && pathName
                          ? ""
                          : images.profileImage
                          ? images.profileImage
                          : HeadImg
                      }`}
                      className="relative w-28 h-28 md:w-32 md:h-32 object-cover rounded-full border-4 border-white/80 shadow-lg"
                    />
                  </div>
                )}

                {images.logoShow && (
                  <div className="mb-3 rounded-xl bg-white/90 p-1.5 shadow-sm">
                    <img
                      src={`${images.logoImage === "" ? tempLogo : images.logoImage}`}
                      className="object-cover w-11 h-11 rounded-lg"
                    />
                  </div>
                )}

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
                  color={tempData.colors.primaryProfileTextColor}
                  fontName={tempData.fonts.className}
                  size={tempData.fonts.size}
                />

                <div className="flex gap-2 flex-wrap justify-center max-w-[240px] mt-4">
                  {profileData.profileIcon &&
                    profileConnectData.map((item, idx) => (
                      <ProfileIcon
                        key={`${item?.type || "icon"}-${idx}`}
                        bgColor="rgba(248,250,252,0.95)"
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
        </div>
      )}
    </>
  );
}
export default TemplateTWo;
