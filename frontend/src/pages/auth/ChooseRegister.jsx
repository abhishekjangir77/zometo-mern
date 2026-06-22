import { Link } from 'react-router-dom';

const ChooseRegister = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 flex items-center justify-center px-4">
      <div className="w-full max-w-sm border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 bg-white dark:bg-zinc-900">

        {/* Brand */}
        <div className="flex items-center gap-3 mb-7">
          <div className="w-9 h-9 rounded-xl bg-red-50 dark:bg-red-950 flex items-center justify-center">
            <span className="text-red-500 text-lg">🔥</span>
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-900 dark:text-white">Zometo</p>
            <p className="text-xs text-zinc-400">Food delivery</p>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-lg font-medium text-zinc-900 dark:text-white">Register</h1>
        <p className="text-sm text-zinc-400 mt-1 mb-6">Pick how you want to join the platform.</p>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <Link
            to="/user/register"
            className="w-full py-2.5 text-sm font-medium rounded-lg bg-red-500 hover:bg-red-600 text-white text-center transition"
          >
            Register as normal user
          </Link>

          <Link
            to="/food-partner/register"
            className="w-full py-2.5 text-sm font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-center transition"
          >
            Register as food partner
          </Link>
        </div>

        <p className="text-center text-xs text-zinc-400 mt-6">
          Already have an account?{" "}
          <Link to="/user/login" className="text-red-500 hover:text-red-600 transition">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default ChooseRegister;