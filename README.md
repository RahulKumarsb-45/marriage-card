# Shresth & Shreya — Wedding Invitation

**Live Demo:** [marriage-card-omega-ten.vercel.app](https://marriage-card-omega-ten.vercel.app)

A responsive, interactive Indian wedding invitation website featuring a 3D wine-and-gold opening book, pullable Save-the-Date tassel scroll, swipeable festivities & photo carousels, illustrated venue map, and WhatsApp RSVP.

## Project Structure

- `index.html` — Semantic HTML markup for all invitation sections
- `styles.css` — Mobile-first responsive styles, fluid typography (`clamp()`), animations, and reduced-motion support
- `script.js` — Configurable wedding data (`C`), 3D cover transition, tassel drag/tap, carousels, calendar `.ics` export, and audio fade-in
- `vercel.json` — Vercel static deployment configuration

## Customizing Wedding Details

Open `script.js` and edit the `C` object at the top of the file:

1. **Wedding Date & Muhurat**: When finalized, set `C.wedding.confirmed = true` and fill in `date`, `day`, `dd`, `month`, `year`, and `muhurat`. Until then, the Save the Date section displays **"Wedding Date Coming Soon"** alongside the confirmed **Tilak Ceremony (14 March 2027, 2:00 PM)**.
2. **Reception**: Set `C.reception.confirmed = true` and add `date`, `time`, `place`, and `dress`.
3. **Events**: Update `C.events` as each ceremony's date and venue are confirmed (`confirmed: true`).
4. **WhatsApp RSVP**: Set `C.rsvp` to your phone number with country code (e.g. `"9198XXXXXXXX"`).
5. **Photo Albums**: `C.albums` holds 8 interactive wedding albums (`pre-wedding`, `wedding`, `reception`, `bride`, `groom`, `haldi`, `mehendi`, `love-story`) with 25 unique sample photographs each (`assets/images/albums/<slug>/01.svg`–`25.svg`). Replace them with your real photos anytime.
6. **Background Music**: Two uploaded Hindi songs are preloaded in `assets/audio/` (`ram-siya-ram.mp3` and `dulhe-ki-behen-brigade.mp3`), plus 13 configurable playlist slots in `C.playlist`.

## Local Preview

Run any static file server in this directory, for example:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploying to Vercel

### Option 1: GitHub + Vercel Dashboard (Recommended)
1. Push this `wedding` folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import that repository.
3. Keep Framework Preset as **Other** (no build command needed) and click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

## Deploying to Netlify

### Option 1: Drag & Drop
1. Go to [app.netlify.com](https://app.netlify.com).
2. Drag and drop the entire `wedding` folder onto the deploy area.

### Option 2: Git + Netlify
1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. Connect the repository in Netlify (`publish = "."` is already configured in `netlify.toml`).
