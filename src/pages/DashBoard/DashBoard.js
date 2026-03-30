import React from "react";
import DashBoardHeader from '../../components/Dashboard/DashBoardHeader';
import DashboardContent from './DashboardContent';

function DashBoard() {


  return (
    <div className="qr-app flex flex-col h-screen w-screen bg-[#f3f2fb] overflow-hidden" id="home">
      <DashBoardHeader />
      <div className="flex-1 min-h-0 overflow-hidden px-4 md:px-6 py-4 md:py-6">
        <div className="max-w-screen-2xl mx-auto w-full h-full flex flex-col min-h-0">
          <DashboardContent />
        </div>
      </div>
    </div>
  )
}

export default DashBoard