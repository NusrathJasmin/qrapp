import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FormContext } from "../../Context/DataContext";
import TemplateContext from "../../Context/TemplateContext";
import convertToBase64 from "../../helpers/ImageInBase64";
import HeadImg from "../../assets/images/Templates/temp-one-head-img.jpg";
import ProfileIcon from "../TemplateItems/ProfileIcon";

function TemplateEight({ items: passedItems }) {
  const { items, updateImage } = useContext(FormContext);
  const resolvedItems = passedItems || items;
  const { setTempData, tempData } = useContext(TemplateContext);
  const location = useLocation();
  const pathName = location.pathname.includes("pages");

  const profileItem = resolvedItems.find((item) => item.name === "Profile");
  let profileData = {};
  let images = {};
  let profileConnectData = [];

  if (profileItem?.fields) {
    ({ profileData, images, profileConnectData } = profileItem.fields);
  }

  const handleImageChange = async () => {
    // Provide a default preview image for the template.
    const convertedfile = await convertToBase64(HeadImg);
    updateImage("profileImage", convertedfile);
  };

  useEffect(() => {
    if (!pathName) {
      // Theme colors used by the template + dependent components (e.g. Achievement).
      setTempData((prevState) => ({
        ...prevState,
        colors: {
          primaryColor: "#ffffff",
          secondaryColor: "#ef4444",
          primaryProfileTextColor: "#ef4444",
          secondaryProfileTextColor: "#6b7280",
          primaryTextColor: "#ef4444",
          secondaryTextColor: "#6b7280",
        },
        card: {
          ...prevState.card,
          primaryColor: "#ffffff",
          secondaryColor: "#fee2e2",
          borderRange: "18",
        },
      }));
    }

    if (images.profileImage === "") handleImageChange();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const profileImgSrc =
    images.profileImage === "" && pathName
      ? ""
      : images.profileImage
        ? images.profileImage
        : HeadImg;

  if (!profileItem?.isEnabled) return null;

  const showIcons = profileData.profileIcon && profileConnectData?.length > 0;

  return (
    <div
      className={`relative w-full overflow-hidden ${tempData.fonts.className} ${tempData.fonts.size}`}
      style={{ backgroundColor: tempData.colors.primaryColor }}
    >
      <div className="px-5 pt-5 pb-2">
        {/* Photo */}
        <div className="relative w-full">
          {images.profileShow ? (
            <img
              src={profileImgSrc}
              className="w-full h-[250px] object-cover rounded-[18px]"
              alt=""
              draggable={false}
            />
          ) : (
            <div className="w-full h-[170px] rounded-[18px] bg-slate-100 flex items-center justify-center text-sm font-medium text-slate-400">
              Add a profile photo
            </div>
          )}

          {/* White name plate overlapping the photo */}
          <div
            className="absolute left-2 right-2 bottom-[-22px] bg-white rounded-[16px] border border-slate-100 shadow-sm px-4 py-3"
          >
            <div
              className="font-extrabold leading-tight"
              style={{
                color: "#ef4444",
                fontSize: 18,
                lineHeight: "20px",
              }}
            >
              {profileData.name}
            </div>
            <div
              className="font-semibold mt-0.5"
              style={{
                color: "#6b7280",
                fontSize: 11,
                lineHeight: "13px",
              }}
            >
              {profileData.heading}
            </div>
          </div>
        </div>

        {/* Icon row */}
        {showIcons ? (
          <div className="mt-8 flex justify-center gap-3">
            {profileConnectData.slice(0, 5).map((item, idx) => (
              <div key={`${item?.type || "icon"}-${idx}`} style={{ transform: "scale(0.82)" }}>
                <ProfileIcon
                  bgColor={tempData.colors.secondaryColor}
                  name={item.name}
                  icon={item.icon}
                  item={item}
                  iconColor="#ffffff"
                />
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default TemplateEight;

