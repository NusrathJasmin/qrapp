import { Col, Container, Row } from "reactstrap";
import useClickOutside from "../../useClickOutside";

const AuthPopUp = ({ open, close, children }) => {
  let domNode = useClickOutside(() => {
    close();
  });
  return (
    <div className={`orido_tm_modalbox ${open ? "opened" : ""}`}>
      <div className="box_inner" ref={domNode}>
        <div className="close">
          <a className="c-pointer" onClick={() => close()}>
            <i className="icon-cancel" />
          </a>
        </div>
       <div className="d-flex p-3">
       <div className="row">
            <div className="col-4" style={{backgroundColor:'red',minHeight:'300px'}}>

            </div>
            <div className="col-8" style={{backgroundColor:'blue',minHeight:'300px'}}>

            </div>
            </div>
       </div>
      </div>
    </div>
  );
};

export default AuthPopUp;
