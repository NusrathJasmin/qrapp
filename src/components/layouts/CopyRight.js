import { Link } from "react-router-dom";

const CopyRight = () => {
  return (
    <div className="orido_tm_section">
      <div className="orido_tm_copyright">
        <div className="container">
          <div className="copyright_inner">
            {/* <div className="logo">
              <Link to="/termsandconditions" target='_blank' className="line_effect" style={{color:'black'}}>Terms & Conditions</Link>
              {/* <img src="img/logo/abaci_count.png" alt="" /> */}
            {/* </div>  */}
            <div className="copy">
              <p>
                © {new Date().getFullYear()} by{" "}
                <a href="https://abacitechs.com/" className="line_effect" target="_blank">
                  abaci.
                </a>{" "}
                All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CopyRight;
