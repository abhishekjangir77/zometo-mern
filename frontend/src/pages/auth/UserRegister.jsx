import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault() 
    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const password = e.target.password.value;
    const res = await axios.post(
      "http://localhost:3000/api/auth/user/register",
      {
        fullName: firstName + " " + lastName,
        email,
        phone,
        password,
      },
      {
        withCredentials: true,
      },
    );
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 bg-white dark:bg-zinc-900">
        {/* Brand */}
        <div className="flex items-center gap-3 mb-7">
          <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-950 flex items-center justify-center">
            <span className="text-red-500 text-lg">🔥</span>
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-900 dark:text-white">
              Zometo
            </p>
            <p className="text-xs text-zinc-400">Food delivery</p>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-lg font-medium text-zinc-900 dark:text-white">
          Create account
        </h1>
        <p className="text-sm text-zinc-400 mt-1 mb-6">
          Start ordering your favourite food
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Name Row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 block">
                First name
              </label>
              <input
                type="text"
                placeholder="First Name"
                name="firstName"
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 outline-none focus:border-zinc-400 dark:focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100 dark:focus:ring-zinc-800 transition"
              />
            </div>
            <div>
              <label className="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 block">
                Last name
              </label>
              <input
                type="text"
                placeholder="Last Name"
                name="lastName"
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 outline-none focus:border-zinc-400 dark:focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100 dark:focus:ring-zinc-800 transition"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 block">
              Email address
            </label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 outline-none focus:border-zinc-400 dark:focus:border-zinc-500 focus:ring-2 focus:ring-zinc-100 dark:focus:ring-zinc-800 transition"
            />
          </div>

          <div>
            <label className="text-xs text-zinc-500 dark:text-zinc-400 mb-1.5 block">
              Phone number
            </label>
            <input
              type="tel"
              placeholder="+91 **********"
              name="phone"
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
                placeholder="Min. 8 characters"
                name="password"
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
          </div>

          <button
            className="w-full py-2.5 text-sm font-medium rounded-lg bg-red-500 hover:bg-red-600 text-white transition mt-1"
            type="submit"
          >
            Create account
          </button>
        </form>

        <p className="text-center text-xs text-zinc-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/user/login"
            className="text-red-500 hover:text-red-600 transition"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default UserRegister;
