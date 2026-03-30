import React, { useEffect } from "react";

import { Button } from "reactstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProfileMenu from "../CommonForBoth/TopbarDropdown/ProfileMenu";
import logo_new from "../../assets/images/logo_new.png";
import logo_small from "../../assets/images/Abaci.png";
import Notifications from "../Notifications";
import {
  setNotification,
  setNotificationCount,
} from "../../store/Notification";
import { useDispatch } from "react-redux";
import Error from "../../helpers/Error";
import { Toastr } from "../../helpers/Alert";
import { authAxios } from "../../axiosInstance";
import useUnAuthorizedHandler from "../../hooks/useUnAuthorizedHandler";

export default function Header(props) {
  const notification = useSelector(
    (state) => state.notificationSlice.notification_count
  );
  const dispatch = useDispatch();
  const logoutHandler = useUnAuthorizedHandler();

  useEffect(() => {
    const url = "/website_cms/notifications";
    authAxios
      .get(url)
      .then((response) => {
        dispatch(setNotificationCount(response.data.notificationcount));
        dispatch(setNotification(response.data.data));
      })
      .catch((error) => {
        const err_msg = Error(error, logoutHandler);
        Toastr("error", err_msg);
      });
  }, []);

  const toggleFullscreen = () => {
    if (
      !document.fullscreenElement &&
      /* alternative standard method */ !document.mozFullScreenElement &&
      !document.webkitFullscreenElement
    ) {
      // current working methods
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      } else if (document.documentElement.mozRequestFullScreen) {
        document.documentElement.mozRequestFullScreen();
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen(
          Element.ALLOW_KEYBOARD_INPUT
        );
      }
    } else {
      if (document.cancelFullScreen) {
        document.cancelFullScreen();
      } else if (document.mozCancelFullScreen) {
        document.mozCancelFullScreen();
      } else if (document.webkitCancelFullScreen) {
        document.webkitCancelFullScreen();
      }
    }
  };
  return (
    <React.Fragment>
      <header id="page-topbar" className="app-header">
        <div className="app-header-inner">
          <div className="app-header-left">
            <button
              type="button"
              onClick={props.toggleMenu}
              className="app-header-menu-btn d-lg-none"
              id="vertical-menu-btn"
            >
              <i className="ri-menu-2-line align-middle"></i>
            </button>

            <Link to="#" className="app-header-logo">
              <span className="logo-sm">
                <img src={logo_small} alt="" height="32" />
              </span>
              <span className="logo-lg">
                <img src={logo_new} alt="" height="40" />
              </span>
            </Link>
          </div>

          <div className="app-header-right">
            <div className="app-header-notification">
              {notification > 0 && (
                <div
                  style={{
                    position: "absolute",
                    top: "10px",
                    backgroundColor: "red",
                    width: "25px",
                    height: "20px",
                    marginLeft: "25px",
                    borderRadius: "50% 50%",
                  }}
                  className="text-center"
                >
                  <p
                    style={{
                      color: "white",
                      fontSize: "10px",
                      marginTop: "3px",
                    }}
                  >
                    {notification}
                  </p>
                </div>
              )}

              <Notifications />
            </div>

            <div className="dropdown d-none d-lg-inline-block ms-1">
              <Button
                color="none"
                type="button"
                className="header-item noti-icon waves-effect app-header-icon-btn"
                onClick={toggleFullscreen}
              >
                <i className="ri-fullscreen-line"></i>
              </Button>
            </div>

            {/* <NotificationDropdown /> */}

            <ProfileMenu />

            {/* <div className="dropdown d-inline-block">
              <Button
                color="none"
                onClick={props.toggleRightbar}
                type="button"
                className="header-item noti-icon right-bar-toggle waves-effect"
              >
                <i className="ri-settings-2-line"></i>
              </Button>
            </div> */}
          </div>
        </div>
      </header>
    </React.Fragment>
  );
}
