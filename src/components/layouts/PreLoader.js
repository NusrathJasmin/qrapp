import { useEffect } from "react";
import { preloader } from "../HelperComponents/utilits";

const PreLoader = () => {
  useEffect(() => {
    preloader();
  }, []);

  return (
    <div id="preloader">
      <div className="preloader_inner">
        <span className="preloader_logo">QRapp</span>
        <div className="preloader_bar" />
      </div>
    </div>
  );
};
export default PreLoader;
