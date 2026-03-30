import { useState, useContext } from "react";
import Cropper from "react-cropper";
import "cropperjs/dist/cropper.css";
import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import Popup from "../../components/popup/Popup";
import { authAxiosFileUpload } from "../../axiosInstance";
import AuthContext from "../../Context/AuthContext";
import urlMaker from "../../helpers/UrlMaker";
import Profile from "../../assets/images/Avatar.svg";
import ModernButton from "../../components/ui/ModernButton";
function ProfileAvatar() {
  const [image, setImage] = useState(null);
  const [cropper, setCropper] = useState(null);
  const { userData, setUserData, user } = useContext(AuthContext);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { register } = useForm();
  const showModal = () => {
    setIsModalVisible(true);
  };
  const updateAvatar = (updateImage) => {
    setIsModalVisible(false);
    const url = `api/users_api/profile`;
    const payload = {
      avatar: updateImage,
    };
    authAxiosFileUpload
      .post(url, payload)
      .then((res) => {
        setUserData((prev) => ({
          ...prev,
          avatar: res.data.avatar,
          thumbnail: res.data.thumbnail,
        }));
      })
      .catch((error) => {
        setImage(null);
        console.log(error);
      });
  };
  const handleOk = () => {
    if (typeof cropper !== "undefined") {
      updateAvatar(cropper.getCroppedCanvas().toDataURL());
    }
  };
  const onChange = (e) => {
    e.preventDefault();
    const reader = new FileReader();
    const uploadedFile = e.target.files[0];
    if (uploadedFile.name.match(/\.(jpg|jpeg|png|gif|JPG|JPEG|PNG|GIF)$/)) {
      showModal();
    } else {
      Swal.fire({
        title: "Oops...",
        text: "The selected file is not an image!",
        icon: "error",
      });
    }
    reader.onload = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(uploadedFile);
  };
  const getAvatarSrc = () => {
    if (userData?.avatar) {
      return urlMaker(userData.avatar, "avatars");
    }
    if (image) {
      return image;
    }
    return Profile;
  };

  // Use this function to get the source
  const avatarSrc = getAvatarSrc();
  return (
    <div className="flex flex-col items-center">
      {/* Profile Image */}
      <div className="relative">
        <img
          src={avatarSrc}
          alt="Profile"
          className="w-44 h-44 rounded-full border-2 border-slate-200 object-cover shadow-sm"
        />
        {/* Edit Icon */}
        <label
          htmlFor="imageUpload"
          className="w-10 h-10 rounded-full bg-violet-600 absolute bottom-2 right-2 border-2 border-white flex items-center justify-center cursor-pointer shadow-md hover:bg-violet-700 transition-colors"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
            aria-hidden="true"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
          <input
            id="imageUpload"
            type="file"
            accept="image/*"
            className="hidden"
            {...register("imageInput")}
            onChange={onChange}
          />
          {/* <input
            // className={`form-control ${isProfile && "form-control-sm"}`}
            className={`form-control form-control-sm}`}
            id="customFile"
            accept="image/*"
            {...register("imageInput")}
            onChange={onChange}
            type="file"
            // capture='environment'
          /> */}
        </label>
      </div>
      <Popup open={isModalVisible} close={() => setIsModalVisible(false)}>
        <div className="w-full h-full flex justify-center items-center">
          <div className="w-full max-w-[520px] bg-white border border-slate-200 rounded-3xl shadow-xl p-5 md:p-6">
            <div className="flex flex-col items-center pb-4 ">
              {/* Cropper Component */}
              <div className="flex flex-col items-center pb-4 ">
                <Cropper
                  style={{ height: 380, width: "100%" }}
                  zoomTo={1}
                  aspectRatio={1}
                  preview=".img-preview"
                  src={image}
                  viewMode={1}
                  guides
                  minCropBoxHeight={10}
                  minCropBoxWidth={10}
                  background={false}
                  responsive
                  autoCropArea={1}
                  checkOrientation={false}
                  onInitialized={(instance) => {
                    setCropper(instance);
                  }}
                />
                {/* Save Button */}
                <div className="flex mt-4 md:mt-6 w-full justify-center gap-3">
                  <ModernButton
                    type="button"
                    variant="outline"
                    size="md"
                    onClick={() => setIsModalVisible(false)}
                  >
                    Cancel
                  </ModernButton>
                  <ModernButton
                    type="button"
                    variant="landingPrimary"
                    size="md"
                    onClick={handleOk}
                  >
                    Save avatar
                  </ModernButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Popup>
      {/* User Info */}
      <h2 className="text-base md:text-lg font-semibold text-slate-900 mt-5">
        {userData?.name ||
          `${userData?.first_name || ""} ${userData?.last_name || ""}`.trim() ||
          "Account"}
      </h2>
      <p className="text-slate-500 text-sm">{user}</p>

      {/* Cropper Modal */}

      {/* <Modal centered isOpen={isModalVisible} toggle={ModalToggle}>
        <div class="w-full max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 p-2">
          <div class="flex justify-end px-4 pt-4">
            <div class="flex flex-col items-center pb-10">
              <Cropper
                style={{ height: 380, width: "100%" }}
                zoomTo={1}
                aspectRatio={1}
                preview=".img-preview"
                src={image}
                viewMode={1}
                guides
                minCropBoxHeight={10}
                minCropBoxWidth={10}
                background={false}
                responsive
                autoCropArea={1}
                checkOrientation={false}
                onInitialized={(instance) => {
                  setCropper(instance);
                }}
              />
              <div class="flex mt-4 md:mt-6">
                <a
                  href="#"
                  class="inline-flex items-center px-4 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                  Add friend
                </a>
                <a
                  href="#"
                  class="py-2 px-4 ms-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                >
                  Message
                </a>
              </div>
            </div>
          </div>
        </div>
      </Modal> */}
    </div>
  );
}

export default ProfileAvatar;
