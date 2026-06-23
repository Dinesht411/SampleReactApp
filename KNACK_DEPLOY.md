# Deploying to Knack

## Overview

This React app is built as a static site. To embed it in Knack, you:
1. Host the built files on a static CDN (Netlify, Vercel, or GitHub Pages — all free)
2. Embed via `<iframe>` inside a Knack Rich Text or HTML page

---

## Step 1 — Build the app

```bash
npm install
npm run build
```

This produces a `dist/` folder (already included here from the last build).

---

## Step 2 — Host the dist/ folder

### Option A: Netlify (recommended, free)

1. Go to [netlify.com](https://netlify.com) and sign up / log in
2. Click **"Add new site" → "Deploy manually"**
3. Drag and drop the `dist/` folder into the upload zone
4. Netlify gives you a URL like `https://your-app-name.netlify.app`

### Option B: Vercel (free)

1. Install Vercel CLI: `npm install -g vercel`
2. From the project root: `vercel --prod`
3. Follow the prompts — Vercel auto-detects Vite and deploys

### Option C: GitHub Pages (free)

1. Push the repo to GitHub
2. In `vite.config.js`, set `base: '/your-repo-name/'`
3. Run `npm run build`
4. Push the `dist/` contents to the `gh-pages` branch

---

## Step 3 — Embed in Knack

1. Open your Knack app builder
2. Add a **Rich Text** view to any page
3. Click **"Source"** (HTML mode) and paste:

```html
<iframe
  src="https://YOUR-APP-URL.netlify.app"
  width="100%"
  height="900px"
  frameborder="0"
  style="border: none; border-radius: 8px;"
  allowfullscreen>
</iframe>
```

4. Replace `YOUR-APP-URL` with your actual Netlify/Vercel URL
5. Save and publish

---

## Role Setup in Knack

The app has its own login page with an **Admin / User** role toggle.

If you want Knack's own user roles to auto-set the React app role, you can pass the role as a URL parameter:

```
https://your-app.netlify.app?role=admin&name=Dinesh
```

Then update `src/pages/Login.jsx` to read `URLSearchParams` on mount and call `login(role, name)` automatically — skipping the login screen for Knack-authenticated users.

---

## File Structure

```
ReactWebApp/
├── src/
│   ├── App.jsx                  # Router + providers
│   ├── main.jsx
│   ├── context/AuthContext.jsx  # Role state
│   ├── theme/theme.js           # MUI theme
│   ├── components/
│   │   ├── Layout.jsx           # Sidebar + AppBar
│   │   ├── KpiCard.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/
│   │   ├── Login.jsx            # Role selector login
│   │   ├── AdminDashboard.jsx   # KPIs + charts + table (Admin only)
│   │   ├── UserDashboard.jsx    # Limited KPIs + personal chart
│   │   ├── Reports.jsx          # Analytics page (Admin only)
│   │   └── Unauthorized.jsx
│   └── data/mockData.js         # Replace with Knack API calls
├── dist/                        # Production build (ready to deploy)
├── package.json
└── vite.config.js
```

---

## Connecting to Knack Data (optional next step)

Replace the mock data in `src/data/mockData.js` with live Knack API calls:

```js
const response = await fetch(
  `https://api.knack.com/v1/objects/object_1/records`,
  {
    headers: {
      'X-Knack-Application-Id': 'YOUR_APP_ID',
      'X-Knack-REST-API-Key': 'YOUR_API_KEY',
    }
  }
)
const data = await response.json()
```
