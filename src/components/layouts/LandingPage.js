import React from "react";
import Layout from "./Layout";
import Header from "./Header";
import HomeLanding from "../../pages/Landing/HomeLanding";
import QRGenerationCard from "../landing/QRGenerationCard";

function LandingPage() {
  return (
    <Layout>
      <div className="landing-simple-wrap">
        <Header />
        <HomeLanding />
        <QRGenerationCard />
      </div>
    </Layout>
  );
}

export default LandingPage;
