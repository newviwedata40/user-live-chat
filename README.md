# User Live Chat

A simple Urdu, mobile-first customer chat page. Hosting target: GitHub Pages.

## Current state
- Initial chat UI is in `index.html`.
- Firebase web configuration and the Realtime Database URL have been added to `index.html`.
- Starter Realtime Database rules are in `database.rules.json`.
- Visitors authenticate anonymously. Their chat is tied to their Firebase Auth UID and browser session.
- A phone number is only a display/contact label, not proof of ownership. Without OTP, it cannot securely identify a person.
- If browser data is cleared or a different device/browser is used, the anonymous session may be lost and a new chat may be created.

## Firebase setup (do not enable billing)
1. Create or select a Firebase project for this chat.
2. Add a Web App and copy its Firebase web config into `index.html`.
3. Authentication → Sign-in method → enable **Anonymous**.
4. Enable **Email/Password** for the admin account and create the admin Email/Password account `fahadwaran63410@gmail.com`.
5. Create a Realtime Database.
6. In Realtime Database → Rules, paste `database.rules.json` using the rules file in this repository. The admin email is already set to `fahadwaran63410@gmail.com`. Review and publish the rules.
7. Do not enable billing or upgrade plans unless you explicitly choose to. Check current console requirements before using Storage. Image sharing is not included until a storage provider and secure upload rules are selected.

## Deploy with GitHub Pages
Repository Settings → Pages → Deploy from a branch → `main` → `/ (root)` → Save.
The public URL will be `https://newviwedata40.github.io/user-live-chat/`.

## Security
- Never use a phone number alone as chat authorization. No OTP means the number is unverified.
- The database rules grant all-chat read access only to the verified admin email.
- Never put Firebase service-account JSON, Admin SDK private keys, or server secrets in this public repository.
- Firebase web config is client configuration, not an admin secret; database rules and Auth enforce access.
