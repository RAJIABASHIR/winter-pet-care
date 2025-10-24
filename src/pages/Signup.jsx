import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {createUserWithEmailAndPassword,updateProfile,signInWithPopup,} from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";
import toast from "react-hot-toast";
import { validatePassword } from "../utils/validators";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validatePassword(password);
    if (errs.length) return toast.error("Password: " + errs.join(", "));
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: name, photoURL });
      toast.success("Account created!");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const googleSignup = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      toast.success("Signed in with Google");
      navigate("/");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-md">
      <div className="rounded-2xl p-[2px] bg-gradient-to-r from-sky-600 via-cyan-500 to-indigo-600 shadow-xl">
        <div className="rounded-2xl bg-white p-6 md:p-8 text-slate-800">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold">Sign Up</h1>
            <p className="mt-1 text-sm opacity-70">
              Create your account to book cozy winter care.
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-6 mt-6">
            <div>
              <label htmlFor="signup-name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <div className="p-[2px] rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400">
                <input
                  id="signup-name"
                  className="input input-bordered w-full h-12 bg-white rounded-[10px] focus:outline-none"
                  placeholder=""
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="signup-email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <div className="p-[2px] rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400">
                <input
                  id="signup-email"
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
            <div>
              <label htmlFor="signup-photo" className="block text-sm font-medium mb-2">
                Photo URL (optional)
              </label>
              <div className="p-[2px] rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400">
                <input
                  id="signup-photo"
                  className="input input-bordered w-full h-12 bg-white rounded-[10px] focus:outline-none"
                  placeholder=""
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="signup-password" className="text-sm font-medium">
                  Password
                </label>
                <span className="text-xs opacity-70">
                  At least 6 chars, 1 uppercase, 1 lowercase
                </span>
              </div>

              <div className="p-[2px] rounded-xl bg-gradient-to-r from-indigo-500 to-sky-400">
                <div className="relative">
                  <input
                    id="signup-password"
                    className="input input-bordered w-full h-12 bg-white pr-12 rounded-[10px] focus:outline-none"
                    type={showPwd ? "text" : "password"}
                    placeholder="Create a password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="new-password"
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
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 opacity-80"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path d="M3 3l18 18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M10.58 10.58a2 2 0 102.84 2.84" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.88 4.24A9.76 9.76 0 0121 12c-1.2 2.19-3.07 3.99-5.34 5.06M6.7 6.7C4.63 7.9 2.95 9.74 2 12c.85 1.95 2.28 3.64 4.03 4.86A11.2 11.2 0 0012 19c.68 0 1.35-.06 2-.19" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 opacity-80"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="12" cy="12" r="3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
            <button className="btn w-full h-12 border-0 text-white font-semibold bg-gradient-to-r from-cyan-600 to-sky-500 hover:opacity-90">
              Register
            </button>
          </form>
          <div className="flex items-center gap-3 my-6">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs uppercase tracking-wider opacity-70">OR</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <button
            onClick={googleSignup}
            className="w-full h-12 inline-flex items-center justify-center gap-3 rounded-btn border border-sky-300 bg-sky-50 text-slate-900 hover:bg-sky-100 focus:outline-none focus:ring-2 focus:ring-sky-200 transition"
            type="button"
          >
            <img src="/google.png" alt="Google" className="h-5 w-5" loading="lazy" />
            <span className="font-medium">Continue with Google</span>
          </button>

          <p className="text-center text-sm mt-6">
            Already have an account?{" "}
            <Link to="/login" className="link link-primary">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}