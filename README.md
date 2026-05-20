# Portfolio Website

This project is a responsive portfolio website generated from resume-style data.

## Files

- `index.html` -> markup and sections
- `styles.css` -> styling, layout, and animations
- `profile-data.js` -> all your resume details in one place
- `script.js` -> renders the data into the page

## Customize With Your Resume

1. Open `profile-data.js`.
2. Replace placeholder values using your resume details:
   - personal summary
   - work experience
   - projects
   - skills
   - education and certifications
3. If your resume file is online, set `resumeUrl` in `basics`.
   - If you do not have a live URL, keep `"#"` for now.

## Run Locally (No Live URL Needed)

Option A (quick):
- Double-click `index.html` and open in browser.

Option B (recommended local server):
- In this folder, run:

```powershell
python -m http.server 5500
```

- Then open `http://localhost:5500`

## Deploy Later (Optional)

When you are ready, you can deploy to:
- GitHub Pages
- Netlify
- Vercel
