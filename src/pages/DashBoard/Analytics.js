import React, { useEffect, useState } from "react";
import DashBoardHeader from "../../components/Dashboard/DashBoardHeader";
import { authAxios } from "../../axiosInstance";
import { useParams } from "react-router-dom";
import FormResponse from "./FormResponse";
import { formatDateTime } from "../../helpers/FormatDateTime";
import FullMapView from "./MapView";
import QRMaker from "./QRMaker";

function withHttps(url) {
  if (url == null || url === "") return "";
  const s = String(url).trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return `https://${s}`;
}

/** Wi‑Fi / non-URL payloads must not get https:// or scanners open links like https://WIFI:... */
function qrEncodedPayload(shortUrl, page) {
  const raw = shortUrl == null ? "" : String(shortUrl).trim();
  if (!raw) return "";
  if (page === "WiFi" || /^WIFI:/i.test(raw)) return raw;
  return withHttps(shortUrl);
}

function Analytics() {
  const [data, setData] = useState(null); // Initialize with `null`
  const [formdata, setformData] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    // Fetch form data
    authAxios
      .get(`/api/qrcode_contact_app/form_response_list?qr=${id}`)
      .then((res) => {
        setformData(res.data.results);
      })
      .catch((err) => {
        console.error("Error fetching form data:", err);
      });

    // Fetch QR code data
    authAxios
      .get(`/api/qrcode_contact_app/qrcode_update_retrive/${id}`)
      .then((res) => {
        setData(res.data); // Set `data` after successful response
      })
      .catch((err) => {
        console.error("Error fetching QR code data:", err);
      });
  }, [id]);

  // Render loading state or placeholder if `data` is not available
  if (!data) {
    return (
      <div className="qr-app min-h-screen w-full bg-[#f3f2fb] flex flex-col">
        <DashBoardHeader />
        <div className="h-px w-full bg-violet-100" />
        <main className="flex-1 px-4 md:px-6 py-4 md:py-6 min-h-0">
          <div className="max-w-screen-2xl mx-auto w-full">
            <div className="h-full bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm flex items-center justify-center min-h-[40vh]">
              <p className="text-slate-500 font-medium">Loading...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const shortUrlHref = withHttps(data.short_url);
  const qrPayload = qrEncodedPayload(data.short_url, data.page);
  const isWifiPage = data.page === "WiFi" 
  const isPdfItemPage = data.page === "Pdf Item" 
  const isUrlPage = data.page === "URL"
  

  return (
    <div className="qr-app min-h-screen w-full bg-[#f3f2fb] flex flex-col" id="analytics">
      <DashBoardHeader />
      <div className="h-px w-full bg-violet-100" />
      <main className="flex-1 px-4 md:px-6 py-4 md:py-6 min-h-0">
        <div className="max-w-screen-2xl mx-auto w-full">
          <div
            className="h-full bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden pb-10"
            style={{ position: "relative" }}
          >
          <div className="px-4 md:px-7 pt-6 md:pt-8">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-violet-700">
                  ANALYTICS
                </p>
                <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight mt-1">
                  QR code details & responses
                </h2>
                <p className="text-[11px] md:text-xs text-slate-500 mt-1">
                  View form responses and scan locations for this QR code.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6 px-4 md:px-7">
            {/* QR preview + details card */}
            <div className="w-full bg-white shadow-xl rounded-3xl border border-slate-200/70 p-5 md:p-6">
              <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-10">
                {/* Details (left) */}
                <div className="flex-1 min-w-0 space-y-3">
                  <div>
                    <p className="text-base md:text-lg font-semibold text-slate-900">
                      {data.name || "Untitled QR code"}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-violet-50 text-violet-700 border border-violet-100 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.16em]">
                        {data.page || "QR CODE"}
                      </span>
                      {data.status && (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            data.status === "Active"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                              : "bg-slate-100 text-slate-600 border border-slate-200"
                          }`}
                        >
                          {data.status}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] md:text-xs text-slate-500">
                    <div className="space-y-0.5">
                      <p className="font-medium text-slate-600">Created on</p>
                      <p>{formatDateTime(data.create_time) || "Unknown"}</p>
                    </div>
                    {/* <div className="space-y-0.5">
                      <p className="font-medium text-slate-600">QR ID</p>
                      <p>#{data.id || "—"}</p>
                    </div> */}
                  </div>

                  <div className="space-y-1">
                    <p className="text-[11px] md:text-xs font-medium text-slate-600">
                      {isWifiPage ? "Wi‑Fi QR payload" : "Destination URL"}
                    </p>
                    {isWifiPage ? (
                      <p className="text-sm text-slate-800 break-all font-mono text-[12px] leading-relaxed">
                        {qrPayload || "—"}
                      </p>
                    ) : (
                      <a
                        href={shortUrlHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-sm font-medium text-violet-600 hover:text-violet-700 underline underline-offset-2 break-all"
                      >
                        {shortUrlHref}
                      </a>
                    )}
                  </div>
                </div>
                {/* QR image + download (right) */}
                <div className="flex-shrink-0 flex flex-col items-center gap-3 md:pl-6 md:border-l md:border-slate-100">
                  <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4 min-w-[180px]">
                    {data.short_url && data.style ? (
                      <QRMaker
                        data={data.page !== "WiFi" ? shortUrlHref : qrPayload}
                        style={data.style}
                        size={160}
                        showDownloadButton
                        downloadFileName={data.name || "qr-code"}
                      />
                    ) : (
                      <p className="text-sm text-slate-500 py-8">No QR preview</p>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 text-center max-w-[220px]">
                    Save or share: download your QR image from here if you didn’t save it during creation.
                  </p>
                </div>
              </div>
            </div>

            {/* Form responses */}
           { !isWifiPage && !isPdfItemPage && !isUrlPage && <div className="w-full bg-white shadow-xl rounded-3xl border border-slate-200/70 p-5 md:p-6">
              <h2 className="text-sm font-semibold text-slate-900 mb-4">Form Responses</h2>
              <FormResponse data={formdata || []} />
            </div>}

            {/* Map */}
           { !isWifiPage && !isPdfItemPage && !isUrlPage && <div className="w-full bg-white shadow-xl rounded-3xl border border-slate-200/70 p-5 md:p-6 overflow-hidden">
                <h2 className="text-sm font-semibold text-slate-900 mb-4">Scan locations</h2>
                <FullMapView />
              </div>}
          </div>
        </div>
        </div>
      </main>
    </div>
  );
}

export default Analytics;