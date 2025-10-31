import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import AuthNavbar from "../../components/navbar/AuthNavbar";
import { useTranslation } from "react-i18next";

const LoginForm = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [usernameError, setUsernameError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username) {
      setUsernameError(t("toast.value-required"));
      return;
    }

    if (!username || !password) {
      toast.warn(t("toast.missing-credentials"));
      return;
    }

    setLoading(true);
    try {
      const formData = new URLSearchParams();
      formData.append("username", username);
      formData.append("password", password);

      const response = await fetch("https://app.moovymed.de/api/v1/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: formData.toString(),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || t("toast.invalid-credentials"));

      localStorage.setItem("token", data.access_token);
      toast.success(t("toast.login-success"));
      navigate("/");
    } catch (err) {
      toast.error(err.message || t("toast.login-failed"));
    } finally {
      setLoading(false);
    }
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    setUsernameError(value ? "" : t("toast.value-required"));
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{
        background: "linear-gradient(45deg, rgba(196,27,104,1) 0%, rgba(100,189,254,1) 50%, rgb(45 199 183) 100%)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      {/* Navbar */}
      <AuthNavbar />

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img
              src="https://portal.moovymed.de/static/media/Logo-weiss.8f84ee51.svg"
              alt="Logo"
              className="h-12 filter brightness-0 invert"
            />
          </div>

          {/* Login Form */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-8">
              <form onSubmit={handleSubmit} autoComplete="on" className="space-y-6">
                {/* Title */}
                <div className="text-center">
                  <h5 className="text-2xl font-semibold text-gray-800">{t("login.title")}</h5>
                </div>

                {/* Description */}
                <div className="text-center">
                  <p className="text-sm text-gray-600 leading-relaxed">{t("login.welcome")}</p>
                </div>

                {/* Username Field */}
                <div className="space-y-1">
                  <div className="relative">
                    <input
                      id="username"
                      name="username"
                      type="text"
                      value={username}
                      onChange={handleUsernameChange}
                      className={`peer w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition ${
                        usernameError
                          ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                          : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
                      }`}
                      placeholder=" "
                    />
                    <label
                      htmlFor="username"
                      className={`absolute left-4 top-3 px-1 bg-white transition-all duration-200 pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:-translate-y-1/2 ${
                        username || usernameError
                          ? "top-0 text-xs transform -translate-y-1/2"
                          : ""
                      } ${
                        usernameError
                          ? "text-red-500"
                          : "text-gray-500 peer-focus:text-blue-500"
                      }`}
                    >
                      {t("login.username")}
                    </label>
                  </div>
                  {usernameError && (
                    <p className="text-xs text-red-600 flex items-center gap-1">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {usernameError}
                    </p>
                  )}
                </div>

                {/* Password Field */}
                <div className="space-y-1">
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="peer w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition"
                      placeholder=" "
                    />
                    <label
                      htmlFor="password"
                      className="absolute left-4 top-3 px-1 bg-white text-gray-500 transition-all duration-200 pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:-translate-y-1/2 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base"
                    >
                      {t("login.password")}
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className={`w-full py-3 px-4 border border-transparent text-base font-medium rounded-lg text-white shadow-md transition ${
                      loading
                        ? "bg-blue-400 cursor-not-allowed"
                        : "bg-blue-400 hover:bg-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                    }`}
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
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
                        {t("login.logging-in")}
                      </span>
                    ) : (
                      t("login.button")
                    )}
                  </button>
                </div>

                {/* Additional Links */}
                <div className="space-y-3 pt-4 text-center">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition"
                  >
                    {t("login.forget-password")}
                  </Link>
                  <div className="text-sm text-gray-600">
                    {t("login.no-account")}{" "}
                    <a
                      href="/register"
                      className="text-blue-600 hover:text-blue-800 hover:underline transition"
                    >
                      {t("login.create-one")}
                    </a>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white bg-opacity-90 py-4 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4">
            <a href="/legal" className="text-sm text-gray-600 hover:text-gray-900 transition">
              {t("footer.legal")}
            </a>
            <span className="text-sm text-gray-600">|</span>
            <a href="/privacy" className="text-sm text-gray-600 hover:text-gray-900 transition">
              {t("footer.privacy")}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LoginForm;
