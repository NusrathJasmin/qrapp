import React, { useContext, useEffect } from "react";
import DashBoardHeader from "../../components/Dashboard/DashBoardHeader";
import HomeContent from "./HomeContent";

function Home() {
 
  return (
    <div className="qr-app min-h-screen w-full bg-[#f3f2fb] flex flex-col">
      <DashBoardHeader />
      <div className="h-px w-full bg-violet-100" />
      <main className="flex-1 px-4 md:px-6 py-4 md:py-6 min-h-0">
        <div className="max-w-screen-2xl mx-auto w-full min-w-0">
          <HomeContent />
        </div>
      </main>
      {/* <footer className="w-full border-t border-violet-100 px-4 md:px-8 py-3 text-xs md:text-sm text-slate-500 flex items-center justify-between bg-white/80 backdrop-blur">
        <span>QRapp · Smart QR Code Generator</span>
        <span className="hidden sm:inline">Designed for fast, trackable experiences.</span>
      </footer> */}
    </div>
  );
}

export default Home;
