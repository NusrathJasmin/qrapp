import React, { useContext, useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import AuAuthContext from "../../Context/AuthContext";
import urlMaker from "../../helpers/UrlMaker";

function DashBoardHeader() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  const { userData, setLogOut } = useContext(AuAuthContext);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  const displayName =
    userData?.name ||
    `${userData?.first_name || ""} ${userData?.last_name || ""}`.trim() ||
    userData?.email ||
    "Account";

  const rawAvatar =
    userData?.thumbnail ||
    userData?.avatar ||
    userData?.profile_image ||
    userData?.image ||
    userData?.pr_img ||
    "";

  const resolvedAvatarUrl = (() => {
    if (!rawAvatar) return "";
    // already absolute or inlined
    // if (
    //   rawAvatar.startsWith("http://") ||
    //   rawAvatar.startsWith("https://") ||
    //   rawAvatar.startsWith("data:")
    // ) {
    //   return rawAvatar;
    // }
    // stored media path
    try {
      return urlMaker(rawAvatar, "avatars");
    } catch (_) {
      return rawAvatar;
    }
  })();
  const initials = (displayName || "A")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const closeMenu = () => setIsMenuOpen(false);
  const handelClick = (path) => {
    navigate(path);
  };

  const mobileAsideOverlay =
    typeof document === "undefined"
      ? null
      : createPortal(
          <div
            className={`fixed inset-0 z-[2147483647] md:hidden flex transition-opacity duration-300 h-[100dvh] isolate ${
              isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={!isMenuOpen}
          >
            {/* Aside drawer */}
            <div
              className={`relative w-[300px] max-w-[85vw] h-[100dvh] text-slate-900 flex flex-col gap-5 bg-gradient-to-b from-violet-50 via-white to-white shadow-2xl border-r border-slate-200 transition-transform duration-300 ease-in-out ${
                isMenuOpen ? "translate-x-0" : "-translate-x-full"
              }`}
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="px-5 pt-5">
                <div className="w-full flex items-center justify-between">
                  <button
                    type="button"
                    className="flex items-center gap-3"
                    onClick={() => {
                      closeMenu();
                      navigate("/home");
                    }}
                    aria-label="Go to home"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600 text-white text-sm font-semibold shadow-md">
                      QR
                    </span>
                    <span className="font-semibold tracking-tight">QRapp</span>
                  </button>
                  <button
                    type="button"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
                    onClick={toggleMenu}
                    aria-label="Close menu"
                  >
                  <span className="text-xl leading-none">✕</span>
                  </button>
                </div>
              </div>
              <div className="h-px w-full bg-slate-200/80" />
              <ul className="px-5 w-full space-y-2">
                <li
                  className="cursor-pointer rounded-xl px-4 py-3 bg-white/70 border border-slate-200 shadow-sm hover:shadow-md hover:border-violet-200 hover:bg-violet-50/60 transition-all text-left font-semibold text-slate-800"
                  onClick={() => {
                    closeMenu();
                    navigate("/home");
                  }}
                >
                  QR Generator
                </li>
                <li
                  className="cursor-pointer rounded-xl px-4 py-3 bg-white/70 border border-slate-200 shadow-sm hover:shadow-md hover:border-violet-200 hover:bg-violet-50/60 transition-all text-left font-semibold text-slate-800"
                  onClick={() => {
                    closeMenu();
                    navigate("/dashboard");
                  }}
                >
                  My Dashboard
                </li>
                <li
                  className="cursor-pointer rounded-xl px-4 py-3 bg-white/70 border border-slate-200 shadow-sm hover:shadow-md hover:border-violet-200 hover:bg-violet-50/60 transition-all text-left font-semibold text-slate-800"
                  onClick={() => {
                    closeMenu();
                    navigate("/profile");
                  }}
                >
                  Account settings
                </li>
                <li
                  className="cursor-pointer rounded-xl px-4 py-3 bg-white/70 border border-red-200 shadow-sm hover:shadow-md hover:bg-red-50/60 transition-all text-left font-semibold text-red-600"
                  onClick={() => {
                    closeMenu();
                    setLogOut();
                  }}
                >
                  Log out
                </li>
              </ul>
            </div>

            {/* Blurred / dimmed remaining space */}
            <button
              type="button"
              className={`flex-1 h-[100dvh] bg-slate-950/60 backdrop-blur-2xl transition-opacity duration-300 ${
                isMenuOpen ? "opacity-100" : "opacity-0"
              }`}
              aria-label="Close menu"
              onClick={closeMenu}
            />
          </div>,
          document.body
        );
  return (
    <>
      <div className="relative w-full p-4 md:p-6 px-5 md:px-8 bg-white/90 backdrop-blur flex items-center justify-between shadow-sm border-b border-slate-200">
        <div
          className="flex gap-2 md:gap-3 items-center cursor-pointer text-slate-900"
          onClick={() => navigate("/home")}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-violet-500 text-white text-sm font-semibold shadow-md">
            QR
          </span>
          <p className="font-semibold tracking-tight text-sm md:text-base">
            QRapp
          </p>
          <div className="md:hidden">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleMenu();
              }}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-violet-400/60"
              aria-label="Open menu"
            >
              <span className="sr-only">Open menu</span>
              <div className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-5 rounded bg-slate-700" />
                <span className="block h-0.5 w-5 rounded bg-slate-700" />
                <span className="block h-0.5 w-5 rounded bg-slate-700" />
              </div>
            </button>
          </div>
        </div>

        {mobileAsideOverlay}
        <div className="flex gap-6 md:gap-10 items-center justify-center text-slate-700">
          <ul className="hidden md:flex gap-6 text-sm font-medium">
            <li
              className="hover:text-violet-500 cursor-pointer transition-colors"
              onClick={() => navigate("/home")}
            >
              QR Generator
            </li>
            {/* <li className="hover:text-violet-500 cursor-pointer transition-colors">
              Solutions
            </li>
            <li className="hover:text-violet-500 cursor-pointer transition-colors">
              Contact Us
            </li> */}
          </ul>
          <div className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={() => handelClick("/dashboard")}
              className="hidden sm:inline-flex text-sm font-semibold text-slate-700 hover:text-violet-700 transition-colors"
            >
              My Dashboard
            </button>
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setUserMenuOpen((open) => !open);
                }}
                className="group flex items-center gap-3 rounded-full pl-1 pr-3 py-1.5 bg-white/70 border border-slate-200 shadow-sm hover:shadow-md hover:border-violet-200 transition-all focus:outline-none focus:ring-2 focus:ring-violet-300"
                aria-label="Account menu"
                aria-expanded={userMenuOpen}
              >
                {resolvedAvatarUrl ? (
                  <img
                    src={resolvedAvatarUrl}
                    alt={`${displayName} avatar`}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                  />
                ) : (
                  <span className="w-9 h-9 rounded-full bg-violet-600 text-white text-xs font-semibold flex items-center justify-center shadow-sm">
                    {initials}
                  </span>
                )}
                <span className="hidden md:flex flex-col items-start leading-tight max-w-[180px]">
                  <span className="text-sm font-semibold text-slate-900 truncate group-hover:text-violet-700 transition-colors">
                    {displayName}
                  </span>
                </span>
                <svg
                  className={`hidden md:block w-4 h-4 text-slate-400 transition-transform ${userMenuOpen ? "rotate-180" : ""}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              {userMenuOpen && (
                <div
                  className="absolute right-0 mt-2 w-48 py-1 bg-white rounded-xl border border-slate-200 shadow-lg z-50"
                  role="menu"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      navigate("/profile");
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 rounded-t-xl"
                    role="menuitem"
                  >
                    Account settings
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUserMenuOpen(false);
                      setLogOut();
                    }}
                    className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-b-xl font-medium"
                    role="menuitem"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DashBoardHeader;
