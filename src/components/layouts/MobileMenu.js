import { useState } from "react";
import logo from "../../assets/images/logo/logo.png";
import AuthPopUp from "../popup/authentificationPopUp";

const MobileMenu = () => {
  const [isPopupOpen, setPopupOpen] = useState(false);
  const [action, setAction] = useState("");
  const [toggle, setToggle] = useState(false);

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
              <a href="#about" className="cursor-pointer">About</a>
            </li>
            <li>
              <a href="#service" className="cursor-pointer">Contact</a>
            </li>

            <li>
              <a onClick={() => openPopup("signup")} className="cursor-pointer">Signup</a>
            </li>
            <li>
              <a onClick={() => openPopup("login")} className="cursor-pointer">Login</a>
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
