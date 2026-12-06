# GHANA BRIEF

A responsive, static news-magazine website starter for GHANA BRIEF. It is ready to deploy as a Render Static Site.

## Included
- Responsive homepage and navigation
- Lead story and briefing panel
- Latest-stories grid with category filters
- Search across sample stories
- Article preview modal
- Newsletter form demo
- Render Blueprint file (`render.yaml`)

## Run locally
No build tools or package installation are required. Open `index.html` in a browser, or run a local static server from this directory:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Render
1. Create a GitHub repository and upload the contents of this folder.
2. Sign in to [Render](https://render.com).
3. Choose **New +** → **Blueprint** and connect the repository. Render will detect `render.yaml`.
4. Confirm the service and deploy. Alternatively, create a **Static Site** manually with:
   - Build command: leave blank
   - Publish directory: `.`
5. After deployment, use the generated `onrender.com` URL.

## Before going live
- Replace every demo headline and article body in `script.js` with original, fact-checked content.
- Replace the hero image URL in `styles.css` with an image you have permission to use.
- Connect the newsletter form to a real mailing-list provider or your own backend. The current form is front-end demo only and does not collect or send addresses.
- Add your real contact details, social links, privacy policy and editorial/about pages.
- Consider adding a CMS or backend if editors need to publish stories without editing code.

## Editing content
The sample articles are stored in the `stories` array near the top of `script.js`. Each entry has `category`, `type`, `title`, `desc`, `time`, and `body` fields. The hero and side briefing copy are in `index.html`.
