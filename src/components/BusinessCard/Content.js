import React, { useContext, useEffect, useState } from "react";
import TemplateSelector from "./Template";
import DraggableForm from "./Form";
import { FormContext } from "../../Context/DataContext";
import { QRContext } from "../../Context/QRContext";

function Content() {
  return (
    <div className="w-full p-2 md:p-4 mb-14">
      <div className="p-4 md:p-6 bg-white shadow-xl rounded-3xl border border-slate-200/70">
        <div className="flex items-start gap-3 mb-4 md:mb-5">
          <div className="h-10 w-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
            <span className="text-violet-700 font-bold text-sm">BC</span>
          </div>
          <div>
            <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
              Digital business card
            </h2>
            <p className="text-[11px] md:text-xs text-slate-500 mt-0.5">
              Fill in your contact details and layout. We’ll generate a scannable card page from this information.
            </p>
          </div>
        </div>

        <div className="w-full h-px bg-slate-200/80 mb-4 md:mb-5" />

        <DraggableForm />
      </div>
    </div>
  );
}

export default Content;
