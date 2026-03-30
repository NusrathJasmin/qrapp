import { useSelector } from "react-redux";
import React from "react";
import { Row, Col, Container } from "reactstrap";
import { APP_NAME } from "../../helpers/Constants";

const Footer = () => {
  const tenantDetails = useSelector((state) => state.authSlice.tenantDetails);
  return (
    <React.Fragment>
      <footer className="app-footer">
        <Container fluid>
          <Row className="align-items-center">
            <Col sm={6} className="app-footer-left">
              {new Date().getFullYear()} © {APP_NAME}.
            </Col>
            <Col sm={6} className="app-footer-right">
              <div className="text-sm-end d-none d-sm-block">
                {tenantDetails?.app_type}
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    </React.Fragment>
  );
};

export default Footer;
