import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy]         = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/skills");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleLogin} className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Log In</h1>
      <input className="border p-2 mb-2 w-full" placeholder="Email" type="email"
             value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className="border p-2 mb-4 w-full" placeholder="Password" type="password"
             value={password} onChange={(e) => setPassword(e.target.value)} required />
      <button disabled={busy} className="bg-blue-600 text-white px-4 py-2 rounded w-full">
        {busy ? "Logging in..." : "Log In"}
      </button>
    </form>
  );
}
