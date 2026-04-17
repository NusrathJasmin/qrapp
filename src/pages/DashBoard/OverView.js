import React, { useEffect, useState } from "react";
import { authAxios } from "../../axiosInstance";
import qr from "../../assets/images/svg/QR/qr.svg";
import scanQr from "../../assets/images/svg/scanQr.svg";
import Spinner from "../../components/HelperComponents/spinner";


function OverView({id=null}) {
  console.log(id);
  const [value, setValue] = useState("");
  useEffect(() => {
    const apiUrl = Number(id) ? `/api/qrcode_contact_app/dashboard_qr_overview?id=${id}` : "/api/qrcode_contact_app/dashboard_qr_overview";
    authAxios
      .get(apiUrl)
      .then((res) => {
        console.log(res);
        setValue(res.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
      <div className="w-full h-40 flex items-center justify-center gap-3 flex-col bg-white rounded-3xl border border-slate-200/70 shadow-lg">
        <div className="w-10 h-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
          <img src={qr} className="w-6" alt="QR codes" />
        </div>
        <p className="text-xs text-slate-600 font-medium">
          Active QR Codes / Total QR Codes
        </p>
        {value !== "" ? (
          <p className="text-lg font-semibold text-slate-900">{`${value.active_qrcodes} / ${value.total_qrcodes}`}</p>
        ) : (
          <Spinner />
        )}
      </div>
      <div className="w-full h-40 flex items-center justify-center gap-3 flex-col bg-white rounded-3xl border border-slate-200/70 shadow-lg">
        <div className="w-10 h-10 rounded-2xl bg-violet-500/10 border border-violet-200 flex items-center justify-center">
          <img src={scanQr} className="w-6" alt="Scans" />
        </div>
        <p className="text-xs text-slate-600 font-medium">
          Total Scans / Allowed Scans
        </p>
        {value !== "" ? (
          <p className="text-lg font-semibold text-slate-900">{`${value.total_scanned} / ${value.allowed_scans}`}</p>
        ) : (
          <Spinner />
        )}
      </div>
    </div>
  );
}

export default OverView;
