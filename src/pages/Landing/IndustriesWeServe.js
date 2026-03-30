import { Fragment, useEffect, useState } from "react";
import toparrow from "../../assets/images/svg/top-arrow.svg";
import { filter_hashtag } from "../../components/HelperComponents/utilits";
import tab1Logo from "../../assets/images/tab1Logo.png";
import tab2Logo from "../../assets/images/tab2Logo.png";
import tab3Logo from "../../assets/images/tab3Logo.png";
import qr from "../../assets/images/advantages/qr.jpg"

const images = ["", tab1Logo, tab2Logo, tab3Logo];

const IndustriesWeServe = () => {
  const [activeTab, setActiveTab] = useState(1);
  const activeContentTab = (value) => (activeTab == value ? "current" : "");

  // useEffect(() => {
  //   filter_hashtag();
  // }, [activeTab]);

  return (
    <div>
      <div className="orido_tm_section">
        <div className="orido_tm_informations">
          <div className="container">
            <div className="informations_inner">
              <div className="left">
                <div className="orido_tm_main_title">
                  <h3>
                    <span>
                      App
                      <br />
                      Highlights
                    </span>
                  </h3>
                </div>
                <div className="text">
                  <img
                    src={qr}
                    className="slideInLeft fade-in-image"
                  />
                </div>
              </div>
              <div className="right">
                {/* <div className="filter">
                  <ul>
                    <li>
                      <a
                        className={`c-pointer ${activeContentTab(1)}`}
                        onClick={() => setActiveTab(1)}
                        data-tab="tab_1"
                      >
                        <span>Malls</span>{" "}
                        <img className="svg" src={toparrow} alt="" />
                      </a>
                    </li>
                    <li>
                      <a
                        className={`c-pointer ${activeContentTab(2)}`}
                        onClick={() => setActiveTab(2)}
                        data-tab="tab_2"
                      >
                        <span>Retail</span>{" "}
                        <img className="svg" src={toparrow} alt="" />
                      </a>
                    </li>
                    <li>
                      <a
                        className={`c-pointer ${activeContentTab(3)}`}
                        onClick={() => setActiveTab(3)}
                        data-tab="tab_3"
                      >
                        <span>Automotive</span>{" "}
                        <img className="svg" src={toparrow} alt="" />
                      </a>
                    </li>
                  </ul>
                  <span className="ccc" />
                </div> */}
                <div className="content">
                  <div id="tab_1" className={`wrapper ${activeContentTab(1)}`}>
                    <div className="skillbox" style={{marginTop:'122px'}}>
                      <p className="text-slate-600">
                        QRapp offers customized QR code solutions that enhance
                        organizational efficiency and connectivity. Designed to
                        simplify information delivery, QRapp ensures a seamless
                        experience for employees and visitors from the moment
                        they scan a code. This user-friendly platform allows you
                        to manage functions like employee sign-ins, access to
                        resources, and promotional campaigns, providing a
                        hassle-free experience for all. Its scalable nature
                        ensures that QRapp evolves with your business,
                        accommodating changing needs and driving ongoing
                        engagement.
                      </p>
                    </div>
                  </div>
                  <div id="tab_2" className={`wrapper ${activeContentTab(2)}`}>
                    <div className="timelinebox">
                      <p>
                        Zaair delivers a comprehensive multilingual solution,
                        thoughtfully designed to cater to the diverse needs of
                        both English and Arabic speakers. It allows you to
                        extend a warm welcome to your guests in their language
                        of choice, ensuring a personalized and inclusive
                        experience. Additionally, the system seamlessly provides
                        translations for every facet of the sign-in process,
                        encompassing everything from group names to policies and
                        messages, ensuring that every individual, regardless of
                        their language preference, can engage with your
                        organization effortlessly and effectively
                      </p>
                    </div>
                  </div>
                  <div id="tab_3" className={`wrapper ${activeContentTab(3)}`}>
                    <div className="timelinebox">
                      <p>
                        Zaair's Sign-In Central Record serves as the central
                        nerve center of your operations, offering a robust and
                        dependable platform for managing visitor and staff
                        sign-ins. This indispensable hub not only simplifies the
                        sign-in process but also fortifies your security
                        measures, guaranteeing that compliance standards are met
                        with utmost precision. It's the epicenter of efficiency,
                        where every entry is logged, every visitor is accounted
                        for, and every interaction is meticulously recorded.
                        With Zaair's Sign-In Central Record, you gain a powerful
                        tool that effortlessly streamlines your operations while
                        bolstering the overall safety and regulatory adherence
                        of your organization.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default IndustriesWeServe;
