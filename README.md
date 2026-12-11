# Leaders Group Digital — HTML/CSS/JavaScript + Firebase

This is a static website that can be published on GitHub Pages. It uses plain HTML, CSS and browser JavaScript modules. Firebase provides Authentication and Firestore for the admin workspace and enquiries.

## Preview locally
Because JavaScript modules are used, do not open `index.html` as a `file://` URL. Run a local static server:
- VS Code: install Live Server and choose **Open with Live Server**, or
- Python: `python -m http.server 8000` then visit http://localhost:8000

## Publish on GitHub Pages
1. Upload the contents of this folder to the repository root (not the ZIP).
2. GitHub repository → Settings → Pages.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. Wait for deployment and open the Pages URL.

## Firebase setup
1. Create a Firebase project at https://console.firebase.google.com/.
2. Add a Web App and copy its config into `assets/js/firebase-config.js`.
3. Enable Authentication → Email/Password.
4. Create a Firestore database.
5. In Firestore, manually create `admins/{YOUR_AUTH_UID}` for each trusted admin. Get UID from Firebase Authentication users. Do not let users self-assign admin.
6. Publish rules: `firebase deploy --only firestore:rules,storage`.
7. In Authentication → Settings → Authorized domains, add your GitHub Pages hostname (`abdul-ahad07.github.io`).

## Admin and security notes
- Open `/admin.html` to sign in. Admin read/write permissions require an `admins/{uid}` document.
- Firebase web config is not a secret. Security comes from Firebase Auth and Firestore Rules.
- Never put Gemini, WhatsApp, SMTP, or other private API keys in HTML, JavaScript, GitHub, or public Firestore documents.
- For Gemini AI, WhatsApp Cloud API and email delivery, add a Firebase Cloud Functions backend and store credentials in Secret Manager. This static package includes the front-end connection points, but does not claim those external integrations are already deployed.
- Configure App Check, billing/quotas, backups, domain and legal policies before production use.

## Editable files
- `index.html` — home page
- Other `*.html` files — individual pages
- `assets/css/style.css` — theme, responsive layout and animations/styles
- `assets/js/firebase-config.js` — Firebase web app config
- `assets/js/app.js` — public contact form
- `assets/js/admin.js` — Firebase sign-in, settings and lead list
- `firestore.rules`, `storage.rules` — database/storage security

## Current implementation scope
Static multi-page website, responsive styling, Firebase email/password sign-in, Firestore lead submission, admin settings document and admin-only lead list. Advanced CMS editing for every page, admin role/permission editor, MFA enrollment UI, Gemini proxy, WhatsApp webhooks, email provider integration, portfolio/blog CRUD, Analytics/Search Console and automated backups still require additional backend implementation and account configuration.
