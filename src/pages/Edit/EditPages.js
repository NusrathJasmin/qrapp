import React, { useContext, useEffect } from "react";
import DashBoardHeader from "../../components/Dashboard/DashBoardHeader";
import EditContent from "./EditContent";

function EditPages() {
  return (
    <div className="qr-app min-h-screen w-full bg-[#f3f2fb] flex flex-col" id="edit">
      <DashBoardHeader />
      <div className="h-px w-full bg-violet-100" />
      <main className="flex-1 px-4 md:px-6 py-4 md:py-6 min-h-0">
        <div className="max-w-screen-2xl mx-auto w-full">
          <EditContent />
        </div>
      </main>
    </div>
  );
}

export default EditPages;
