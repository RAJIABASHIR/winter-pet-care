import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../lib/firebase";
import toast from "react-hot-toast";


export default function ForgotPassword() {
const location = useLocation();
const [email, setEmail] = useState("");


useEffect(()=>{
const stateEmail = location.state && location.state.email;
if (stateEmail) setEmail(stateEmail);
},[location.state]);


const onSubmit = async (e) => {
e.preventDefault();
try {
await sendPasswordResetEmail(auth, email);
toast.success("Reset email sent! Redirecting to Gmail...");
window.location.href = "https://mail.google.com";
} catch (err) { toast.error(err.message); }
};


return (
<div className="container mx-auto px-4 py-10 max-w-md">
<h1 className="text-3xl font-bold mb-6">Reset Password</h1>
<form onSubmit={onSubmit} className="space-y-4">
<input className="input input-bordered w-full" type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
<button className="btn btn-primary w-full">Send Reset Link</button>
</form>
</div>
);
}