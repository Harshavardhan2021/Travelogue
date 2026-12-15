# How to Publish Your Japan Blog Live on GitHub Pages (2–5 Minutes)

Everything inside this folder (`github-pages-blog`) is 100% ready to go live — **no build tools, no frameworks, and zero paywalls**.

---

## Option A: Easiest Way (No Git Required — Right in Your Browser)

1. **Create a GitHub account** at [github.com](https://github.com) (if you don't already have one).
2. **Create a new repository:**
   - Click the **`+`** icon (top-right) → **New repository**.
   - **Repository name:**
     - Choose `<your-username>.github.io` if you want your URL to be `https://<your-username>.github.io/`
     - *OR* choose any name like `japan-blog` if you want `https://<your-username>.github.io/japan-blog/`
   - Set visibility to **Public** (required for free GitHub Pages).
   - Click **Create repository**.
3. **Upload the files:**
   - On the empty repository page, click **"uploading an existing file"**.
   - Open `D:\harsha\Japan\github-pages-blog` in Windows File Explorer.
   - Select **all files and folders inside it** (`index.html`, `assets`, `favicon.svg`, `robots.txt`, `.nojekyll`) — *not* the outer `github-pages-blog` folder itself — and drag them into the GitHub browser window.
   - Wait for the upload bar to finish, type a commit message like `Publish Japan travel blog Part 1`, and click **Commit changes**.
4. **Turn on GitHub Pages:**
   - Go to the repository's **Settings** tab → **Pages** (left sidebar).
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Under **Branch**, select **`main`** and folder **`/ (root)`**, then click **Save**.
5. **Go live!**
   - Refresh the Pages settings page after ~30–60 seconds. Your live HTTPS URL will appear at the top!

---

## Option B: Using GitHub Desktop or Git CLI (Recommended Once You Add Part 2)

If you install [GitHub Desktop](https://desktop.github.com/) or [Git for Windows](https://git-scm.com/):

```bash
cd "D:\harsha\Japan\github-pages-blog"
git init
git add .
git commit -m "Publish 10 Days in the Land of Shin-chan Part 1"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

Then enable **Settings → Pages → Deploy from branch `main` / `(root)`** as in Step 4 above.

---

## What's Included in This Site
- **Zero-paywall editorial layout** tailored for both desktop and mobile phones
- **Varied aesthetic image sizing** (cinematic wide breakouts, 2-up diptychs, centered portraits, compact framing for the hand-drawn Mt. Fuji joke)
- **Click-to-zoom full-screen Lightbox** (with keyboard arrow navigation, swipe on mobile, and photo counter)
- **Light & Dark mode toggle** (remembers reader preference)
- **Sticky chapter navigation** & reading progress bar
- **Social preview metadata** (`og-cover.jpg`) so sharing the link on WhatsApp, LinkedIn, or X shows a crisp cover card
- **Total size ~7.2 MB** — fast loading even on mobile data

## Optional Upgrades Later
- **Custom domain:** Buy a domain (~$10/yr), rename `CNAME.example` to `CNAME`, put your domain inside, and point DNS to GitHub Pages.
- **Comments:** Add [giscus.app](https://giscus.app) (free, ad-free comments backed by GitHub Discussions) right above `</footer>` in `index.html`.
- **Adding Part 2:** Save Part 2 as `part-2.html` (reusing the exact same `assets/css/style.css` and `assets/js/main.js`) and turn the "Up Next" card at the bottom of `index.html` into a clickable link to `part-2.html`!
