import React, { useContext, useState } from "react";
import { Modal, Box } from "@mui/material";
import { QRContext } from "../../Context/QRContext";
import { toast } from "react-toastify";
import { authAxios, authAxiosFileUpload } from "../../axiosInstance";
import { FormContext } from "../../Context/DataContext";
import { Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import Spinner from "../HelperComponents/spinner";
import TemplateContext from "../../Context/TemplateContext";
import DashboardSettingsContext from "../../Context/DashboardSettingsContext";
import { buildQrStylePayload } from "../../helpers/buildQrStylePayload";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: window.innerWidth <= 600 ? "90%" : 480,
  maxWidth: "95vw",
  outline: "none",
};

const SaveUrlModal = ({ isOpen, onClose }) => {
  const location = useLocation();
  const isDefaultDbcMode =
    location.state?.mode === "default-dbc-design" ||
    location.pathname.includes("/dashboard/default-dbc-design");
  const {
    setQrName,
    pathEnd,
    qrProps,
    updateQRProps,
    updateLink,
    setpathEnd,
    QRType,
    Dynamic,
    qrName,
    editItem,
    edit,
    resetState,
    itemToEdit,
  } = useContext(QRContext);
  const { id } = useParams();
  const { items, resetToInitialState, editBrImageData, editPrImageData } =
    useContext(FormContext);
  const { tempData,resetTemplateData } = useContext(TemplateContext);
  const { defaultTemplateId, refreshQrTemplates } = useContext(DashboardSettingsContext);
  const navigate = useNavigate();
  const [url, setUrl] = useState(qrProps.data || "37.27.12.222:3000/pages/");
  const [waitingForAxios, setWaitingForAxios] = useState(false);

  const prefix = "89.167.102.77:3000/pages/";

  const isValidHttpUrl = (raw) => {
    const value = String(raw || "").trim();
    if (!value) return false;
    try {
      const parsed = new URL(value);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  };

  const validateButtonAndVideoUrls = () => {
    const buttonItem = items.find((item) => item.type === "Button");
    if (buttonItem?.isEnabled) {
      const buttonUrl = buttonItem?.fields?.link;
      if (!isValidHttpUrl(buttonUrl)) {
        toast.error("Please enter a valid Button URL (http/https).");
        return false;
      }
    }

    const videoItem = items.find((item) => item.type === "Video");
    if (videoItem?.isEnabled) {
      const videoUrl = videoItem?.fields?.url;
      if (!isValidHttpUrl(videoUrl)) {
        toast.error("Please enter a valid Video URL (http/https).");
        return false;
      }
    }

    return true;
  };

  const validatePdfGalleryInputs = () => {
    const pdfItem = items.find((item) => item.type === "PDF Gallery");
    if (!pdfItem?.isEnabled) return true;

    const list = Array.isArray(pdfItem?.pdfList) ? pdfItem.pdfList : [];
    if (!list.length) {
      toast.error("Please add at least one PDF item.");
      return false;
    }

    for (let i = 0; i < list.length; i += 1) {
      const row = list[i] || {};
      const hasFile = Boolean(String(row?.pdf_file || "").trim());
      const link = String(row?.pdfLink || "").trim();
      const hasUrl = Boolean(link);

      if (!hasFile && !hasUrl) {
        toast.error(`PDF item ${i + 1}: upload a file or enter a URL.`);
        return false;
      }
      if (hasUrl && !isValidHttpUrl(link)) {
        toast.error(`PDF item ${i + 1}: enter a valid PDF URL (http/https).`);
        return false;
      }
    }

    return true;
  };

  const dataToSend = () => {
    const style = buildQrStylePayload(qrProps);

    //data
    const data = {
      page: QRType,
      name: qrName,
      qr_type: "Dynamic",
      short_url: qrProps.data,
      short_url_code: pathEnd,
      style: style,
      profile: getProfileData(),
      about_me: getAboutData(),
      contact_us: getContactData(),
      images: getImageData(),
      social_media_link: getSocialLinksData(),
      other_links: getWebLinksData(),
      form: getFormData(),
      appointment_or_calender_link: null,
      buttonlinkitem: getButtonDta(),
      video_item: getVideoData(),
      description: getdescriptionData(),
      rating: getratingData(),
      other_info: getOtherInfoData(),
      pdf_gallery: getPdfData(),
      settings: getSettingsdata(),
    };

    const filteredData = Object.fromEntries(
      Object.entries(data).filter(([key, value]) => value != null)
    );

    return filteredData;
  };
  const getSettingsdata = () => {
    return {
      template_id: tempData.id,
      passcode_enable: tempData.passcode.passcodeEnable,
      passcode: tempData.passcode.code,
      passcode_prompt_timeout: tempData.passcode.timeout,
      passcode_prompt_title: tempData.passcode.heading,
      passcode_prompt_desc: tempData.passcode.description,
      passcode_prompt_input_label: tempData.passcode.inputLabel,
      passcode_prompt_btn_label: tempData.passcode.buttonLabel,
      email_on_scan: false,
      emails: "a@email.com",
      primary_color: tempData.colors.primaryColor,
      secondary_color: tempData.colors.secondaryColor,
      primary_profile_text_color: tempData.colors.primaryProfileTextColor,
      secondary_profile_text_color: tempData.colors.secondaryProfileTextColor,
      primary_text_color: tempData.colors.primaryTextColor,
      secondary_text_color: tempData.colors.secondaryTextColor,
      font_style: tempData.fonts.className,
      font_style_class_name: tempData.fonts.className,

      enable_card_background: true,
      card_background_primary_color: tempData.card.primaryColor,
      card_background_secondary_color: tempData.card.secondaryColor,
      card_corners: tempData.card.borderRange,
      card_drop_shadow_color: tempData.card.shadow.color,
      card_drop_shadow_X: tempData.card.shadow.range.x,
      card_drop_shadow_Y: tempData.card.shadow.range.y,
      card_drop_shadow_blur: tempData.card.shadow.range.blur,
      card_drop_shadow_spread: tempData.card.shadow.range.spread,
      enable_page_loader: false,
      // "page_loader_image":,
      show_page_qr_in_email: true,
    };
  };

  const EditedDta = () => {
    const style = buildQrStylePayload(qrProps);

    // data to send
    const data = {
      page: QRType,
      name: qrName,
      qr_type: "Dynamic",
      short_url: qrProps.data,
      short_url_code: pathEnd,
      style: style,
      profile: getProfileData(),
      about_me: getAboutData(),
      contact_us: getContactData(),
      // images: getImageData(),
      social_media_link: getSocialLinksData(),
      other_links: getWebLinksData(),
      form: getFormData(),
      appointment_or_calender_link: null,
      buttonlinkitem: getButtonDta(),
      video_item: getVideoData(),
      description: getdescriptionData(),
      rating: getratingData(),
      other_info: getOtherInfoData(),
      pdf_gallery: getPdfData(),
      settings:getSettingsdata()
    };

    const filteredData = Object.fromEntries(
      Object.entries(data).filter(([key, value]) => value != null)
    );

    return filteredData;
  };

  const getProfileData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Profile" 
    );

    if (itemIndex !== -1) {
      const profileItem = items[itemIndex];

      let contactShortcuts = [];
      if (profileItem.fields.profileData.profileIcon) {
        contactShortcuts = profileItem.fields.profileConnectData.map(
          (connect, index) => ({
            type: connect.type,
            value: connect.value,
            order: index + 1,
          })
        );
      }

      const result = {
        name: profileItem.fields.profileData.name,
        desc: profileItem.fields.profileData.heading,
        company: profileItem.fields.profileData.subHeading,
        show_pr_img: profileItem.fields.images.profileShow,
        show_brand_img: profileItem.fields.images.logoShow,
        contact_shortcut_enable: profileItem.fields.profileData.profileIcon,
        enable_component: profileItem.isEnabled,
        order: itemIndex,
        contact_shortcuts: contactShortcuts,
      };

      if (profileItem.fields.images.profileShow) {
        if (!edit) {
          result.pr_img = profileItem.fields.images.profileImage;
        } else {
          if (profileItem.fields.images.profileImage !== editPrImageData) {
            result.pr_img = profileItem.fields.images.profileImage;
          }
        }
      }
      if (profileItem.fields.images.logoShow) {
        if (!edit) {
          result.br_img = profileItem.fields.images.logoImage;
        } else {
          if (profileItem.fields.images.logoImage !== editBrImageData) {
            result.br_img = profileItem.fields.images.logoImage;
          }
        }
      }
      return result;
    }

    return null;
  };

  const getAboutData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Heading + Text" 
    );

    if (itemIndex !== -1) {
      const aboutItem = items[itemIndex];

      const result = {
        enable_component: aboutItem.isEnabled,
        title: aboutItem.fields.about.title,
        enable_title_bold: "True",
        enable_title_italics: "True",
        title_text_allignment: "Left",
        desc: aboutItem.fields.about.description,
        enable_desc_bold: "True",
        enable_desc_italics: "True",
        desc_text_allignment: "Left",
        show_card_background: aboutItem.fields.about.show_card_background,
        order: itemIndex,
      };
      return result;
    }

    return null;
  };

  const getContactData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Contact Us" 
    );

    if (itemIndex !== -1) {
      const contactItem = items[itemIndex];

      const Value = contactItem.fields.contact.map((item, index) => ({
        ...item,
        order: index + 1,
      }));

      const result = {
        enable_component: contactItem.isEnabled,
        title: "Contact Us",
        enable_flotting_button: "True",
        flotting_button_text: "Viewe",
        show_card_background: contactItem.show_card_background,
        value: Value,
        order: itemIndex,
      };

      return result;
    }

    return null;
  };

  const getImageData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Images" 
    );

    if (itemIndex !== -1) {
      const imageItem = items[itemIndex];
      const about = imageItem?.about || {};
      const images = imageItem.fields.aboutImages.map((img, index) => ({
        photo: img.image,
        order: index + 1,
      }));

      const result = {
        enable_component: imageItem.isEnabled,
        enable_title_and_desc: about?.enableAbout ? "True" : "False",
        title: String(about?.title || ""),
        enable_title_bold: "True",
        enable_title_italics: "True",
        title_text_allignment: "Left",
        desc: String(about?.description || ""),
        enable_desc_bold: "True",
        enable_desc_italics: "True",
        desc_text_allignment: "Left",
        show_card_background: imageItem?.show_card_background ?? true,
        order: itemIndex,
        photo_image: images,
      };
      return result;
    }

    return null;
  };

  const getSocialLinksData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Social Links" 
    );

    if (itemIndex !== -1) {
      const socialLinks = items[itemIndex].fields.socialLink;
      const result = {
        enable_component: items[itemIndex].isEnabled,
        title: "Images",
        enable_title_bold: "True",
        enable_title_italics: "True",
        title_text_allignment: "Left",
        desc: "test",
        enable_desc_bold: "True",
        enable_desc_italics: "True",
        desc_text_allignment: "Left",
        show_card_background: items[itemIndex].show_card_background,
        order: itemIndex,
        social_media_link_and_types: socialLinks
          .filter((link) => link.isEnabled && link.value !== "")
          .map((link, index) => ({
            social_media_type: link.name,
            url: link.value,
            logo: null,
            title: link.name,
            enable_subtitle: "True",
            subtitle: link.subtitle,
            order: index + 1,
          })),
      };
      return result;
    }

    return null;
  };

  const getWebLinksData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Links" 
    );

    if (itemIndex !== -1) {
      const linksItem = items[itemIndex];
      const result = {
        enable_component: linksItem.isEnabled,
        title: "Web Links",
        enable_title_bold: "True",
        enable_title_italics: "True",
        title_text_allignment: "Left",
        desc: "test",
        enable_desc_bold: "True",
        enable_desc_italics: "True",
        desc_text_allignment: "Left",
        show_card_background: linksItem.show_card_background,
        order: itemIndex,
        other_link_types: linksItem.fields.WebLink.filter(
          (link) => link.isEnabled
        ).map((link, index) => ({
          link_type: "Website",
          url: link.link,
          // logo: "",
          title: link.title,
          enable_subtitle: "True",
          subtitle: link.subTitle,
          order: index + 1,
        })),
      };
      return result;
    }

    return null;
  };

  const getFormData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Form" 
    );

    if (itemIndex !== -1) {
      const formItem = items[itemIndex];
      const result = {
        enable_component: formItem.isEnabled,
        form_name: String(formItem?.fields?.formName || "").trim().slice(0, 30),
        form_type: "Inline",
        allow_to_dismiss_form: "True",
        form_size: "Full Screen",
        show_form: "On Scroll",
        delay_time: 0,
        show_form_once: "True",
        terms_and_conditions_label: "Terms and Condition",
        completion_message_alert_type: "Toast",
        notify_on_submition: "True",
        submition_description: "Thank you for your response",
        show_card_background: formItem.show_card_background,
        order: itemIndex,
        support_form_section: [
          {
            title: formItem.fields.title,
            desc: formItem.fields.description,
            enable_header_image: true,
            // "header_image":""
            enable_title_and_desc: true,
            button_label: "Continue",
            order: 1,
            form_fields_section: formItem.fields.entries.map((entry) => ({
              field_name: String(entry?.name || "").trim().slice(0, 50),
              field_type: entry.type,
              is_required: entry.required,
              error_message: "Required",
            })),
          },
        ],
      };
      return result;
    }

    return null;
  };

  const getButtonDta = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Button" 
    );

    if (itemIndex !== -1) {
      const buttonItem = items[itemIndex];

      const result = {
        enable_component: buttonItem.isEnabled,
        title: buttonItem.fields.title,
        description: buttonItem.fields.description,
        button_label: buttonItem.fields.label,
        link_url: buttonItem.fields.link,
        order: itemIndex,
        show_card_background: buttonItem.show_card_background,
      };
      return result;
    }

    return null;
  };

  const getVideoData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Video" 
    );

    if (itemIndex !== -1) {
      const videoItem = items[itemIndex];

      const result = {
        enable_component: videoItem.isEnabled,
        title: videoItem.fields.title,
        description: videoItem.fields.description,
        video_url: videoItem.fields.url,
        order: itemIndex,
        show_card_background: videoItem.show_card_background,
      };
      return result;
    }

    return null;
  };

  const getdescriptionData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Description" 
    );

    if (itemIndex !== -1) {
      const desItem = items[itemIndex];

      const result = {
        enable_component: desItem.isEnabled,
        title: desItem.fields.title,
        description: desItem.fields.description,
        order: itemIndex,
        show_card_background: desItem.show_card_background,
      };
      return result;
    }

    return null;
  };
  const getratingData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Rating"
    );

    if (itemIndex !== -1) {
      const ratingItem = items[itemIndex];

      const result = {
        enable_component: ratingItem.isEnabled,
        title: ratingItem.fields.title,
        description: ratingItem.fields.description,
        order: itemIndex,
        is_active: true,
        show_card_background: ratingItem.show_card_background,
      };
      return result;
    }

    return null;
  };
  const getOtherInfoData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "Other Information" 
    );

    if (itemIndex !== -1) {
      const otherItem = items[itemIndex];

      const result = {
        enable_component: otherItem.isEnabled,
        title: otherItem.fields.title,
        description: otherItem.fields.description,
        order: itemIndex,
        is_active: true,
        key_values: otherItem.datas,
        show_card_background: otherItem.show_card_background,
      };
      return result;
    }
    return null;
  };
  const getPdfData = () => {
    const itemIndex = items.findIndex(
      (item) => item.type === "PDF Gallery" 
    );

    if (itemIndex !== -1) {
      const pdfItem = items[itemIndex];
      const pdflist = pdfItem.pdfList.map((pdf, index) => {
        const sourceMediaAsset = pdf?.source_media_asset;
        const pdfUrl = String(pdf?.pdfLink || pdf?.pdf_url || "").trim();
        const uploadedValue = String(pdf?.pdf_file || "").trim();

        return {
          title: pdf.pdfTitle,
          subtitle: pdf.subTitle,
          ...(sourceMediaAsset != null && sourceMediaAsset !== ""
            ? { source_media_asset: sourceMediaAsset }
            : {}),
          ...(
            sourceMediaAsset == null || sourceMediaAsset === ""
              ? { pdf_url: pdfUrl || uploadedValue }
              : {}
          ),
          order: index + 1,
        };
      });

      const result = {
        enable_component: pdfItem.isEnabled,
        title: pdfItem.fields.title,
        description: pdfItem.fields.description,
        order: itemIndex,
        pdf_items: pdflist,
        show_card_background: pdfItem.show_card_background,
      };
      return result;
    }
    return null;
  };
  const serializeDbcItems = (list) => {
    if (!Array.isArray(list)) return [];
    return list.map((item, order) => {
      // Store the same shape used by the builder/preview.
      const safe = {
        name: item?.name,
        type: item?.type,
        isEnabled: Boolean(item?.isEnabled),
        order,
        show_card_background: item?.show_card_background,
        fields: item?.fields ?? undefined,
        about: item?.about ?? undefined,
      };
      return safe;
    });
  };

  const handleSave = () => {
    console.log("edit", edit);

    if (isDefaultDbcMode) {
      setWaitingForAxios(true);
      const payload = {
        name: "Default Template",
        page: "Digital Business Card",
        schema: {
          default_dbc_items: serializeDbcItems(items),
          default_template_id: tempData?.id,
          default_template_data: tempData,
        },
      };

      const req = defaultTemplateId
        ? authAxios.patch(
            `/api/qrcode_contact_app/qr_templates/${defaultTemplateId}`,
            payload
          )
        : authAxios.post("/api/qrcode_contact_app/qr_templates", payload);

      req
        .then(() => refreshQrTemplates().catch(() => {}))
        .then(() => {
          toast.success("Default page design saved.");
          setWaitingForAxios(false);
          onClose();
          navigate("/dashboard");
        })
        .catch((error) => {
          setWaitingForAxios(false);
          const msg =
            error.response?.data?.detail ||
            error.response?.data?.message ||
            error.message ||
            "Failed to save default page design.";
          toast.error(msg);
        });
      return;
    }

    if (!edit) {
      if (!validateButtonAndVideoUrls() || !validatePdfGalleryInputs()) return;
      if (!pathEnd) {
        toast.error("Provide a valid name for page");
      } else {
        const data = dataToSend();
        const imageCount = data.images?.length || 0;

        const timeout = imageCount > 2 ? imageCount * 10000 : 10000;
        setWaitingForAxios(true);
        authAxios
          .post("/api/qrcode_contact_app/qrcode_list_create", data, { timeout })
          .then((res) => {
            toast.success("Page saved.");
            setWaitingForAxios(false);
            resetToInitialState();
            resetState();
            resetTemplateData();
            onClose();
            navigate("/dashboard");
          })
          .catch((error) => {
            setWaitingForAxios(false);
            toast.error(error.message);
            // resetToInitialState()
          });
      }
    } else {
      if (!validateButtonAndVideoUrls() || !validatePdfGalleryInputs()) return;
      const data = EditedDta();
      setWaitingForAxios(true);
      authAxios
        .patch(`/api/qrcode_contact_app/qrcode_update_retrive/${id}`, data)
        .then((res) => {
          toast.success("Changes saved.");
          setWaitingForAxios(false);
          resetToInitialState();
          resetState();
          resetTemplateData();
          onClose();
          navigate("/dashboard");
        })
        .catch((error) => {
          setWaitingForAxios(false);
          toast.error(error.message);
          // resetToInitialState()
        });
    }
  };

  const handleSuffixChange = (e) => {
    const newSuffix = e.target.value;
    setUrl(`${prefix}${newSuffix}`);
    setpathEnd(newSuffix);
    updateLink(newSuffix);
  };
  
  const cardClass =
    "bg-white rounded-3xl border border-slate-200/80 shadow-[0_20px_60px_rgba(15,23,42,0.18)] p-5 md:p-7";
  const titleClass = "text-lg font-semibold text-slate-900 tracking-tight";
  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70 focus:border-violet-400 transition-colors";
  const btnCancelClass =
    "w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300 transition-colors";
  const btnSaveClass =
    "w-full sm:w-auto min-w-[120px] inline-flex items-center justify-center rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-400/70 focus:ring-offset-1 transition-colors disabled:opacity-60 disabled:cursor-not-allowed";

  if (edit) {
    return (
      <Modal open={isOpen} onClose={onClose} aria-labelledby="edit-blank-modal">
        <Box sx={modalStyle} className={cardClass}>
          <h2 className={titleClass}>Save Changes!</h2>
          <p className="text-sm text-slate-500 mt-2">
            Apply your latest Digital Business Card updates.
          </p>
          <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
            <button type="button" className={btnCancelClass} onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className={btnSaveClass}
              onClick={handleSave}
              disabled={waitingForAxios}
            >
              {waitingForAxios ? <Spinner /> : "Save"}
            </button>
          </div>
        </Box>
      </Modal>
    );
  }

  return (
    <Modal open={isOpen} onClose={onClose} aria-labelledby="save-url-modal">
      <Box sx={modalStyle} className={cardClass}>
        {isDefaultDbcMode ? (
          <>
            <h2 id="save-url-modal" className={titleClass}>
              Save default page design
            </h2>
            <p className="text-slate-600 text-sm mt-3 mb-6">
              This will save the current digital business card configuration (fields/order, template, and design) as the default for restricted users.
            </p>
          </>
        ) : (
          <>
            <h2 id="save-url-modal" className={titleClass}>
              Provide a name for your QR
            </h2>
            <input
              type="text"
              placeholder="QR name"
              value={qrName}
              onChange={(e) => setQrName(e.target.value)}
              className={`${inputClass} mt-3 mb-4`}
            />
            <h3 className="text-sm font-medium text-slate-700 mb-2">
              Your URL will be
            </h3>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 mb-4">
              <span className="text-slate-500 text-sm whitespace-nowrap">{prefix}</span>
              <input
                type="text"
                value={pathEnd}
                onChange={handleSuffixChange}
                className="flex-1 min-w-0 bg-transparent border-none outline-none text-slate-800 text-sm py-0"
              />
            </div>
            <p className="text-slate-600 text-sm mb-6">
              <strong>Note:</strong> You cannot edit this URL later.
            </p>
          </>
        )}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button type="button" className={btnCancelClass} onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className={btnSaveClass}
            onClick={handleSave}
            disabled={waitingForAxios}
          >
            {waitingForAxios ? <Spinner /> : isDefaultDbcMode ? "Save defaults" : "Save"}
          </button>
        </div>
      </Box>
    </Modal>
  );
};

export default SaveUrlModal;
