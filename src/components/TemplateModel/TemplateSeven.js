import { useContext, useEffect } from "react";
import { FormContext } from "../../Context/DataContext";
import TemplateContext from "../../Context/TemplateContext";
import HeadImg from "../../assets/images/Templates/temp-one-head-img.jpg";
import { useLocation } from "react-router-dom";
import convertToBase64 from "../../helpers/ImageInBase64";
import tempLogo from "../../assets/images/Templates/twitr.png";
import ProfileIcon from "../TemplateItems/ProfileIcon";

const BRAND_ORANGE = "#ff6b00";

function TemplateSeven({ items: passedItems }) {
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

  const handleImageChange = async () => {
    const convertedfile = await convertToBase64(HeadImg);
    updateImage("profileImage", convertedfile);
  };

  const handleLogoChange = async () => {
    const convertedfile = await convertToBase64(tempLogo);
    updateImage("logoImage", convertedfile);
  };

  useEffect(() => {
    if (!pathName) {
      setTempData((prevState) => ({
        ...prevState,
        colors: {
          primaryColor: "#0a1628",
          secondaryColor: BRAND_ORANGE,
          primaryProfileTextColor: "#ffffff",
          secondaryProfileTextColor: "#ffffff",
          primaryTextColor: "#0f172a",
          secondaryTextColor: "#64748b",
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

  useEffect(() => {
    if (images.logoImage === "") {
      handleLogoChange();
    }
  }, []);

  const profileImgSrc =
    images.profileImage === "" && pathName
      ? ""
      : images.profileImage
        ? images.profileImage
        : HeadImg;

  const companyLine = profileData.subHeading?.trim() || "";
  const jobTitle = profileData.heading?.trim() || "";

  return (
    <>
      {profileItem?.isEnabled && (
        <div
          className={`relative flex min-h-0 flex-1 flex-col overflow-hidden ${tempData.fonts.className} ${tempData.fonts.size}`}
          style={{ backgroundColor: tempData.colors.primaryColor }}
        >
          <div className="relative flex flex-1 flex-col px-3 pb-6 pt-5 md:px-4">
            {/* Top brand row — logo + company (like reference) */}
            <div className="mb-4 flex items-center gap-3">
              {images.logoShow ? (
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-white/25"
                  style={{ backgroundColor: BRAND_ORANGE }}
                >
                  <img
                    src={`${images.logoImage === "" ? tempLogo : images.logoImage}`}
                    className="h-8 w-8 rounded-full object-cover"
                    alt=""
                  />
                </div>
              ) : (
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white ring-2 ring-white/25"
                  style={{ backgroundColor: BRAND_ORANGE }}
                >
                  {(companyLine || profileData.name || "?").charAt(0).toUpperCase()}
                </div>
              )}
              <span className="min-w-0 flex-1 text-sm font-semibold tracking-tight text-white md:text-base">
                {companyLine || profileData.name || "\u00a0"}
              </span>
            </div>

            {/* Card frame — white rim on navy */}
            <div className="mx-auto w-full max-w-[420px] flex-1 overflow-hidden rounded-2xl border-[3px] border-white bg-white shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              {/* Orange title band */}
              <div className="px-5 py-4" style={{ backgroundColor: BRAND_ORANGE }}>
                <h2
                  className={`text-lg font-black uppercase leading-tight tracking-wide text-white sm:text-xl ${tempData.fonts.className}`}
                >
                  {profileData.name}
                </h2>
                {jobTitle ? (
                  <p
                    className={`mt-1.5 text-sm italic text-white/95 sm:text-[15px] ${tempData.fonts.className}`}
                    style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
                  >
                    {jobTitle}
                  </p>
                ) : null}
              </div>

              {/* Portrait + floating action row on photo */}
              <div className="relative min-h-[280px] bg-stone-200">
                {images.profileShow && profileItem.isEnabled ? (
                  <img
                    src={profileImgSrc}
                    className="min-h-[300px] w-full object-cover object-top"
                    alt=""
                  />
                ) : (
                  <div
                    className="flex min-h-[300px] w-full items-center justify-center text-sm font-medium text-white/80"
                    style={{
                      background: `linear-gradient(180deg, ${BRAND_ORANGE} 0%, #0a1628 100%)`,
                    }}
                  >
                    Add a profile photo
                  </div>
                )}

                {profileData.profileIcon && profileConnectData.length > 0 ? (
                  <div className="pointer-events-auto absolute inset-x-0 bottom-0 flex justify-center gap-3 px-4 pb-5 pt-16">
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent" />
                    <div className="relative z-[1] flex flex-wrap justify-center gap-3">
                      {profileConnectData.map((item, idx) => (
                        <ProfileIcon
                          key={`${item?.type || "icon"}-${idx}`}
                          bgColor={BRAND_ORANGE}
                          name={item.name}
                          icon={item.icon}
                          item={item}
                          iconColor="#ffffff"
                        />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default TemplateSeven;
