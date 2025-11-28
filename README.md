# Personal Resume Website

## Run locally (VS Code)
1. Create a new folder and paste the files: `index.html`, `resume.html`, `projects.html`, `contact.html`, `css/styles.css`, `js/script.js`.
2. Open the folder in **Visual Studio Code**.
3. Install the **Live Server** extension (if not already installed).
4. Right-click `index.html` and choose **Open with Live Server** — the site will open at `http://127.0.0.1:5500` (or similar).

## Host on GitHub Pages (quick steps)
1. Create a GitHub repository (e.g., `yourname.github.io` or `resume`).
2. Initialize git locally, add files and commit:
   ```bash
   git init
   git add .
   git commit -m "Initial resume site"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourrepo.git
   git push -u origin main
