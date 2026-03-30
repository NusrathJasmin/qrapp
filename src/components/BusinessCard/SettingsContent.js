import React, { useContext, useEffect, useState } from "react";
import TemplateSelector from "./Template";
import DraggableForm from "./Form";
import { FormContext } from "../../Context/DataContext";
import { QRContext } from "../../Context/QRContext";
import DashboardSettingsContext from "../../Context/DashboardSettingsContext";
import Design from "./Design";

function SettingsContent() {
  const { fixTemplate } = useContext(DashboardSettingsContext);

  return (
    <div className="w-full p-1 md:p-4 mb-14">
      {/* <div className='mt-5'>
            <p className='font-semibold text-slate-700 text-xs md:text-base'>Your Page Url<span className='text-[10px] md:text-xs'>(once saved,cannot be changed later)</span></p>
            <div className='w-full h-20 border border-black p-2 flex'>
                <div className='w-3/12 text-slate-500 bg-slate-200 p-2  text-xs lg:text-sm lg:p-5'>/pages/</div>
                <input 
              value={pathEnd}
                
                className='w-9/12 bg-blue-200 text-slate-500 lg:p-5 p-2' />  
            </div>
        </div> */}
      {/* {fixTemplate ? (
        <div className="mb-4 p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 text-xs md:text-sm">
          Template is fixed by admin. Users cannot change the page template.
        </div>
      ) : (
        
      )} */}
      <TemplateSelector />
      <Design />
      {/* <DraggableForm /> */}
    </div>
  );
}

export default SettingsContent;
