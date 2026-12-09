import { useState } from 'react';
import { Link } from 'react-router';
import vault from '../Images/money.png';

function Signup() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  // Simple strength meter: 0–4
  const strength = (() => {
    const p = form.password;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  })();

  const strengthLabel = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'][strength];
  const strengthColor = ['#FF486B', '#f43f5e', '#f59e0b', '#3b82f6', '#34d399'][strength];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError('Please fill in all fields.');
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (!agree) {
      setError('Please accept the Terms of Service.');
      return;
    }

    // TODO: replace with your real signup call
    console.log('Signing up:', form);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-5">
      <div className="bg-[#0D0D1C] rounded-2xl p-8 w-full max-w-md flex flex-col gap-6">
        {/* Logo + heading */}
        <div className="flex flex-col items-center gap-3">
          <img src={vault} alt="Vault" className="size-12" />
          <h1 className="text-white font-bold text-2xl">Create your account</h1>
          <p className="text-[#B8B8B8] text-sm">Start managing your money with Vault</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Full name */}
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="text-[#B8B8B8] text-xs">
              Full name
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={update('name')}
              placeholder="Alex Morgan"
              className="bg-[#111124] rounded-xl h-11 px-4 text-white text-sm outline-none focus:ring-1 focus:ring-[#34d399]"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-[#B8B8B8] text-xs">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={update('email')}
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
                value={form.password}
                onChange={update('password')}
                placeholder="At least 8 characters"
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

            {/* Strength meter */}
            {form.password && (
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 flex gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-1 flex-1 rounded-full transition-colors"
                      style={{
                        backgroundColor: i < strength ? strengthColor : '#1F1F33',
                      }}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold" style={{ color: strengthColor }}>
                  {strengthLabel}
                </span>
              </div>
            )}
          </div>

          {/* Confirm password */}
          <div className="flex flex-col gap-1">
            <label htmlFor="confirm" className="text-[#B8B8B8] text-xs">
              Confirm password
            </label>
            <input
              id="confirm"
              type={showPassword ? 'text' : 'password'}
              value={form.confirm}
              onChange={update('confirm')}
              placeholder="Re-enter your password"
              className="bg-[#111124] rounded-xl h-11 px-4 text-white text-sm outline-none focus:ring-1 focus:ring-[#34d399]"
            />
            {form.confirm && form.password !== form.confirm && (
              <span className="text-[#FF486B] text-xs">Passwords do not match.</span>
            )}
          </div>

          {/* Terms */}
          <label className="flex items-start gap-2 text-[#B8B8B8] text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="accent-[#34d399] size-3.5 mt-0.5"
            />
            <span>
              I agree to the{' '}
              <button type="button" className="text-[#34d399] font-bold hover:underline">
                Terms of Service
              </button>{' '}
              and{' '}
              <button type="button" className="text-[#34d399] font-bold hover:underline">
                Privacy Policy
              </button>
              .
            </span>
          </label>

          {/* Error */}
          {error && <p className="text-[#FF486B] text-xs font-medium">{error}</p>}

          {/* Submit */}
          <button
            type="submit"
            className="bg-[#34d399] text-[#07070F] font-bold text-sm h-11 rounded-xl cursor-pointer hover:bg-[#2bc48a] mt-1"
          >
            Create account
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-[#1F1F33]" />
          <span className="text-[#B8B8B8] text-xs">or</span>
          <div className="flex-1 h-px bg-[#1F1F33]" />
        </div>

        {/* Login link */}
        <p className="text-center text-[#B8B8B8] text-sm">
          Already have an account?{' '}
          <Link to="/Login" className="text-[#34d399] font-bold hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;