import Popup from "./Popup";
import thumbs from "../../assets/images/thumbs/4-2.jpg";
import CreateAccountForm from "../../components/Auth/Signup";
import LoginForm from "../../components/Auth/Login";
import ForgotPasswordForm from "../../components/Auth/ForgotPassword";
import { Player } from "@lottiefiles/react-lottie-player";
import qr_lottie from "../../assets/lottie/QR-lottie.json";
import '../../assets/css/Authentication/popup.css'
import { Col, Row } from "reactstrap";


const ServicePopup = ({ action, open, close }) => {
  const renderForm = () => {
    switch (action) {
      case "signup":
        return <CreateAccountForm />;
      case "login":
        return <LoginForm />;
      default:
        return <LoginForm />;
    }
  };

  return (
    <Popup open={open} close={close}>
      <Row>
        <Col xl={4} style={{backgroundColor:'red',minHeight:'300px'}}>
        </Col>
        <Col xl={8} style={{backgroundColor:'blue',minHeight:'300px'}}>

        </Col>
      </Row>
      {/* <div className="popup-container">
        <div className="image-section">
          <Player
            autoplay
            loop
            src={qr_lottie}
            style={{ height: "500px", width: "80%" }}
          />
        </div>
        <div className="form-section">
          <div><h2>Welcome</h2> </div>
          <div>{renderForm()}</div>
        </div>
      </div> */}
    </Popup>
  );
};
export default ServicePopup;
