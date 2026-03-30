import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import AuthContext from "../../Context/AuthContext";
import { authAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import ModernButton from "../../components/ui/ModernButton";
function MyProfile() {
  const { userData, setUserData } = useContext(AuthContext);
  const [waitingForAxios, setWaitingForAxios] = useState(false);

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    // Reset form with existing user data if available
    if (userData !== null) {
      reset({ ...userData });
    }
  }, [userData, reset]);

  const saveHandler = (data) => {
    console.log("Form Data:", data);

    const payload = {
      first_name: data.first_name,
      last_name: data.last_name,
      contact_number: data.contact_number,
    };

    setWaitingForAxios(true);
    authAxios
      .patch(`api/users_api/edituser/1`, payload)
      .then((res) => {
        console.log(res, "response");

        setWaitingForAxios(false);
        toast.success("Profile Updated");

        setUserData(res.data); // Update user data context
      })
      .catch((error) => {
        setWaitingForAxios(false);
        // Handle error notification
        console.error("Error updating profile", error);
        toast.error("Error Updating Profile");
      });
  };

  return (
    <div className="w-full flex flex-col   ">
      {/* Header */}
      <div className="flex items-center mb-6">
        <div className="w-9 h-9 bg-violet-500/10 text-violet-700 flex items-center justify-center rounded-2xl mr-3 border border-violet-200">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M16 13H8" />
            <path d="M16 17H8" />
            <path d="M10 9H8" />
          </svg>
        </div>
        <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
          My Profile
        </h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(saveHandler)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label
              htmlFor="first_name"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register("first_name", {
                required: "First name is required",
              })}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
            />
            {errors.first_name && (
              <span className="text-red-500 text-xs">
                {errors.first_name.message}
              </span>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label
              htmlFor="last_name"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Last Name
            </label>
            <input
              id="last_name"
              type="text"
              {...register("last_name")}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
            />
          </div>
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor="contact_number"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            id="contact_number"
            type="number"
            {...register("contact_number", {
              required: "Mobile number is required",
            })}
            onKeyDown={(evt) => {
              const invalidKeys = ["e", "E", "+", "-", "=", "."];
              if (invalidKeys.includes(evt.key) || evt.key === "ArrowDown") {
                evt.preventDefault();
              }
            }}
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
          />
          {errors.contact_number && (
            <span className="text-red-500 text-xs">
              {errors.contact_number.message}
            </span>
          )}
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <ModernButton
            type="submit"
            variant="landingPrimary"
            size="md"
            disabled={waitingForAxios}
          >
            {waitingForAxios ? "Saving..." : "Save changes"}
          </ModernButton>
        </div>
      </form>
    </div>
  );
}

export default MyProfile;
