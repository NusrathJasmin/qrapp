import React from "react";
import { Container, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
// import errorImg from "../../../assets/images/error-img.png";
export default function Error404() {
  return (
    <React.Fragment>
      <div className="my-5 pt-5">
        <Container>
          <Row>
            <Col lg={12}>
              <div className="text-center my-5">
                <h1 className="fw-bold text-error">
                  404 {/* <span className="error-text"> */}
                  {/* 0<img src={errorImg} alt="" className="error-img" /> */}
                  {/* </span>{" "} */}
                  {/* 4 */}
                </h1>
                <h3 className="text-uppercase">Sorry, page not found</h3>
                <div className="mt-5 text-center">
                  <Link
                    to="/erp/"
                    className="btn btn-primary waves-effect waves-light"
                  >
                    Back to Dashboard
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  );
}
