import React, { useContext, useMemo, useState } from "react";
import { FormContext } from "../../../Context/DataContext";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { publicAxios } from "../../../axiosInstance";
import { useParams } from "react-router-dom";

const findItem = (items, predicate) => {
  if (!Array.isArray(items)) return null;
  return items.find(predicate) ?? null;
};

const GenerateVCard = () => {
  const { pageId } = useParams();
  const { items } = useContext(FormContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const { contacts, profile, socialLinks } = useMemo(() => {
    const contactsItem = findItem(items, (item) => item.type === "Contact Us");
    const profileItem = findItem(items, (item) => item.type === "Profile");
    const socialItem = findItem(
      items,
      (item) => item.type === "Social Links" || item.name === "Social Links"
    );
    return {
      contacts: Array.isArray(contactsItem?.fields?.contact)
        ? contactsItem.fields.contact
        : [],
      profile: profileItem,
      socialLinks: Array.isArray(socialItem?.fields?.socialLink)
        ? socialItem.fields.socialLink
        : [],
    };
  }, [items]);

  const generateVCard = () => {
    const profileData = profile?.fields?.profileData ?? {};
    const images = profile?.fields?.images ?? {};
    const profileConnectData = Array.isArray(profile?.fields?.profileConnectData)
      ? profile.fields.profileConnectData
      : [];

    const name = profileData.name ?? "";
    const heading = profileData.heading ?? "";
    const subHeading = profileData.subHeading ?? "";
    const profileImage = images.profileImage || null;

    let itemNum = 1;

    let vCardContent = `BEGIN:VCARD
VERSION:3.0
N;CHARSET=UTF-8:${name};;;
FN;CHARSET=UTF-8:${name}
TITLE;CHARSET=UTF-8:${heading}
ORG;CHARSET=UTF-8:${subHeading}
`;

    const whatsappEntry = profileConnectData.find(
      (entry) => entry.type === "WhatsApp" && entry.isEnabled && entry.value
    );
    if (whatsappEntry) {
      vCardContent += `item${itemNum}.TEL;type=WhatsApp:${whatsappEntry.value}\n`;
      vCardContent += `item${itemNum}.X-ABLabel;CHARSET=UTF-8:WhatsApp\n`;
      itemNum += 1;
    }

    if (
      typeof profileImage === "string" &&
      profileImage.startsWith("data:") &&
      profileImage.includes(",")
    ) {
      const base64Data = profileImage.split(",")[1];
      if (base64Data) {
        const chunks = base64Data.match(/.{1,76}/g);
        if (chunks) {
          const formattedBase64 = chunks.join("\n ");
          vCardContent += `PHOTO;ENCODING=BASE64;TYPE=JPEG:\n ${formattedBase64}\n`;
        }
      }
    }

    contacts.forEach((item) => {
      if (!item?.isEnabled) return;
      const n = itemNum;
      switch (item.type) {
        case "Email":
          if (item.email) {
            vCardContent += `item${n}.EMAIL;type="${item.label ?? "Email"}":${item.email}\n`;
            vCardContent += `item${n}.X-ABLabel;CHARSET=UTF-8:${item.label ?? "Email"}\n`;
            itemNum += 1;
          }
          break;

        case "Contact Number":
          if (item.number) {
            vCardContent += `item${n}.TEL;type="${item.label ?? "Phone"}":${item.number}\n`;
            vCardContent += `item${n}.X-ABLabel;CHARSET=UTF-8:${item.label ?? "Phone"}\n`;
            itemNum += 1;
          }
          break;

        case "Address": {
          const {
            address_line1 = "",
            address_line2 = "",
            city = "",
            state = "",
            country = "",
            zipcode = "",
            google_map_url,
          } = item;
          vCardContent += `item${n}.ADR;CHARSET=UTF-8:;;${address_line1} ${address_line2};${city};${state};${zipcode};${country}\n`;
          vCardContent += `item${n}.X-ABLabel;CHARSET=UTF-8:${item.label ?? "Address"}\n`;
          if (google_map_url) {
            vCardContent += `item${n}.URL:${google_map_url}\n`;
          }
          itemNum += 1;
          break;
        }

        default:
          break;
      }
    });

    socialLinks.forEach((link) => {
      if (!link?.isEnabled || !link.value) return;
      const n = itemNum;
      vCardContent += `item${n}.URL:${link.value}\n`;
      vCardContent += `item${n}.X-ABLabel;CHARSET=UTF-8:${link.name ?? "Link"}\n`;
      itemNum += 1;
    });

    vCardContent += "END:VCARD";

    const blob = new Blob([vCardContent], { type: "text/vcard;charset=utf-8" });
    const link = document.createElement("a");
    const safeName = String(name || "contact").replace(/[^\w\-]+/g, "_").slice(0, 80);
    link.href = URL.createObjectURL(blob);
    link.download = `${safeName || "contact"}.vcf`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  };

  const closeModal = () => {
    if (isSubmitting) return;
    setIsModalOpen(false);
    reset({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  const onSubmitDetails = (data) => {
    const shortUrlCode = (pageId || "").trim();
    if (!shortUrlCode) {
      toast.error("Missing page code for contact submission.");
      return Promise.resolve();
    }

    const payload = {
      short_url_code: shortUrlCode,
      name: data.name.trim(),
      email: data.email.trim(),
      phone: (data.phone || "").trim(),
      enquiry: (data.message || "").trim(),
    };

    return publicAxios
      .post("/api/qrcode_contact_app/public_contact_enquiry", payload)
      .then(() => {
        toast.success("Details submitted successfully.");
        closeModal();
      })
      .catch((err) => {
        const message =
          err.response?.data?.detail ||
          err.response?.data?.message ||
          err.message ||
          "Failed to submit details.";
        toast.error(message);
      });
  };

  return (
    <>
      <div className="flex flex-col gap-2 items-center">
        <button
          type="button"
          onClick={generateVCard}
          aria-label="Download contact card as vCard file"
          className="w-full flex items-center justify-center gap-2 bg-gray-800 text-white px-4 py-3 rounded-full shadow-md hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <span className="text-sm font-medium">Download contact card</span>
          <span
            className="flex items-center justify-center w-6 h-6 bg-white text-gray-800 rounded-full text-lg leading-none"
            aria-hidden
          >
            ↓
          </span>
        </button>
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 bg-gray-800 text-white px-4 py-3 rounded-full shadow-md hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          aria-label="Submit your details"
        >
          <span className="text-sm font-medium">Submit details</span>
          <span
            className="flex items-center justify-center w-6 h-6 bg-white text-gray-800 rounded-full text-lg leading-none font-bold"
            aria-hidden
          >
            +
          </span>
        </button>
      </div>

      {isModalOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/50"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-details-modal-title"
        >
          <div
            className="bg-white rounded-2xl shadow-xl border border-slate-200/70 w-full max-w-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-8 pt-8 pb-6">
              <h3 id="submit-details-modal-title" className="text-lg font-semibold text-slate-900">
                Submit your details
              </h3>
              <p className="text-xs text-slate-500 mt-1.5">
                Share your details to send a contact enquiry.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmitDetails)} className="px-8 pb-8 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-600">Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className={`h-10 rounded-xl border px-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/60 bg-slate-50/70 ${
                    errors.name ? "border-red-400 focus:border-red-500 focus:ring-red-500/60" : "border-slate-200 focus:border-violet-500"
                  }`}
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name ? <p className="text-xs text-red-500">{errors.name.message}</p> : null}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-600">Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className={`h-10 rounded-xl border px-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/60 bg-slate-50/70 ${
                    errors.email ? "border-red-400 focus:border-red-500 focus:ring-red-500/60" : "border-slate-200 focus:border-violet-500"
                  }`}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email ? <p className="text-xs text-red-500">{errors.email.message}</p> : null}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-600">
                  Phone <span className="text-slate-400">(optional)</span>
                </label>
                <input
                  type="tel"
                  placeholder="+1 234 567 8900"
                  className="h-10 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 bg-slate-50/70"
                  {...register("phone")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-600">
                  Enquiry <span className="text-slate-400">(optional)</span>
                </label>
                <textarea
                  placeholder="e.g. I would like to know more about your services."
                  rows={4}
                  className="min-h-[100px] py-2.5 rounded-xl border border-slate-200 px-3 text-sm outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 bg-slate-50/70 resize-y"
                  {...register("message")}
                />
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSubmitting}
                  className="h-9 px-5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-9 px-5 rounded-xl bg-violet-600 text-white text-sm font-semibold shadow-md hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default GenerateVCard;
