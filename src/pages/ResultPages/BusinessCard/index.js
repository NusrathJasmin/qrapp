import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { authAxios, publicAxios } from "../../../axiosInstance";
import { FormContext } from "../../../Context/DataContext";
import { QRContext } from "../../../Context/QRContext";
import { modifyImageURL } from "../../../helpers/modifyImageUrl";
import urlMaker from "../../../helpers/UrlMaker";
import TemplateOne from "../../../components/TemplateModel/TemplateOne";
import TemplateTWo from "../../../components/TemplateModel/TemplateTwo";
import TemplateThree from "../../../components/TemplateModel/TemplateThree";
import Spinner from "../../../components/HelperComponents/spinner";
import TemplateContext from "../../../Context/TemplateContext";
import GenerateVCard from "../../../components/BusinessCard/Result/AddToContact";
import Password from "./Password";
import QRCustomization from "../../../components/Home/DefaultQR";
import QrGenerator from "../../../components/QRGenerator/QrGenerator";
import SimpleQRCodeGenerator from "../../../components/QRTypes/Simple";
import Template from "../../../components/TemplateModel/Template";

function ResultPages() {
  const { pageId } = useParams();
  const { updateQRProps, setPageId, setInfo } = useContext(QRContext);
  const { items, setItems, logomap, iconMap } = useContext(FormContext);
  const { tempData, setTempData } = useContext(TemplateContext);

  const [isResponse, setResponse] = useState(false);
  const [loading, setloading] = useState(true);
  const [passcodeEnabled, setPasscodeEnable] = useState(false);
  const [passcodeData, setPasscodeData] = useState();
  const [passcodeIncorrect, setPasscodeIncorrect] = useState({
    status: false,
    message: "",
  });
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
    other_info: "Other Information",
    pdf_gallery: "PDF Gallery",
  };

  const setData = async (qrData) => {
    setPageId(qrData?.id);
    setInfo(qrData?.scanned_ip_info);
    updateQRProps("data", qrData?.short_url);
    updateQRProps("color", qrData?.style?.dot_color);
    updateQRProps("dotType", qrData?.style?.dot_type);
    updateQRProps("cornerSquareType", qrData?.style?.eye_frame_type);
    updateQRProps("cornerSquareColor", qrData?.style?.eye_color);
    updateQRProps("cornerDotColor", qrData?.style?.eye_ball_color);
    updateQRProps("cornerDotType", qrData?.style?.eye_ball_type);
    updateQRProps("bgColor", qrData?.style?.bg_color);
    const base64Logo = qrData?.style?.logo
      ? await modifyImageURL(qrData?.style?.logo)
      : "";
    updateQRProps("logo", base64Logo);

    const updatedItems = [...items]; // Create a local copy of the items array

    // Update Profile
    if (qrData?.profile) {
      const profileItemIndex = updatedItems.findIndex(
        (item) => item.name === "Profile"
      );
      if (profileItemIndex !== -1) {
        const profileConnectData =
          qrData?.profile?.contact_shortcuts?.map((contact) => ({
            name: contact.type,
            isEnabled: true,
            type: contact.type,
            value: contact.value,
            icon: iconMap[contact.type],
          })) || [];
        const profileImageurl = qrData?.profile?.pr_img || "" ;
        const logoImageurl = qrData?.profile?.br_img || "";

        updatedItems[profileItemIndex] = {
          ...updatedItems[profileItemIndex],
          isEnabled: qrData?.profile?.enable_component,
          fields: {
            profileData: {
              name: qrData?.profile?.name,
              heading: qrData?.profile?.desc,
              subHeading: qrData?.profile?.company,
              profileIcon: qrData?.profile?.contact_shortcut_enable,
            },
            images: {
              profileImage: profileImageurl,
              logoImage: logoImageurl,
              profileShow: qrData?.profile?.show_pr_img,
              logoShow: qrData?.profile?.show_brand_img,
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
    console.log("profile");

    // Update Heading + Text (About Me)
    const aboutMeItemIndex = updatedItems.findIndex(
      (item) => item.type === "Heading + Text"
    );

    if (aboutMeItemIndex !== -1) {
      updatedItems[aboutMeItemIndex] = {
        ...updatedItems[aboutMeItemIndex],
        isEnabled: !!qrData?.about_me?.enable_component,
        fields: {
          ...updatedItems[aboutMeItemIndex].fields,
          about: qrData?.about_me
            ? {
                title: qrData.about_me.title,
                description: qrData.about_me.desc,
                show_card_background: qrData.about_me.show_card_background,
              }
            : {},
        },
      };
    }
    console.log("about");

    //update contact details
    const contactUsItemIndex = updatedItems.findIndex(
      (item) => item.type === "Contact Us"
    );

    if (contactUsItemIndex !== -1) {
      updatedItems[contactUsItemIndex] = {
        ...updatedItems[contactUsItemIndex],
        isEnabled: !!qrData?.contact_us?.enable_component,
        show_card_background: qrData.contact_us.show_card_background,

        fields: {
          contact: qrData?.contact_us
            ? qrData.contact_us.value.map((contact) => ({
                ...contact,
                isEnabled: contact.isEnabled,
              }))
            : [],
        },
      };
    }
    console.log("contact");

    // Update Images
    const imageItemIndex = updatedItems.findIndex(
      (item) => item.name === "Images"
    );

    if (imageItemIndex !== -1) {
      let aboutImages = [];

      if (qrData?.images) {
        aboutImages = await Promise.all(
          qrData.images.photo_image.map(async (item) => ({
            id: item.id,
            image: item.photo || "",
          }))
        );
        aboutImages.sort((a, b) => a.id - b.id);
      }

      updatedItems[imageItemIndex] = {
        ...updatedItems[imageItemIndex],
        isEnabled: !!qrData?.images?.enable_component,
        fields: {
          aboutImages,
        },
      };
    }
    console.log("image");

    // Update Social Links
    const socialLinkItemIndex = updatedItems.findIndex(
      (item) => item.name === "Social Links"
    );

    if (socialLinkItemIndex !== -1 && qrData?.social_media_link) {
      const socialLink =
        qrData?.social_media_link?.social_media_link_and_types.map((item) => ({
          name: item.social_media_type,
          isEnabled: true,
          value: item.url,
          icon: logomap[item.social_media_type],
          subtitle: item.subtitle,
        })) || [];

      updatedItems[socialLinkItemIndex] = {
        ...updatedItems[socialLinkItemIndex],
        isEnabled: !!qrData?.social_media_link?.enable_component,
        show_card_background: qrData.social_media_link.show_card_background,
        fields: {
          ...updatedItems[socialLinkItemIndex].fields,
          socialLink,
        },
      };
    }
    console.log("social");

    // Update Links
    const linksItemIndex = updatedItems.findIndex(
      (item) => item.name === "Links"
    );

    if (linksItemIndex !== -1 && qrData?.other_links) {
      const webLink =
        qrData?.other_links?.other_link_types.map((item) => ({
          id: item.id,
          name: item.link_type,
          isEnabled: true,
          link: item.url,
          title: item.title,
          subTitle: item.subtitle,
        })) || [];

      updatedItems[linksItemIndex] = {
        ...updatedItems[linksItemIndex],
        isEnabled: !!qrData?.other_links?.enable_component,
        show_card_background: qrData.other_links.show_card_background,
        fields: {
          ...updatedItems[linksItemIndex].fields,
          WebLink: webLink,
        },
      };
    }
    console.log("link");

    // Update Form
    if (qrData?.form) {
      const data = {
        formName: qrData?.form?.form_name || "",
        title: qrData?.form?.support_form_section[0]?.title || "",
        description: qrData?.form?.support_form_section[0]?.desc || "",
        id: qrData?.form?.order || null,
        entries:
          qrData?.form?.support_form_section[0]?.form_fields_section?.map(
            (item) => ({
              id: item.id,
              name: item.field_name,
              value: item.field_name,
              type: item.field_type,
              required: item.is_required,
            })
          ) || [],
      };

      const ItemIndex = updatedItems.findIndex((item) => item.type === "Form");

      if (ItemIndex !== -1) {
        updatedItems[ItemIndex] = {
          ...updatedItems[ItemIndex],
          isEnabled: qrData?.form?.enable_component,
          show_card_background: qrData.form.show_card_background,
          fields: {
            ...updatedItems[ItemIndex].fields,
            ...data,
          },
        };
      } else {
        const Data = {
          type: "Form",
          name: "Form",
          isEnabled: qrData?.form?.enable_component,
          show_card_background: qrData.form.show_card_background,
          fields: {
            ...data,
          },
        };
        updatedItems.push(Data);
      }
    }

    // //button
    if (qrData?.buttonlinkitem) {
      const data = {
        title: qrData?.buttonlinkitem.title,
        description: qrData?.buttonlinkitem.description,
        label: qrData?.buttonlinkitem.button_label,
        link: qrData?.buttonlinkitem.link_url,
      };

      const buttonItemIndex = updatedItems.findIndex(
        (item) => item.type === "Button"
      );

      if (buttonItemIndex !== -1) {
        updatedItems[buttonItemIndex] = {
          ...updatedItems[buttonItemIndex],
          isEnabled: qrData?.buttonlinkitem?.enable_component,
          show_card_background: qrData.buttonlinkitem.show_card_background,
          fields: {
            ...updatedItems[buttonItemIndex].fields,
            ...data,
          },
        };
      } else {
        const buttonData = {
          type: "Button",
          name: "Button",
          isEnabled: qrData?.buttonlinkitem?.enable_component,
          show_card_background: qrData.buttonlinkitem.show_card_background,
          fields: {
            ...data,
          },
        };
        updatedItems.push(buttonData);
      }
    }

    //Description
    if (qrData?.description) {
      const data = {
        title: qrData?.description.title,
        description: qrData?.description.description,
      };

      const ItemIndex = updatedItems.findIndex(
        (item) => item.type === "Description"
      );

      if (ItemIndex !== -1) {
        updatedItems[ItemIndex] = {
          ...updatedItems[ItemIndex],
          isEnabled: qrData?.description?.enable_component,
          show_card_background: qrData.description.show_card_background,
          fields: {
            ...updatedItems[ItemIndex].fields,
            ...data,
          },
        };
      } else {
        const Data = {
          type: "Description",
          name: "Description",
          isEnabled: qrData?.description?.enable_component,
          show_card_background: qrData.description.show_card_background,
          fields: {
            ...data,
          },
        };
        updatedItems.push(Data);
      }
    }
    //Video
    if (qrData?.video_item) {
      const data = {
        title: qrData?.video_item.title,
        description: qrData?.video_item.description,
        url: qrData?.video_item.video_url,
        embedId: qrData?.video_item.video_url.split("=")[1],
      };

      const ItemIndex = updatedItems.findIndex((item) => item.type === "Video");

      if (ItemIndex !== -1) {
        updatedItems[ItemIndex] = {
          ...updatedItems[ItemIndex],
          isEnabled: qrData?.video_item?.enable_component,
          show_card_background: qrData.video_item.show_card_background,
          fields: {
            ...updatedItems[ItemIndex].fields,
            ...data,
          },
        };
      } else {
        const Data = {
          type: "Video",
          name: "Video",
          isEnabled: qrData?.video_item?.enable_component,
          show_card_background: qrData.video_item.show_card_background,
          fields: {
            ...data,
          },
        };
        updatedItems.push(Data);
      }
    }

    //Rating
    if (qrData?.rating) {
      const data = {
        title: qrData?.rating.title,
        description: qrData?.rating.description,
      };

      const ItemIndex = updatedItems.findIndex(
        (item) => item.type === "Rating"
      );

      if (ItemIndex !== -1) {
        updatedItems[ItemIndex] = {
          ...updatedItems[ItemIndex],
          isEnabled: qrData?.rating?.enable_component,
          show_card_background: qrData.rating.show_card_background,
          fields: {
            ...updatedItems[ItemIndex].fields,
            ...data,
          },
        };
      } else {
        const Data = {
          type: "Rating",
          name: "Rating",
          isEnabled: qrData?.rating?.enable_component,
          show_card_background: qrData.rating.show_card_background,
          fields: {
            ...data,
          },
        };
        updatedItems.push(Data);
      }
    }

    //other info
    if (qrData?.other_info) {
      const data = {
        title: qrData?.other_info.title,
        description: qrData?.other_info.description,
      };

      const ItemIndex = updatedItems.findIndex(
        (item) => item.type === "Other Information"
      );

      if (ItemIndex !== -1) {
        updatedItems[ItemIndex] = {
          ...updatedItems[ItemIndex],
          isEnabled: qrData?.other_info?.enable_component,
          show_card_background: qrData.other_info.show_card_background,
          fields: data,
          datas: qrData?.other_info?.key_values,
        };
      } else {
        const Data = {
          type: "Other Information",
          name: "Other Information",
          isEnabled: qrData?.other_info?.enable_component,
          show_card_background: qrData.other_info.show_card_background,
          fields: {
            ...data,
          },
          datas: qrData?.other_info?.key_values,
        };
        updatedItems.push(Data);
      }
    }

    //pdf gallery
    if (qrData?.pdf_gallery) {
      const data = {
        title: qrData?.pdf_gallery.title || "",
        description: qrData?.pdf_gallery.description || "",
      };

      const pdfList = qrData?.pdf_gallery.pdf_items.map((pdf) => ({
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
          isEnabled: qrData?.pdf_gallery?.enable_component ?? false,
          show_card_background: qrData.pdf_gallery.show_card_background,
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
    console.log(qrData.settings);

    if (qrData?.settings) {
      setTempData({
        id: qrData.settings.template_id,
        colors: {
          primaryColor: qrData.settings.primary_color,
          secondaryColor: qrData.settings.secondary_color,
          primaryProfileTextColor: qrData.settings.primary_profile_text_color,
          secondaryProfileTextColor:
            qrData.settings.secondary_profile_text_color,
          primaryTextColor: qrData.settings.primary_text_color,
          secondaryTextColor: qrData.settings.secondary_text_color,
        },
        card: {
          primaryColor: qrData.settings.card_background_primary_color,
          secondaryColor: qrData.settings.card_background_secondary_color,
          borderRange: qrData.settings.card_corners,
          shadow: {
            color: qrData.settings.card_drop_shadow_color,
            range: {
              x: qrData.settings.card_drop_shadow_X ,
              y: qrData.settings.card_drop_shadow_Y ,
              blur: qrData.settings.card_drop_shadow_blur ,
              spread: qrData.settings.card_drop_shadow_spread,
            },
          },
        },
        fonts: {
          name: qrData.settings.font_style,
          className: qrData.settings.font_style,
          size: "",
        },
        passcode: {
          passcodeEnable: qrData.settings.passcode_enable,
          timeout: qrData.settings.passcode_prompt_timeout,
          heading: qrData.settings.passcode_prompt_title,
          description: qrData.settings.passcode_prompt_desc,
          inputLabel: qrData.settings.passcode_prompt_input_label,
          buttonLabel: qrData.settings.passcode_prompt_btn_label,
        },
      });
    }
    const editDAtaitem = qrData?.order
      .map((type) => {
        const typeofItem = itemsMap[type];

        const item = updatedItems.find((item) => item.type === typeofItem);
        return item; // Return item directly, even if it's undefined
      })
      .filter(Boolean); // Remove undefined items from the array
    setItems(editDAtaitem);
    setloading(false);
  };

  const handleSubmitOtp = (passcode) => {
    console.log(passcode, "passcode>>>>>>>>>>>>");

    publicAxios
      .get(
        `/api/qrcode_contact_app/public_qrcode_details/${pageId}?pass_code=${passcode}`
      )
      .then(async (res) => {
        setloading(true);
        setPasscodeEnable(false);
        const data = res?.data;
        const pageNorm = String(data?.page || "")
          .trim()
          .toLowerCase()
          .replace(/\s+/g, " ");
        const pdfUrl = data?.pdf_item?.pdf_url;
        if (
          (pageNorm === "pdf item" || pageNorm === "pdf") &&
          pdfUrl
        ) {
          window.location.replace(String(pdfUrl).trim());
          return;
        }
        await setData(data);
      })
      .catch((error) => {
        if (error.status == "400") {
          setPasscodeIncorrect({
            status: "true",
            message: "Please enter a valid passcode",
          });
        }
        console.log(error, "error");
      });
  };

  useEffect(() => {
    console.log("Updated tempData:", tempData);
  }, [tempData]); // This will log tempData when it updates

  useEffect(() => {
    setloading(true);
    publicAxios
      .get(
        `/api/qrcode_contact_app/public_qrcode_details/${pageId}`
      )
      .then(async (res) => {
        const data = res?.data;
        if (data?.passcode_enable) {
          setPasscodeEnable(true);
          setPasscodeData(data);
          setloading(false);
          return;
        }
        const pageNorm = String(data?.page || "")
          .trim()
          .toLowerCase()
          .replace(/\s+/g, " ");
        const pdfUrl = data?.pdf_item?.pdf_url;
        if (
          (pageNorm === "pdf item" || pageNorm === "pdf") &&
          pdfUrl
        ) {
          window.location.replace(String(pdfUrl).trim());
          return;
        }
        setResponse(true);
        await setData(data);
      })
      .catch(() => {
        setloading(false);
      });
  }, [pageId]);

  if (loading) {
    return (
      <div className="w-[100%] h-[100vh] fixed flex items-center justify-center">
        <Spinner width={50} height={50} />
      </div>
    );
  }
  if (passcodeEnabled) {
    return (
      <Password
        data={passcodeData}
        handleSubmitOtp={handleSubmitOtp}
        passcodeIncorrect={passcodeIncorrect}
      />
    );
  }

  return (
    <div
      className="w-screen min-h-screen flex items-start justify-center px-4 py-5 md:py-8"
      style={{ backgroundColor: "#2b2f4a" }}
    >
      {isResponse && (
        <div
          className="w-full max-w-[580px] rounded-[24px] overflow-hidden shadow-2xl border border-white/10"
          style={{
            backgroundColor: tempData.colors.primaryColor,
          }}
        >
          {tempData?.id && <Template id={tempData.id} items={items} />}
        </div>
      )}

      <div
        className="fixed bottom-4 right-4"
        style={{
          zIndex: 1000,
        }}
      >
        <GenerateVCard />
      </div>
      {/* <div
        className="fixed bottom-4 left-4 p-1 bg-gray-800"
        style={{
          zIndex: 1000,
        }}
      >
        <SimpleQRCodeGenerator size={50} />
      </div> */}
    </div>
  );
}

export default ResultPages;
