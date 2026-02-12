 # Contact form → Gmail

This project provides a simple contact form on the website that forwards messages to `oikechukwu312@gmail.com`.

Setup

1. Install Node.js (v16+ recommended).
2. In the project folder, install dependencies:

```bash
npm install
```

3. Set environment variables (use an app password for Gmail if your account has 2FA):

Windows (PowerShell):

```powershell
$env:GMAIL_USER = 'your-email@gmail.com'
$env:GMAIL_PASS = 'your-app-password'
npm start
```

macOS / Linux:

```bash
export GMAIL_USER=your-email@gmail.com
export GMAIL_PASS=your-app-password
npm start
```

4. Open http://localhost:3000 in your browser and use the "Contact / Send Message" form.

Notes
- The contact form now opens the visitor's Gmail compose window prefilled with your address (`oikechukwu312@gmail.com`). The visitor will send the message from their own email client — the server is no longer required for sending messages.
- The project still includes an optional server (`server.js`) that can send messages directly if you prefer server-side sending; see previous commits.

Testing locally
- Install deps and start the server if you want to serve the page locally:

```bash
npm install
npm start
```

- Then open http://localhost:3000 and click "Send Message". That will open Gmail web compose (or the default mail client as a fallback).

