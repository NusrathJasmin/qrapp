// import Head from "next/head";
import { Fragment, useEffect } from "react";
import ImageView from "../popup/ImageView";
import VideoPopup from "../popup/VideoPopup";
import {
  dataImage,
  hashtag_,
  imgToSVG,
  scrollSection,
  stickyNav,
} from "../HelperComponents/utilits";
import PreLoader from "./PreLoader";
const Layout = ({ children }) => {
  useEffect(() => {
    imgToSVG();
    dataImage();
    hashtag_();
    window.addEventListener("scroll", stickyNav);
    window.addEventListener("scroll", scrollSection);
  }, []);

  return (
    <div>
      {/* <Head>
        <title>Abacicount</title>
      </Head> */}
      <PreLoader />
      <ImageView />
      <VideoPopup />
      <div className="orido_tm_all_wrap" data-magic-cursor="show">
        {children}
      </div>
    </div>
  );
};
export default Layout;
