# FILEADDER (CODE4IMPACT)

This project is a simple file upload UI + Express backend. The `public/` folder is a static frontend. The Express server handles uploads and serves files from `uploads/`.

Important notes
- The server saves uploaded files to the local filesystem (`uploads/`). On most cloud hosts this storage is ephemeral — consider using S3 or other persistent object storage for production.
- The frontend can be deployed as a static site (Netlify) while the backend runs on a Node-capable host (Render, Railway, Fly, etc.). CORS is enabled so the frontend can call the backend on a different origin.

Quick checklist to deploy (recommended: Render + Netlify)

1) Push repo to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
# create a repo on GitHub and then:
git remote add origin https://github.com/<your-user>/<your-repo>.git
git branch -M main
git push -u origin main
```

2) Deploy backend to Render
- Go to https://console.render.com -> New -> Web Service
- Connect your GitHub account and select the repo
- Build Command: leave empty (Render runs `npm install` automatically)
- Start Command: `npm start`
- Render will provide a public URL like `https://your-backend.onrender.com`

3) Configure frontend for Netlify
- Edit `public/config.js` and set:

```js
window.API_BASE = "https://your-backend.onrender.com";
```

- Commit the change and push (or deploy via Netlify UI using a site-level environment variable)

- In Netlify: New site from Git -> select repo -> set `Publish directory` to `public` (no build command) -> Deploy site

4) Test the deployed site
- Open the Netlify URL and try uploading a file. The frontend will call the Render backend.

If you prefer a single-host solution (no Netlify):
- Deploy the entire repo as a Web Service on Render (same steps as above). Render will serve both backend and static `public/` files.

Optional improvements
- Use S3 (or similar) for persistent uploads.
- Add authentication to protect file uploads.

If you want, I can:
- Provide exact Render and Netlify UI steps with screenshots.
- Add S3 upload support (requires AWS credentials).
- Prepare a GitHub Actions workflow to auto-deploy on push.

Tell me which deployment path you want me to prepare (Render + Netlify, single Render host, or add S3), and whether you can push this repo to GitHub so I can provide the exact next commands.
