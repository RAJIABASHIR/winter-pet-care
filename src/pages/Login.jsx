import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";
import toast from "react-hot-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from =
    (location.state && location.state.from && location.state.from.pathname) ||
    "/";

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };

  const googleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Logged in with Google");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-md">
      {/* Gradient frame */}
      <div className="rounded-2xl p-[2px] bg-gradient-to-r from-indigo-500 via-sky-500 to-fuchsia-500 shadow-xl">
        {/* White inner card */}
        <div className="rounded-2xl bg-white p-6 md:p-8 text-slate-800">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold">Login</h1>
            <p className="mt-1 text-sm opacity-70">
              Welcome back! Please sign in to continue.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-6 mt-6">
            {/* Email with gradient ring wrapper */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-medium mb-2"
              >
                Email
              </label>
              <div className="p-[2px] rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500">
                <input
                  id="login-email"
                  className="input input-bordered w-full h-12 bg-white rounded-[10px] focus:outline-none"
                  type="email"
                  placeholder=""
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            {/* Password with SVG eye toggle */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="login-password"
                  className="text-sm font-medium"
                >
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  state={{ email }}
                  className="text-sm link link-primary"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="p-[2px] rounded-xl bg-gradient-to-r from-fuchsia-500 to-indigo-500">
                <div className="relative">
                  <input
                    id="login-password"
                    className="input input-bordered w-full h-12 bg-white pr-12 rounded-[10px] focus:outline-none"
                    type={showPwd ? "text" : "password"}
                    placeholder=""
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-200"
                    aria-label={showPwd ? "Hide password" : "Show password"}
                    aria-pressed={showPwd}
                    title={showPwd ? "Hide password" : "Show password"}
                  >
                    {showPwd ? (
                      // Eye OFF
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 opacity-80"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          d="M3 3l18 18"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M10.58 10.58a2 2 0 102.84 2.84"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9.88 4.24A9.76 9.76 0 0121 12c-1.2 2.19-3.07 3.99-5.34 5.06M6.7 6.7C4.63 7.9 2.95 9.74 2 12c.85 1.95 2.28 3.64 4.03 4.86A11.2 11.2 0 0012 19c.68 0 1.35-.06 2-.19"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      // Eye ON
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 opacity-80"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Submit: gradient button */}
            <button className="btn w-full h-12 border-0 text-white font-semibold bg-gradient-to-r from-indigo-500 to-sky-500 hover:opacity-90">
              Login
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs uppercase tracking-wider opacity-70">
              OR
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          {/* Social */}
<button
  onClick={googleLogin}
  type="button"
  className="w-full h-12 inline-flex items-center justify-center gap-3 rounded-btn border border-sky-300 bg-sky-50 text-slate-900 hover:bg-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-200 transition"
>
  <img
    src="/google.png"
    alt="Google"
    className="h-5 w-5"
    loading="lazy"
  />
  <span className="font-medium">Continue with Google</span>
</button>

   

          {/* Footer link */}
          <p className="text-center text-sm mt-6">
            Don’t have an account?{" "}
            <Link to="/signup" className="link link-primary">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}