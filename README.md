# MR DIOR CYBER portfolio
Plain HTML, CSS and JavaScript. No installation or build step.

## Run locally
In this folder: `python -m http.server 8000`, then open http://localhost:8000
(Double-clicking index.html will not work.)

## Customise
Edit `config.js`. Page title and SEO text are at the top of `index.html`.
Put images in this folder and set `photo` or a project's `image`.
For the contact form, create a free form at formspree.io and paste its URL into `formEndpoint`.
Everything in this site is public, so never add API keys or bot tokens.

## GitHub
Create an empty repository, then:
    git init && git add . && git commit -m "Portfolio"
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
    git push -u origin main

## Deploy
Vercel: Add New Project, import the repository, preset "Other", leave build command empty, Deploy.
Netlify: import the repository, no build command, publish directory is the root.
