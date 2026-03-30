import React, { useContext, useEffect } from "react";
import { FormContext } from "../../../Context/DataContext";
import profile from "../../../assets/images/Templates/profile.png";
import logo from "../../../assets/images/Templates/logo.jpeg";
import MainHeading from "../../TemplateItems/MainHeading";
import Heading from "../../TemplateItems/Heading";
import SubHeading from "../../TemplateItems/SubHeading";
import ProfileIcon from "../../TemplateItems/ProfileIcon";
import tempLogo from "../../../assets/images/Templates/insta.jpg";
import TemplateContext from "../../../Context/TemplateContext";
import convertToBase64 from "../../../helpers/ImageInBase64";

function ResultProfile() {
  const { items, updateImage } = useContext(FormContext);
  const { tempData } = useContext(TemplateContext);
  const profileItem = items.find((item) => item.name === "Profile");
  let profileData = {};
  let images = {};
  let profileConnectData = [];
  if (profileItem && profileItem.fields) {
    ({ profileData, images, profileConnectData } = profileItem.fields);
  }

  if (!profileItem?.isEnabled) return null;

  return (
    <>
      {" "}
      <div className="flex flex-column gap-3 justify-between">
        <MainHeading
          fontName={tempData.fonts.className}
          size={tempData.fonts.size}
          text={profileData.name}
          color={tempData.colors.primaryProfileTextColor}
        />
        {images.logoShow && (
          <div>
            <img
              src={`${images.logoImage === "" ? tempLogo : images.logoImage}`}
              className=" object-cover max-w-[100px]"
            />
          </div>
        )}
      </div>
      <div className="py-6 flex  justify-between">
        <div className="max-w-[40%] ">
          <Heading
            fontName={tempData.fonts.className}
            size={tempData.fonts.size}
            text={profileData.heading}
            color={tempData.colors.primaryProfileTextColor}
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
                // <ProfileIcon
                //   bgColor={primary}
                //   iconColor={primaryProfileTextColor}
                //   Icon={item.icon}
                // />
                <ProfileIcon
                  bgColor={tempData.colors.primaryProfileTextColor}
                  name={item.name}
                  icon={item.icon}
                  item={item}
                  iconColor={tempData.colors.secondaryColor}
                />
              ))}
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default ResultProfile;
