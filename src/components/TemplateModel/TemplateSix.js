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

function TemplateSix({ items: passedItems }) {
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
    setTempData((prevState) => ({
      ...prevState,
      colors: {
        primaryColor: "#ffffff",
        secondaryColor: "#0196c1",
        primaryProfileTextColor: "#000000",
        secondaryProfileTextColor: "#708090",
        primaryTextColor: "#000000",
        secondaryTextColor: "#000000",
      },
      card: {
        ...prevState.card,
        primaryColor: "#F4F4F4",
        secondaryColor: "#cec0c0",
        borderRange: "3",
      },
    }));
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
          className={`flex-1 w-full relative ${tempData.fonts.className} ${tempData.fonts.size}  `}
          style={{
            backgroundColor: tempData.colors.primaryColor,
          }}
        >
          {images.profileShow && profileItem.isEnabled && (
            <div className="w-full flex items-center justify-center flex-col ">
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
            </div>
          )}
          <div 
            className="relative p-5 -mt-10 z-20 rounded-t-3xl"
            style={{ backgroundColor: tempData.colors.primaryColor }}
          >
            <div
              className={`w-full flex items-center justify-between  rounded-t-lg  ${
                images.profileShow ? "mt-0" : "mt-0 bg-black py-2"
              }`}
            >
              {" "}
              <MainHeading
                fontName={tempData.fonts.className}
                size={tempData.fonts.size}
                text={profileData.name}
                color={tempData.colors.primaryProfileTextColor}
              />
              {images.logoShow ? (
                <div
                  style={{  borderRadius: "10px" ,  }}
                >
                  <img
                    src={`${
                      images.logoImage === "" ? tempLogo : images.logoImage
                    }`}
                    className="w-20 h-20 object-cover"
                    alt="Logo"
                  />
                </div>
              ) : (
                <div className="w-20 h-20" /> 
              )}
            </div>
            <div className="py-6 flex  justify-between">
              <div className="max-w-[40%] ">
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
              <div className="flex gap-3  flex-wrap justify-end max-w-[200px]">
                {profileData.profileIcon && (
                  <>
                    {profileConnectData.map((item) => (
                      <ProfileIcon
                        bgColor={tempData.colors.secondaryColor}
                        name={item.name}
                        icon={item.icon}
                        item={item}
                        iconColor={tempData.colors.primaryColor}
                      />
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
export default TemplateSix;
