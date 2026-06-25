import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const initialValues = { name: "", username: "", email: "", mobile: "" };
const initialErrors = { name: "", username: "", email: "", mobile: "" };

function validate(values) {
  const errors = { ...initialErrors };
  if (!values.name.trim()) {
    errors.name = "Name is required.";
  } else if (!/^[A-Za-z\s]+$/.test(values.name.trim())) {
    errors.name = "Name must contain only alphabetic characters.";
  }
  if (!values.username.trim()) {
    errors.username = "Username is required.";
  } else if (!/^[A-Za-z0-9]+$/.test(values.username)) {
    errors.username = "Username must be alphanumeric with no spaces.";
  }
  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.mobile.trim()) {
    errors.mobile = "Mobile number is required.";
  } else if (!/^\d{10}$/.test(values.mobile)) {
    errors.mobile = "Mobile number must be exactly 10 digits.";
  }
  return errors;
}

function hasErrors(errors) {
  return Object.values(errors).some((e) => e !== "");
}

export default function Register() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState(initialErrors);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const setUser = useStore((s) => s.setUser);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newValues = { ...values, [name]: value };
    setValues(newValues);
    if (touched[name] || submitted) {
      setErrors(validate(newValues));
    }
  };

  const handleBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(values);
    setErrors(errs);
    if (!hasErrors(errs)) {
      setUser(values);
      navigate("/categories");
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Left Panel — Hero Art */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background image with overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=900&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-violet-900/40 to-black/70" />

        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-accent-green/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent-purple/15 rounded-full blur-3xl animate-pulse-slow" />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-end p-12 pb-16">
          <div className="mb-6">
            <span className="text-accent-green text-sm font-semibold tracking-widest uppercase">
              ✦ Super App
            </span>
          </div>
          <h1 className="text-5xl font-extrabold text-white leading-tight mb-4">
            Discover new
            <br />
            <span className="text-gradient-green">things on</span>
            <br />
            Superapp
          </h1>
          <p className="text-gray-400 text-base leading-relaxed max-w-sm">
            Your all-in-one dashboard for weather, news, entertainment, and
            productivity — beautifully unified.
          </p>

          {/* Feature dots */}
          <div className="flex gap-4 mt-8">
            {["Weather", "News", "Movies", "Timer"].map((feat) => (
              <span
                key={feat}
                className="text-xs text-white/70 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10"
              >
                {feat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative">
        {/* Background subtle pattern */}
        <div className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-violet/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 w-full max-w-md animate-fade-in">
          {/* Logo for mobile */}
          <div className="lg:hidden mb-8 text-center">
            <span className="text-2xl font-bold text-gradient-green">Super App</span>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              Create your account
            </h2>
            <p className="text-gray-500 text-sm">
              Join Super App and unlock your personalized dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="John Doe"
                className={`input-field ${errors.name && (touched.name || submitted) ? "border-red-500/70 focus:border-red-500" : ""}`}
              />
              {errors.name && (touched.name || submitted) && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <span>⚠</span> {errors.name}
                </p>
              )}
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Username
              </label>
              <input
                id="reg-username"
                type="text"
                name="username"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="johndoe123"
                className={`input-field ${errors.username && (touched.username || submitted) ? "border-red-500/70 focus:border-red-500" : ""}`}
              />
              {errors.username && (touched.username || submitted) && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <span>⚠</span> {errors.username}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="john@example.com"
                className={`input-field ${errors.email && (touched.email || submitted) ? "border-red-500/70 focus:border-red-500" : ""}`}
              />
              {errors.email && (touched.email || submitted) && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <span>⚠</span> {errors.email}
                </p>
              )}
            </div>

            {/* Mobile */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Mobile Number
              </label>
              <input
                id="reg-mobile"
                type="tel"
                name="mobile"
                value={values.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="9876543210"
                maxLength={10}
                className={`input-field ${errors.mobile && (touched.mobile || submitted) ? "border-red-500/70 focus:border-red-500" : ""}`}
              />
              {errors.mobile && (touched.mobile || submitted) && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <span>⚠</span> {errors.mobile}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                id="reg-submit"
                type="submit"
                className="btn-primary w-full text-base"
              >
                Sign Up →
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-xs text-gray-600">
            By signing up, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
