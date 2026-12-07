# Sandip Sarode · Portfolio

Next.js 16 + Tailwind CSS v4 portfolio. Dark theme, three case studies, CV download.

## Run it locally (VS Code)

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to edit things

| What | File |
|---|---|
| Name, links, hero text, stats, skills, experience | `content/site.ts` |
| Case studies (all text, images, decisions) | `content/work.ts` |
| Colours and fonts | `app/globals.css` (the `@theme` block) |
| Photo | `public/sandip.webp` |
| CV | `public/Sandip_Sarode_CV.pdf` |

## Add the Figma screens

Until an image exists, the site shows a neat "Figma export pending" box naming the frame.
In Figma, select each frame below, then **Export → PNG → 1x**, and save it with this exact name.

### MEDA file → `public/work/meda/`

| Save as | Figma frame | Page |
|---|---|---|
| `cover.png` | 00 Cover | Foundations & Components |
| `flow.png` | 00 Grievance flow | Foundations & Components |
| `style-guide.png` | 00 Style guide | Foundations & Components |
| `home-desktop.png` | 01 Home — Desktop | Screens – Desktop |
| `case-queue.png` | 02 Case queue — Desktop (Division Officer) | Screens – Desktop |
| `case-detail.png` | 03 Case detail — Desktop (Division Officer) | Screens – Desktop |
| `lodge.png` | 06 Lodge a grievance — Desktop (Citizen) | Screens – Desktop |
| `track.png` | 07 Track a grievance — Desktop (Citizen) | Screens – Desktop |
| `reports.png` | 08 Reports — Desktop (Division Officer) | Screens – Desktop |
| `mobile-home.png` | 05 Home — Mobile (390) | Screens – Mobile |
| `mobile-track.png` | 10 Track a grievance — Mobile (390) | Screens – Mobile |

### Siemens file → `public/work/siemens/`

| Save as | Figma frame | Page |
|---|---|---|
| `factory-dashboard.png` | S03 Factory dashboard | Screens – Dark |
| `factory-floor.png` | S04 Factory floor | Screens – Dark |
| `panel-testing.png` | S10 Panel testing | Screens – Dark |
| `defects.png` | S13 Defects | Screens – Dark |
| `scan-qr.png` | M2 Scan QR | Screens – Dark |
| `login.png` | S01 Login | Screens – Dark |
| `dashboard-light.png` | S03 Factory dashboard · Light | Screens – Light & Flow |
| `lifecycle-flow.png` | Panel lifecycle flow | Screens – Light & Flow |

Tall screens are shown cropped from the top; clicking one opens the full image.

**Figma embeds:** each case study also embeds its Figma file. For that to work, set both files to
**Share → Anyone with the link → can view**.

## Deploy to Vercel (free)

1. Create a new GitHub repository and push this folder:
   ```bash
   git add -A
   git commit -m "Portfolio: first version"
   git branch -M main
   git remote add origin https://github.com/sandipsarode/portfolio.git
   git push -u origin main
   ```
2. Go to vercel.com → **Add New → Project** → import the repository → **Deploy**. No settings needed.
3. Your site is live at `https://<project-name>.vercel.app`. Rename the project in Vercel
   (Settings → General) to get a cleaner URL, e.g. `sandip-sarode.vercel.app`.
4. Every `git push` redeploys automatically.

If you later add a custom domain, also set `NEXT_PUBLIC_SITE_URL` in Vercel → Settings → Environment Variables.

## Checks

```bash
npm run build   # must pass before you push
npm run lint
```
