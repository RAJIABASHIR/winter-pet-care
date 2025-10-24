import { useState } from "react";
import { useAuth } from "../hooks/auth-context";
import toast from "react-hot-toast";
import { updateEmail } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Profile() {
  const { user, updateUserProfile } = useAuth();
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const [email, setEmail] = useState(user?.email || "");
  const [saving, setSaving] = useState(false);

  const onUpdate = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateUserProfile(name, photoURL);
      if (email && email !== user?.email) {
        await updateEmail(auth.currentUser, email);
      }
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 text-slate-800">
      <div className="flex items-center gap-6 mb-8">
        <img
          src={user?.photoURL || "https://i.pravatar.cc/100?img=12"}
          className="w-24 h-24 rounded-full object-cover ring-2 ring-sky-200"
          alt="avatar"
        />
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {user?.displayName || "Anonymous"}
          </h1>
          <p className="opacity-80 text-slate-600">{user?.email}</p>
        </div>
      </div>
      <div className="max-w-2xl mx-auto rounded-2xl p-[2px] bg-gradient-to-r from-sky-600 via-cyan-500 to-indigo-600 shadow-xl">
        <form onSubmit={onUpdate} className="rounded-2xl bg-white p-6 md:p-8 space-y-5">
          <h2 className="text-xl font-semibold text-slate-900">Update Profile</h2>
          <div>
            <label htmlFor="profile-name" className="block text-sm font-medium mb-2">Name</label>
            <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400">
              <input
                id="profile-name"
                className="input input-bordered w-full h-12 bg-white rounded-[10px] focus:outline-none"
                placeholder=""
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label htmlFor="profile-email" className="block text-sm font-medium mb-2">Email</label>
            <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400">
              <input
                id="profile-email"
                type="email"
                className="input input-bordered w-full h-12 bg-white rounded-[10px] focus:outline-none"
                placeholder=""
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>
          </div>
          <div>
            <label htmlFor="profile-photo" className="block text-sm font-medium mb-2">Photo URL</label>
            <div className="p-[1.5px] rounded-xl bg-gradient-to-r from-indigo-500 to-sky-400">
              <input
                id="profile-photo"
                className="input input-bordered w-full h-12 bg-white rounded-[10px] focus:outline-none"
                placeholder=""
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
              />
            </div>
          </div>
          <button
            disabled={saving}
            className="btn w-full sm:w-auto border-0 text-white bg-gradient-to-r from-cyan-600 to-sky-500 hover:opacity-90 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}