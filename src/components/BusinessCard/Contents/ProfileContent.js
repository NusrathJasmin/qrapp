import React, { useState, useContext, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import ToggleButton from "../../../helpers/ToggleButton";
import upload from "../../../assets/images/svg/QR/uplod.svg";
import ProfileConnect from "./ProfileConnect";
import "../test.css";
import { FormContext } from "../../../Context/DataContext";
import { QRContext } from "../../../Context/QRContext";
import { bcInput, bcLabel } from "./formTheme";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";

function ProfileContent({ fields }) {
  const { updateProfileData, updateImage ,items,setItems } = useContext(FormContext);
  const { edit } = useContext(QRContext);

  const { profileData, images } = { ...fields };

  const { register, watch } = useForm({
    defaultValues: { ...profileData },
  });

  const [profileConnectShow, setProfileConnectShow] = useState(
    profileData.profileIcon
  );
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropTarget, setCropTarget] = useState("profileImage");
  const [cropSrc, setCropSrc] = useState("");
  const cropperRef = useRef(null);

  const fileInputRef = useRef(null);
  const fileLogoRef = useRef(null);

  const handleIconClick = (type) => {
    if (type === "profile") {
      fileInputRef.current.click();
    } else if (type === "logo") {
      fileLogoRef.current.click();
    }
  };

  const handleFileSelect = (e, target) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file");
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setCropTarget(target);
    setCropSrc(objectUrl);
    setCropModalOpen(true);
    e.target.value = "";
  };

  const closeCropper = () => {
    setCropModalOpen(false);
    if (cropSrc) URL.revokeObjectURL(cropSrc);
    setCropSrc("");
  };

  const applyCroppedImage = () => {
    const cropper = cropperRef.current?.cropper;
    if (!cropper) return;
    const dataUrl = cropper.getCroppedCanvas().toDataURL("image/jpeg", 0.95);
    updateImage(cropTarget, dataUrl);
    closeCropper();
  };

  useEffect(() => {
    updateProfileData("profileIcon", profileConnectShow);
  }, [profileConnectShow]);

  const name = watch("name");
  const heading = watch("heading");
  const subHeading = watch("subHeading");

  const prfileImageHandle = () => {
    const toggle = !images.profileShow;
    updateImage("profileShow", toggle);
  };

  const logoImageHandle = () => {
    const toggle = !images.logoShow;
    updateImage("logoShow", toggle);
  };

  useEffect(() => {
    if (name) updateProfileData("name", name);
    if (heading) updateProfileData("heading", heading);
    if (subHeading) updateProfileData("subHeading", subHeading);
  }, [name, heading, subHeading]);

  const toggle =() => {
    console.log(profileData.profileIcon);
    const index=items.findIndex((item)=>item.name==="Profile")
      const updatedItems = [...items];
      updatedItems[index].fields.profileData.profileIcon = !updatedItems[index].fields.profileData.profileIcon
      setItems(updatedItems);
    setProfileConnectShow(!profileConnectShow);
  }

  const uploadBoxClass =
    "w-24 h-24 rounded-2xl border-2 border-dashed border-slate-200 bg-violet-50/40 flex items-center justify-center cursor-pointer hover:border-violet-300 hover:bg-violet-50/60 transition-colors";

  return (
    <form className="w-full text-slate-700">
      <div className="flex flex-col gap-5 p-1">
        <div className="w-full flex flex-col md:flex-row items-start justify-between gap-6">
          {/* Profile Photo Section */}
          <div className="flex flex-col gap-3">
            <div className="flex gap-2 items-center">
              <p className="text-sm font-medium text-slate-700">Profile Photo</p>
              <ToggleButton
                isToggled={images.profileShow}
                onClick={prfileImageHandle}
              />
            </div>
            <div className="flex gap-3 items-center">
              <img
                src={images.profileImage}
                className="w-24 h-24 rounded-2xl object-cover border border-slate-200"
                alt="Profile"
              />
              <button
                type="button"
                className={uploadBoxClass}
                onClick={() => handleIconClick("profile")}
              >
                <img src={upload} className="w-6 h-6 text-slate-400" alt="Upload" />
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/jpeg, image/png"
                  onChange={(e) => handleFileSelect(e, "profileImage")}
                  className="hidden"
                />
              </button>
            </div>
          </div>

          {/* Logo Section */}
          <div className="flex flex-col gap-3">
            <div className="flex gap-2 items-center">
              <p className="text-sm font-medium text-slate-700">Brand Logo</p>
              <ToggleButton
                isToggled={images.logoShow}
                onClick={logoImageHandle}
              />
            </div>
            <div className="flex gap-3 items-center">
              <img
                src={images.logoImage}
                className="w-24 h-24 rounded-2xl object-cover border border-slate-200"
                alt="Brand Logo"
              />
              <button
                type="button"
                className={uploadBoxClass}
                onClick={() => handleIconClick("logo")}
              >
                <img src={upload} className="w-6 h-6 text-slate-400" alt="Upload" />
                <input
                  type="file"
                  ref={fileLogoRef}
                  accept="image/jpeg, image/png"
                  onChange={(e) => handleFileSelect(e, "logoImage")}
                  className="hidden"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="w-full">
          <label className={bcLabel}>Name</label>
          <input
            {...register("name")}
            placeholder="Name"
            className={bcInput}
          />
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={bcLabel}>Heading</label>
            <input
              {...register("heading")}
              placeholder="Title"
              className={bcInput}
            />
          </div>
          <div>
            <label className={bcLabel}>Sub heading</label>
            <input
              {...register("subHeading")}
              placeholder="Company"
              className={bcInput}
            />
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <p className="text-sm font-medium text-slate-700">Profile Connect Icons</p>
          <ToggleButton
            isToggled={profileConnectShow}
            onClick={toggle}
          />
        </div>
        {profileConnectShow && <ProfileConnect />}
      </div>

      {cropModalOpen && (
        <div
          className="fixed inset-0 z-[1200] flex items-center justify-center bg-black/60 p-4"
          onClick={closeCropper}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200">
              <h3 className="text-base font-semibold text-slate-900">Crop image</h3>
            </div>
            <div className="p-5">
              {cropSrc && (
                <Cropper
                  src={cropSrc}
                  style={{ height: 420, width: "100%" }}
                  initialAspectRatio={1}
                  aspectRatio={1}
                  guides
                  viewMode={1}
                  background={false}
                  responsive
                  autoCropArea={1}
                  checkOrientation={false}
                  ref={cropperRef}
                />
              )}
            </div>
            <div className="px-5 py-4 border-t border-slate-200 flex justify-end gap-3">
              <button
                type="button"
                className="h-10 px-4 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50"
                onClick={closeCropper}
              >
                Cancel
              </button>
              <button
                type="button"
                className="h-10 px-4 rounded-xl bg-violet-600 text-white hover:bg-violet-700"
                onClick={applyCroppedImage}
              >
                Apply crop
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}

export default ProfileContent;
