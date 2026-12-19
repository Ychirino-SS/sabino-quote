// SmartBookkeeper web app: sign-in, team access and cloud storage (Firebase).
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
  sendEmailVerification, signOut, connectAuthEmulator, updateProfile } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc, deleteDoc, getDocs, collection, query, limit,
  writeBatch, connectFirestoreEmulator } from "firebase/firestore";
import App from "./App.jsx";

const app = initializeApp({
  apiKey: "AIzaSyBBqff0XVTsioua6B8FpiFXOBbknq3OQb4",
  authDomain: "sabino-quote.firebaseapp.com",
  projectId: window.SS_EMU ? "demo-sabino" : "sabino-quote",
  storageBucket: "sabino-quote.firebasestorage.app",
  messagingSenderId: "173111255980",
  appId: "1:173111255980:web:8ec11ca6316e670b105009",
});
const auth = getAuth(app);
const db = getFirestore(app);
if (window.SS_EMU) { connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "localhost", 8080); }

// Storage the app already uses, now saved in the cloud (collection "books").
window.storage = {
  async get(k) { const d = await getDoc(doc(db, "books", k)); return d.exists() ? { key: k, value: d.data().v } : null; },
  async set(k, v) { await setDoc(doc(db, "books", k), { v: String(v), t: Date.now() }); return { key: k, value: v }; },
  async delete(k) { await deleteDoc(doc(db, "books", k)); return { key: k, deleted: true }; },
};

// Who may sign in: keep the "bookTeam" list equal to the team in Settings.
window.BK_syncTeam = async (list) => {
  const me = (auth.currentUser?.email || "").toLowerCase();
  const want = new Map(list.filter(u => u.email).map(u => [u.email.toLowerCase(), u]));
  const snap = await getDocs(collection(db, "bookTeam"));
  const b = writeBatch(db);
  snap.forEach(d => { if (!want.has(d.id) && d.id !== me) b.delete(d.ref); });
  want.forEach((u, e) => b.set(doc(db, "bookTeam", e), { name: u.name || "", role: u.role || "viewer" }));
  await b.commit();
};

// AI features are off in the free version: scan fills nothing in, chat explains.
const realFetch = window.fetch.bind(window);
window.fetch = async (url, opts) => {
  if (String(url).includes("api.anthropic.com")) {
    let sys = ""; try { sys = JSON.parse(opts.body).system || ""; } catch {}
    const text = sys.includes("document-reading")
      ? JSON.stringify({ docType: "expense", date: new Date().toISOString().slice(0, 10), description: "", supplier: "", subtotal: 0, taxRate: 0, tax: 0, total: 0, payment: "Other", note: "", obRate: 0, obAmount: 0, invoiceNumber: "", fieldConfidence: { date: "low", supplier: "low", subtotal: "low", total: "low", category: "low" } })
      : "The AI assistant is switched off in this version. Check the explanations below, or contact Yavis (Sabino Solutions) under Human Support.";
    return new Response(JSON.stringify({ content: [{ type: "text", text }] }), { headers: { "Content-Type": "application/json" } });
  }
  return realFetch(url, opts);
};

// ---------- Sign-in screen ----------
const S = {
  page: { fontFamily: "'Inter',system-ui,sans-serif", background: "linear-gradient(135deg,#0f172a,#1e1b4b)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, boxSizing: "border-box" },
  card: { background: "#1e293b", borderRadius: 18, padding: "28px 26px", width: "100%", maxWidth: 380, color: "#f1f5f9", boxShadow: "0 30px 80px rgba(0,0,0,.4)" },
  inp: { width: "100%", padding: "11px 12px", borderRadius: 10, border: "1.5px solid #334155", background: "#0f172a", color: "#f1f5f9", fontSize: 14, marginBottom: 10, boxSizing: "border-box", outline: "none" },
  btn: (bg, fg = "#fff") => ({ width: "100%", padding: "12px 0", borderRadius: 10, border: "none", background: bg, color: fg, fontWeight: 700, fontSize: 14, cursor: "pointer", marginBottom: 10 }),
  link: { background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 12, textDecoration: "underline", padding: 4 },
  msg: (err) => ({ fontSize: 12, color: err ? "#fca5a5" : "#86efac", marginBottom: 10, lineHeight: 1.5 }),
};
const Head = ({ sub }) => (<div style={{ textAlign: "center", marginBottom: 20 }}>
  <div style={{ fontSize: 34 }}>⚡</div>
  <div style={{ fontWeight: 800, fontSize: 20 }}>SmartBookkeeper</div>
  <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>{sub}</div>
</div>);
const nice = (e) => {
  const c = e?.code || "";
  if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found")) return "Email or password is wrong.";
  if (c.includes("email-already-in-use")) return "This email already has an account. Sign in instead.";
  if (c.includes("weak-password")) return "Password needs at least 6 characters.";
  if (c.includes("invalid-email")) return "That email doesn't look right.";
  if (c.includes("popup-closed")) return "";
  return e?.message || "Something went wrong.";
};

function SignIn() {
  const [mode, setMode] = useState("in");
  const [em, setEm] = useState(""); const [pw, setPw] = useState(""); const [nm, setNm] = useState("");
  const [msg, setMsg] = useState(""); const [err, setErr] = useState(false); const [busy, setBusy] = useState(false);
  const run = async (f) => { setBusy(true); setMsg(""); try { await f(); } catch (e) { setErr(true); setMsg(nice(e)); } setBusy(false); };
  const google = () => run(async () => {
    const p = new GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
    try { await signInWithPopup(auth, p); } catch (e) { if (String(e.code).includes("popup-blocked")) await signInWithRedirect(auth, p); else throw e; }
  });
  const submit = () => run(async () => {
    if (mode === "in") await signInWithEmailAndPassword(auth, em.trim(), pw);
    else { const c = await createUserWithEmailAndPassword(auth, em.trim(), pw); if (nm.trim()) await updateProfile(c.user, { displayName: nm.trim() }); await sendEmailVerification(c.user); }
  });
  const reset = () => run(async () => { if (!em.trim()) { setErr(true); setMsg("Type your email first."); return; } await sendPasswordResetEmail(auth, em.trim()); setErr(false); setMsg("Reset link sent. Check your email."); });
  return (<div style={S.page}><div style={S.card}>
    <Head sub="Jayda Ventures · team bookkeeping" />
    <button onClick={google} disabled={busy} style={S.btn("#fff", "#0f172a")}>Continue with Google</button>
    <div style={{ textAlign: "center", fontSize: 11, color: "#64748b", margin: "6px 0 12px" }}>or with email</div>
    {mode === "up" && <input style={S.inp} placeholder="Your name" value={nm} onChange={e => setNm(e.target.value)} />}
    <input style={S.inp} type="email" placeholder="Email" value={em} onChange={e => setEm(e.target.value)} autoComplete="email" />
    <input style={S.inp} type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} autoComplete={mode === "in" ? "current-password" : "new-password"} />
    {msg && <div style={S.msg(err)}>{msg}</div>}
    <button onClick={submit} disabled={busy} style={S.btn("#6366f1")}>{busy ? "…" : mode === "in" ? "Sign in" : "Create account"}</button>
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <button style={S.link} onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }}>{mode === "in" ? "Create account" : "I have an account"}</button>
      {mode === "in" && <button style={S.link} onClick={reset}>Forgot password?</button>}
    </div>
  </div></div>);
}

function Notice({ title, children, user }) {
  return (<div style={S.page}><div style={S.card}>
    <Head sub={user?.email} />
    <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{title}</div>
    <div style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.6, marginBottom: 16 }}>{children}</div>
    <button onClick={() => signOut(auth)} style={S.btn("#334155", "#cbd5e1")}>Sign out</button>
  </div></div>);
}

// Owner = a project admin (can read the admin-only "clients" list), else role from bookTeam.
async function findRole(user) {
  const e = (user.email || "").toLowerCase();
  try { const d = await getDoc(doc(db, "bookTeam", e)); if (d.exists()) return { role: d.data().role || "viewer", name: d.data().name }; } catch {}
  try { await getDocs(query(collection(db, "clients"), limit(1))); return { role: "owner" }; } catch {}
  return null;
}

function Root() {
  const [st, setSt] = useState({ phase: "load" });
  useEffect(() => onAuthStateChanged(auth, async (u) => {
    if (!u) return setSt({ phase: "out" });
    if (!u.emailVerified) return setSt({ phase: "verify", user: u });
    setSt({ phase: "load" });
    const r = await findRole(u);
    setSt(r ? { phase: "in", user: u, ...r } : { phase: "none", user: u });
  }), []);
  if (st.phase === "load") return <div style={S.page}><div style={{ color: "#94a3b8" }}>Loading…</div></div>;
  if (st.phase === "out") return <SignIn />;
  if (st.phase === "verify") return <Notice title="Confirm your email" user={st.user}>
    We sent a link to <b>{st.user.email}</b>. Click it, then tap the button below.
    <div style={{ marginTop: 14 }}>
      <button style={S.btn("#6366f1")} onClick={async () => { await st.user.reload(); await st.user.getIdToken(true); const u = auth.currentUser;
        if (!u.emailVerified) return alert("Not confirmed yet. Check your inbox (and spam).");
        setSt({ phase: "load" }); const r = await findRole(u); setSt(r ? { phase: "in", user: u, ...r } : { phase: "none", user: u }); }}>I confirmed it</button>
      <button style={S.link} onClick={() => sendEmailVerification(st.user).then(() => alert("Sent again."))}>Send the link again</button>
    </div>
  </Notice>;
  if (st.phase === "none") return <Notice title="No access yet" user={st.user}>
    Ask the owner to add <b>{st.user.email}</b> in Settings → Team Members. Then sign in again.
  </Notice>;
  return <App authEmail={st.user.email} authName={st.name || st.user.displayName || ""} teamRole={st.role} onSignOut={() => signOut(auth)} />;
}

createRoot(document.getElementById("root")).render(<Root />);
if ("serviceWorker" in navigator && !window.SS_EMU) navigator.serviceWorker.register("sw.js").catch(() => {});
