import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "@/lib/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy]         = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(cred.user, { displayName: fullName });

      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid,
        email: cred.user.email,
        displayName: fullName,
        createdAt: serverTimestamp(),
      }, { merge: true });

      navigate("/skills"); // only after success
    } catch (err: any) {
      alert(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSignup} className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Create Account</h1>
      <input className="border p-2 mb-2 w-full" placeholder="Full name"
             value={fullName} onChange={(e) => setFullName(e.target.value)} required />
      <input className="border p-2 mb-2 w-full" placeholder="Email" type="email"
             value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className="border p-2 mb-4 w-full" placeholder="Password" type="password"
             value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button disabled={busy} className="bg-blue-600 text-white px-4 py-2 rounded w-full">
        {busy ? "Creating..." : "Sign Up"}
      </button>
    </form>
  );
}
