// Turns the artifact JSX into the web-app version.
const fs=require('fs');
const src=process.argv[2], out=process.argv[3];
let s=fs.readFileSync(src,'utf8');
function rep(a,b){const n=s.split(a).length-1;if(n!==1)throw new Error('match '+n+': '+a.slice(0,80));s=s.replace(a,()=>b);}
function rx(re,b){const m=s.match(new RegExp(re.source,re.flags.replace('g','')+'g'));if(!m||m.length!==1)throw new Error('rx '+(m?m.length:0)+': '+re);s=s.replace(re,b);}

// Fresh workspace starts empty (no demo records)
rep('const expList=(ed||SEED_EXP)','const expList=(ed||[])');
rep('const incList=(id||SEED_INC)','const incList=(id||[])');

// App gets the signed-in account
rep('export default function App(){','export default function App({authEmail,authName,teamRole,onSignOut,onSwitch,isDemo}){');

// Auto sign-in: match Firebase account to team member
rep('  useEffect(()=>{if(loading)return;setExpRaw(',
`  useEffect(()=>{if(loading||currentUser)return;
    const em=(authEmail||"").toLowerCase();
    let u=appUsers.find(x=>(x.email||"").toLowerCase()===em);
    if(!u){
      let list;
      const claim=teamRole==="owner"&&!appUsers.some(x=>x.email)&&(appUsers.find(x=>x.role==="owner")||appUsers[0]);
      if(claim){u={...claim,email:em,name:claim.name==="Administrator"&&authName?authName:claim.name};delete u.pin;list=appUsers.map(x=>x.id===claim.id?u:x);}
      else{const nm=authName||em.split("@")[0];u={id:"u"+Date.now(),name:nm,role:teamRole,email:em,avatar:(nm[0]||"?").toUpperCase(),color:DEFAULT_PALETTE[appUsers.length%DEFAULT_PALETTE.length],createdAt:new Date().toISOString()};list=[...appUsers,u];}
      if(!list.length)list=[u];
      setAppUsers(list);verifiedWrite2(KEY_USERS,JSON.stringify(list));
    }
    const cu={...u,role:teamRole||u.role};setCurrentUser(cu);
    const entry=makeLog("User logged in",cu.name,cu.name,"info");setActRaw(prev=>{const upd=[entry,...prev].slice(0,300);window.storage.set(KEY_ACTLOG,JSON.stringify(upd)).catch(()=>{});return upd;});
  },[loading,currentUser,appUsers]);// eslint-disable-line
  useEffect(()=>{if(loading)return;setExpRaw(`);

// No PIN screen
rx(/  if\(!currentUser\)return <LoginScreen [^\n]*\n/,
`  if(!currentUser)return(<div style={{fontFamily:"'Inter',sans-serif",background:"#0f172a",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",color:"#94a3b8"}}>Signing in…</div>);\n`);
rep('logAct("User logged out",currentUser.name);setCurrentUser(null);}}','logAct("User logged out",currentUser.name);setTimeout(()=>onSignOut&&onSignOut(),300);}}');

// Keep login access list in sync with team list
rep(`    setAppUsers(list);
    const ok=await verifiedWrite2(KEY_USERS,JSON.stringify(list));`,
`    setAppUsers(list);
    const ok=await verifiedWrite2(KEY_USERS,JSON.stringify(list));
    if(ok&&window.BK_syncTeam){try{await window.BK_syncTeam(list);}catch(e){console.error(e);flash("⚠️ Could not update login access: "+e.message,true);}}`);

// Settings: show emails, add members here
rep(`<div style={{flex:1}}><div style={{fontWeight:600,fontSize:13}}>{u.name}{u.id===currentUser?.id&&<span style={{fontSize:10,color:"#6366f1",fontWeight:700,marginLeft:6}}>(you)</span>}</div>`,
`<div style={{flex:1}}><div style={{fontWeight:600,fontSize:13}}>{u.name}{u.id===currentUser?.id&&<span style={{fontSize:10,color:"#6366f1",fontWeight:700,marginLeft:6}}>(you)</span>}</div><div style={{fontSize:11,color:"#94a3b8"}}>{u.email||"no login email"}</div>`);
rx(/<div style=\{\{fontSize:12,color:"#94a3b8",background:"#f8fafc",borderRadius:8,padding:"10px 14px"\}\}>💡 To add a new user, log out[^\n]*?<\/div>/,
`{canManage&&<AddMember users={users} onSaveUsers={onSaveUsers}/>}`);
rep('Users who can log into SmartBookkeeper for this account. Manage from the login screen or here.','People who can sign in. They log in with Google or email using the address you add here.');

// Onboarding: email instead of PIN
rep('if(tmPin.length!==4){setTmErr("PIN must be 4 digits.");return;}','if(!/^\\S+@\\S+\\.\\S+$/.test(tmPin.trim())){setTmErr("Enter a valid email.");return;}');
rep('pin:hashPin(tmPin),color:DEFAULT_PALETTE[(p.length+1)','email:tmPin.trim().toLowerCase(),color:DEFAULT_PALETTE[(p.length+1)');
rx(/<label style=\{lbl\}>4-digit PIN<\/label><input type="password" value=\{tmPin\}[^\n]*?\/><\/div>/,
`<label style={lbl}>Login email</label><input type="email" value={tmPin} onChange={e=>setTmPin(e.target.value)} placeholder="name@email.com" style={inp}/></div>`);
rx(/💡 <strong>PIN reminder:<\/strong>[^<]*<strong>1234<\/strong>[^<]*/,'💡 You sign in with your own Google or email account — no PIN needed.');

// Scan without AI: photo is attached, you type the details
rep('Take a photo or upload a file. Sabino extracts the details, and the document is attached and saved before the record is ever created — nothing gets recorded without its proof.',
'Take a photo or upload a file, then fill in the details. The document is saved with the record as proof.');

// Import Excel (the export format) — moves data over from the old app
rep('  const exportCSV=type=>{',
`  const importXLSX=async file=>{
    try{
      const wb=XLSX.read(await file.arrayBuffer(),{type:"array"});
      const rows=n=>{const sh=wb.Sheets[n]||wb.Sheets[wb.SheetNames.find(x=>x.toLowerCase()===n.toLowerCase())];return sh?XLSX.utils.sheet_to_json(sh,{raw:false,defval:""}):[];};
      const num=v=>{const x=parseFloat(String(v).replace(/[^0-9.\\-]/g,""));return isNaN(x)?0:x;};
      const dt=v=>{v=String(v||"").trim();if(/^\\d{4}-\\d{2}-\\d{2}/.test(v))return v.slice(0,10);const d=new Date(v);return isNaN(d)?"":d.toISOString().slice(0,10);};
      let base=Date.now();const newE=[],newI=[];
      rows("Expenses").forEach(r=>{const d=dt(r.Date);if(!d)return;const rec={id:base++,date:d,supplier:r.Vendor||"",brand:r.Brand||brands[0],category:r.Category||categories[0],description:r.Description||"",subtotal:num(r["Subtotal($)"]),tax:num(r["Tax($)"]),total:num(r["Total($)"]),taxRate:parseInt(r["ABB Rate"])||0,payment:r.Payment||"Other",note:r.Note||"",confidence:"Medium",attachmentIds:[]};
        if(!rec.total)rec.total=rec.subtotal+rec.tax;
        if(expenses.some(e=>e.date===rec.date&&Math.abs((e.total||0)-rec.total)<0.01&&(e.supplier||"")===rec.supplier))return;newE.push(rec);});
      rows("Income").forEach(r=>{const d=dt(r.Date);if(!d)return;const rec={id:base++,date:d,invoiceNumber:r["Invoice #"]||"",brand:r.Brand||brands[0],client:r.Client||"",description:r.Description||"",subtotal:num(r["Subtotal($)"]),obRate:parseInt(r["ABB Rate"])||0,obAmount:num(r["ABB($)"]),total:num(r["Total($)"]),type:r.Type||"Invoice",status:r.Status||"Unpaid",note:r.Note||"",attachmentIds:[]};
        if(!rec.total)rec.total=rec.subtotal+rec.obAmount;
        if(income.some(i=>i.date===rec.date&&Math.abs((i.total||0)-rec.total)<0.01&&(i.client||"")===rec.client))return;newI.push(rec);});
      if(!newE.length&&!newI.length){alert("Nothing new to import. Use the Excel file from \\"Export Excel\\".");return;}
      if(!window.confirm(\`Import \${newE.length} expense(s) and \${newI.length} income record(s)?\`))return;
      if(newE.length)await saveExp([...expenses,...newE]);
      if(newI.length)await saveInc([...income,...newI]);
      logAct("Imported from Excel",\`\${newE.length} expenses, \${newI.length} income\`);flash("Imported ✓");
    }catch(err){alert("Import failed: "+err.message);}
  };
  const exportCSV=type=>{`);
rep('onImport={()=>setShowImport(true)}','onImport={()=>document.getElementById("bk-imp").click()}');
rep('⬆ Import CSV</button>','⬆ Import Excel</button>');
rep(`    {preview&&<PreviewModal`,`    <input id="bk-imp" type="file" accept=".xlsx,.xls" style={{display:"none"}} onChange={e=>{const f=e.target.files[0];e.target.value="";if(f)importXLSX(f);}}/>
    {preview&&<PreviewModal`);

rep('setShowIF(false);setShowEmpF(false);};','setShowIF(false);};');

rep('if(o.id==="u1"&&o.name==="Yavis")o={...o,name:"Administrator",avatar:"A"};','');
rep('if(rawUsers.some(u=>isPlaintextPin(u.pin)||(u.id==="u1"&&u.name==="Yavis")))','if(rawUsers.some(u=>isPlaintextPin(u.pin)))');

rep('Upload any receipt or invoice — JPG, PNG, or PDF. Sabino extracts the details and attaches the file.','Snap or upload a receipt or invoice (JPG, PNG or PDF), fill in the details, and the file is saved with the record.');

// Multi-company: switch button, demo label, setup uses the company's own brands
rep('<button onClick={()=>{logAct("User logged out",currentUser.name);setTimeout(()=>onSignOut&&onSignOut(),300);}} style={{...btn("#334155","#94a3b8",{fontSize:11,padding:"7px 12px"})}}>↩ Logout</button>',
'{onSwitch&&<button onClick={onSwitch} style={{...btn("#334155","#94a3b8",{fontSize:11,padding:"7px 12px"})}}>⇄ Companies</button>}<button onClick={()=>{logAct("User logged out",currentUser.name);setTimeout(()=>onSignOut&&onSignOut(),300);}} style={{...btn(isDemo?"#6366f1":"#334155",isDemo?"#fff":"#94a3b8",{fontSize:11,padding:"7px 12px"})}}>{isDemo?"Exit demo":"↩ Logout"}</button>');
rep('const [draftBrands,setDraftBrands]=useState([...DEFAULT_BRANDS]);','const [draftBrands,setDraftBrands]=useState(existingSettings?.brands?.length?[...existingSettings.brands]:[...DEFAULT_BRANDS]);');

// Add-member form
s+=`

function AddMember({users,onSaveUsers}){
  const JB=window.BK_JoinBox;
  const [n,setN]=useState("");const [em,setEm]=useState("");const [r,setR]=useState("collaborator");const [err,setErr]=useState("");
  const add=async()=>{
    const e=em.trim().toLowerCase();
    if(!n.trim()){setErr("Name required.");return;}
    if(!/^\\S+@\\S+\\.\\S+$/.test(e)){setErr("Enter a valid email.");return;}
    if(users.some(u=>(u.email||"").toLowerCase()===e)){setErr("That email is already on the team.");return;}
    const nu={id:"u"+Date.now(),name:n.trim(),role:r,email:e,avatar:n.trim()[0].toUpperCase(),color:DEFAULT_PALETTE[users.length%DEFAULT_PALETTE.length],createdAt:new Date().toISOString()};
    const ok=await onSaveUsers([...users,nu],\`User added: \${nu.name} (\${ROLES[r].label})\`,"role");
    if(ok!==false){setN("");setEm("");setErr("");}
  };
  return(<div style={{background:"#f8fafc",borderRadius:10,padding:14,border:"1px solid #e2e8f0"}}>
    <div style={{fontWeight:600,fontSize:12,color:"#475569",marginBottom:10}}>+ Add a team member</div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:8}}>
      <input value={n} onChange={e=>setN(e.target.value)} placeholder="Name" style={inp}/>
      <input type="email" value={em} onChange={e=>setEm(e.target.value)} placeholder="Login email" style={inp}/>
      <select value={r} onChange={e=>setR(e.target.value)} style={sel}>{Object.entries(ROLES).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select>
      <button onClick={add} style={btn("#6366f1")}>Add</button>
    </div>
    {err&&<div style={{fontSize:12,color:"#ef4444",marginTop:6}}>{err}</div>}
    <div style={{fontSize:11,color:"#94a3b8",marginTop:8}}>They open this app and sign in with that email (Google or email + password).</div>
    {JB&&<JB users={users} onSaveUsers={onSaveUsers}/>}
  </div>);
}
`;
fs.writeFileSync(out,s);
console.log('ok');
