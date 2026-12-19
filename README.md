# Sabino Solutions Quote

The customer quote app for Sabino Solutions. Customers sign in (Google or email) or continue as a guest, then build and download or send their own quote. The owner manages everything from the admin page.

- **Customer app:** `index.html` (the main address)
- **Admin page:** `admin.html`. Only accounts listed in the security rules can use it.

## Files

| File | What it is |
|---|---|
| `index.html` / `admin.html` | Customer app / admin page |
| `app.js` | Quote logic, onboarding, accounts, notifications |
| `admin.js` | Back office: quotes inbox, catalogue, categories, announcement, prices, clients |
| `platform.js` | Connects to Firebase (database and logins) |
| `firebase-config.js` | Your Firebase project's web config (not secret) |
| `firestore.rules` | Database security rules. Paste them into Firebase, with your admin email filled in |
| `seed.json` | Catalogue and prices from the old app, for the one-tap import on the admin page |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Make it installable on Android and Windows |

## Setup checklist

1. **Firebase:** create a project, then add a Web app and copy its config into `firebase-config.js`.
2. **Firebase → Authentication → Sign-in method:** turn on **Email/Password** and **Google**.
3. **Firebase → Firestore Database:** create a database in production mode.
4. **Firebase → Firestore → Rules:** paste `firestore.rules`, replace `YOUR-EMAIL@EXAMPLE.COM` with your Google email, then Publish.
5. **GitHub:** turn on **Settings → Pages** (Deploy from a branch → `main` / root).
6. **Firebase → Authentication → Settings → Authorized domains:** add `<your-github-username>.github.io`.
7. Open `…/admin.html`, sign in with Google, then choose **Catalogue → Copy my catalogue from the old app**.

## SmartBookkeeper (`/books/`)

Bookkeeping for many companies: https://ychirino-ss.github.io/sabino-quote/books/

- Anyone signs in (Google or email), then creates their own company (they become owner) or asks to join one with a 6-character join code. Owners approve requests in Settings → Team Members, or add people by email directly.
- "Try the demo" shows the Jayda Ventures setup with sample numbers, in the browser only (nothing saved).
- Data: `companies/{id}` (with `members`, `data`, `requests`), `codes`, `userCos` — all protected by `firestore.rules`.
- AI scan/chat are off (free plan): Scan attaches the photo and you type the details.
- Moving data from the old Claude version: Export Excel there, then menu → Import Excel here.
- Rebuild: `books/src/patch.js <original.jsx> App.jsx`, then `books/src/build.sh` (esbuild; needs react, react-dom, xlsx, firebase).
