// SmartBookkeeper web app: many companies, each with its own team and data (Firebase).
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signInWithRedirect,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
  sendEmailVerification, signOut, connectAuthEmulator, updateProfile } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc, deleteDoc, getDocs, updateDoc, collection, onSnapshot,
  writeBatch, connectFirestoreEmulator } from "firebase/firestore";
import App from "./App.jsx";
import { demoData } from "./demo.js";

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

const me = () => (auth.currentUser?.email || "").toLowerCase();
const coRef = (cid) => doc(db, "companies", cid);
const memRef = (cid, e) => doc(db, "companies", cid, "members", e);
const myCoRef = (e, cid) => doc(db, "userCos", e, "cos", cid);
const DEFAULT_CATS = ["Meals","Travel","Office Supplies","Software","Services","Rent","Utilities","Marketing","Miscellaneous"];
const PALETTE = ["#6366f1","#f59e0b","#0ea5e9","#ec4899","#14b8a6","#22c55e","#f97316","#8b5cf6","#ef4444","#64748b"];

// ---------- Where the app's data goes ----------
function useCompanyStorage(cid) {
  window.BK_DEMO = false; window.BK_CID = cid;
  window.storage = {
    async get(k) { const d = await getDoc(doc(db, "companies", cid, "data", k)); return d.exists() ? { key: k, value: d.data().v } : null; },
    async set(k, v) {
      await setDoc(doc(db, "companies", cid, "data", k), { v: String(v), t: Date.now() });
      if (k === "jayda-settings") { try { const n = JSON.parse(v).companyName; if (n) { updateDoc(coRef(cid), { name: n }).catch(() => {}); updateDoc(myCoRef(me(), cid), { name: n }).catch(() => {}); } } catch {} }
      return { key: k, value: v };
    },
    async delete(k) { await deleteDoc(doc(db, "companies", cid, "data", k)); return { key: k, deleted: true }; },
  };
}
function useDemoStorage() {
  window.BK_DEMO = true; window.BK_CID = null;
  const mem = new Map(Object.entries(demoData()).map(([k, v]) => [k, JSON.stringify(v)]));
  window.storage = {
    async get(k) { return mem.has(k) ? { key: k, value: mem.get(k) } : null; },
    async set(k, v) { mem.set(k, String(v)); return { key: k, value: v }; },
    async delete(k) { mem.delete(k); return { key: k, deleted: true }; },
  };
}

// Team list in Settings = who may open this company.
window.BK_syncTeam = async (list) => {
  const cid = window.BK_CID; if (!cid || window.BK_DEMO) return;
  const name = (await getDoc(coRef(cid))).data()?.name || "";
  const want = new Map(list.filter(u => u.email).map(u => [u.email.toLowerCase(), u]));
  const snap = await getDocs(collection(db, "companies", cid, "members"));
  const b = writeBatch(db);
  snap.forEach(d => { if (!want.has(d.id) && d.id !== me()) { b.delete(d.ref); b.delete(myCoRef(d.id, cid)); } });
  want.forEach((u, e) => {
    const role = e === me() ? (snap.docs.find(d => d.id === e)?.data().role || u.role) : (u.role || "viewer");
    b.set(memRef(cid, e), { name: u.name || "", role, email: e });
    b.set(myCoRef(e, cid), { name, role });
  });
  await b.commit();
};

// Join requests + join code, shown to owners in Settings → Team Members.
window.BK_JoinBox = function JoinBox({ users, onSaveUsers }) {
  const cid = window.BK_CID; const [reqs, setReqs] = useState([]); const [code, setCode] = useState("");
  const [roles, setRoles] = useState({});
  useEffect(() => {
    if (!cid) return;
    getDoc(coRef(cid)).then(d => setCode(d.data()?.code || "")).catch(() => {});
    return onSnapshot(collection(db, "companies", cid, "requests"), s => setReqs(s.docs.map(d => ({ id: d.id, ...d.data() }))), () => {});
  }, [cid]);
  if (!cid) return null;
  const approve = async (r) => {
    const role = roles[r.id] || "collaborator";
    if (!users.some(u => (u.email || "").toLowerCase() === r.email)) {
      const nu = { id: "u" + Date.now(), name: r.name || r.email.split("@")[0], role, email: r.email, avatar: (r.name || r.email)[0].toUpperCase(), color: PALETTE[users.length % PALETTE.length], createdAt: new Date().toISOString() };
      const ok = await onSaveUsers([...users, nu], `Join request approved: ${nu.name}`, "role"); if (ok === false) return;
    }
    await deleteDoc(doc(db, "companies", cid, "requests", r.id));
  };
  const deny = (r) => deleteDoc(doc(db, "companies", cid, "requests", r.id));
  const pill = { padding: "6px 12px", borderRadius: 8, border: "none", fontWeight: 700, fontSize: 12, cursor: "pointer" };
  return (<div style={{ marginTop: 14, borderTop: "1px solid #e2e8f0", paddingTop: 12 }}>
    {code && <div style={{ fontSize: 12, color: "#475569", marginBottom: 10 }}>Join code: <b style={{ fontSize: 15, letterSpacing: "0.15em", color: "#6366f1" }}>{code}</b> — share it so people can ask to join. You approve each request.</div>}
    {reqs.length > 0 && <div style={{ fontWeight: 700, fontSize: 12, color: "#0f172a", marginBottom: 8 }}>👋 Join requests ({reqs.length})</div>}
    {reqs.map(r => (<div key={r.id} style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", background: "#fff", border: "1px solid #c7d2fe", borderRadius: 10, padding: "8px 12px", marginBottom: 6 }}>
      <div style={{ flex: 1, minWidth: 150 }}><div style={{ fontWeight: 600, fontSize: 13 }}>{r.name || r.email}</div><div style={{ fontSize: 11, color: "#94a3b8" }}>{r.email}</div></div>
      <select value={roles[r.id] || "collaborator"} onChange={e => setRoles(p => ({ ...p, [r.id]: e.target.value }))} style={{ padding: "6px 8px", borderRadius: 8, border: "1.5px solid #e2e8f0", fontSize: 12 }}>
        <option value="collaborator">Collaborator</option><option value="viewer">Viewer</option><option value="owner">Owner</option></select>
      <button onClick={() => approve(r)} style={{ ...pill, background: "#22c55e", color: "#fff" }}>Approve</button>
      <button onClick={() => deny(r)} style={{ ...pill, background: "#f1f5f9", color: "#64748b" }}>Deny</button>
    </div>))}
  </div>);
};

// AI features are off: scan fills nothing in, chat explains.
const realFetch = window.fetch.bind(window);
window.fetch = async (url, opts) => {
  if (String(url).includes("api.anthropic.com")) {
    let sys = ""; try { sys = JSON.parse(opts.body).system || ""; } catch {}
    const text = sys.includes("document-reading")
      ? JSON.stringify({ docType: "expense", date: new Date().toISOString().slice(0, 10), description: "", supplier: "", subtotal: 0, taxRate: 0, tax: 0, total: 0, payment: "Other", note: "", obRate: 0, obAmount: 0, invoiceNumber: "", fieldConfidence: { date: "low", supplier: "low", subtotal: "low", total: "low", category: "low" } })
      : "The AI assistant is switched off in this version. Check the explanations below, or contact Sabino Solutions under Human Support.";
    return new Response(JSON.stringify({ content: [{ type: "text", text }] }), { headers: { "Content-Type": "application/json" } });
  }
  return realFetch(url, opts);
};

// ---------- Screens ----------
const S = {
  page: { fontFamily: "'Inter',system-ui,sans-serif", background: "linear-gradient(135deg,#0f172a,#1e1b4b)", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, boxSizing: "border-box" },
  card: { background: "#1e293b", borderRadius: 18, padding: "28px 26px", width: "100%", maxWidth: 400, color: "#f1f5f9", boxShadow: "0 30px 80px rgba(0,0,0,.4)" },
  inp: { width: "100%", padding: "11px 12px", borderRadius: 10, border: "1.5px solid #334155", background: "#0f172a", color: "#f1f5f9", fontSize: 14, marginBottom: 10, boxSizing: "border-box", outline: "none" },
  btn: (bg, fg = "#fff") => ({ width: "100%", padding: "12px 0", borderRadius: 10, border: "none", background: bg, color: fg, fontWeight: 700, fontSize: 14, cursor: "pointer", marginBottom: 10 }),
  link: { background: "none", border: "none", color: "#94a3b8", cursor: "pointer", fontSize: 12, textDecoration: "underline", padding: 4 },
  msg: (err) => ({ fontSize: 12, color: err ? "#fca5a5" : "#86efac", marginBottom: 10, lineHeight: 1.5 }),
  box: { background: "#0f172a", borderRadius: 12, padding: 14, marginBottom: 12 },
  h: { fontWeight: 700, fontSize: 14, marginBottom: 4 },
  sub: { fontSize: 12, color: "#94a3b8", marginBottom: 10, lineHeight: 1.5 },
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

function SignIn({ onDemo }) {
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
    <Head sub="Simple bookkeeping for small teams" />
    <button onClick={google} disabled={busy} style={S.btn("#fff", "#0f172a")}>Continue with Google</button>
    <div style={{ textAlign: "center", fontSize: 11, color: "#64748b", margin: "6px 0 12px" }}>or with email</div>
    {mode === "up" && <input style={S.inp} placeholder="Your name" value={nm} onChange={e => setNm(e.target.value)} />}
    <input style={S.inp} type="email" placeholder="Email" value={em} onChange={e => setEm(e.target.value)} autoComplete="email" />
    <input style={S.inp} type="password" placeholder="Password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} autoComplete={mode === "in" ? "current-password" : "new-password"} />
    {msg && <div style={S.msg(err)}>{msg}</div>}
    <button onClick={submit} disabled={busy} style={S.btn("#6366f1")}>{busy ? "…" : mode === "in" ? "Sign in" : "Create account"}</button>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
      <button style={S.link} onClick={() => { setMode(mode === "in" ? "up" : "in"); setMsg(""); }}>{mode === "in" ? "Create account" : "I have an account"}</button>
      {mode === "in" && <button style={S.link} onClick={reset}>Forgot password?</button>}
    </div>
    <button onClick={onDemo} style={S.btn("transparent", "#a5b4fc")}>👀 Try the demo (no account needed)</button>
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

const CODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newCode = () => Array.from({ length: 6 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join("");
const PEND = "bk-pending";
const pendList = () => { try { return JSON.parse(localStorage.getItem(PEND) || "[]"); } catch { return []; } };
const setPend = (l) => localStorage.setItem(PEND, JSON.stringify(l));

async function createCompany(user, name, copyOld) {
  const e = me(), cid = doc(collection(db, "companies")).id, myName = user.displayName || e.split("@")[0];
  for (let i = 0; i < 5; i++) {
    const code = newCode();
    const b = writeBatch(db);
    b.set(coRef(cid), { name, ownerEmail: e, code, createdAt: Date.now() });
    b.set(memRef(cid, e), { name: myName, role: "owner", email: e });
    b.set(myCoRef(e, cid), { name, role: "owner" });
    b.set(doc(db, "codes", code), { cid, name });
    try { await b.commit(); break; } catch (err) { if (i === 4) throw err; }
  }
  const put = (k, v) => setDoc(doc(db, "companies", cid, "data", k), { v: JSON.stringify(v), t: Date.now() });
  if (copyOld) {
    const old = await getDocs(collection(db, "books"));
    for (const d of old.docs) await setDoc(doc(db, "companies", cid, "data", d.id), d.data());
    const ud = old.docs.find(d => d.id === "jayda-users");
    if (ud) { useCompanyStorage(cid); await window.BK_syncTeam(JSON.parse(ud.data().v)); }
  } else {
    await put("jayda-settings", { companyName: name, brands: [name], brandColors: { [name]: "#6366f1" }, categories: DEFAULT_CATS, catColors: {} });
    await put("jayda-users", [{ id: "u1", name: myName, role: "owner", email: e, avatar: myName[0].toUpperCase(), color: "#6366f1", createdAt: new Date().toISOString() }]);
  }
  return cid;
}

function Home({ user, cos, onOpen, onDemo, reload }) {
  const [name, setName] = useState(""); const [code, setCode] = useState("");
  const [msg, setMsg] = useState(""); const [err, setErr] = useState(false); const [busy, setBusy] = useState(false);
  const [pend, setP] = useState(pendList()); const [oldData, setOld] = useState(0); const [copyOld, setCopyOld] = useState(true);
  const [show, setShow] = useState(cos.length ? "" : "create");
  useEffect(() => { getDocs(collection(db, "books")).then(s => setOld(s.size)).catch(() => {}); }, []);
  useEffect(() => { // check pending requests: approved → open list again; denied → say so
    (async () => {
      const keep = [];
      for (const p of pendList()) {
        if (cos.some(c => c.id === p.cid)) continue;
        try { const d = await getDoc(doc(db, "companies", p.cid, "requests", auth.currentUser.uid)); if (d.exists()) keep.push(p); else keep.push({ ...p, denied: true }); } catch { keep.push(p); }
      }
      setPend(keep); setP(keep);
    })();
  }, [cos]);
  const run = async (f) => { setBusy(true); setMsg(""); try { await f(); } catch (e) { setErr(true); setMsg(nice(e)); } setBusy(false); };
  const create = () => run(async () => {
    if (!name.trim()) { setErr(true); setMsg("Type your company name."); return; }
    const cid = await createCompany(user, name.trim(), oldData > 0 && copyOld); await reload(cid);
  });
  const join = () => run(async () => {
    const c = code.trim().toUpperCase(); if (c.length < 6) { setErr(true); setMsg("The code has 6 characters."); return; }
    const d = await getDoc(doc(db, "codes", c)); if (!d.exists()) { setErr(true); setMsg("No company found with that code."); return; }
    const { cid, name: cn } = d.data();
    if (cos.some(x => x.id === cid)) return onOpen(cid);
    await setDoc(doc(db, "companies", cid, "requests", auth.currentUser.uid), { email: me(), name: user.displayName || "", at: Date.now() });
    const l = [...pendList().filter(p => p.cid !== cid), { cid, name: cn }]; setPend(l); setP(l);
    setErr(false); setMsg(`Request sent to ${cn}. You'll get in once the owner approves.`); setCode("");
  });
  const tab = (id, label) => <button onClick={() => { setShow(show === id ? "" : id); setMsg(""); }} style={{ ...S.btn(show === id ? "#6366f1" : "#334155"), marginBottom: 0, flex: 1, fontSize: 13 }}>{label}</button>;
  return (<div style={S.page}><div style={S.card}>
    <Head sub={user.email} />
    {cos.length > 0 && <div style={{ marginBottom: 14 }}>
      <div style={S.h}>Your companies</div>
      {cos.map(c => <button key={c.id} onClick={() => onOpen(c.id)} style={{ ...S.btn("#0f172a"), textAlign: "left", padding: "12px 14px", display: "flex", justifyContent: "space-between" }}><span>{c.name}</span><span style={{ fontSize: 11, color: "#818cf8", textTransform: "uppercase" }}>{c.role} →</span></button>)}
    </div>}
    {!cos.length && <div style={{ ...S.sub, fontSize: 13, color: "#cbd5e1" }}>Welcome! Set up your own company, or ask to join a team that already uses SmartBookkeeper.</div>}
    {pend.map(p => <div key={p.cid} style={{ ...S.box, fontSize: 12, color: p.denied ? "#fca5a5" : "#fcd34d" }}>
      {p.denied ? <>Your request to join <b>{p.name}</b> was not approved.</> : <>⏳ Waiting for <b>{p.name}</b> to approve your request.</>}
      {p.denied ? <button style={S.link} onClick={() => { const l = pendList().filter(x => x.cid !== p.cid); setPend(l); setP(l); }}>OK</button> : <button style={S.link} onClick={() => reload()}>Check again</button>}
    </div>)}
    <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>{tab("create", "🏢 Create my company")}{tab("join", "👋 Join a team")}</div>
    {show === "create" && <div style={S.box}>
      <div style={S.sub}>You become the owner. Next, a short setup asks for your brands, categories and team.</div>
      <input style={S.inp} placeholder="Company name" value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && create()} />
      {oldData > 0 && <label style={{ display: "flex", gap: 8, fontSize: 12, color: "#cbd5e1", marginBottom: 10, alignItems: "center" }}><input type="checkbox" checked={copyOld} onChange={e => setCopyOld(e.target.checked)} /> Bring in my existing SmartBookkeeper data</label>}
      <button onClick={create} disabled={busy} style={{ ...S.btn("#6366f1"), marginBottom: 0 }}>{busy ? "Creating…" : "Create company"}</button>
    </div>}
    {show === "join" && <div style={S.box}>
      <div style={S.sub}>Ask the owner for the 6-character join code (Settings → Team Members). If the owner added your email, you're already in — no code needed.</div>
      <input style={{ ...S.inp, textTransform: "uppercase", letterSpacing: "0.2em" }} placeholder="JOIN CODE" maxLength={6} value={code} onChange={e => setCode(e.target.value)} onKeyDown={e => e.key === "Enter" && join()} />
      <button onClick={join} disabled={busy} style={{ ...S.btn("#6366f1"), marginBottom: 0 }}>{busy ? "…" : "Send join request"}</button>
    </div>}
    {msg && <div style={S.msg(err)}>{msg}</div>}
    <button onClick={onDemo} style={S.btn("transparent", "#a5b4fc")}>👀 See the demo</button>
    <button onClick={() => signOut(auth)} style={{ ...S.link, display: "block", margin: "0 auto" }}>Sign out</button>
  </div></div>);
}

function DemoBar({ onExit }) {
  return (<div style={{ position: "fixed", bottom: 14, left: "50%", transform: "translateX(-50%)", zIndex: 5000, background: "#1e1b4b", color: "#e0e7ff", borderRadius: 30, padding: "8px 8px 8px 16px", display: "flex", gap: 10, alignItems: "center", boxShadow: "0 10px 30px rgba(0,0,0,.35)", fontFamily: "'Inter',sans-serif", fontSize: 12, maxWidth: "94vw" }}>
    <span>👀 Demo with sample numbers — changes aren't saved</span>
    <button onClick={onExit} style={{ background: "#6366f1", color: "#fff", border: "none", borderRadius: 20, padding: "7px 14px", fontWeight: 700, fontSize: 12, cursor: "pointer", whiteSpace: "nowrap" }}>Start my own →</button>
  </div>);
}

function ReqPing({ cid }) {
  const [n, setN] = useState(0); const [hide, setHide] = useState(false);
  useEffect(() => onSnapshot(collection(db, "companies", cid, "requests"), s => { setN(s.size); setHide(false); }, () => {}), [cid]);
  if (!n || hide) return null;
  return (<div onClick={() => setHide(true)} style={{ position: "fixed", bottom: 14, right: 14, zIndex: 5000, background: "#6366f1", color: "#fff", borderRadius: 14, padding: "10px 14px", fontFamily: "'Inter',sans-serif", fontSize: 12, fontWeight: 600, boxShadow: "0 10px 30px rgba(0,0,0,.3)", cursor: "pointer" }}>
    👋 {n} join request{n > 1 ? "s" : ""} — open Settings → Team Members ✕</div>);
}

async function loadCos() {
  const s = await getDocs(collection(db, "userCos", me(), "cos"));
  return s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.name || "").localeCompare(b.name || ""));
}

function Root() {
  const [st, setSt] = useState({ phase: "load" });
  const [demo, setDemo] = useState(false);
  const openCo = async (u, cid) => {
    setSt({ phase: "load" });
    try {
      const m = await getDoc(memRef(cid, me()));
      if (!m.exists()) throw new Error("gone");
      localStorage.setItem("bk-last", cid); useCompanyStorage(cid);
      setSt({ phase: "in", user: u, cid, role: m.data().role, name: m.data().name });
    } catch { localStorage.removeItem("bk-last"); toHome(u); }
  };
  const toHome = async (u, openCid) => {
    setSt({ phase: "load" });
    let cos = []; try { cos = await loadCos(); } catch {}
    if (openCid) return openCo(u, openCid);
    const appr = cos.find(c => pendList().some(p => p.cid === c.id)); // a join request was just approved
    if (appr) { setPend(pendList().filter(p => p.cid !== appr.id)); return openCo(u, appr.id); }
    setSt({ phase: "home", user: u, cos });
  };
  const start = async (u) => {
    setSt({ phase: "load" });
    let cos = []; try { cos = await loadCos(); } catch {}
    const last = localStorage.getItem("bk-last");
    const pick = cos.find(c => c.id === last) || (cos.length === 1 ? cos[0] : null);
    const appr = cos.find(c => pendList().some(p => p.cid === c.id));
    if (appr) { setPend(pendList().filter(p => p.cid !== appr.id)); return openCo(u, appr.id); }
    if (pick) return openCo(u, pick.id);
    setSt({ phase: "home", user: u, cos });
  };
  useEffect(() => onAuthStateChanged(auth, async (u) => {
    if (!u) return setSt({ phase: "out" });
    if (!u.emailVerified) return setSt({ phase: "verify", user: u });
    start(u);
  }), []);

  if (demo) return (<>
    <App key="demo" authEmail="demo@example.com" authName="Demo visitor" teamRole="owner" isDemo onSignOut={() => setDemo(false)} />
    <DemoBar onExit={() => setDemo(false)} />
  </>);
  const goDemo = () => { useDemoStorage(); setDemo(true); };
  if (st.phase === "load") return <div style={S.page}><div style={{ color: "#94a3b8" }}>Loading…</div></div>;
  if (st.phase === "out") return <SignIn onDemo={goDemo} />;
  if (st.phase === "verify") return <Notice title="Confirm your email" user={st.user}>
    We sent a link to <b>{st.user.email}</b>. Click it, then tap the button below.
    <div style={{ marginTop: 14 }}>
      <button style={S.btn("#6366f1")} onClick={async () => {
        await st.user.reload(); await st.user.getIdToken(true); const u = auth.currentUser;
        if (!u.emailVerified) return alert("Not confirmed yet. Check your inbox (and spam).");
        start(u);
      }}>I confirmed it</button>
      <button style={S.link} onClick={() => sendEmailVerification(st.user).then(() => alert("Sent again."))}>Send the link again</button>
    </div>
  </Notice>;
  if (st.phase === "home") return <Home user={st.user} cos={st.cos} onOpen={(cid) => openCo(st.user, cid)} onDemo={goDemo} reload={(cid) => toHome(st.user, cid)} />;
  return (<>
    <App key={st.cid} authEmail={st.user.email} authName={st.name || st.user.displayName || ""} teamRole={st.role}
      onSignOut={() => { localStorage.removeItem("bk-last"); signOut(auth); }}
      onSwitch={() => { localStorage.removeItem("bk-last"); toHome(st.user); }} />
    {st.role === "owner" && <ReqPing cid={st.cid} />}
  </>);
}

createRoot(document.getElementById("root")).render(<Root />);
if ("serviceWorker" in navigator && !window.SS_EMU) navigator.serviceWorker.register("sw.js").catch(() => {});
