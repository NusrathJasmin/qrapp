import React, { useContext, useEffect, useState } from "react";
import Content from "./Content";
// import { ModalContext } from "../../Context/ModalContext";
import settings from "../../assets/images/svg/settings.svg";
import homeIcon from "../../assets/images/svg/home.svg";
import SettingsContent from "./SettingsContent";
import { useLocation, useParams } from "react-router-dom";
import { QRContext } from "../../Context/QRContext";
import { authAxios } from "../../axiosInstance";
import { FormContext } from "../../Context/DataContext";
import { modifyImageURL } from "../../helpers/modifyImageUrl";
import urlMaker from "../../helpers/UrlMaker";
import { toast } from "react-toastify";
import TemplateContext from "../../Context/TemplateContext";
import AuthContext from "../../Context/AuthContext";
import Spinner from "../HelperComponents/spinner";

function InfoSelection() {
  // const { closePopup} =useContext(ModalContext);
  const { id } = useParams();
  const location = useLocation();
  const [hasFetched, setHasFetched] = useState(false);
  const [isEditLoading, setIsEditLoading] = useState(false);

  const {
    updateQRProps,
    setEdit,
    setQrName,
    setDynamic,
    updateLink,
    setpathEnd,
    resetState,
    setItemtoEdit,
    setQRType,
  } = useContext(QRContext);
  const {
    items,
    setItems,
    resetToInitialState,
    logomap,
    iconMap,
    setEditPrImagedata,
    setEditBrImagedata,
  } = useContext(FormContext);
  const { tempData, setTempData } = useContext(TemplateContext);
  const { userData } = useContext(AuthContext);
  /** When false, user must not open template/design settings (per user_settings). */
  const hidePageSettings =
  String(userData?.user_type || "").toLowerCase() === "user" &&
  userData?.user_settings?.fix_template === true;
    // const [isBulkUpload, setIsBulkUpload] = useState(false);
  const [currentStep, setCurrentStep] = useState("Content");
  // const editArray = [];

  // const close = () => {
  //   closePopup();
  //   setCurrentStep("Content");
  // };

  const itemsMap = {
    profile: "Profile",
    about_me: "Heading + Text",
    contact_us: "Contact Us",
    images: "Images",
    social_media_link: "Social Links",
    other_links: "Links",
    form: "Form",
    buttonlinkitem: "Button",
    description: "Description",
    video_item: "Video",
    rating: "Rating",
    other_info: "Other Information",
    pdf_gallery: "PDF Gallery",
  };

  useEffect(() => {
    if (id && !hasFetched) {
      setIsEditLoading(true);
      console.log("useeeffect in edit");
      authAxios
        .get(`/api/qrcode_contact_app/qrcode_update_retrive/${id}`)
        .then(async (res) => {
          setItemtoEdit(res.data);
          setDynamic(true);
          setpathEnd(res.data?.short_url_code);
          // updateLink(res.data?.short_url_code);
          // setpathEnd(res.data?.short_url_code);
          setQrName(res.data?.name);
          updateQRProps("data", res.data?.short_url);
          updateQRProps("color", res.data?.style?.dot_color);
          updateQRProps("dotType", res.data?.style?.dot_type);
          updateQRProps("cornerSquareType", res.data?.style?.eye_frame_type);
          updateQRProps("cornerSquareColor", res.data?.style?.eye_color);
          updateQRProps("cornerDotColor", res.data?.style?.eye_ball_color);
          updateQRProps("cornerDotType", res.data?.style?.eye_ball_type);
          updateQRProps("bgColor", res.data?.style?.bg_color);
          const base64Logo = res.data?.style?.logo
            ? await modifyImageURL(res.data?.style?.logo)
            : "";
          updateQRProps("logo", base64Logo);

          const style = res.data?.style || {};
          if (style.qr_outline_shape !== undefined)
            updateQRProps("qrOutlineShape", style.qr_outline_shape);
          if (style.qr_outline_color !== undefined)
            updateQRProps("qrOutlineColor", style.qr_outline_color);
          if (style.qr_outline_thickness !== undefined)
            updateQRProps("qrOutlineThickness", style.qr_outline_thickness);
          if (style.qr_outline_dasharray !== undefined)
            updateQRProps("qrOutlineDasharray", style.qr_outline_dasharray);
          if (style.qr_outline_round !== undefined)
            updateQRProps("qrOutlineRound", style.qr_outline_round);
          if (style.qr_outline_decorations !== undefined)
            updateQRProps("qrOutlineDecorations", style.qr_outline_decorations);

          if (style.frame_svg_url !== undefined)
            updateQRProps("frameSvgUrl", style.frame_svg_url);
          if (style.frame_qr_inset_ratio !== undefined)
            updateQRProps("frameQrInsetRatio", style.frame_qr_inset_ratio);
          if (style.frame_qr_offset_x !== undefined)
            updateQRProps("frameQrOffsetX", style.frame_qr_offset_x);
          if (style.frame_qr_offset_y !== undefined)
            updateQRProps("frameQrOffsetY", style.frame_qr_offset_y);
          if (style.frame_qr_scale !== undefined)
            updateQRProps("frameQrScale", style.frame_qr_scale);

          if (style.bg_image !== undefined)
            updateQRProps("bgImage", style.bg_image);
          if (style.bg_image_fit !== undefined)
            updateQRProps("bgImageFit", style.bg_image_fit);
          if (style.bg_image_opacity !== undefined)
            updateQRProps("bgImageOpacity", style.bg_image_opacity);

          const updatedItems = [...items]; // Create a local copy of the items array

          // Update Profile
          if (res.data?.profile) {
            const profileItemIndex = updatedItems.findIndex(
              (item) => item.name === "Profile"
            );
            if (profileItemIndex !== -1) {
              const profileConnectData =
                res.data?.profile?.contact_shortcuts?.map((contact) => ({
                  name: contact.type,
                  isEnabled: true,
                  type: contact.type,
                  value: contact.value,
                  icon: iconMap[contact.type],
                })) || [];
              const profileImageurl = res.data?.profile?.pr_img
                ? await modifyImageURL(res.data?.profile?.pr_img)
                : "";
              if (profileImageurl) setEditPrImagedata(profileImageurl);

              const logoImageurl = res.data?.profile?.br_img
                ? await modifyImageURL(res.data?.profile?.br_img)
                : "";
              if (logoImageurl) setEditBrImagedata(logoImageurl);
              updatedItems[profileItemIndex] = {
                ...updatedItems[profileItemIndex],
                isEnabled: res.data?.profile?.enable_component,
                fields: {
                  profileData: {
                    name: res.data?.profile?.name,
                    heading: res.data?.profile?.desc,
                    subHeading: res.data?.profile?.company,
                    profileIcon: res.data?.profile?.contact_shortcut_enable,
                  },
                  images: {
                    profileImage: profileImageurl,
                    logoImage: logoImageurl,
                    profileShow: res.data?.profile?.show_pr_img,
                    logoShow: res.data?.profile?.show_brand_img,
                  },
                  profileConnectData,
                },
              };
            }
          } else {
            const profileItemIndex = updatedItems.findIndex(
              (item) => item.name === "Profile"
            );
            if (profileItemIndex !== -1) {
              updatedItems[profileItemIndex] = {
                ...updatedItems[profileItemIndex],
                isEnabled: false,
              };
            }
          }

          // Update Heading + Text (About Me)
          const aboutMeItemIndex = updatedItems.findIndex(
            (item) => item.type === "Heading + Text"
          );

          if (aboutMeItemIndex !== -1) {
            updatedItems[aboutMeItemIndex] = {
              ...updatedItems[aboutMeItemIndex],
              isEnabled: !!res.data?.about_me?.enable_component,
              fields: {
                ...updatedItems[aboutMeItemIndex].fields,
                about: res.data?.about_me
                  ? {
                    title: res.data.about_me.title,
                    description: res.data.about_me.desc,
                    show_card_background:
                      res.data.about_me.show_card_background,
                  }
                  : {},
              },
            };
          }

          //update contact details
          const contactUsItemIndex = updatedItems.findIndex(
            (item) => item.type === "Contact Us"
          );

          if (contactUsItemIndex !== -1) {
            updatedItems[contactUsItemIndex] = {
              ...updatedItems[contactUsItemIndex],
              isEnabled: !!res.data?.contact_us?.enable_component,
              show_card_background: res.data?.contact_us?.show_card_background,

              fields: {
                contact: res.data?.contact_us
                  ? (res.data?.contact_us?.value || []).map((contact) => ({
                    ...contact,
                    isEnabled: contact.isEnabled,
                  }))
                  : [],
              },
            };
          }

          // Update Images
          const imageItemIndex = updatedItems.findIndex(
            (item) => item.name === "Images"
          );

          if (imageItemIndex !== -1) {
            let aboutImages = [];

            if (res.data?.images) {
              aboutImages = await Promise.all(
                (res.data?.images?.photo_image || []).map(async (item) => ({
                  id: item.id,
                  image: await modifyImageURL(item.photo),
                }))
              );
              aboutImages.sort((a, b) => a.id - b.id);
            }

            updatedItems[imageItemIndex] = {
              ...updatedItems[imageItemIndex],
              isEnabled: !!res.data?.images?.enable_component,
              fields: {
                aboutImages,
              },
            };
          }

          // Update Social Links
          const socialLinkItemIndex = updatedItems.findIndex(
            (item) => item.name === "Social Links"
          );

          if (socialLinkItemIndex !== -1 && res?.data?.social_media_link) {
            const socialLink =
              res.data?.social_media_link?.social_media_link_and_types.map(
                (item) => ({
                  name: item.social_media_type,
                  isEnabled: true,
                  value: item.url,
                  icon: logomap[item.social_media_type],
                  subtitle: item.subtitle,
                })
              ) || [];

            updatedItems[socialLinkItemIndex] = {
              ...updatedItems[socialLinkItemIndex],
              isEnabled: !!res.data?.social_media_link?.enable_component,
              show_card_background:
                res.data?.social_media_link?.show_card_background,
              fields: {
                ...updatedItems[socialLinkItemIndex].fields,
                socialLink,
              },
            };
          }

          // Update Links
          const linksItemIndex = updatedItems.findIndex(
            (item) => item.name === "Links"
          );

          if (linksItemIndex !== -1 && res?.data?.other_links) {
            const webLink =
              res.data?.other_links?.other_link_types.map((item) => ({
                id: item.id,
                name: item.link_type,
                isEnabled: true,
                link: item.url,
                title: item.title,
                subTitle: item.subtitle,
              })) || [];

            updatedItems[linksItemIndex] = {
              ...updatedItems[linksItemIndex],
              isEnabled: !!res.data?.other_links?.enable_component,
              show_card_background: res.data?.other_links?.show_card_background,
              fields: {
                ...updatedItems[linksItemIndex].fields,
                WebLink: webLink,
              },
            };
          }

          // Update Form
          if (res.data?.form) {
            const data = {
              formName: res.data?.form?.form_name || "",
              title: res.data?.form?.support_form_section[0]?.title || "",
              description: res.data?.form?.support_form_section[0]?.desc || "",
              id: res.data?.form?.order || null,
              entries:
                res.data?.form?.support_form_section[0]?.form_fields_section?.map(
                  (item) => ({
                    id: item.id,
                    name: item.field_name,
                    value: item.field_name,
                    type: item.field_type,
                    required: item.is_required,
                  })
                ) || [],
            };

            const ItemIndex = updatedItems.findIndex(
              (item) => item.type === "Form"
            );

            if (ItemIndex !== -1) {
              updatedItems[ItemIndex] = {
                ...updatedItems[ItemIndex],
                isEnabled: res.data?.form?.enable_component,
                show_card_background: res.data?.form?.show_card_background,
                fields: {
                  ...updatedItems[ItemIndex].fields,
                  ...data,
                },
              };
            } else {
              const Data = {
                type: "Form",
                name: "Form",
                isEnabled: res.data?.form?.enable_component,
                show_card_background: res.data?.form?.show_card_background,
                fields: {
                  ...data,
                },
              };
              updatedItems.push(Data);
            }
          }

          // //button
          if (res.data?.buttonlinkitem) {
            const data = {
              title: res.data?.buttonlinkitem.title,
              description: res.data?.buttonlinkitem.description,
              label: res.data?.buttonlinkitem.button_label,
              link: res.data?.buttonlinkitem.link_url,
            };

            const buttonItemIndex = updatedItems.findIndex(
              (item) => item.type === "Button"
            );

            if (buttonItemIndex !== -1) {
              updatedItems[buttonItemIndex] = {
                ...updatedItems[buttonItemIndex],
                isEnabled: res.data?.buttonlinkitem?.enable_component,
                show_card_background:
                  res.data?.buttonlinkitem?.show_card_background,
                fields: {
                  ...updatedItems[buttonItemIndex].fields,
                  ...data,
                },
              };
            } else {
              const buttonData = {
                type: "Button",
                name: "Button",
                isEnabled: res.data?.buttonlinkitem?.enable_component,
                show_card_background:
                  res.data?.buttonlinkitem?.show_card_background,
                fields: {
                  ...data,
                },
              };
              updatedItems.push(buttonData);
            }
          }

          //Description
          if (res.data?.description) {
            const data = {
              title: res.data?.description.title,
              description: res.data?.description.description,
            };

            const ItemIndex = updatedItems.findIndex(
              (item) => item.type === "Description"
            );

            if (ItemIndex !== -1) {
              updatedItems[ItemIndex] = {
                ...updatedItems[ItemIndex],
                isEnabled: res.data?.description?.enable_component,
                show_card_background: res.data?.description?.show_card_background,
                fields: {
                  ...updatedItems[ItemIndex].fields,
                  ...data,
                },
              };
            } else {
              const Data = {
                type: "Description",
                name: "Description",
                isEnabled: res.data?.description?.enable_component,
                show_card_background: res.data?.description?.show_card_background,
                fields: {
                  ...data,
                },
              };
              updatedItems.push(Data);
            }
          }
          //Video
          if (res.data?.video_item) {
            const data = {
              title: res.data?.video_item.title,
              description: res.data?.video_item.description,
              url: res.data?.video_item.video_url,
              embedId: String(res.data?.video_item?.video_url || "").split("=")[1] || "",
            };

            const ItemIndex = updatedItems.findIndex(
              (item) => item.type === "Video"
            );

            if (ItemIndex !== -1) {
              updatedItems[ItemIndex] = {
                ...updatedItems[ItemIndex],
                isEnabled: res.data?.video_item?.enable_component,
                show_card_background: res.data?.video_item?.show_card_background,
                fields: {
                  ...updatedItems[ItemIndex].fields,
                  ...data,
                },
              };
            } else {
              const Data = {
                type: "Video",
                name: "Video",
                isEnabled: res.data?.video_item?.enable_component,
                show_card_background: res.data?.video_item?.show_card_background,
                fields: {
                  ...data,
                },
              };
              updatedItems.push(Data);
            }
          }

          //Rating
          if (res.data?.rating) {
            const data = {
              title: res.data?.rating.title,
              description: res.data?.rating.description,
            };

            const ItemIndex = updatedItems.findIndex(
              (item) => item.type === "Rating"
            );

            if (ItemIndex !== -1) {
              updatedItems[ItemIndex] = {
                ...updatedItems[ItemIndex],
                isEnabled: res.data?.rating?.enable_component,
                show_card_background: res.data?.rating?.show_card_background,
                fields: {
                  ...updatedItems[ItemIndex].fields,
                  ...data,
                },
              };
            } else {
              const Data = {
                type: "Rating",
                name: "Rating",
                isEnabled: res.data?.rating?.enable_component,
                show_card_background: res.data?.rating?.show_card_background,
                fields: {
                  ...data,
                },
              };
              updatedItems.push(Data);
            }
          }

          //other info
          if (res.data?.other_info) {
            const data = {
              title: res.data?.other_info.title,
              description: res.data?.other_info.description,
            };

            const ItemIndex = updatedItems.findIndex(
              (item) => item.type === "Other Information"
            );

            if (ItemIndex !== -1) {
              updatedItems[ItemIndex] = {
                ...updatedItems[ItemIndex],
                isEnabled: res.data?.other_info?.enable_component,
                show_card_background: res.data?.other_info?.show_card_background,
                fields: data,
                datas: res.data?.other_info?.key_values,
              };
            } else {
              const Data = {
                type: "Other Information",
                name: "Other Information",
                isEnabled: res.data?.other_info?.enable_component,
                show_card_background: res.data?.other_info?.show_card_background,
                fields: {
                  ...data,
                },
                datas: res.data?.other_info?.key_values,
              };
              updatedItems.push(Data);
            }
          }

          //pdf gallery
          if (res.data?.pdf_gallery) {
            const data = {
              title: res.data?.pdf_gallery.title || "",
              description: res.data?.pdf_gallery.description || "",
            };

            const pdfSource = Array.isArray(res.data?.pdf_gallery?.pdf_items)
              ? res.data.pdf_gallery.pdf_items
              : Array.isArray(res.data?.pdf_gallery?.items)
                ? res.data.pdf_gallery.items
                : [];
            const pdfList = pdfSource.map((pdf) => ({
              pdfTitle: pdf.title || "",
              subTitle: pdf.subtitle || "",
              pdfLink: pdf.pdf_url || "",
              pdf_file: pdf.pdf_file ? urlMaker(pdf.pdf_file, "pdfs") : "",
            }));

            const ItemIndex = updatedItems.findIndex(
              (item) => item.type === "PDF Gallery"
            );

            if (ItemIndex !== -1) {
              updatedItems[ItemIndex] = {
                ...updatedItems[ItemIndex],
                isEnabled: res.data?.pdf_gallery?.enable_component ?? false,
                show_card_background: res.data?.pdf_gallery?.show_card_background,
                fields: data,
                pdfList: pdfList,
              };
            } else {
              const Data = {
                type: "PDF Gallery",
                name: "PDF Gallery",
                isEnabled: true,
                fields: data,
                pdfList: pdfList,
              };
              updatedItems.push(Data);
            }
          }
          if (res.data.settings) {
            setTempData({
              id: res.data.settings.template_id, // Default value
              colors: {
                primaryColor: res.data.settings.primary_color,
                secondaryColor: res.data.settings.secondary_color,
                primaryProfileTextColor:
                  res.data.settings.primary_profile_text_color,
                secondaryProfileTextColor:
                  res.data.settings.secondary_profile_text_color,
                primaryTextColor: res.data.settings.primary_text_color,
                secondaryTextColor: res.data.settings.secondary_text_color,
              },
              card: {
                primaryColor: res.data.settings.card_background_primary_color,
                secondaryColor:
                  res.data.settings.card_background_secondary_color,
                borderRange: res.data.settings.card_corners,
                shadow: {
                  color: res.data.settings.card_drop_shadow_color || "#000000",
                  range: {
                    x: res.data.settings.card_drop_shadow_X || 0,
                    y: res.data.settings.card_drop_shadow_Y || 7,
                    blur: res.data.settings.card_drop_shadow_blur || 29,
                    spread: res.data.settings.card_drop_shadow_spread || 0,
                  },
                },
              },
              fonts: {
                name: res.data.settings.font_style,
                className: res.data.settings.font_style,
                size: "",
              },
              passcode: {
                passcodeEnable: res.data.settings.passcode_enable,
                timeout: res.data.settings.passcode_prompt_timeout,
                heading: res.data.settings.passcode_prompt_title,
                description: res.data.settings.passcode_prompt_desc,
                inputLabel: res.data.settings.passcode_prompt_input_label,
                buttonLabel: res.data.settings.passcode_prompt_btn_label,
              },
            });
          }

          const order = Array.isArray(res.data?.order) ? res.data.order : [];
          const editDAtaitem = order
            .map((type) => {
              const typeofItem = itemsMap[type];

              const item = updatedItems.find(
                (item) => item.type === typeofItem
              );
              return item; // Return item directly, even if it's undefined
            })
            .filter(Boolean); // Remove undefined items from the array
          setItems(editDAtaitem.length ? editDAtaitem : updatedItems);
          setHasFetched(true);
        })
        .catch((error) => {
          toast.error(error?.message);
        })
        .finally(() => {
          setIsEditLoading(false);
        });
    }
    console.log(tempData);

  }, [id, hasFetched]);

  useEffect(() => {
    if (hidePageSettings && currentStep === "Settings") {
      setCurrentStep("Content");
    }
  }, [hidePageSettings, currentStep]);

  if (id && isEditLoading && !hasFetched) {
    return (
      <div className="w-full h-auto min-h-screen bg-white shadow-md rounded-2xl md:min-w-[500px] flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="w-full h-auto min-h-screen bg-white shadow-md rounded-2xl md:min-w-[500px]">
      <div className="flex flex-col md:flex-row md:justify-between items-center p-4">
        <h2 className="text-lg md:text-lg font-bold text-black ">
          Digital Business Cards{" "}
        </h2>
        {!hidePageSettings ? (
          currentStep === "Content" ? (
            <img
              src={settings}
              className="w-5 cursor-pointer"
              title="Page Settings"
              onClick={() => setCurrentStep("Settings")}
              alt="settings"
            />
          ) : (
            <img
              src={homeIcon}
              className="w-5 cursor-pointer"
              title="Back to content"
              onClick={() => setCurrentStep("Content")}
              alt="back to content"
            />
          )
        ) : null}
        {/* <div className="hidden md:flex  justify-center gap-2">
          <label className="text-xs md:text-sm text-gray-600">
            Bulk Upload ?
          </label>
          <ToggleButton
            isToggled={isBulkUpload}
            onClick={() => setIsBulkUpload(!isBulkUpload)}
          />
        </div> */}
      </div>
      {/* <div className="flex justify-evenly items-center w-full  mx-auto bg-gray-100 p-2 md:p-5 shadow-md sticky overflow-x-scroll md:overflow-hidden"> */}
      {/* Step 1 */}
      {/* <div className="flex items-center cursor-pointer">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full text-white 
            ${currentStep === "Content" ? "bg-blue-600" : "bg-gray-400"}`}
          >
            1
          </div>
          <div
            className={`ml-2 text-sm font-medium ${
              currentStep === "Content" ? "text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setCurrentStep("Content")}
          >
            Content
            <span className="mx-4 text-gray-400">{">"}</span>

          </div>

        </div> */}

      {/* Step 2 */}
      {/* <div className="flex items-center cursor-pointer">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full text-white 
            ${
              currentStep === "Design / Settings"
                ? "bg-blue-600"
                : "bg-gray-400"
            }`}
          >
            2
          </div>

          <div
            className={`ml-2 text-sm font-medium ${
              currentStep === "Design / Settings"
                ? "text-blue-600"
                : "text-gray-500"
            }`}
            onClick={() => setCurrentStep("Design / Settings")}
          >
            Design 
            <span className="mx-4 text-gray-400">{">"}</span>
          </div>

         
        </div> */}

      {/* Step 3 */}
      {/* <div className="flex items-center cursor-pointer">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full text-white 
            ${currentStep === "QR Code" ? "bg-blue-600" : "bg-gray-400"}`}
          >
            3
          </div>

          <div
            className={`ml-2 text-sm font-medium ${
              currentStep === "QR Code" ? "text-blue-600" : "text-gray-500"
            }`}
            onClick={() => {
              setCurrentStep("QR Code")
              openPopup("color")
            }}
          >
            QR 
          </div>
        </div>
      </div> */}

      {currentStep === "Content" ? <Content /> : ""}
      {!hidePageSettings && currentStep === "Settings" ? (
        <SettingsContent />
      ) : null}
      {/* {currentStep === "Design / Settings" ? <Design /> : ""}
      {currentStep === "QR Code" ? 
        <StylePopup
          action={action}
          setAction={setAction}
          open={isPopupOpen}
          close={close}
          className="top-0"
        />
       : 
        ""
      }  */}
    </div>
  );
}

export default InfoSelection;
