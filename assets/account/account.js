/* My Rough Page account: optional sign-in, shared by every My Rough Page site.
   Loaded only when someone taps "Sign in" or is already signed in on this site, so pages
   stay as light as before for everyone else. The same file lives in the myroughpage-home and
   sat-portal repos (assets/account/account.js): change both together.

   Sign-in ways: Google; a username + password with no email (no reset possible); an email + password
   (with "Forgot password"). One account works on every My Rough Page site, but each site
   (myroughpage.com, sat., cbse.) keeps its own sign-in, so you sign in once per site.

   A site that saves progress passes an adapter to init():
     { site:"sat", name:"SAT", collect()->{key:string}, apply({key:string}), merge(local,remote)->{key:string},
       watch(key)->bool, changed() }
   Progress is kept in Firestore at users/{uid}/sites/{site} = { data: JSON string, v:1, updated }. */
import * as fb from "./firebase.js";

const CONFIG = {
  apiKey: "AIzaSyDAx6UDrRN3Xaf6SiKOAfvJvNeCwQuE50c",
  authDomain: "myroughpage-12d32.firebaseapp.com",
  projectId: "myroughpage-12d32",
  storageBucket: "myroughpage-12d32.firebasestorage.app",
  messagingSenderId: "850964359310",
  appId: "1:850964359310:web:be1a583b9b8294bc30c1df"
};
const UDOM = "users.myroughpage.com";        // username accounts get a hidden address here; no mail is ever sent to it
const FLAG = "mrp-acct";                      // "1" while signed in on this site, so the next page knows to load this file
const NAME = "mrp-name";                      // first name for greetings, so pages can show it before this file loads
const ACCOUNT_URL = "https://myroughpage.com/account/";
const PRIVACY_URL = "https://myroughpage.com/privacy.html";
const PULL_EVERY = 120000;                    // re-read the account copy at most every 2 minutes per tab

const app = fb.initializeApp(CONFIG);
const auth = fb.initializeAuth(app, { persistence: [fb.indexedDBLocalPersistence, fb.browserLocalPersistence], popupRedirectResolver: fb.browserPopupRedirectResolver });
const db = fb.getFirestore(app);

let user = null, ready = false, A = null, applying = false, dirty = false, timer = 0, busy = null;
let status = { at: 0, err: "" };
const readyWaits = [];

const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const lsSet = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const isUsername = u => !!(u && u.email && u.email.endsWith("@" + UDOM));
const userName = u => !u ? "" : isUsername(u) ? u.email.slice(0, -UDOM.length - 1) : (u.displayName || u.email || "Your account");
// Short friendly name for greetings: Google first name, the username, or the email before the @.
const firstName = u => { if (!u) return ""; let n = isUsername(u) ? userName(u) : u.displayName ? u.displayName.trim().split(/\s+/)[0] : (u.email || "").split("@")[0]; n = (n || "").slice(0, 16); return n ? n[0].toUpperCase() + n.slice(1) : ""; };
const userLine = u => !u ? "" : isUsername(u) ? "Username account (no email)" : (u.email || "");
const google = u => !!(u && u.providerData.some(p => p.providerId === "google.com"));

/* ---------------- Sync ---------------- */
const stable = o => JSON.stringify(Object.keys(o || {}).sort().reduce((m, k) => (m[k] = o[k], m), {}));
const ref = () => fb.doc(db, "users", user.uid, "sites", A.site);

async function sync(force) {
  if (!user || !A) return;
  if (busy) { dirty = true; return busy; }
  busy = (async () => {
    try {
      const snap = await fb.getDoc(ref());
      let remote = {};
      if (snap.exists()) { try { remote = JSON.parse(snap.data().data) || {}; } catch (e) { remote = {}; } }
      const local = A.collect();
      const merged = A.merge(local, remote);
      const m = stable(merged);
      if (m !== stable(local)) { applying = true; try { A.apply(merged); } finally { applying = false; } A.changed && A.changed(); }
      if (force || m !== stable(remote)) await fb.setDoc(ref(), { data: m, v: 1, updated: fb.serverTimestamp() });
      status = { at: Date.now(), err: "" };
      try { sessionStorage.setItem("mrp-pulled", String(Date.now())); } catch (e) {}
    } catch (e) {
      status = { at: status.at, err: navigator.onLine === false ? "You're offline. Your progress is safe here and will save when you're back online." : "Couldn't save to your account just now. It will try again." };
      dirty = true;
    } finally { busy = null; paintPanel(); }
  })();
  return busy;
}
// Replace the account copy with this browser's progress (used after "Reset progress").
async function push() {
  if (!user || !A) return;
  await busy;
  await fb.setDoc(ref(), { data: stable(A.collect()), v: 1, updated: fb.serverTimestamp() });
  status = { at: Date.now(), err: "" }; paintPanel();
}
function soon(ms) { clearTimeout(timer); timer = setTimeout(() => { if (dirty) { dirty = false; sync(); } }, ms); }
// Any write to a watched key marks progress as changed; it is sent a few seconds later.
for (const [name, fn] of [["setItem", Storage.prototype.setItem], ["removeItem", Storage.prototype.removeItem]]) {
  Storage.prototype[name] = function (k) {
    const r = fn.apply(this, arguments);
    if (this === window.localStorage && A && user && !applying && A.watch(String(k))) { dirty = true; soon(4000); }
    return r;
  };
}
const flush = () => { if (dirty && user && A) { dirty = false; sync(); } };
addEventListener("pagehide", flush);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); else if (user && A && Date.now() - lastPull() > PULL_EVERY) sync(); });
addEventListener("online", flush);
function lastPull() { try { return +sessionStorage.getItem("mrp-pulled") || 0; } catch (e) { return 0; } }

/* ---------------- Auth ---------------- */
fb.onAuthStateChanged(auth, u => {
  const was = user && user.uid;
  user = u; ready = true;
  lsSet(FLAG, u ? "1" : null);
  const nm = firstName(u), oldNm = lsGet(NAME) || "";
  lsSet(NAME, nm || null);
  paintButtons(); paintPanel();
  if (nm !== oldNm && A && A.changed) A.changed();
  readyWaits.splice(0).forEach(f => f());
  if (u && A && (was !== u.uid || Date.now() - lastPull() > PULL_EVERY)) sync();
});

const ERR = {
  "auth/invalid-credential": "That username or email and password don't match.",
  "auth/wrong-password": "That username or email and password don't match.",
  "auth/user-not-found": "That username or email and password don't match.",
  "auth/invalid-email": "That email address doesn't look right.",
  "auth/weak-password": "Use at least 8 characters for your password.",
  "auth/too-many-requests": "Too many tries. Wait a few minutes and try again.",
  "auth/network-request-failed": "Can't reach the internet. Check your connection and try again.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
  "auth/requires-recent-login": "For safety, sign out and sign in again, then try once more.",
  "auth/account-exists-with-different-credential": "This email already has an account. Sign in with email and password instead.",
  "auth/user-disabled": "This account has been turned off."
};
const errText = e => ERR[e && e.code] || "Something went wrong. Please try again.";
const quiet = e => e && (e.code === "auth/popup-closed-by-user" || e.code === "auth/cancelled-popup-request");

async function withGoogle() { const p = new fb.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" }); await fb.signInWithPopup(auth, p); }
function toEmail(id) { id = id.trim(); return id.includes("@") ? id : id.toLowerCase() + "@" + UDOM; }
const USER_RE = /^[a-z0-9][a-z0-9_.]{2,19}$/;

/* ---------------- UI ---------------- */
const CSS = `
dialog.mrpa{width:min(440px,calc(100% - 24px));max-height:calc(100dvh - 24px);overflow:auto;margin:auto;padding:22px;border:1px solid var(--brand-border);border-radius:20px;background:var(--brand-card);color:var(--brand-ink);box-shadow:0 20px 60px rgba(0,0,0,.3);font-family:var(--brand-font-ui,inherit);line-height:1.5}
dialog.mrpa::backdrop{background:rgba(10,12,20,.45)}
.mrpa h2{font:800 1.3rem/1.2 var(--course-heading-font,var(--brand-font-ui,inherit));margin:0 0 4px;color:var(--brand-ink)}
.mrpa p{margin:0}
.mrpa .sub,.mrpa .fine{color:var(--brand-ink-soft);font-size:.9rem}
.mrpa .fine{font-size:.8rem}
.mrpa .fine a,.mrpa .sub a{color:inherit}
.mrpa .st{display:flex;flex-direction:column;gap:12px}
.mrpa .b{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:46px;padding:0 16px;border-radius:999px;border:1px solid var(--brand-border-strong);background:var(--brand-card);color:var(--brand-ink);font:600 .95rem var(--brand-font-ui,inherit);cursor:pointer;text-decoration:none}
.mrpa .b.p{background:var(--course-accent,var(--brand-primary));border-color:transparent;color:var(--course-on-accent,var(--brand-on-primary))}
.mrpa .b.d{border-color:var(--brand-error);color:var(--brand-error)}
.mrpa .b[disabled]{opacity:.6;cursor:progress}
.mrpa .b svg{width:20px;height:20px;flex:none}
.mrpa .tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:999px;background:var(--brand-surface-sunk)}
.mrpa .tabs button{min-height:40px;border:0;border-radius:999px;background:none;font:600 .88rem var(--brand-font-ui,inherit);color:var(--brand-ink-soft);cursor:pointer}
.mrpa .tabs button[aria-selected="true"]{background:var(--brand-card);color:var(--brand-ink);box-shadow:0 1px 3px rgba(0,0,0,.15)}
.mrpa .or{display:flex;align-items:center;gap:10px;color:var(--brand-ink-soft);font-size:.8rem}
.mrpa .or::before,.mrpa .or::after{content:"";flex:1;border-top:1px solid var(--brand-border)}
.mrpa label{display:flex;flex-direction:column;gap:4px;font-size:.88rem;font-weight:600}
.mrpa label small{font-weight:400;color:var(--brand-ink-soft)}
.mrpa input[type=text],.mrpa input[type=email],.mrpa input[type=password]{min-height:46px;padding:0 12px;border:1px solid var(--brand-border-strong);border-radius:12px;background:var(--brand-card);color:var(--brand-ink);font:400 1rem var(--brand-font-ui,inherit)}
.mrpa .chk{flex-direction:row;align-items:flex-start;gap:10px;font-weight:400}
.mrpa .chk input{width:20px;height:20px;margin:2px 0 0;flex:none}
.mrpa .kind{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.mrpa .kind button{min-height:40px;border:1px solid var(--brand-border);border-radius:12px;background:none;color:var(--brand-ink);font:600 .85rem var(--brand-font-ui,inherit);cursor:pointer}
.mrpa .kind button[aria-pressed="true"]{border-color:var(--course-accent,var(--brand-primary));box-shadow:inset 0 0 0 1px var(--course-accent,var(--brand-primary))}
.mrpa .msg{font-size:.9rem;padding:10px 12px;border-radius:12px}
.mrpa .msg:empty{display:none}
.mrpa .msg.e{background:var(--brand-error-bg);color:var(--brand-error)}
.mrpa .msg.o{background:var(--brand-success-bg);color:var(--brand-success)}
.mrpa .link{background:none;border:0;padding:0;font:inherit;font-size:.88rem;color:var(--course-accent-text,var(--brand-scribble));text-decoration:underline;cursor:pointer;align-self:flex-start;min-height:32px}
.mrpa .who{display:flex;align-items:center;gap:12px}
.mrpa .av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--course-tint,var(--brand-green-tint));color:var(--course-accent-text,var(--brand-green));font:800 1.1rem var(--brand-font-ui,inherit)}
.mrpa .box{border:1px solid var(--brand-border);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.mrpa .x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;background:none;color:var(--brand-ink-soft);font-size:1.6rem;line-height:1;cursor:pointer;border-radius:50%}
.mrpa .row2{display:flex;gap:8px;flex-wrap:wrap}.mrpa .row2 .b{flex:1;width:auto}
.mrpa :focus-visible{outline:none;box-shadow:0 0 0 2px var(--brand-focus-gap),0 0 0 5px var(--brand-focus)}
@media (max-width:560px){dialog.mrpa{width:100%;max-width:100%;margin:auto 0 0;border-radius:20px 20px 0 0;padding:18px 16px calc(16px + env(safe-area-inset-bottom,0px));border-bottom:0}}
.mrpa-inline{position:relative}
`;
const G_ICON = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

let dlg = null, host = null, view = "signin", mode = "in", kind = "user", note = "";
function css() { if (document.getElementById("mrpa-css")) return; const s = document.createElement("style"); s.id = "mrpa-css"; s.textContent = CSS; document.head.appendChild(s); }

function signInView() {
  const isUp = mode === "up";
  return `<div class="st">
    <div><h2 id="mrpa-h">${isUp ? "Make a free account" : "Sign in"}</h2>
    <p class="sub">${A ? `Keep your ${esc(A.name)} progress on all your devices.` : "One free account for every My Rough Page course."} Optional: everything works without it.</p></div>
    <button type="button" class="b" data-a="google">${G_ICON}Continue with Google</button>
    <div class="or">or</div>
    <div class="tabs" role="tablist"><button type="button" role="tab" data-a="mode-in" aria-selected="${!isUp}">Sign in</button><button type="button" role="tab" data-a="mode-up" aria-selected="${isUp}">New account</button></div>
    ${isUp ? `<div class="kind" role="group" aria-label="Account type"><button type="button" data-a="kind-user" aria-pressed="${kind === "user"}">Username only</button><button type="button" data-a="kind-email" aria-pressed="${kind === "email"}">With email</button></div>
      <p class="fine">${kind === "user" ? "No email needed. If you forget your password, the account can't be recovered, so write it down. Pick a username that isn't your real name." : "Your email is used only to sign in and reset your password."}</p>` : ""}
    <form class="st" data-f="${isUp ? "up" : "in"}" novalidate>
      ${isUp && kind === "user" ? `<label>Username <small>3 to 20 letters, numbers, dots or underscores</small><input type="text" name="who" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="20" required></label>`
        : isUp ? `<label>Email<input type="email" name="who" autocomplete="email" required></label>`
        : `<label>Username or email<input type="text" name="who" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>`}
      <label>Password${isUp ? " <small>at least 8 characters</small>" : ""}<input type="password" name="pw" autocomplete="${isUp ? "new-password" : "current-password"}" minlength="${isUp ? 8 : 6}" required></label>
      ${isUp ? `<label class="chk"><input type="checkbox" name="age" required><span>I'm 13 or older</span></label>` : ""}
      <div class="msg" role="alert"></div>
      <button type="submit" class="b p">${isUp ? "Make my account" : "Sign in"}</button>
      ${isUp ? "" : `<button type="button" class="link" data-a="forgot">Forgot password?</button>`}
    </form>
    <p class="fine">You must be 13 or older to have an account. See what we keep and why on the <a href="${PRIVACY_URL}" target="_blank" rel="noopener">Privacy page</a>.</p>
  </div>`;
}
function forgotView() {
  return `<div class="st"><div><h2 id="mrpa-h">Reset your password</h2><p class="sub">Enter the email on your account and we'll send a link to choose a new password. Username accounts have no email, so they can't be reset.</p></div>
    <form class="st" data-f="forgot" novalidate><label>Email<input type="email" name="who" autocomplete="email" required></label>
    <div class="msg" role="alert"></div><button type="submit" class="b p">Send reset link</button></form>
    <button type="button" class="link" data-a="back">Back to sign in</button></div>`;
}
function syncLine() {
  if (!A) return "";
  if (status.err) return esc(status.err);
  if (busy) return "Saving…";
  if (!status.at) return "Checking your saved progress…";
  const s = Math.round((Date.now() - status.at) / 1000);
  return `Your ${esc(A.name)} progress is saved to your account. Last saved ${s < 60 ? "just now" : s < 3600 ? Math.round(s / 60) + " min ago" : new Date(status.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}.`;
}
function accountView() {
  const u = user, n = userName(u);
  return `<div class="st">
    <div class="who"><span class="av" aria-hidden="true">${esc((n[0] || "?").toUpperCase())}</span><div><h2 id="mrpa-h">${esc(n)}</h2><p class="sub">${esc(userLine(u))}${google(u) ? " · Google" : ""}</p></div></div>
    ${A ? `<div class="box"><p class="sub" data-sync>${syncLine()}</p><p class="fine">Signed in on this site only. Sign in on another device or another My Rough Page site with the same account to see your progress there.</p></div>` : ""}
    ${u.email && !isUsername(u) && !u.emailVerified && !google(u) ? `<p class="fine">Check your inbox for a link to confirm your email. It makes password resets work.</p>` : ""}
    ${isUsername(u) ? `<details class="box"><summary>Add an email for password resets</summary><form class="st" data-f="addemail" novalidate style="margin-top:8px"><label>Email<input type="email" name="who" autocomplete="email" required></label><div class="msg" role="alert"></div><button type="submit" class="b">Send confirmation link</button><p class="fine">After you confirm it, you sign in with this email instead of your username.</p></form></details>` : ""}
    <div class="msg" role="status">${esc(note)}</div>
    ${A ? `<label class="chk"><input type="checkbox" data-wipe><span>Also remove my progress from this browser (for a shared computer)</span></label>` : ""}
    <button type="button" class="b" data-a="signout">Sign out</button>
    <details class="box"><summary>Delete my account</summary><div class="st" style="margin-top:8px"><p class="fine">This deletes your account and the progress saved in it on every My Rough Page site. Progress in this browser stays unless you reset it. This can't be undone.</p><label>Type DELETE to confirm<input type="text" data-del autocomplete="off" autocapitalize="characters"></label><div class="msg" role="alert"></div><button type="button" class="b d" data-a="delete">Delete my account</button></div></details>
    ${location.origin === "https://myroughpage.com" ? "" : `<p class="fine"><a href="${ACCOUNT_URL}" target="_blank" rel="noopener">Account page on myroughpage.com</a> · <a href="${PRIVACY_URL}" target="_blank" rel="noopener">Privacy</a></p>`}
  </div>`;
}
function paint() {
  const el = host || dlg; if (!el) return;
  const body = el.querySelector(".mrpa-body");
  body.innerHTML = !ready ? `<p class="sub">Loading…</p>` : user ? accountView() : view === "forgot" ? forgotView() : signInView();
}
function paintPanel() { const el = host || (dlg && dlg.open && dlg); if (!el) return; const s = el.querySelector("[data-sync]"); if (s && user) s.innerHTML = syncLine(); else if (!s) paint(); }
function paintButtons() {
  document.querySelectorAll("[data-acct-open]").forEach(b => {
    const lbl = b.querySelector(".lbl"), av = b.querySelector(".av");
    if (lbl) lbl.textContent = user ? (firstName(user) ? `Hi, ${firstName(user)}` : "Account") : "Sign in";
    if (av) av.textContent = user ? (userName(user)[0] || "?").toUpperCase() : "";
    b.classList.toggle("in", !!user);
    b.setAttribute("aria-label", user ? `Your account: ${userName(user)}` : "Sign in (optional)");
  });
}
function msg(form, t, ok) { const m = (form || document).querySelector(".msg"); if (m) { m.textContent = t || ""; m.className = "msg" + (t ? ok ? " o" : " e" : ""); } }
async function busyBtn(btn, fn) { if (btn) btn.disabled = true; try { await fn(); } finally { if (btn && btn.isConnected) btn.disabled = false; } }

function wire(el) {
  el.addEventListener("click", async e => {
    const t = e.target.closest("[data-a]"); if (!t) return;
    const a = t.dataset.a;
    if (a === "close") return dlg && dlg.close();
    if (a.startsWith("mode-")) { mode = a.slice(5); paint(); return focusFirst(); }
    if (a.startsWith("kind-")) { kind = a.slice(5); paint(); return focusFirst(); }
    if (a === "forgot") { view = "forgot"; paint(); return focusFirst(); }
    if (a === "back") { view = "signin"; paint(); return focusFirst(); }
    if (a === "google") return busyBtn(t, async () => { try { await withGoogle(); } catch (er) { if (!quiet(er)) msg(el, errText(er)); } });
    if (a === "signout") return busyBtn(t, async () => {
      const wipe = el.querySelector("[data-wipe]") && el.querySelector("[data-wipe]").checked;
      if (dirty) { dirty = false; try { await sync(); } catch (er) {} }
      await fb.signOut(auth);
      if (wipe && A) { applying = true; try { A.apply({}); } finally { applying = false; } A.changed && A.changed(); }
      note = ""; view = "signin"; mode = "in"; paint();
    });
    if (a === "delete") {
      const box = t.closest(".st");
      if ((box.querySelector("[data-del]").value || "").trim().toUpperCase() !== "DELETE") return msg(box, "Type DELETE in the box to confirm.");
      return busyBtn(t, async () => {
        try {
          const docs = await fb.getDocs(fb.collection(db, "users", user.uid, "sites"));
          for (const d of docs.docs) await fb.deleteDoc(d.ref);
          await fb.deleteUser(user);
          note = ""; view = "signin"; mode = "in"; paint(); msg(el, "Your account was deleted.", true);
        } catch (er) { msg(box, errText(er)); }
      });
    }
  });
  el.addEventListener("submit", async e => {
    const f = e.target.closest("form[data-f]"); if (!f) return;
    e.preventDefault();
    const btn = f.querySelector("[type=submit]"), id = f.elements.who.value.trim(), pw = f.elements.pw ? f.elements.pw.value : "";
    const kindF = f.dataset.f;
    await busyBtn(btn, async () => {
      try {
        if (kindF === "in") {
          if (!id || !pw) return msg(f, "Enter your username or email and your password.");
          await fb.signInWithEmailAndPassword(auth, toEmail(id), pw);
        } else if (kindF === "up") {
          if (kind === "user" && !USER_RE.test(id.toLowerCase())) return msg(f, "Usernames are 3 to 20 letters, numbers, dots or underscores, starting with a letter or number.");
          if (kind === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(id)) return msg(f, "That email address doesn't look right.");
          if (pw.length < 8) return msg(f, "Use at least 8 characters for your password.");
          if (!f.elements.age.checked) return msg(f, "You need to be 13 or older to make an account. Everything on the site still works without one.");
          try {
            const cred = await fb.createUserWithEmailAndPassword(auth, kind === "user" ? toEmail(id) : id, pw);
            if (kind === "user") await fb.updateProfile(cred.user, { displayName: id.toLowerCase() });
            else { try { await fb.sendEmailVerification(cred.user); note = "We sent a link to your email to confirm it."; } catch (er) {} }
          } catch (er) {
            if (er.code === "auth/email-already-in-use") return msg(f, kind === "user" ? "That username is taken. Try another." : "This email already has an account. Sign in instead, or reset your password.");
            throw er;
          }
        } else if (kindF === "forgot") {
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(id)) return msg(f, "Enter the email on your account.");
          await fb.sendPasswordResetEmail(auth, id);
          msg(f, "If that email has an account, a reset link is on its way. Check your spam folder too.", true);
        } else if (kindF === "addemail") {
          if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(id)) return msg(f, "That email address doesn't look right.");
          await fb.verifyBeforeUpdateEmail(user, id);
          msg(f, "We sent a link to that email. Open it to finish adding it.", true);
        }
      } catch (er) { if (!quiet(er)) msg(f, errText(er)); }
    });
  });
}
function focusFirst() { const el = host || dlg; const i = el && el.querySelector(".mrpa-body input,.mrpa-body button"); if (i && !host) i.focus(); }

export function open() {
  css();
  if (!dlg) {
    dlg = document.createElement("dialog"); dlg.className = "mrpa"; dlg.setAttribute("aria-labelledby", "mrpa-h");
    dlg.innerHTML = `<button type="button" class="x" data-a="close" aria-label="Close">×</button><div class="mrpa-body"></div>`;
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
    document.body.appendChild(dlg); wire(dlg);
  }
  view = "signin"; note = note || ""; paint();
  if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
  if (!ready) readyWaits.push(() => { paint(); focusFirst(); });
}
// The Account page on myroughpage.com draws the same panel in the page instead of a pop-up.
export function mount(el) { css(); host = el; el.classList.add("mrpa", "mrpa-inline"); el.innerHTML = `<div class="mrpa-body"></div>`; wire(el); paint(); }
export function init(adapter) {
  css(); A = adapter || null; paintButtons();
  document.addEventListener("click", e => { if (e.target.closest("[data-acct-open]")) { e.preventDefault(); open(); } });
  if (A && user) sync();
  return { open, sync: () => sync(), push, signedIn: () => !!user, whenReady: () => ready ? Promise.resolve(!!user) : new Promise(r => readyWaits.push(() => r(!!user))) };
}
