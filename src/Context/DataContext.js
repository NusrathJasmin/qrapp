import React, { createContext, useState } from "react";
import mobile from "../assets/images/svg/QR/phone.svg";
import message from "../assets/images/svg/QR/message.svg";
import whatsapp from "../assets/images/svg/QR/Whatsapp.svg";
import telephone from "../assets/images/svg/QR/Telephone.svg";
import location from "../assets/images/svg/QR/Location.svg";
import email from "../assets/images/svg/QR/email.svg";
import work from "../assets/images/Templates/work.jpeg";
import fb from "../assets/images/Templates/fb.jpeg";
import twitter from "../assets/images/Templates/twitr.png";
import insta from "../assets/images/Templates/insta.jpg";
import Youtube from "../assets/images/Templates/youtube.jpeg";
import whatsappLogo from "../assets/images/Templates/whatsapp.jpeg";
import Linkedin from "../assets/images/Templates/linkedin.png";
import { v4 as uuidv4 } from "uuid";

export const FormContext = createContext();

//icons
const iconMap = {
  Whatsapp: whatsapp,
  Mobile: mobile,
  Message: message,
  Telephone: telephone,
  Location: location,
  Email: email,
};
const logomap = {
  Facebook: fb,
  Instagram: insta,
  Twitter: twitter,
  Youtube: Youtube,
  Whatsapp: whatsappLogo,
  Linkedin: Linkedin,
};

export const FormProvider = ({ children }) => {
  const [designColor, setDesignColor] = useState("#608fff");
  const [editItem, setEditItem] = useState([]);
  const [editPrImageData,setEditPrImagedata]=useState("")
  const [editBrImageData,setEditBrImagedata]=useState("")

  const initialItems = [
    {
      name: "Profile",
      type: "Profile",
      isEnabled: true,
      fields: {
        profileData: {
          name: "Contact Name",
          heading: "Title",
          subHeading: "Company",
          profileIcon: true,
        },
        images: {
          profileImage: "",
          logoImage: "",
          profileShow: true,
          logoShow: true,
        },
        profileConnectData: [
          {
            name: "Mobile",
            isEnabled: true,
            type: "Mobile",
            value: "0000000000",
            icon: iconMap["Mobile"],
          },
          {
            name: "Email",
            isEnabled: true,
            type: "Email",
            value: "example@gmail.com",
            icon: iconMap["Email"],
          },
          {
            name: "Message",
            isEnabled: true,
            type: "Message",
            value: "0000000000",
            icon: iconMap["Message"],
          },
        ],
      },
    },
    {
      name: "Heading + Text",
      type: "Heading + Text",
      isEnabled: true,
      fields: {
        about: {
          title: "About",
          description: "Description",
          show_card_background: true,
        },
      },
    },
    {
      name: "Contact Us",
      type: "Contact Us",
      isEnabled: true,
      show_card_background: true,
      fields: {
        contact: [
          {
            type: "Email",
            isEnabled: true,
            label: "Email Label",
            email: "contactme@domain.com",
            icon: iconMap["Email"],
          },
          {
            type: "Contact Number",
            isEnabled: true,
            label: "Phone Label",
            number: "123 456 7890",
            icon: iconMap["Mobile"],
          },
          {
            type: "Address",
            isEnabled: true,
            label: "Address",
            address_line1: "Street",
            address_line2: "Apartment or Suite",
            city: "City",
            state: "State",
            country: "Country",
            zipcode: "Zipcode",
            google_map_url: "https://maps.google.com",
            action_button: true,
            action_button_label: "Direction",
            icon: iconMap["Location"],
          },
        ],
      },
    },
    {
      name: "Images",
      type: "Images",
      isEnabled: true,
      about:{
        title: "Gallery",
        description: "Description",
        enableAbout:true
      },
      fields: {
        aboutImages: [{ id: 1, image: work }],
      },
    },
    {
      name: "Social Links",
      type: "Social Links",
      isEnabled: true,
      show_card_background: true,
      fields: {
        socialLink: [
          {
            name: "Facebook",
            isEnabled: true,
            value: "",
            icon: logomap["Facebook"],
            subtitle: "Follow us on Facebook",
          },
          {
            name: "Instagram",
            isEnabled: true,
            value: "",
            icon: logomap["Instagram"],
            subtitle: "Follow us on Instagram",
          },
          {
            name: "Twitter",
            isEnabled: true,
            value: "",
            icon: logomap["Twitter"],
            subtitle: "Follow us on Twitter",
          },
        ],
      },
    },
    {
      name: "Links",
      type: "Links",
      isEnabled: true,
      show_card_background: true,
      fields: {
        WebLink: [
          {
            id: 1,
            name: "link1",
            isEnabled: true,
            link: "http://89.167.102.77:3000/home",
            title: "title",
            subTitle: "subtitle",
          },
        ],
      },
    },
  ];
  const [items, setItems] = useState(initialItems);
  const [previewItems, setPreviewItems] = useState(initialItems);

  console.log(items);

  const resetToInitialState = () => {
    setItems(initialItems);
  };

  // profile data updation
  const updateProfileData = (name, value, newIsEnabled) => {
    console.log(value);

    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Profile") {
          return {
            ...item,
            isEnabled:
              newIsEnabled !== undefined ? newIsEnabled : item.isEnabled, // Update isEnabled only if provided
            fields:
              name && value // Only update fields.profileData if name and value are provided
                ? {
                    ...item.fields,
                    profileData: {
                      ...item.fields.profileData,
                      [name]:
                        value !== undefined
                          ? value
                          : item.fields.profileData[name],
                    },
                  }
                : item.fields, // Keep fields unchanged if name and value are not provided
          };
        }
        return item; // Keep other items unchanged
      })
    );
  };

  // profile image updation
  const updateImage = (name, value) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Profile") {
          return {
            ...item,
            fields: {
              ...item.fields,
              images: {
                ...item.fields.images,
                [name]: value,
              },
            },
          };
        }
        return item;
      })
    );
  };

  // about update on data
  const updateAbout = (name, value) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Heading + Text") {
          return {
            ...item,
            fields: {
              ...item.fields,
              about: {
                ...item.fields.about,
                [name]: value,
              },
            },
          };
        }
        return item;
      })
    );
  };

  // update social link
  const updateSocialLink = (index, value) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Social Links") {
          const updatedSocialLink = item.fields.socialLink.map((link, idx) => {
            if (idx === index) {
              return { ...link, value: value };
            }
            return link;
          });
          return {
            ...item,
            fields: {
              ...item.fields,
              socialLink: updatedSocialLink,
            },
          };
        }
        return item;
      })
    );
  };

  // adding profile connect
  const addItemsToProfileConnect = (type) => {
    const profileItem = items.find((item) => item.name === "Profile");

    const conData = [...profileItem.fields.profileConnectData];

    conData.push({
      name: type + Date.now(),
      isEnabled: true,
      type: type,
      value: "",
      icon: iconMap[type],
    });

    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Profile") {
          return {
            ...item,
            fields: {
              ...item.fields,
              profileConnectData: conData,
            },
          };
        }
        return item;
      })
    );
  };

  //add link
  const addItemsToLink = () => {
    const linkItem = items.find((item) => item.name === "Links");
    const linkData = [...linkItem.fields.WebLink];
    const id = linkData.length + 1;
    linkData.push({
      id: id,
      name: "link" + id,
      isEnabled: true,
      link: "link",
      title: "title",
      subTitle: "subtitle",
    });

    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.name === "Links") {
          return {
            ...item,
            fields: {
              ...item.fields,
              WebLink: linkData,
            },
          };
        }
        return item;
      })
    );
  };

  //add input component
  const addToItems = (type) => {
    // const id = uuidv4();
    // const name = uuidv4();

    switch (type) {
      case "Button":
        const newButtonItem = {
          name: "Button",
          type: "Button",
          isEnabled: true,
          show_card_background: true,
          fields: {
            // id: id,
            title: "Title",
            description: "Description",
            label: "Visit Site",
            link: "URL",
          },
        };

        setItems((prev) => [...prev, newButtonItem]);
        break;
      case "Description":
        const newDesItem = {
          name: "Description",
          type: "Description",
          isEnabled: true,
          show_card_background: true,
          fields: {
            // id: id,
            title: "Title",
            description: "Description",
          },
        };
        setItems((prev) => [...prev, newDesItem]);
        break;
      case "Video":
        const newVidItem = {
          name: "Video",
          type: "Video",
          isEnabled: true,
          show_card_background: true,
          fields: {
            // id: id,
            url: "",
            embedId: "h3M4bm2EveM",
            title: "My Video",
            description: "",
          },
        };
        setItems((prev) => [...prev, newVidItem]);
        break;

      case "Form":
        const newFormItem = {
          name: "Form",
          type: "Form",
          isEnabled: true,
          show_card_background: true,
          fields: {
            formName: "Contact Us",
            title: "Contact Us",
            description: "Drop your details!",
            // id: id,
            entries: [
              {
                id: 1,
                name: "Full Name",
                value: "",
                type: "text",
                required: false,
              },
            ],
          },
        };
        setItems((prev) => [...prev, newFormItem]);
        break;

      case "Rating":
        const rating = items.find((item) => item.name === "Rating");
        if (!rating) {
          const newRatingItem = {
            name: "Rating",
            type: "Rating",
            isEnabled: true,
            show_card_background: true,
            fields: {
              title: "Rate Us",
              description: "description",
              rating: "",
            },
          };
          setItems((prev) => [...prev, newRatingItem]);
        }
        break;

      case "Other Information":
        const newOtherItem = {
          name: "Other Information",
          type: "Other Information",
          isEnabled: true,
          show_card_background: true,
          fields: {
            // id: id,
            title: "Title",
            description: "Description",
          },
          datas: [{ key: "key", value: "value" }],
        };
        setItems((prev) => [...prev, newOtherItem]);
        break;

      case "PDF Gallery":
        const pdf = items.find((item) => item.name === "PDF Gallery");
        if (!pdf) {
          const newPdf = {
            name: "PDF Gallery",
            type: "PDF Gallery",
            isEnabled: true,
            show_card_background: true,
            fields: {
              title: "PDF Gallery",
              description: "description",
            },
            pdfList: [
              {
                pdfTitle: "Title",
                subTitle: "Description",
                pdfLink: "",
                pdf_file: "",
              },
            ],
          };
          setItems((prev) => [...prev, newPdf]);
        }
        break;
      default:
        break;
    }
  };

  return (
    <FormContext.Provider
      value={{
        designColor,
        setDesignColor,
        items,
        setItems,
        previewItems,
        setPreviewItems,
        updateImage,
        updateAbout,
        updateSocialLink,
        updateProfileData,
        addItemsToProfileConnect,
        addItemsToLink,
        addToItems,
        resetToInitialState,
        editItem,
        setEditItem,
        logomap,
        iconMap,
        editBrImageData,setEditBrImagedata,
        editPrImageData,setEditPrImagedata
      }}
    >
      {children}
    </FormContext.Provider>
  );
};
