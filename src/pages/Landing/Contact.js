import elements from "../../assets/images/svg/elements.svg";
import element2 from "../../assets/images/svg/element-2.svg";
import instalogo from "../../assets/images/svg/social/instagarm.svg";
import facebooklogo from "../../assets/images/svg/social/facebook.svg";

const Contact = () => {
  return (
    <div className="orido_tm_section" id="contact">
      <div className="orido_tm_contact">
        <div className="container">
          <div className="infobox">
            {/* <div className="video_button">
              <a
                className="popup-youtube"
                href="https://www.youtube.com/watch?v=7e90gBu4pas"
              >
                <img
                  className="anim_circle"
                  src="img/contact/video.png"
                  alt=""
                />
                <img className="svg" src="img/svg/play.svg" alt="" />
              </a>
            </div> */}
            <div className="text">
              <h3 style={{ fontSize: "40px" }}>
                Contact QRapp - Your Partner in Customized QR Solutions
              </h3>
              <p>
                At QRapp, we’re dedicated to supporting you throughout your
                journey in implementing customized QR solutions for your
                organization. We recognize that effective communication is
                vital, and we value your questions, feedback, and inquiries.
                Whether you need assistance with setup, want to explore
                features, or seek guidance on best practices, our team is here
                to help you every step of the way.
              </p>
            </div>
            {/* <div className="orido_tm_boxed_button">
              <a className="anchor" href="http://zaair.ae:3000/app/register">
                Start Trial
                <img className="svg" src={sendLogo} alt="" />
              </a>
            </div> */}
          </div>
          <div className="connect">
            <div className="left">
              <ul>
                <li>
                  <span className="name">Call:</span>
                  <p>
                    <a className="line_effect" href="tel:+971 55 1997850">
                      +971 4 4269040
                    </a>
                  </p>
                </li>
                <li>
                  <span className="name">Email:</span>
                  <p>
                    <a className="line_effect" href="mailto:support@zaair.ae">
                      support@zaair.ae
                    </a>
                  </p>
                </li>
              </ul>

              <li>
                <span className="name">Address</span>
                <p
                  style={{
                    marginBottom: "8px",
                    fontWeight: "normal",
                    fontSize: "16px",
                  }}
                >
                  Dubai Office Abaci FZCO{" "}
                </p>
                <p
                  style={{
                    marginBottom: "8px",
                    fontWeight: "normal",
                    fontSize: "16px",
                  }}
                >
                  #001, Building A1,{" "}
                </p>
                <p
                  style={{
                    marginBottom: "8px",
                    fontWeight: "normal",
                    fontSize: "16px",
                  }}
                >
                  IFZA Silicon Oasis Freezone,
                </p>
                <p
                  style={{
                    marginBottom: "8px",
                    fontWeight: "normal",
                    fontSize: "16px",
                  }}
                >
                  Dubai, United Arab Emirates
                </p>
                <p
                  style={{
                    marginBottom: "8px",
                    fontWeight: "normal",
                    fontSize: "16px",
                  }}
                >
                  Email :{" "}
                  <a className="line_effect" href="mailto:mail@abacitechs.com">
                    mail@abacitechs.com
                  </a>
                </p>
              </li>
            </div>
            <div className="right">
              <div className="orido_tm_follow">
                <span>Follow us:</span>
                <ul>
                  <li>
                    <a
                      href="https://instagram.com/abacitechs?igshid=MzRlODBiNWFlZA=="
                      target="_blank"
                    >
                      <img className="svg" src={instalogo} alt="" />
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://m.facebook.com/p/Abaci-Technologies-Pvt-Ltd-100063893627327/"
                      target="_blank"
                    >
                      <img className="svg" src={facebooklogo} alt="" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <span className="element">
          <img className="svg" src={elements} alt="" />
        </span>
        <span className="element2">
          <img className="svg" src={element2} alt="" />
        </span>
      </div>
    </div>
  );
};
export default Contact;
