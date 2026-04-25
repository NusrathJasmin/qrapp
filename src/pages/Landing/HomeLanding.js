import { useContext, useEffect, useState } from "react";
import AuthPopUp from "../../components/popup/authentificationPopUp.js";
import { useNavigate } from "react-router-dom";
import AuthContext from "../../Context/AuthContext.js";
import { authAxios } from "../../axiosInstance.js";
import { getPreferredAuthAction, getHostInfo } from "../../helpers/hostMode";

const HomeLanding = () => {
  const [modalShow, setModalShow] = useState(false);
  const [action, setAction] = useState("");
  const { setUser, setUserData, setLoggedIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const preferredAction = getPreferredAuthAction();
  const { isSubdomain } = getHostInfo();

  const setLogOut = () => {
    navigate("/");
    setUser("");
    setLoggedIn(false);
    setUserData({});
    document.cookie.split(";").forEach((cookie) => {
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substring(0, eqPos) : cookie;
      document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT";
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const url = "api/users_api/profile";
        const response = await authAxios.get(url);
        setUser(response.data.user.email);
        setUserData(response.data.user);
        navigate("/home");
      } catch (error) {
        setLogOut();
      }
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <AuthPopUp
        action={action}
        setAction={setAction}
        open={modalShow}
        close={() => setModalShow(false)}
      />
      <div className="landing-simple-hero" id="home">
        <div className="landing-simple-hero-inner">
          <div className="landing-hero-content">
            <div className="landing-hero-bg" aria-hidden="true" />
            <div className="landing-hero-content-inner">
              <span className="landing-simple-tag">QR Solutions</span>
              <h1 className="landing-simple-title">
                Sharpen your business with{" "}
                <span className="gradient-text">professional QR</span> experiences
              </h1>
              <p className="landing-simple-desc">
                Turn business cards into dynamic experiences. Customizable QR
                solutions that deliver information, foster connections, and enhance
                engagement—all with a simple scan.
              </p>
              <button
                type="button"
                className="landing-simple-cta"
                onClick={() => {
                  setAction(preferredAction);
                  setModalShow(true);
                }}
              >
                {isSubdomain ? "Log in" : "Get Started"}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
          <div className="landing-hero-visual">
            <span className="landing-hero-orb landing-hero-orb-1" aria-hidden="true" />
            <span className="landing-hero-orb landing-hero-orb-2" aria-hidden="true" />
            <span className="landing-hero-orb landing-hero-orb-3" aria-hidden="true" />
            <div className="landing-hero-qr-mock">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect x="2" y="2" width="8" height="8" rx="1" />
                <rect x="4" y="4" width="4" height="4" fill="#f5f4f8" />
                <rect x="14" y="2" width="8" height="8" rx="1" />
                <rect x="16" y="4" width="4" height="4" fill="#f5f4f8" />
                <rect x="2" y="14" width="4" height="4" rx="0.5" />
                <rect x="8" y="14" width="4" height="4" rx="0.5" />
                <rect x="14" y="14" width="6" height="6" rx="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeLanding;
