import { useForm } from "react-hook-form";
import { useContext, useState } from "react";
import AuthContext from "../../Context/AuthContext";
import { authAxios } from "../../axiosInstance";
import { toast } from "react-toastify";
import ModernButton from "../../components/ui/ModernButton";
import PasswordInput from "../../components/PasswordInput";

function ChangePassword() {
  const [loading, setLoading] = useState(false);
  const { userData, setUserData } = useContext(AuthContext);
  const [waitingForAxios, setWaitingForAxios] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    setLoading(true);
    console.log("Form Data:", data);

    // Simulate an API request
    // setTimeout(() => {
    //   setLoading(false);
    //   alert("Password changed successfully!");
    // }, 1500);
  };
  const changePasswordHandler = (data) => {
    setWaitingForAxios(true);
    const url = "api/users_api/changepassword";
    const payload = {
      old_password: data.current_password,
      new_password: data.new_password,
    };
    authAxios
      .put(url, payload)
      .then((res) => {
        setWaitingForAxios(false);
        console.log(res, "response change password");
        toast.success("password updated");
      })
      .catch((error) => {
        setWaitingForAxios(false);
        // showErrorNotification(error);
        toast.error("Password not changed !");
      });
  };
  // Watch new password to validate against confirm password
  const newPassword = watch("new_password");

  return (
    <div className="w-full flex flex-col">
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
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </div>
        <h2 className="text-lg md:text-2xl font-semibold text-slate-900 tracking-tight">
          Change Password
        </h2>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(changePasswordHandler)}
        className="space-y-6"
      >
        {/* Current Password */}
        <div>
          <label
            htmlFor="current_password"
            className="block text-sm font-medium text-slate-700 mb-2"
          >
            Current password <span className="text-red-500">*</span>
          </label>
          <PasswordInput
            id="current_password"
            {...register("current_password", {
              required: "Current password is required",
            })}
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
          />
          {errors.current_password && (
            <span className="text-red-500 text-xs">
              {errors.current_password.message}
            </span>
          )}
        </div>

        {/* New Password and Confirm Password */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* New Password */}
          <div>
            <label
              htmlFor="new_password"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              New Password <span className="text-red-500">*</span>
            </label>
            <PasswordInput
              id="new_password"
              {...register("new_password", {
                required: "New password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters long",
                },
              })}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
            />
            {errors.new_password && (
              <span className="text-red-500 text-xs">
                {errors.new_password.message}
              </span>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirm_password"
              className="block text-sm font-medium text-slate-700 mb-2"
            >
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <PasswordInput
              id="confirm_password"
              {...register("confirm_password", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === newPassword || "Passwords do not match",
              })}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/70"
            />
            {errors.confirm_password && (
              <span className="text-red-500 text-xs">
                {errors.confirm_password.message}
              </span>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <ModernButton
            type="submit"
            variant="landingPrimary"
            size="md"
            disabled={waitingForAxios}
          >
            {waitingForAxios ? "Saving..." : "Update password"}
          </ModernButton>
        </div>
      </form>
    </div>
  );
}

export default ChangePassword;
