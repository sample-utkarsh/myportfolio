# Utkarsh Kumar Singh — Developer Portfolio

A fast, zero-dependency static portfolio built with semantic HTML5, modern CSS3, and Vanilla JavaScript.

## Local Preview
Run a local HTTP server in the project root:
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080` in your browser.

## Customizing Content
* **Profile Photo:** Replace `assets/profile.jpg` with any square JPG image (`400x400` or higher).
* **Project Links:** Open `index.html`, find the `#projects` section, and replace `href="#"` on each `View Project` button with your live demo or GitHub repo URL.
* **Social Profiles:** Update the `#` links inside the `<footer>` section of `index.html` with your GitHub and LinkedIn URLs.

## Deploying to Vercel via GitHub
1. Upload the contents of this folder to a new GitHub repository (ensure `index.html` is in the root of the repository).
2. Log into [Vercel](https://vercel.com) and click **Add New -> Project**.
3. Import your GitHub repository.
4. Keep **Framework Preset** set to **`Other`** and leave **Build Command** and **Output Directory** blank.
5. Click **Deploy**.
