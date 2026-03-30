import React, { createContext, useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { useLocation, useNavigate } from "react-router-dom";
import { authAxios, updateToken } from "../axiosInstance";
import Cookies from "js-cookie"; // Moved up
const AuthContext = createContext({});

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState("");
  const [userData, setUserData] = useState(null);
  const [loggedIn, setLoggedIn] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const isPublicPath = (pathname) => {
    if (!pathname) return false;
    return pathname === "/" || pathname === "/activate-account" || pathname.startsWith("/pages/");
  };

  const setLogOut = (options = {}) => {
    const shouldRedirect = options.redirect !== false;
    const clearAndRedirect = () => {
      setUser("");
      setLoggedIn(false);
      setUserData({});
      document.cookie.split(";").forEach((cookie) => {
        const eqPos = cookie.indexOf("=");
        const name =
          eqPos > -1 ? cookie.substring(0, eqPos).trim() : cookie.trim();
        document.cookie =
          name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
      });
      updateToken("", "");
      if (shouldRedirect) navigate("/");
    };

    authAxios
      .post("/api/users_api/logout")
      .then(clearAndRedirect)
      .catch(clearAndRedirect);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const url = "api/users_api/profile";
        const response = await authAxios.get(url);
        setUser(response.data.user.email);
        setUserData(response.data.user);
        setLoggedIn(true);
      } catch (error) {
        // Error handling logic here
        setLogOut({ redirect: !isPublicPath(location.pathname) });
      }
    };

    // if (!location.pathname.includes("public")) {
    //   fetchData();
    // }
    fetchData();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(
    () => ({
      user,
      setUser,
      userData,
      setUserData,
      setLogOut,
      loggedIn,
      setLoggedIn,
      forgotEmail,
      setForgotEmail,
    }),
    [user, userData, loggedIn, forgotEmail]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

AuthContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthContext;
