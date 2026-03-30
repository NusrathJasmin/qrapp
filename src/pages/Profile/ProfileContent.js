import React from "react";
import ProfileAvatar from "./ProfileAvatar";
import MyProfile from "./MyProfile";
import ChangePassword from "./ChangePassword";

function ProfileContent() {
  return (
    <section className="w-full h-full flex flex-col min-h-0 overflow-hidden">
      <div className="flex-1 flex flex-col min-h-0 bg-[#f7f5ff] rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="shrink-0 px-4 md:px-7 pt-6 md:pt-8">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-violet-700">
                PROFILE
              </p>
              <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight mt-1">
                Account settings
              </h2>
              <p className="text-[11px] md:text-xs text-slate-500 mt-1">
                Update your avatar, profile details, and password.
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-6 px-4 md:px-6 pb-4 md:pb-6 overflow-y-auto">
          <div className="flex flex-col md:flex-row gap-4 lg:gap-6 w-full md:items-stretch">
            <div className="md:w-2/6 w-full bg-white shadow-sm rounded-2xl border border-slate-200/70 p-5 md:p-6">
              <ProfileAvatar />
            </div>
            <div className="md:w-4/6 w-full bg-white shadow-sm rounded-2xl border border-slate-200/70 p-5 md:p-8">
              <MyProfile />
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 lg:gap-6 w-full md:items-stretch">
            <div className="md:w-2/6 w-full bg-white/80 rounded-2xl border border-slate-200/70 p-5 md:p-6">
              <p className="text-sm font-semibold text-slate-800">Security tip</p>
              <p className="text-[11px] md:text-xs text-slate-600 mt-1 leading-relaxed">
                Use a long password and avoid reusing passwords across sites.
              </p>
            </div>
            <div className="md:w-4/6 w-full bg-white shadow-sm rounded-2xl border border-slate-200/70 p-5 md:p-8">
              <ChangePassword />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileContent;
