// const ProfileIcon = ({ bgColor, iconColor, Icon }) => {
//   return (
//     <div
//       className="w-14 h-14 rounded-full flex items-center justify-center"
//       style={{ backgroundColor: bgColor }}
//     >
//       {/* Pass iconColor as the fill color */}
//       <Icon style={{ fill: iconColor, height: "32px", width: "32px" }} />
//     </div>
//   );
// };

const ProfileIcon = ({ icon, name, item, bgColor, iconColor }) => {
  const handleIconClick = (item) => {
    if (item.name === "Mobile") {
      window.open(`tel:${item.value}`);
    } else if (item.name === "Email") {
      window.open(`mailto:${item.value}`);
    } else if (item.name === "Message") {
      window.open(`sms:${item.value}`);
    } else if (item.name === "Whatsapp") {
      window.open(`https://wa.me/${item.value}`);
    } else if (item.name === "Telephone") {
      window.open(`tel:${item.value}`);
    } else if (item.name === "Location") {
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${item.value}`
      );
    }
  };
  return (
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center cursor-pointer"
      style={{ background: bgColor }}
      onClick={() => {
        handleIconClick(item);
      }}
    >
      {item.type === "Mobile" ? (
        <svg
          fill={iconColor}
          style={{ width: "25px", height: "50px", fill: iconColor }}
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlnsXlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 27.442 27.442"
        >
          <g>
            <path d="M19.494,0H7.948C6.843,0,5.951,0.896,5.951,1.999v23.446c0,1.102,0.892,1.997,1.997,1.997h11.546 c1.103,0,1.997-0.895,1.997-1.997V1.999C21.491,0.896,20.597,0,19.494,0z M10.872,1.214h5.7c0.144,0,0.261,0.215,0.261,0.481 s-0.117,0.482-0.261,0.482h-5.7c-0.145,0-0.26-0.216-0.26-0.482C10.612,1.429,10.727,1.214,10.872,1.214z M13.722,25.469 c-0.703,0-1.275-0.572-1.275-1.276s0.572-1.274,1.275-1.274c0.701,0,1.273,0.57,1.273,1.274S14.423,25.469,13.722,25.469z M19.995,21.1H7.448V3.373h12.547V21.1z"></path>
          </g>
        </svg>
      ) : item.type === "Email" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "25px", height: "50px", fill: iconColor }}
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M3.75 5.25L3 6V18L3.75 18.75H20.25L21 18V6L20.25 5.25H3.75ZM4.5 7.6955V17.25H19.5V7.69525L11.9999 14.5136L4.5 7.6955ZM18.3099 6.75H5.68986L11.9999 12.4864L18.3099 6.75Z"
          />
        </svg>
      ) : item.type === "Message" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "25px", height: "50px", fill: "none" }}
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
              d="M7 9H17M7 13H17M21 20L17.6757 18.3378C17.4237 18.2118 17.2977 18.1488 17.1656 18.1044C17.0484 18.065 16.9277 18.0365 16.8052 18.0193C16.6672 18 16.5263 18 16.2446 18H6.2C5.07989 18 4.51984 18 4.09202 17.782C3.71569 17.5903 3.40973 17.2843 3.21799 16.908C3 16.4802 3 15.9201 3 14.8V7.2C3 6.07989 3 5.51984 3.21799 5.09202C3.40973 4.71569 3.71569 4.40973 4.09202 4.21799C4.51984 4 5.0799 4 6.2 4H17.8C18.9201 4 19.4802 4 19.908 4.21799C20.2843 4.40973 20.5903 4.71569 20.782 5.09202C21 5.51984 21 6.0799 21 7.2V20Z"
              stroke={iconColor}
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path>{" "}
          </g>
        </svg>
      ) : item.type === "Whatsapp" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "25px", height: "50px" }}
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
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M3.50002 12C3.50002 7.30558 7.3056 3.5 12 3.5C16.6944 3.5 20.5 7.30558 20.5 12C20.5 16.6944 16.6944 20.5 12 20.5C10.3278 20.5 8.77127 20.0182 7.45798 19.1861C7.21357 19.0313 6.91408 18.9899 6.63684 19.0726L3.75769 19.9319L4.84173 17.3953C4.96986 17.0955 4.94379 16.7521 4.77187 16.4751C3.9657 15.176 3.50002 13.6439 3.50002 12ZM12 1.5C6.20103 1.5 1.50002 6.20101 1.50002 12C1.50002 13.8381 1.97316 15.5683 2.80465 17.0727L1.08047 21.107C0.928048 21.4637 0.99561 21.8763 1.25382 22.1657C1.51203 22.4552 1.91432 22.5692 2.28599 22.4582L6.78541 21.1155C8.32245 21.9965 10.1037 22.5 12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5ZM14.2925 14.1824L12.9783 15.1081C12.3628 14.7575 11.6823 14.2681 10.9997 13.5855C10.2901 12.8759 9.76402 12.1433 9.37612 11.4713L10.2113 10.7624C10.5697 10.4582 10.6678 9.94533 10.447 9.53028L9.38284 7.53028C9.23954 7.26097 8.98116 7.0718 8.68115 7.01654C8.38113 6.96129 8.07231 7.046 7.84247 7.24659L7.52696 7.52195C6.76823 8.18414 6.3195 9.2723 6.69141 10.3741C7.07698 11.5163 7.89983 13.314 9.58552 14.9997C11.3991 16.8133 13.2413 17.5275 14.3186 17.8049C15.1866 18.0283 16.008 17.7288 16.5868 17.2572L17.1783 16.7752C17.4313 16.5691 17.5678 16.2524 17.544 15.9269C17.5201 15.6014 17.3389 15.308 17.0585 15.1409L15.3802 14.1409C15.0412 13.939 14.6152 13.9552 14.2925 14.1824Z"
              fill={iconColor}
            ></path>{" "}
          </g>
        </svg>
      ) : item.type === "Telephone" ? (
        <svg
          viewBox="0 0 1024 1024"
          class="icon"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "25px", height: "50px", fill: iconColor }}
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g
            id="SVGRepo_tracerCarrier"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></g>
          <g id="SVGRepo_iconCarrier">
            <path
              d="M737.6 934.4c-342.4 0-624.8-258.4-656.8-600.8v-0.8c-0.8-5.6-1.6-12.8-2.4-19.2 0-4.8-0.8-10.4-0.8-14.4 0.8-70.4 36-135.2 95.2-175.2 30.4-20.8 66.4-32.8 103.2-34.4h12.8c63.2 0 123.2 28 163.2 76.8 44 52.8 58.4 123.2 40.8 192-17.6 68-69.6 121.6-138.4 144l-22.4 7.2 14.4 18.4c63.2 80 140 143.2 228.8 188.8l18.4 9.6 4.8-20c16-72 80.8-125.6 158.4-129.6h8c94.4 0 173.6 72 181.6 164.8 2.4 25.6-1.6 51.2-9.6 76-22.4 62.4-77.6 107.2-144 116.8-4.8 0.8-8.8 0.8-13.6 1.6-13.6-2.4-28-1.6-41.6-1.6zM117.6 328c30.4 324 296.8 568 620 568 12.8 0 26.4-0.8 40-1.6h3.2c2.4 0 4.8 0 7.2-0.8 52.8-7.2 96-43.2 114.4-92 7.2-19.2 9.6-39.2 8-60-5.6-72-69.6-130.4-141.6-130.4h-6.4c-62.4 4-115.2 46.4-130.4 105.6-5.6 20.8-27.2 36.8-50.4 36.8-8 0-15.2-1.6-21.6-4.8-110.4-56-204.8-140.8-274.4-244-4-5.6-4-12.8-1.6-18.4 3.2-6.4 9.6-11.2 16.8-12 74.4-4.8 139.2-56 157.6-125.6 15.2-56.8 2.4-115.2-33.6-158.4-33.6-40-82.4-63.2-134.4-63.2H280c-30.4 1.6-60 12-84.8 28.8-48.8 32-78.4 86.4-78.4 144V312c-0.8 4.8 0 10.4 0.8 16z"
              fill=""
            ></path>
          </g>
        </svg>
      ) : item.type === "Location" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: "25px", height: "50px", fill: "none" }}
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
              stroke={iconColor}
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path>{" "}
            <path
              d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"
              stroke={iconColor}
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path>{" "}
          </g>
        </svg>
      ) : (
        ""
      )}
    </div>
  );
};
export default ProfileIcon;
