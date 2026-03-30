import aboutSvg from "../../assets/images/svg/element.svg";
import aboutImage from "../../assets/images/hero/about_img.png";
const About = () => {
  return (
    <div className="orido_tm_section" id="about">
      <div className="orido_tm_about">
        <div className="about_in">
       
          <div className="right">
            <span className="element">
              <img className="svg" src={aboutSvg} alt="" />
            </span>
            <div className="orido_tm_main_title">
              <h3>
                <span>Connect instantly with a single scan</span>
              </h3>
            </div>
            <div className="text">
              <p>
                
                Our primary aim is to deliver customized QR codes specifically
                designed for organizations, enhancing the experience for their
                employees. By offering tailored QR solutions, we empower
                businesses to streamline internal processes, facilitate
                efficient communication, and improve access to essential
                resources. These personalized QR codes can be used for various
                purposes, such as employee sign-ins, accessing internal
                information, and managing events, ensuring that each
                organization has a solution that meets its unique operational
                needs. With a focus on user-friendliness and adaptability, our
                customized QR codes not only enhance workplace efficiency but
                also foster a modern, connected environment where employees can
                thrive.
              </p>
            </div>
            <div className="short">
              {/* <div className="orido_tm_boxed_button">
                <a href="" download>
                  Discover More{" "}
                </a>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;
