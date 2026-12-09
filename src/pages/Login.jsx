import { useState } from 'react';
import { Link } from 'react-router';
import vault from '../Images/money.png';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in both fields.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    console.log('Logging in:', { email, password, remember });
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-5">
      <div className="bg-[#0D0D1C] rounded-2xl p-8 w-full max-w-md flex flex-col gap-6">
        {/* Logo + heading */}
        <div className="flex flex-col items-center gap-3">
          <img src={vault} alt="Vault" className="size-12" />
          <h1 className="text-white font-bold text-2xl">Welcome back</h1>
          <p className="text-[#B8B8B8] text-sm">Log in to your Vault account</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Email */}
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-[#B8B8B8] text-xs">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="bg-[#111124] rounded-xl h-11 px-4 text-white text-sm outline-none focus:ring-1 focus:ring-[#34d399]"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-[#B8B8B8] text-xs">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="bg-[#111124] rounded-xl h-11 px-4 pr-16 w-full text-white text-sm outline-none focus:ring-1 focus:ring-[#34d399]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B8B8] hover:text-white text-xs font-bold cursor-pointer"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Remember + forgot */}
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-[#B8B8B8] cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="accent-[#34d399] size-3.5"
              />
              Remember me
            </label>
            <button
              type="button"
              className="text-[#34d399] font-bold cursor-pointer hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Error */}
          {error && (
            <p className="text-[#FF486B] text-xs font-medium">{error}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="bg-[#34d399] text-[#07070F] font-bold text-sm h-11 rounded-xl cursor-pointer hover:bg-[#2bc48a] mt-1"
          >
            Log in
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-[#1F1F33]" />
          <span className="text-[#B8B8B8] text-xs">or</span>
          <div className="flex-1 h-px bg-[#1F1F33]" />
        </div>

        {/* Sign up link */}
        <p className="text-center text-[#B8B8B8] text-sm">
          Don&apos;t have an account?{' '}
          <Link to="/Signup" className="text-[#34d399] font-bold hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;