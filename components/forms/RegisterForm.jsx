import { FiEye, FiEyeOff } from "react-icons/fi";

function RegisterForm({
  formData,
  handleChange,
  handleSubmit,
  errors,
  loading,
  seePassword,
  setSeePassword,
}) {
  return (
    <div className="w-full min-h-screen flex justify-center items-center p-3">
      <div className="w-full max-w-2xl mx-auto p-6 sm:p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 transition-all">
        <div className="mb-8 text-center sm:text-left">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
            Create an Account
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Please fill in your details to get started.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Responsive Grid Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name || ""}
                onChange={handleChange}
                required
                placeholder="John Doe"
                className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 ${
                  errors.name
                    ? "border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email || ""}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 ${
                  errors.email
                    ? "border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Phone Field */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                maxLength={10}
                name="phone"
                value={formData.phone || ""}
                onChange={handleChange}
                required
                placeholder="9876543210"
                className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 ${
                  errors.phone
                    ? "border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Gender Field */}
            <div>
              <label
                htmlFor="gender"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Gender
              </label>
              <select
                name="gender"
                id="gender"
                value={formData.gender || ""}
                onChange={handleChange}
                className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 ${
                  errors.gender
                    ? "border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
                }`}
              >
                <option value="" disabled>
                  Select Gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              {errors.gender && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.gender}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={seePassword ? "text" : "password"}
                  name="password"
                  minLength={8}
                  value={formData.password || ""}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 ${
                    errors.password
                      ? "border-red-500 focus:ring-red-500/20"
                      : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
                  }`}
                />
                {seePassword ? (
                  <FiEye
                    className="absolute top-3 right-2"
                    onClick={() => setSeePassword((prev) => !prev)}
                  />
                ) : (
                  <FiEyeOff
                    className="absolute top-3 right-2"
                    onClick={() => setSeePassword((prev) => !prev)}
                  />
                )}
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
              >
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword || ""}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 ${
                  errors.confirmPassword
                    ? "border-red-500 focus:ring-red-500/20"
                    : "border-slate-200 dark:border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/20"
                }`}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500 font-medium">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 px-6 rounded-lg text-white font-medium text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                loading
                  ? "bg-indigo-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] hover:shadow-indigo-500/25"
              }`}
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>Submitting...</span>
                </>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegisterForm;
