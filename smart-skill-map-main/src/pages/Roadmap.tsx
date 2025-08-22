import { useState } from "react";
import { auth, db } from "@/lib/firebase";
import { doc, getDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";

export default function Roadmap() {
  const [roadmap, setRoadmap] = useState("");
  const [busy, setBusy] = useState(false);

  const generate = async () => {
    setBusy(true);
    const user = auth.currentUser;
    if (!user) { setBusy(false); return alert("Please log in"); }

    const snap = await getDoc(doc(db, "users", user.uid));
    const prefs = snap.data()?.skills || {};
    const main = prefs.selectedSkill || "";
    const subs: string[] = prefs.selectedSubskills || [];
    const focus = prefs.focusSkill || "";

    // Normalize to strings for the API
    const skills = [main, ...subs].filter(Boolean).join(", ");
    const goal = focus || main;

    const res = await fetch("/api/generate-roadmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills, goal }),
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);

    setRoadmap(data.roadmap);

    // Save the generated output
    await addDoc(collection(db, "users", user.uid, "roadmaps"), {
      preferences: { skills, goal },
      roadmap: data.roadmap,
      createdAt: serverTimestamp(),
      status: "generated",
    });
    setBusy(false);
  };

  const downloadTxt = () => {
    const blob = new Blob([roadmap], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "learning-roadmap.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Roadmap</h1>
      <button onClick={generate} disabled={busy}
              className="bg-blue-600 text-white px-4 py-2 rounded">
        {busy ? "Generating…" : "Generate Roadmap"}
      </button>

      {roadmap && (
        <>
          <pre className="bg-gray-100 p-4 mt-4 whitespace-pre-wrap rounded">{roadmap}</pre>
          <button onClick={downloadTxt}
                  className="mt-3 bg-green-600 text-white px-4 py-2 rounded">
            Download
          </button>
        </>
      )}
    </div>
  );
}
