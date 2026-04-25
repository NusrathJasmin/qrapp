import { useState } from "react";
import AuthPopUp from "../popup/authentificationPopUp";
import { getHostInfo } from "../../helpers/hostMode";

const MobileMenu = () => {
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [action, setAction] = useState("");
  const [toggle, setToggle] = useState(false);
  const { isSubdomain } = getHostInfo();
  const authAction = isSubdomain ? "login" : "signup";
  const authLabel = isSubdomain ? "Login" : "Signup";

  const openPopup = (actionType) => {
    setAction(actionType);
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
  };
  return (
    <div className="orido_tm_mobile_menu">
      <div className="mobile_menu_inner">
        <div className="mobile_in">
          <div className="logo">
            <a href="#">
              {/* <img src={logo} alt="" /> */}
            </a>
          </div>
          <div className="trigger" onClick={() => setToggle(!toggle)}>
            <div
              className={`hamburger hamburger--slider ${
                toggle ? "is-active" : ""
              }`}
            >
              <div className="hamburger-box">
                <div className="hamburger-inner" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="dropdown" style={{ display: toggle ? "block" : "none" }}>
        <div className="dropdown_inner">
          <ul className="anchor_nav">
            <li className="current">
              <a href="#home" className="cursor-pointer">Home</a>
            </li>
            <li>
              <a href="#qr-solutions" className="cursor-pointer">What you can build</a>
            </li>
            <li>
              <a
                className="cursor-pointer"
                href="mailto:mail@abacitechs.com"
                rel="noopener noreferrer"
              >
                Contact
              </a>
            </li>

            <li>
              <a onClick={() => openPopup(authAction)} className="cursor-pointer">
                {authLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>
      {isPopupOpen && (
        <AuthPopUp
          action={action}
          setAction={setAction}
          open={isPopupOpen}
          close={closePopup}
        />
      )}
    </div>
  );
};
export default MobileMenu;
