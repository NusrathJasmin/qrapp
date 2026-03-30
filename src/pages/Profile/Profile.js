import React from "react";
import DashBoardHeader from "../../components/Dashboard/DashBoardHeader";
import ProfileContent from "./ProfileContent";

function Profile() {
  return (
    <div className="qr-app min-h-screen w-full bg-[#f3f2fb] flex flex-col" id="home">
      <DashBoardHeader />
      <div className="flex-1 px-4 md:px-6 py-4 md:py-6 min-h-0 overflow-auto">
        <div className="max-w-screen-2xl mx-auto w-full">
          <ProfileContent />
        </div>
      </div>
    </div>
  );
}

export default Profile;
