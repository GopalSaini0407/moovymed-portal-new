import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear email error when user starts typing
    if (name === "email" && value) {
      setEmailError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!form.username || !form.password || !form.email || !form.name) {
      toast.warn("Please fill all fields");
      return;
    }

    // Validate email
    if (!form.email) {
      setEmailError("Value required.");
      return;
    }

    if (form.password !== form.password_confirmation) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const formData = new URLSearchParams();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));

      const response = await fetch("https://app.moovymed.de/api/v1/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: formData.toString(),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Registration failed");

      toast.success("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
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
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <a href="/" className="flex items-center">
                <img 
                  src="https://portal.moovymed.de/static/media/Logo.3f6f8480.svg" 
                  alt="Logo" 
                  className="h-12"
                />
              </a>
            </div>
            <div className="flex items-center justify-end">
             {/* Language Selector */}
             <button 
                onClick={() => toast.info("Language selection coming soon!")}
                className="p-2 text-blue-700 hover:text-gray-900 flex items-center gap-1"
              >
                <svg 
                  className="w-5 h-5" 
                  focusable="false" 
                  viewBox="0 0 24 24" 
                  aria-hidden="true"
                >
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"></path>
                </svg>
                <svg 
                  className="w-5 h-5" 
                  focusable="false" 
                  viewBox="0 0 24 24" 
                  aria-hidden="true"
                >
                  <path d="M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full">
          {/* White Logo */}
          <div className="flex justify-center mb-8">
            <div className="bg-opacity-20 rounded-lg p-4">
              <img 
                src="https://portal.moovymed.de/static/media/Logo-weiss.8f84ee51.svg" 
                alt="Logo" 
                className="h-12 filter brightness-0 invert"
              />
            </div>
          </div>
          
          {/* Register Form */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="p-8">
              <form onSubmit={handleSubmit} autoComplete="on" className="space-y-6">
                {/* Title */}
                <div className="text-center">
                  <h5 className="text-2xl font-semibold text-gray-800">Register</h5>
                </div>
                
                {/* Description */}
                <div className="text-center">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Create your account to get started. Fill in your details below.
                  </p>
                </div>
                
                {/* Form Fields - 2 Column Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Full Name Field */}
                  <div className="space-y-1">
                    <div className="relative">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        className="peer w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition"
                        placeholder=" "
                      />
                      <label
                        htmlFor="name"
                        className="absolute left-4 top-3 px-1 bg-white text-gray-500 transition-all duration-200 pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500 peer-focus:transform peer-focus:-translate-y-1/2 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base"
                      >
                        Full Name
                      </label>
                    </div>
                  </div>

                  {/* Username Field */}
                  <div className="space-y-1">
                    <div className="relative">
                      <input
                        id="username"
                        name="username"
                        type="text"
                        autoComplete="username"
                        value={form.username}
                        onChange={handleChange}
                        className="peer w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition"
                        placeholder=" "
                      />
                      <label
                        htmlFor="username"
                        className="absolute left-4 top-3 px-1 bg-white text-gray-500 transition-all duration-200 pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500 peer-focus:transform peer-focus:-translate-y-1/2 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base"
                      >
                        Username
                      </label>
                    </div>
                  </div>

                  {/* Email Field */}
                  <div className="space-y-1">
                    <div className="relative">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        className={`peer w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition ${
                          emailError
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-gray-300 focus:border-blue-500 focus:ring-blue-200'
                        }`}
                        placeholder=" "
                      />
                      <label
                        htmlFor="email"
                        className={`absolute left-4 top-3 px-1 bg-white transition-all duration-200 pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:transform peer-focus:-translate-y-1/2 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base ${
                          form.email || emailError ? 'top-0 text-xs transform -translate-y-1/2' : ''
                        } ${
                          emailError ? 'text-red-500' : 'text-gray-500 peer-focus:text-blue-500'
                        }`}
                      >
                        E-Mail
                      </label>
                    </div>
                    {emailError && (
                      <p className="text-xs text-red-600 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {emailError}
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
                        autoComplete="new-password"
                        value={form.password}
                        onChange={handleChange}
                        className="peer w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition"
                        placeholder=" "
                      />
                      <label
                        htmlFor="password"
                        className="absolute left-4 top-3 px-1 bg-white text-gray-500 transition-all duration-200 pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500 peer-focus:transform peer-focus:-translate-y-1/2 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base"
                      >
                        Password
                      </label>
                    </div>
                  </div>

                </div>

                {/* Confirm Password - Full width below */}
                <div className="space-y-1">
                  <div className="relative">
                    <input
                      id="password_confirmation"
                      name="password_confirmation"
                      type="password"
                      autoComplete="new-password"
                      value={form.password_confirmation}
                      onChange={handleChange}
                      className="peer w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500 transition"
                      placeholder=" "
                    />
                    <label
                      htmlFor="password_confirmation"
                      className="absolute left-4 top-3 px-1 bg-white text-gray-500 transition-all duration-200 pointer-events-none peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500 peer-focus:transform peer-focus:-translate-y-1/2 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base"
                    >
                      Confirm Password
                    </label>
                  </div>
                </div>
                
                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className={`w-full py-3 px-4 border border-transparent text-base font-medium rounded-lg text-white shadow-md transition ${
                      loading 
                        ? 'bg-blue-400 cursor-not-allowed' 
                        : 'bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
                    }`}
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Registering...
                      </span>
                    ) : (
                      "Register"
                    )}
                  </button>
                </div>

                {/* Additional Links */}
                <div className="space-y-3 pt-4">
                  <div className="text-center">
                    <span className="text-sm text-gray-600">
                      Already have an account?{" "}
                      <a href="/login" className="text-blue-600 hover:text-blue-800 hover:underline transition">
                        Login
                      </a>
                    </span>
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
              Legal
            </a>
            <span className="text-sm text-gray-600">|</span>
            <a href="/privacy" className="text-sm text-gray-600 hover:text-gray-900 transition">
              Privacy
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RegisterForm;