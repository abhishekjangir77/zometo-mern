import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function FoodPartnerLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const res = await axios.post(
      "http://localhost:3000/api/auth/food-partner/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      },
    );

    localStorage.setItem("fpToken", res.data.token);
    localStorage.setItem("fpToken", res.data.token);

    navigate("/create-food");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 bg-white dark:bg-zinc-900">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-7">
          <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950 flex items-center justify-center">
            <span className="text-blue-500 text-lg">🏪</span>
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-900 dark:text-white">
              Zometo
            </p>
            <p className="text-xs text-zinc-400">Partner portal</p>
          </div>
        </div>

        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 mb-5">
          🏢 Food partner
        </span>

        {/* Heading */}
        <h1 className="text-lg font-medium text-zinc-900 dark:text-white">
          Partner sign in
        </h1>
        <p className="text-sm text-zinc-400 mt-1 mb-6">
          Manage your restaurant on Zometo
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 block">
              Business email
            </label>
            <input
              type="email"
              name="email"
              placeholder="restaurant@example.com"
              required
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 outline-none focus:border-zinc-400 dark:focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100 dark:focus:ring-zinc-800 transition"
            />
          </div>

          <div>
            <label className="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 block">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                required
                className="w-full px-3 py-2 pr-10 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 outline-none focus:border-zinc-400 dark:focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100 dark:focus:ring-zinc-800 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
            <div className="text-right mt-1.5">
              <a
                href="#"
                className="text-xs text-red-500 hover:text-red-600 transition"
              >
                Forgot password?
              </a>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 text-sm font-medium rounded-lg bg-red-500 hover:bg-red-600 text-white transition mt-1"
          >
            Sign in to dashboard
          </button>
        </form>

        <p className="text-center text-xs text-zinc-400 mt-6">
          New partner?{" "}
          <Link
            to="/food-partner/register"
            className="text-red-500 hover:text-red-600 transition"
          >
            Register your restaurant
          </Link>
        </p>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-zinc-100 dark:bg-zinc-800" />
          <span className="text-xs text-zinc-400">are you a customer?</span>
          <div className="flex-1 h-px bg-zinc-100 dark:bg-zinc-800" />
        </div>

        <p className="text-center text-xs">
          <Link
            to="/user/login"
            className="text-red-500 hover:text-red-600 transition"
          >
            Go to user login →
          </Link>
        </p>
      </div>
    </div>
  );
}

export default FoodPartnerLogin;
