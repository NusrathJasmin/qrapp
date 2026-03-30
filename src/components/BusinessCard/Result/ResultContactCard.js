import React, { useContext } from "react";
import { FormContext } from "../../../Context/DataContext";
import phone from "../../../assets/images/svg/QR/phone.svg";
import navigateIcon from "../../../assets/images/svg/navigation.svg";
import TemplateContext from "../../../Context/TemplateContext";

function ResultContactCard() {
  const { items } = useContext(FormContext);

  const contactItem = items.find((item) => item.name === "Contact Us");
  const contact = contactItem ? contactItem.fields.contact : [];
  const { tempData } = useContext(TemplateContext);
  return (
    contact.length > 0 && (
      <div className="w-full py-4 ">
        <div
          className=" p-2 "
          style={{
            background: contactItem?.show_card_background
              ? tempData.card.primaryColor
              : "",
            borderRadius: `${tempData.card.borderRange}px`,
            boxShadow: `${tempData.card.shadow.range.x}px ${tempData.card.shadow.range.y}px ${tempData.card.shadow.range.blur}px ${tempData.card.shadow.range.spread}px  ${tempData.card.shadow.color}`,
          }}
        >
          <div className="flex items-center flex-col p-2">
            <div className="w-full flex py-2 items-center justify-start">
              {/* <img className="w-6" src={phone} alt="Phone Icon" /> */}
              <h1
                className={`font-bold text-lg ${tempData.fonts.className} ${tempData.fonts.size}`}
                style={{ color: tempData.colors.primaryTextColor }}
              >
                Contact Us
              </h1>
            </div>
            <div
              className="w-full h-[1px]"
              style={{ color: tempData.colors.secondaryTextColor }}
            ></div>
          </div>
          <div className="">
            {contact.map(
              (item, index) =>
                item.isEnabled && (
                  <div
                    key={index}
                    className="flex items-start p-2 border border-gray-300 rounded-lg"
                  >
                    {item.type === "Contact Number" ? (
                      <div>
                        {" "}
                        <svg
                          fill="#000000"
                          style={{
                            width: "25px",
                            height: "25px",
                            fill: tempData.colors.secondaryTextColor,
                          }}
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          xmlnsXlink="http://www.w3.org/1999/xlink"
                          viewBox="0 0 27.442 27.442"
                        >
                          <g>
                            <path d="M19.494,0H7.948C6.843,0,5.951,0.896,5.951,1.999v23.446c0,1.102,0.892,1.997,1.997,1.997h11.546 c1.103,0,1.997-0.895,1.997-1.997V1.999C21.491,0.896,20.597,0,19.494,0z M10.872,1.214h5.7c0.144,0,0.261,0.215,0.261,0.481 s-0.117,0.482-0.261,0.482h-5.7c-0.145,0-0.26-0.216-0.26-0.482C10.612,1.429,10.727,1.214,10.872,1.214z M13.722,25.469 c-0.703,0-1.275-0.572-1.275-1.276s0.572-1.274,1.275-1.274c0.701,0,1.273,0.57,1.273,1.274S14.423,25.469,13.722,25.469z M19.995,21.1H7.448V3.373h12.547V21.1z"></path>
                          </g>
                        </svg>
                      </div>
                    ) : item.type === "Email" ? (
                      <div>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            width: "25px",
                            height: "25px",
                            fill: tempData.colors.secondaryTextColor,
                          }}
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M3.75 5.25L3 6V18L3.75 18.75H20.25L21 18V6L20.25 5.25H3.75ZM4.5 7.6955V17.25H19.5V7.69525L11.9999 14.5136L4.5 7.6955ZM18.3099 6.75H5.68986L11.9999 12.4864L18.3099 6.75Z"
                          />
                        </svg>
                      </div>
                    ) : item.type === "Address" ? (
                      <div>
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          style={{
                            width: "25px",
                            height: "25px",
                            fill: "none",
                          }}
                        >
                          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                          <g
                            id="SVGRepo_tracerCarrier"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          ></g>
                          <g id="SVGRepo_iconCarrier">
                            {" "}
                            <path
                              d="M12 21C15.5 17.4 19 14.1764 19 10.2C19 6.22355 15.866 3 12 3C8.13401 3 5 6.22355 5 10.2C5 14.1764 8.5 17.4 12 21Z"
                              stroke={tempData.colors.secondaryTextColor}
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            ></path>{" "}
                            <path
                              d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"
                              stroke={tempData.colors.secondaryTextColor}
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            ></path>{" "}
                          </g>
                        </svg>
                      </div>
                    ) : (
                      ""
                    )}
                    {item.type === "Address" ? (
                      <div className="pl-3" style={{ maxWidth: "100%" }}>
                        <p
                          className="text-sm  text-slate-400"
                          style={{
                            color: tempData.colors.secondaryTextColor,
                            paddingRight: "30px",
                          }}
                        >
                          {item.address_line1}
                        </p>
                        <p
                          className="text-sm text-slate-400"
                          style={{
                            color: tempData.colors.secondaryTextColor,
                            paddingRight: "30px",
                          }}
                        >
                          {item.address_line2}
                        </p>
                        <p
                          className="text-sm text-slate-400"
                          style={{
                            color: tempData.colors.secondaryTextColor,
                            paddingRight: "30px",
                          }}
                        >
                          {item.city}, {item.state}
                        </p>
                        <p
                          className="text-sm text-slate-400"
                          style={{
                            color: tempData.colors.secondaryTextColor,
                            paddingRight: "30px",
                          }}
                        >
                          {item.country} - {item.zipcode}
                        </p>
                        {item.action_button && (
                          <button className="mt-3 bg-black p-1 px-3 text-xs text-white font-semibold rounded-3xl flex items-center">
                            <img
                              src={navigateIcon}
                              className="w-6"
                              alt="Navigate Icon"
                            />
                            <a
                              href={item.google_map_url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Direction
                            </a>
                          </button>
                        )}
                      </div>
                    ) : item.type === "Email" ? (
                      <div style={{ maxWidth: "100%" }}>
                        <p
                          className="text-sm pl-3 text-slate-400"
                          style={{
                            color: tempData.colors.secondaryTextColor,
                            paddingRight: "30px",
                          }}
                        >
                          {item.email}
                        </p>
                      </div>
                    ) : item.type === "Contact Number" ? (
                      <div style={{ maxWidth: "100%" }}>
                        <p
                          className="text-sm pl-3 text-slate-400"
                          style={{
                            color: tempData.colors.secondaryTextColor,
                            paddingRight: "30px",
                          }}
                        >
                          {item.number}
                        </p>
                      </div>
                    ) : null}
                  </div>
                )
            )}
          </div>
        </div>
      </div>
    )
  );
}

export default ResultContactCard;
