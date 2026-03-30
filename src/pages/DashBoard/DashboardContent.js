import React, { useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import QRList from "./QRList";
import OverView from "./OverView";
import ManageUsers from "./ManageUsers";
import EnquiryContacts from "./EnquiryContacts";
import DashboardSettings from "./DashboardSettings";
import AuthContext from "../../Context/AuthContext";
import MyFiles from "../Files/MyFiles";

function DashboardContent() {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("qr");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { userData } = useContext(AuthContext);

  const canManageUsers = useMemo(() => {
    const t = userData?.user_type;
    return typeof t === "string" && t.trim().toLowerCase() === "admin";
  }, [userData]);

  useEffect(() => {
    if (!canManageUsers && (activeSection === "users" || activeSection === "settings")) {
      setActiveSection("qr");
    }
  }, [canManageUsers, activeSection]);

  useEffect(() => {
    const section = new URLSearchParams(location.search).get("section");
    if (!section) return;
    const normalized = section.trim().toLowerCase();
    if (normalized === "files") {
      setActiveSection("files");
      return;
    }
    if (normalized === "contacts") {
      setActiveSection("contacts");
      return;
    }
    if (normalized === "qr") {
      setActiveSection("qr");
      return;
    }
    if (canManageUsers && normalized === "users") {
      setActiveSection("users");
      return;
    }
    if (canManageUsers && normalized === "settings") {
      setActiveSection("settings");
    }
  }, [location.search, canManageUsers]);

  useEffect(() => {
    if (!sidebarOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

  const handleSelectSection = (section) => {
    setActiveSection(section);
    setSidebarOpen(false);
  };

  const Sidebar = ({ onSelect, active }) => (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => onSelect("qr")}
        className={`w-full text-center px-3 py-3 rounded-xl text-sm font-medium transition-all ${
          active === "qr"
            ? "bg-violet-600 text-white shadow-md"
            : "bg-slate-50 text-slate-700 hover:bg-slate-100"
        }`}
      >
        My QR codes
      </button>
      {canManageUsers && (
        <button
          type="button"
          onClick={() => onSelect("users")}
          className={`w-full text-center px-3 py-3 rounded-xl text-sm font-medium transition-all ${
            active === "users"
              ? "bg-violet-600 text-white shadow-md"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          Manage users
        </button>
      )}
      {canManageUsers && (
        <button
          type="button"
          onClick={() => onSelect("settings")}
          className={`w-full text-center px-3 py-3 rounded-xl text-sm font-medium transition-all ${
            active === "settings"
              ? "bg-violet-600 text-white shadow-md"
              : "bg-slate-50 text-slate-700 hover:bg-slate-100"
          }`}
        >
          Settings
        </button>
      )}
      <button
        type="button"
        onClick={() => onSelect("contacts")}
        className={`w-full text-center px-3 py-3 rounded-xl text-sm font-medium transition-all ${
          active === "contacts"
            ? "bg-violet-600 text-white shadow-md"
            : "bg-slate-50 text-slate-700 hover:bg-slate-100"
        }`}
      >
        Enquiry contacts
      </button>
      <button
        type="button"
        onClick={() => onSelect("files")}
        className={`w-full text-center px-3 py-3 rounded-xl text-sm font-medium transition-all ${
          active === "files"
            ? "bg-violet-600 text-white shadow-md"
            : "bg-slate-50 text-slate-700 hover:bg-slate-100"
        }`}
      >
        My files
      </button>
    </div>
  );

  return (
    <section className="w-full h-full flex flex-col min-h-0 overflow-hidden">
      <div className="flex-1 flex flex-col min-h-0 bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="shrink-0 px-4 md:px-6 pt-4 md:pt-6">
          <div className="flex items-start justify-between gap-4 mb-4 relative">
            <div>
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                DASHBOARD
              </p>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight mt-1">
                {activeSection === "qr" && "My QR codes"}
                {activeSection === "users" && canManageUsers && "Manage users"}
                {activeSection === "contacts" && "Enquiry contacts"}
                {activeSection === "settings" && canManageUsers && "Settings"}
                {activeSection === "files" && "My files"}
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-1">
                {activeSection === "qr" &&
                  "Manage your QR codes, update status, and review activity."}
                {activeSection === "users" && canManageUsers &&
                  "Configure who can access and manage QR codes in your account."}
                {activeSection === "contacts" &&
                  "View all contacts submitted through your enquiry or contact forms."}
                {activeSection === "settings" && canManageUsers &&
                  "Admin options that apply across the app, such as fixing the page template."}
                {activeSection === "files" &&
                  "Upload and manage files saved for your account."}
              </p>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
              aria-label="Open dashboard menu"
            >
              <span className="sr-only">Open menu</span>
              <div className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-5 rounded bg-slate-700" />
                <span className="block h-0.5 w-5 rounded bg-slate-700" />
                <span className="block h-0.5 w-5 rounded bg-slate-700" />
              </div>
            </button>

            {/* Mobile dropdown menu */}
            {sidebarOpen && (
              <>
                <button
                  type="button"
                  className="md:hidden fixed inset-0 z-40 bg-black/20"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close dashboard menu"
                />
                <div className="md:hidden absolute right-0 top-12 z-50 w-[240px] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
                  <div className="flex items-center justify-between mb-2">
                    {/* <p className="text-xs font-semibold tracking-wide text-slate-700">
                      MENU
                    </p> */}
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(false)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
                      aria-label="Close menu"
                    >
                      ✕
                    </button>
                  </div>
                  <Sidebar onSelect={handleSelectSection} active={activeSection} />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex-1 flex gap-3 md:gap-4 px-4 md:px-6 pb-4 md:pb-6 flex-col md:flex-row min-h-0">
          {/* Sidebar (desktop) */}
          <aside
            style={{ minWidth: "200px" }}
            className="hidden md:flex w-full md:w-1/6 md:shrink-0 md:h-full min-h-0 bg-white rounded-2xl border border-slate-200/70 shadow-md p-4 md:sticky md:top-0 md:self-start md:overflow-y-auto flex-col"
          >
            <Sidebar onSelect={setActiveSection} active={activeSection} />
          </aside>

          {/* Main content - scrollable, rounded */}
          <main className="w-full md:w-3/4 flex flex-col gap-4 min-h-0 flex-1 overflow-y-auto rounded-2xl bg-white border border-slate-200/70 shadow-md overflow-hidden p-0">
            {activeSection === "qr" ? (
              <div className="w-full h-full flex flex-col p-5 md:p-6">
                <div className="mb-4">
                  <h3 className="text-base md:text-lg font-semibold text-slate-900">
                    My QR codes
                  </h3>
                  <p className="text-[11px] md:text-xs text-slate-500 mt-1">
                    Manage your QR codes, update status, and review activity.
                  </p>
                </div>
                <div className="mb-4">
                  <OverView />
                </div>
                <div className="flex-1 min-h-0  my-4">
                  <QRList />
                </div>
              </div>
            ) : activeSection === "users" && canManageUsers ? (
              <ManageUsers />
            ) : activeSection === "settings" && canManageUsers ? (
              <DashboardSettings />
            ) : activeSection === "files" ? (
              <MyFiles embedded />
            ) : (
              <EnquiryContacts />
            )}
          </main>
        </div>
      </div>
    </section>
  );
}

export default DashboardContent;
