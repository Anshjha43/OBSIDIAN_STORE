import { useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../../../assets/obsidian-hero.png";
import { useAuth } from "../hook/auth.hook.jsx";

const Register = () => {
  const { handleregister } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    countryCode: "+91",
    phone: "",
    password: "",
    confirmPassword: "",
    subscribe: true,
    isSeller: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleregister({
      fullname: formData.fullName,
      email: formData.email,
      password: formData.password,
      contact: formData.countryCode + formData.phone,
      role: formData.isSeller ? "seller" : "buyer",
    });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-obsidian font-sans antialiased">
      {/* ── Left Panel: Editorial Hero Image ── */}
      <div className="hidden lg:block lg:w-1/2 relative bg-charcoal overflow-hidden">
        <img
          src={heroImage}
          alt="Obsidian fashion editorial"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-transform duration-[8000ms] ease-out hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/50 via-obsidian/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/40 via-transparent to-transparent" />

        {/* Bottom-left brand watermark */}
        <div className="absolute bottom-8 left-8 z-10">
          <p className="font-serif text-ecru/30 text-[100px] leading-none tracking-[-0.04em] select-none">
            S
          </p>
        </div>
      </div>

      {/* ── Right Panel: Registration Form ── */}
      <div className="w-full lg:w-1/2 flex flex-col items-center justify-center px-6 py-6 md:px-12 lg:px-16 xl:px-20">
        <div className="w-full max-w-md mx-auto flex flex-col">
          {/* Brand Header */}
          <header className="mb-6 text-center lg:text-left">
            <h1 className="font-serif text-ecru text-4xl md:text-5xl tracking-[-0.02em] leading-[1.1]">
              OBSIDIAN
            </h1>
            <p className="font-sans text-ecru-muted text-sm mt-2 tracking-[0.01em] leading-relaxed">
              Create your account to access exclusive collections.
            </p>
          </header>

          {/* Social Sign Up */}
          <div className="flex gap-3 mb-5">
            <button
              onClick={() => (window.location.href = "/api/auth/google")}
              type="button"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 border border-outline-variant/30 text-ecru hover:bg-surface transition-colors duration-300 text-xs font-medium uppercase tracking-[0.12em]"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.58c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Google
            </button>
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 border border-outline-variant/30 text-ecru hover:bg-surface transition-colors duration-300 text-xs font-medium uppercase tracking-[0.12em]"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.74 3.58-.8 2.05-.06 3.59.88 4.54 2.25-3.9 2.15-3.25 7.42.59 8.94-.85 2.15-2.06 4.14-3.79 5.8zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              Apple
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center py-3 mb-4">
            <div className="flex-grow border-t border-outline-variant/20" />
            <span className="flex-shrink-0 mx-4 text-outline text-[10px] font-semibold uppercase tracking-[0.2em]">
              Or register with email
            </span>
            <div className="flex-grow border-t border-outline-variant/20" />
          </div>

          {/* Registration Form */}
          <form onSubmit={handleSubmit}>
            <div className="space-y-5">
              {/* Full Name */}
              <div className="relative">
                <input
                  type="text"
                  id="register-fullname"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder=" "
                  required
                  className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                />
                <label
                  htmlFor="register-fullname"
                  className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
                >
                  Full Name
                </label>
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  id="register-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=" "
                  required
                  className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                />
                <label
                  htmlFor="register-email"
                  className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
                >
                  Email Address
                </label>
              </div>

              {/* Phone Number */}
              <div className="relative flex items-end gap-3">
                <div className="relative shrink-0">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="bg-transparent text-ecru border-0 border-b border-outline-variant/30 py-2 pl-0 pr-6 focus:ring-0 focus:border-champagne text-sm appearance-none cursor-pointer tracking-[0.01em]"
                  >
                    <option className="bg-charcoal text-ecru" value="+91">
                      IN (+91)
                    </option>
                    <option className="bg-charcoal text-ecru" value="+1">
                      US (+1)
                    </option>
                    <option className="bg-charcoal text-ecru" value="+44">
                      UK (+44)
                    </option>
                    <option className="bg-charcoal text-ecru" value="+33">
                      FR (+33)
                    </option>
                    <option className="bg-charcoal text-ecru" value="+49">
                      DE (+49)
                    </option>
                    <option className="bg-charcoal text-ecru" value="+971">
                      AE (+971)
                    </option>
                  </select>
                  <svg
                    className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none w-3.5 h-3.5 text-outline"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
                <div className="relative flex-grow">
                  <input
                    type="tel"
                    id="register-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder=" "
                    className="peer block w-full px-0 py-2 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                  />
                  <label
                    htmlFor="register-phone"
                    className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
                  >
                    Phone Number
                  </label>
                </div>
              </div>

              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="register-password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder=" "
                  required
                  className="peer block w-full px-0 py-2 pr-9 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                />
                <label
                  htmlFor="register-password"
                  className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-outline hover:text-ecru transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                      />
                    </svg>
                  )}
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="register-confirm-password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder=" "
                  required
                  className="peer block w-full px-0 py-2 pr-9 text-ecru bg-transparent border-0 border-b border-outline-variant/30 appearance-none focus:outline-none focus:ring-0 focus:border-champagne transition-colors text-sm tracking-[0.01em]"
                />
                <label
                  htmlFor="register-confirm-password"
                  className="absolute text-[11px] font-semibold text-outline uppercase tracking-[0.2em] duration-300 transform -translate-y-5 scale-75 top-2.5 origin-[0] peer-focus:text-champagne peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-5"
                >
                  Confirm Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-outline hover:text-ecru transition-colors"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Subscribe Checkbox */}
            <div className="flex items-center mt-4">
              <input
                type="checkbox"
                id="register-subscribe"
                name="subscribe"
                checked={formData.subscribe}
                onChange={handleChange}
                className="w-3.5 h-3.5 bg-transparent border border-outline-variant/50 text-champagne focus:ring-champagne focus:ring-offset-obsidian cursor-pointer rounded-none accent-champagne"
              />
              <label
                htmlFor="register-subscribe"
                className="ml-2.5 text-xs text-ecru-muted cursor-pointer tracking-[0.01em]"
              >
                Subscribe to exclusive drops & offers
              </label>
            </div>

            {/* Seller Checkbox */}
            <div className="flex items-center mt-3">
              <input
                type="checkbox"
                id="register-seller"
                name="isSeller"
                checked={formData.isSeller}
                onChange={handleChange}
                className="w-3.5 h-3.5 bg-transparent border border-outline-variant/50 text-champagne focus:ring-champagne focus:ring-offset-obsidian cursor-pointer rounded-none accent-champagne"
              />
              <label
                htmlFor="register-seller"
                className="ml-2.5 text-xs text-ecru-muted cursor-pointer tracking-[0.01em]"
              >
                Register as a seller
              </label>
            </div>

            {/* CTA Button */}
            <button
              onClick={handleSubmit}
              type="submit"
              className="w-full bg-champagne text-obsidian font-medium text-xs uppercase py-3.5 px-8 tracking-[0.15em] hover:bg-champagne-light active:bg-champagne-dim transition-colors duration-300 mt-6"
            >
              Create Account
            </button>
          </form>

          {/* Sign In Link */}
          <div className="mt-5 text-center">
            <p className="text-sm text-ecru-muted tracking-[0.01em]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-champagne hover:text-champagne-light transition-colors border-b border-champagne/30 pb-0.5 ml-1"
              >
                Sign In
              </Link>
            </p>
          </div>

          {/* Footer - Terms */}
          <div className="mt-6 text-center lg:text-left">
            <p className="text-[10px] font-semibold text-outline uppercase tracking-[0.18em] leading-relaxed">
              By registering, you agree to our{" "}
              <a
                href="#"
                className="text-ecru hover:text-champagne transition-colors"
              >
                Terms of Service
              </a>{" "}
              &{" "}
              <a
                href="#"
                className="text-ecru hover:text-champagne transition-colors"
              >
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
