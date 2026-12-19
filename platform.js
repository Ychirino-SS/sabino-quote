// Connects the app to Firebase (database + accounts) and provides file downloads.
// The app asks for features through window.claude.use(name); here they are served by Firebase instead.
(function(){
 const cfg=window.SS_FIREBASE||{};
 const configured=!!(window.firebase&&cfg.apiKey&&!/PASTE/.test(cfg.apiKey));
 let fdb=null,auth=null;
 if(configured){try{firebase.initializeApp(cfg);fdb=firebase.firestore();auth=firebase.auth();if(window.SS_EMU){auth.useEmulator('http://localhost:9099');fdb.useEmulator('localhost',8080)}}catch(e){console.error(e);fdb=auth=null}}

 // accounts
 const subs=new Set();let current=null,known=false;
 const ready=new Promise(r=>{if(!auth)return r(null);auth.onAuthStateChanged(u=>{current=u;if(!known){known=true;r(u)}subs.forEach(f=>{try{f(u)}catch(e){console.error(e)}})})});
 const err=e=>{const c=(e&&e.code)||'';return{
  'auth/invalid-email':'bad-email','auth/missing-email':'bad-email','auth/user-not-found':'wrong','auth/wrong-password':'wrong','auth/invalid-credential':'wrong','auth/invalid-login-credentials':'wrong',
  'auth/email-already-in-use':'exists','auth/weak-password':'weak','auth/missing-password':'weak','auth/popup-closed-by-user':'closed','auth/cancelled-popup-request':'closed',
  'auth/too-many-requests':'busy','auth/network-request-failed':'offline'}[c]||'other'};
 const wrap=f=>async(...a)=>{try{await f(...a);return null}catch(e){console.warn(e);return err(e)}};
 window.SS_AUTH={
  on:!!auth, ready, get user(){return current},
  onChange(f){subs.add(f);if(known)f(current)},
  google:wrap(async()=>{const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
   try{await auth.signInWithPopup(p)}catch(e){if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment'))await auth.signInWithRedirect(p);else throw e}}),
  signIn:wrap((e,p)=>auth.signInWithEmailAndPassword(e,p)),
  signUp:wrap((e,p)=>auth.createUserWithEmailAndPassword(e,p)),
  reset:wrap(e=>auth.sendPasswordResetEmail(e)),
  signOut:wrap(()=>auth.signOut()),
  verify:wrap(()=>auth.currentUser.sendEmailVerification()),
  refresh:wrap(async()=>{await auth.currentUser.reload();await auth.currentUser.getIdToken(true)})
 };

 // admin = someone the security rules let read the clients list
 async function isAdmin(){const u=await ready;if(!u||!fdb)return false;
  try{await fdb.collection('clients').limit(1).get({source:'server'});return true}catch(e){return false}}
 window.SS_isAdmin=isAdmin;

 const downloads={async save({filename,data}){const url=URL.createObjectURL(data instanceof Blob?data:new Blob([data]));
  const a=document.createElement('a');a.href=url;a.download=filename||'download';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}};

 window.claude={use:async n=>{
  if(n==='db')return fdb;
  if(n==='downloads')return downloads;
  if(n==='user')return{canEdit:async()=>!!window.SS_ADMIN&&await isAdmin()};
  return null}};

 // installable app
 if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
