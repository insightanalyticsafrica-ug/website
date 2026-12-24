# Insight Analytics Africa website: project documentation

This document records what has been done on the website so far, explains how it is organised, and
shows how to change it safely. Read it before making your first change.

- **Live site:** <https://insightanalyticsafrica-ug.github.io/website/>
- **Repository:** <https://github.com/insightanalyticsafrica-ug/website>
- **Built with:** [Astro](https://astro.build) 7 (static site), TypeScript, plain CSS
- **Hosted on:** GitHub Pages, deployed automatically by GitHub Actions

---

## Contents

1. [What we have done so far](#1-what-we-have-done-so-far)
2. [Decisions and why we made them](#2-decisions-and-why-we-made-them)
3. [Quick start](#3-quick-start)
4. [How the site is organised](#4-how-the-site-is-organised)
5. [Where to find what](#5-where-to-find-what)
6. [Common tasks](#6-common-tasks)
7. [Branches, review and deployment](#7-branches-review-and-deployment)
8. [Content rules](#8-content-rules)
9. [Design system](#9-design-system)
10. [Troubleshooting](#10-troubleshooting)
11. [Open to-dos](#11-open-to-dos)

---

## 1. What we have done so far

### Step 0. Starting point: the Lovable site (May–June 2026)

The first version of the site was generated with Lovable, a tool that produces a React + Vite
template, and hosted on GitHub Pages. Copies existed in two places:

- `ekiru111/insight-africa-ui` (personal GitHub account), still connected to Lovable.
- `insightanalyticsafrica-ug/website` (this repository), with commits from 29 May to 1 June 2026,
  including updated, correctly named team photos.

### Step 1. Code review of the old site (24 October 2026)

A review of the Lovable code found these problems:

| Problem | Effect on visitors |
| ------- | ------------------ |
| Navigation links were plain `#section` links | On case-study pages the menu and footer links did nothing |
| "Back to case studies" did not scroll | Visitors landed at the top of the home page |
| No fallback page for GitHub Pages | Refreshing or sharing a case-study link showed a GitHub 404 |
| The 404 page's "home" link ignored the site's path | It sent visitors off the site |
| The contact `mailto:` used a different address from the one displayed | Emails went to the wrong inbox |
| Two team photos were swapped | Wrong faces next to names |
| Social-share image pointed at a favicon file | Broken previews on WhatsApp, LinkedIn and others |
| A missing font and a 2.4 MB image | Wrong heading font, slow page loads |
| Invented statistics ("120+ clients", "15 years", "25+ nations", "+47% revenue") and unconfirmed partners (WHO, UNICEF, Gates Foundation…) | Credibility risk with funders and clients |
| About 50 unused template components, three lockfiles, committed build output | Hard to maintain |

The first five were fixed in the old code, but most problems came from the template itself.

### Step 2. Design exploration (24 October 2026)

Three landing-page concepts were mocked up on a design canvas using the real logo, photos and
research figures:

- **A · Refined Brand:** navy and gold, serif headings, editorial layout.
- **B · Research Lab:** dark, data-first, monospace details.
- **C · People & Places:** white, deep green and gold, bold sans-serif headings, people-first.

**Decision:** Concept C for the whole site, except the research section, which uses Concept A's
"Selected research / Our findings, in brief" layout.

### Step 3. Rebuild in Astro (24 October 2026, pull request #1)

The site was rebuilt from scratch on the `rebuild` branch of this repository:

- New Astro project with real HTML pages for the home page, each case study and a 404 page.
- Concept C design, with the research section in Concept A's layout.
- Content reused from the old site; photos and figures copied into `src/assets/`.
- The TB prediction manuscript added as a **third case study**, written from its abstract, with a
  PDF download.
- Invented statistics and unconfirmed partners removed. Partners now lists only Makerere
  University School of Public Health and IDRC, which appear in our studies.
- The correctly named team photos from this repository used, fixing the photo swap.
- All text moved into two data files (`src/data/site.ts` and `src/data/caseStudies.ts`).
- Images optimised automatically at build time (team photos went from about 2 MB to about 15 kB).
- Checked: type-check and build pass, all internal links include `/website/`, no sideways
  scrolling on phones.

### Step 4. Deployment fix (25 October 2026, pull request #2)

The first deploy after merging failed at `npm run build`. Astro 7 requires Node 22.23.4 or newer,
but the workflow asked for "Node 22", which can pick up an older cached version on GitHub's
servers. Fixed on the `fix-deploy-node` branch by:

- Pinning Node 24 in `.nvmrc` and using it in the workflow.
- Declaring the Node requirement in `package.json`.
- Updating the GitHub Actions to current versions.
- Building **every** branch push but deploying **only** `main`, so broken builds are caught before
  they reach the live site.

### Step 5. AI positioning (25 October 2026, pull request #3)

AI is central to how Insight Analytics Africa works, so the site was repositioned around it on the
`ai-positioning` branch:

- A new AI section after the hero, with three principles (validated, explainable, built for
  African data; the TB study is the example) and a "Where we apply AI" list.
- Services now lead with "AI & machine learning solutions" (shown as a large card) and
  "AI-powered systems development".
- "How we work" steps, About text, footer, page titles, search description and two case-study
  labels updated to match.

### Step 6. Local clean-up (25 October 2026)

- The old Lovable project was deleted from the local machine, after checking it held no unsaved
  work.
- This Astro project was moved into the folder previously used by the old project
  (`web_project\insight-africa-ui`), so there is only one copy locally. The folder name on disk
  differs from the repository name; that has no effect on GitHub or the live site.

### Step 7. AI wording corrected (28 October 2026, branch `ai-tone`)

The first AI wording sounded as if we had developed our own AI model. We use existing AI tools and
models in our work, so the wording was changed:

| Before | After |
| ------ | ----- |
| Hero: "We build AI that works and prove it." | "We use AI to turn data into decisions you can trust." |
| "Insight Analytics Africa is an AI startup founded by four biostatisticians…" | "Insight Analytics Africa is a data analytics and research company. We put today's AI tools to work…" |
| Section and menu link: "Our AI" | "AI in our work" |
| "AI built by biostatisticians, so it holds up in the real world" | "Proven AI tools, applied with care" |
| About: "An AI startup with clinical-grade rigour" | "Analytics and research with clinical-grade rigour" |
| Services: "led by a founding biostatistician" | "led by one of our founders" |

The hero buttons **"Start an AI project"** and **"How we use AI"** were commented out for now. They
were restored with new wording in step 9.

### Step 8. This documentation (28 October 2026)

`DOCUMENTATION.md` (this file) added so anyone can see what was done and where to find things.

### Step 9. Redesign in the personal-site style, research pages rebuilt (23 December 2026)

- **New look:** modelled on Ernest's personal site (light page, white cards, gold highlights), with
  its teal replaced by the blues of the logo. The menu was first a left sidebar like the personal
  site's, then moved back to a navy bar across the top (`src/components/Header.astro`), which suits
  a company site better and gives the content the full width. `Logo.astro` was removed. Headings now use Bricolage Grotesque.
- **Research rebuilt from the final papers** in `research_projects/`. Each project has a card on the
  home page and its own page with the abstract (word for word), key numbers, authors (team members in
  bold), "Why it matters" and links to the paper.
- **Added:** the climate and respiratory disease paper (Agweng et al., *BMC Public Health* 2026).
- **Corrected:** the TB study now follows the final dissertation (logistic regression best, F1 78%),
  not the earlier manuscript (XGBoost F1 88%). The under-5 malaria study now follows the December
  2026 report (7,049 children, 15 regions), not the earlier GitHub project. The old map and SEIR
  figures and the AI-generated Busia illustration are no longer shown.
- **Hero buttons restored** as "Work with us" and "See our research".
- **Opening section with a background image:** the navy and gold data-network image from the old
  Lovable site (`src/assets/hero-bg.jpg`) fills the top of the home page, with a navy fade on the
  left for legible text; the four number tiles overlap its bottom edge. Chosen from three mock-ups
  saved in `demos/`. It is also the default social-share image, replacing the stock photo.
- **"AI in our work" refocused** on the three main ways we use AI to speed up research: data
  management, analysis and modelling, and M&E tools and reporting. The three principles and the
  "Where we apply AI" list were removed.
- **Partners shown as a scrolling logo slideshow**, in this order: SORUDA (new), Makerere University School of Public
  Health, IDRC. The SORUDA logo was cropped from a screenshot of soruda.org; ask SORUDA for the
  original file for a sharper version.
- **Home page numbers** (peer-reviewed papers, projects, services) are counted from the data
  files, so they stay true when content changes. Papers and projects carry a "+" ("at least this
  many"), since the site shows only part of our work. "6+ regions of Uganda covered by our
  research" is typed in `src/components/home/Hero.astro` (the under-5 malaria study alone covers
  all 15).

### Step 10. Code review and clean-up (23 December 2026)

- Every source file now starts with a comment saying what it is and where its content comes from;
  data files explain each section and which icons depend on order.
- Removed unused code (`getCaseStudy`) and unused images (`src/assets/hero.jpg`,
  `src/assets/studies/`; copies remain in the old `website` folder). Shared research styles
  (`.citation`, `.reviewed`) moved into `global.css` instead of being repeated.
- `venv/` (an empty local Python environment, not used by the site) deleted and added to
  `.gitignore`. The site's packages already stay inside the project, in `node_modules/`;
  `robots.txt` simplified; `npm run check` added.
- Reproducibility checked: a fresh copy installed with `npm ci` from `package-lock.json` builds with
  0 errors, 0 warnings, 0 hints, and all 140 internal links and anchors in the built site resolve.

### Step 11. Old TB manuscript removed, name spelling settled (23 December 2026)

- Deleted `public/tb-prediction-mulago-manuscript.pdf`, whose results (XGBoost best) contradicted
  the final dissertation. It is no longer downloadable from the site.
- Name spelling: the site now uses the name as printed in the published articles, **Fiona Agweng**
  ("Agweng Fiona" in the surname-first team list). The photo was renamed to
  `src/assets/team/fiona-agweng.jpg`.

### Step 12. Services reordered, project labels simplified (December 2026)

- "What we do" now leads with what our published work proves: Statistical modelling & research,
  Disease modelling & surveillance, AI & machine learning solutions, AI-powered systems
  development, then Monitoring & evaluation.
- The TB project is labelled "Research project, Makerere University School of Public Health, 2025"
  and the under-5 malaria project "Research project, CoRE AI, December 2026". CoRE AI is the
  Cluster of Research Excellence in Artificial Intelligence (Uppsala University and Makerere
  University), written in full on the project page.

### Step 13. Pictures on research projects, team positions (23 December 2026)

- Each research card now shows a picture instead of a plain colour, with a navy shade at the
  bottom so the label stays readable. The same picture sits behind the title on the project page
  and is the picture shown when the page is shared. A project without a picture keeps its colour.
  Pictures are in `src/assets/studies/`: Kampala skyline (air quality), mother and baby under a bed
  net (Busia), lungs illustration (TB), indoor spraying (under-5 malaria). Charts from the papers
  were tried and dropped: their small text doesn't read in a banner.
- "Our team" shows positions instead of Founder / Co-Founder: Founder & Executive Director (with
  "Data Science & AI Lead" as a second line), Data & Field Operations Lead, Monitoring,
  Evaluation & Learning Lead, Research & Study Design Lead. "Founders" elsewhere on the site
  became "team" or "us".
- The home page's first number, team size, became "6+ regions of Uganda covered by our research",
  since "Our team" already shows the four of us. Papers and projects now read "2+" and "4+";
  services stay an exact 5, matching the list below them.
- IDRC removed from the partner logos, which now show SORUDA and Makerere University School of
  Public Health. IDRC still appears where it is an affiliation in the Busia paper.
- The opening headline became "We use rigorous statistics and AI to turn data into decisions you
  can trust", and the paragraph under it now says we are built on biostatistics and use AI to
  speed up and simplify the work. "About us" adds "We champion statistical rigour".

---

## 2. Decisions and why we made them

| Decision | Why |
| -------- | --- |
| **Rebuild instead of fixing the Lovable site** | The site is small, the template carried a lot of unused code, a new design was planned anyway, and hosting was moving to the organisation account. |
| **Astro instead of React + Vite** | It is a content site. Astro produces real HTML pages, so case-study links can be shared and refreshed, each page has its own title and share preview, pages load faster, and no 404 workaround is needed. |
| **No Lovable** | Lovable only edits its own React template. The site is now edited in code. |
| **Content in `src/data/`** | Text can be updated in two files without touching layout code. |
| **Plain CSS, no Tailwind or UI library** | Few dependencies and easy-to-read styles for a site this size. |
| **Build every branch, deploy only `main`** | Broken builds are caught on the branch, before they can reach the live site. |
| **Node 24 pinned in `.nvmrc`** | Astro 7 needs Node 22.23.4 or newer; pinning avoids differences between computers and GitHub. |
| **Only verifiable claims** | Funders, partners and clients check. One false claim undermines all the true ones. |
| **"We use AI", not "we build AI"** | We apply existing AI tools and models; the wording must not suggest we developed our own. |

---

## 3. Quick start

### Requirements

- **Node.js 22.23.4 or newer.** Node 24 is recommended and is pinned in `.nvmrc`.
- **Git**, with push access to the `insightanalyticsafrica-ug/website` repository.

### Get the code and run it

```sh
git clone git@github.com:insightanalyticsafrica-ug/website.git
cd website
npm install
npm run dev
```

Open <http://localhost:4321/website/>. The page reloads automatically when you save a file.

| Command | What it does |
| ------- | ------------ |
| `npm run dev` | Local development server at `http://localhost:4321/website/` |
| `npm run check` | Type-checks everything without building |
| `npm run build` | Type-checks everything (`astro check`), then builds to `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally, exactly as it will go live |

Always run `npm run build` before pushing. If it fails locally, it will fail on GitHub too.

---

## 4. How the site is organised

### Pages

| Page | URL | Source file |
| ---- | --- | ----------- |
| Home | `/website/` | `src/pages/index.astro` |
| Case study (one per study) | `/website/case-studies/<slug>/` | `src/pages/case-studies/[slug].astro` |
| Not found | any unknown URL | `src/pages/404.astro` |

The research project pages are generated automatically from `src/data/caseStudies.ts`:

- `/website/case-studies/climate-air-quality-respiratory-disease-kampala/`
- `/website/case-studies/infant-malaria-recurrence-busia/`
- `/website/case-studies/tb-prediction-machine-learning-mulago/`
- `/website/case-studies/uganda-malaria-spatio-temporal-ml/` (now the indoor spraying and housing
  report; the slug was kept so old links still work)

### Home page sections, top to bottom

| Order | Section | Anchor (link with `/#…`) | Component file |
| ----- | ------- | ------------------------ | -------------- |
| 1 | Overview (headline, buttons, numbers) | `#overview` | `src/components/home/Hero.astro` |
| 2 | What we do | `#services` | `src/components/home/Services.astro` |
| 3 | AI in our work | `#ai` | `src/components/home/AiApproach.astro` |
| 4 | How we work | none | `src/components/home/HowWeWork.astro` |
| 5 | Research (project cards) | `#research` | `src/components/home/Research.astro` |
| 6 | About | `#about` | `src/components/home/About.astro` |
| 7 | Team | `#team` | `src/components/home/Team.astro` |
| 8 | Institutions we've worked with | none | `src/components/home/Partners.astro` |
| 9 | Contact | `#contact` | `src/components/home/Contact.astro` |

The header and footer appear on every page (`src/components/Header.astro`,
`src/components/Footer.astro`), wrapped by the shared layout `src/layouts/Base.astro`. The header
underlines the menu link of the section in view in gold.

### Folder map

```
.
├── .github/workflows/deploy.yml   Build on every push; deploy to GitHub Pages from main
├── .nvmrc                         Node version (24) used locally and on GitHub
├── astro.config.mjs               Site address and base path (/website)
├── package.json                   Scripts and dependencies
├── DOCUMENTATION.md               This file
├── README.md                      Short introduction, points here
├── public/                        Files served as-is (no processing)
│   ├── favicon.ico
│   └── robots.txt               Lets search engines read the site (effective on a custom domain)
└── src/
    ├── assets/                    Images, optimised automatically at build time
    │   ├── hero-bg.jpg            Opening-section background and default social-share image
    │   ├── mark.png               Africa logo mark used in the header
    │   ├── partners/              Partner logos
    │   └── team/                  Team portraits
    ├── components/
    │   ├── Header.astro           Top menu bar (menu button below 1080px wide)
    │   ├── Footer.astro           Copyright line
    │   └── home/                  One file per home page section (table above)
    ├── data/
    │   ├── site.ts                Contact details, navigation, AI principles, services,
    │   │                          steps, mission, vision, values, team, partners
    │   └── caseStudies.ts         All research project content
    ├── layouts/
    │   └── Base.astro             <head> (title, description, share tags, fonts), header, footer
    ├── lib/
    │   └── url.ts                 url() helper that adds the /website base path to links
    ├── pages/                     One file per route (see table above)
    └── styles/
        └── global.css             Colours, fonts, spacing and shared classes
```

Never edit or commit `node_modules/` (installed packages), `dist/` (build output) or `.astro/`
(generated types). All three are in `.gitignore`.

---

## 5. Where to find what

**Most text changes happen in two files: `src/data/site.ts` and `src/data/caseStudies.ts`.**
Only edit component files when changing layout, or wording that is not stored as data.

| To change… | Edit this |
| ---------- | --------- |
| Email, phone, location | `site` in `src/data/site.ts` |
| Site description (Google and social previews) | `site.description` in `src/data/site.ts` |
| Menu links | `navLinks` in `src/data/site.ts`; the "Work with us" button is in `src/components/Header.astro` |
| AI section intro | `src/components/home/AiApproach.astro` |
| AI in our work (the three cards) | `aiUses` in `src/data/site.ts` |
| "How we work" steps | `steps` in `src/data/site.ts` |
| Services (the first is the large lead card) | `services` in `src/data/site.ts`; icons in `src/components/home/Services.astro` |
| Mission, vision, values | `mission`, `vision`, `values` in `src/data/site.ts` |
| Team members | `team` in `src/data/site.ts`; photos in `src/assets/team/` |
| Partner institutions and logos | `partners` in `src/data/site.ts`; logos in `src/assets/partners/` |
| Research projects (cards and full pages) | `caseStudies` in `src/data/caseStudies.ts` |
| Opening headline, intro, buttons, numbers and background image | `src/components/home/Hero.astro`; image in `src/assets/hero-bg.jpg` |
| Other section headings and intros | the section's file in `src/components/home/` |
| Browser tab title format | `fullTitle` in `src/layouts/Base.astro` |
| Colours, fonts, spacing | `:root` variables in `src/styles/global.css` |
| Footer line | `src/components/Footer.astro` |
| Downloadable files (PDFs) | `public/` |
| Site address or base path | `astro.config.mjs` |
| Build and deployment | `.github/workflows/deploy.yml` |

---

## 6. Common tasks

### Change text

1. Find the text with the table above, or search `src/` for a phrase you can see on the site.
2. Edit it, save, and check the page at `http://localhost:4321/website/`.
3. Run `npm run build`, then commit (see [section 7](#7-branches-review-and-deployment)).

### Add or edit a research project

Each project is one object in the `caseStudies` array in `src/data/caseStudies.ts`. Adding an
object creates its home-page card and its own page automatically. The array order is the order of
the cards.

| Field | Notes |
| ----- | ----- |
| `slug` | Becomes the URL. Lowercase words joined by hyphens. Don't change it after publishing, or old links break. |
| `category` | Label on the card banner, e.g. `"Climate & health · Kampala"` |
| `title` | Full formal title from the paper, shown on the project page |
| `cardTitle` | Short, plain-language headline for the card |
| `summary` | Two or three plain sentences; also the page's search description |
| `tags` | Methods and tools, shown as small tags |
| `banner` | Card colour: `"sky"`, `"deep"`, `"violet"` or `"gold"`. Shown when there is no `image`. |
| `image` | Optional `{ src, alt, position }`: the card and page-header picture, imported from `src/assets/studies/`. `position` (CSS `object-position`, e.g. `"30% 25%"`) picks which part stays in view when cropped. Use only pictures we have the right to use. |
| `authors` | Author list in the paper's order. Team members are shown in bold automatically. |
| `source` | Journal and citation, or e.g. "Master's dissertation, …" |
| `peerReviewed` | `true` for journal articles. Shows a badge and counts in the home page numbers. |
| `links` | `{ label, href }` list. The first is the dark button, e.g. the DOI link. |
| `studyArea`, `population`, `design`, `institutions` | The facts box on the page |
| `metrics` | Four `{ value, label }` pairs fit the layout best |
| `abstract` | `{ heading, body }` list, copied **word for word** from the paper |
| `abstractNote` | Optional, e.g. the licence under which the abstract is reproduced |
| `takeaway` | One plain-language paragraph for "Why it matters" |

Link to journal articles (DOI, ResearchGate) rather than uploading their PDFs: the publisher's
download terms don't allow re-hosting.

### Add, remove or update a team member

1. Put the photo in `src/assets/team/` as `firstname-lastname.jpg` (or `.png`). It is cropped to a
   circle from the top, so a portrait with the face in the upper part works best.
2. Import it at the top of `src/data/site.ts`.
3. Add `{ name, role, photo }` to the `team` array (optionally `focus`, a second line under the role). The array order is the order on the page.
   Write the name surname first (e.g. "Ikoona Edward"): the first word is used to put team members in
   bold in research author lists.

### Change or add an image

- **Images shown on the site** go in `src/assets/` and are imported in code. Astro resizes and
  compresses them at build time, so upload the best-quality original you have.
- **Files people download** (PDFs) go in `public/` and are linked with `url("/file-name.pdf")`.
- To replace an image without touching code, overwrite the file and keep the same name.

### Add a partner

Partners are shown as a scrolling logo slideshow (`src/components/home/Partners.astro`), in the
order of the `partners` array in `src/data/site.ts`. It pauses on hover and stands still for
visitors whose device is set to reduce motion. The logos are repeated automatically so the strip
never shows a gap, however few partners there are.

1. Put the logo in `src/assets/partners/`, cropped close with a little white margin. PNG works best.
2. Import it at the top of `src/data/site.ts`.
3. Add `{ name, logo }` to `partners`. The name is used as the logo's alt text.

Only add institutions we have actually worked with (see [Content rules](#8-content-rules)). If the
list is empty, the section is hidden.

### Add a link inside the site

Always wrap internal links with the `url()` helper so they include the `/website` base path:

```astro
---
import { url } from "../lib/url";
---
<a href={url("/#contact")}>Contact us</a>
<a href={url("/case-studies/my-study/")}>Read the study</a>
```

A plain `href="/#contact"` breaks on the live site, because the site is served from `/website/`.

### Hide something temporarily

Wrap it in an Astro comment, `{/* … */}`, as was done for the hero buttons until step 9. Unlike an HTML
comment (`<!-- … -->`), it is removed from the published page entirely.

### Add a new page

Create a file in `src/pages/`, for example `src/pages/careers.astro`, using the shared layout:

```astro
---
import Base from "../layouts/Base.astro";
---
<Base title="Careers" description="Work with Insight Analytics Africa.">
  <section class="content section"><h1 class="section-title">Careers</h1></section>
</Base>
```

It will be live at `/website/careers/`. Add it to `navLinks` in `src/data/site.ts` if it should
appear in the menu.

---

## 7. Branches, review and deployment

### The workflow

1. **Start from an up-to-date `main`:**
   ```sh
   git switch main
   git pull
   git switch -c short-description-of-change
   ```
2. Make the change and check it with `npm run dev`.
3. Run `npm run build`. It must finish with `0 errors`.
4. Commit and push the branch:
   ```sh
   git add -A
   git commit -m "Explain what changed and why"
   git push -u origin short-description-of-change
   ```
5. GitHub Actions builds the branch automatically but does **not** deploy it. Check the result in
   the repository's **Actions** tab.
6. Open a pull request into `main` on GitHub, review it, and merge it.
7. Merging into `main` deploys the site. It is live about two minutes later.

### How deployment works

`.github/workflows/deploy.yml` runs on every push to every branch:

- **Build job** (all branches): installs dependencies with `npm ci`, then runs `npm run build`.
- **Deploy job** (`main` only): uploads `dist/` and publishes it to GitHub Pages.

The repository's **Settings → Pages → Source** must stay set to **GitHub Actions**.

### Branches and pull requests so far

| Branch | Pull request | What it did | Status |
| ------ | ------------ | ----------- | ------ |
| `rebuild` | #1 | Replaced the Lovable site with the Astro site | Merged |
| `fix-deploy-node` | #2 | Fixed the failing deploy (Node version) | Merged |
| `ai-positioning` | #3 | Repositioned the site around AI | Merged |
| `ai-tone` | — | Corrected the AI wording, hid the hero buttons, added this documentation | Included in `redesign-research-update` |
| `redesign-research-update` | #4 | Redesign, research rebuilt from final papers, partner logos, clean-up (steps 9–10) | Merged |
| `remove-old-tb-manuscript` | #5, #6 | Deleted the outdated TB manuscript PDF; Fiona Agweng's name as in the articles | Merged |
| `reorder-services-research-labels` | — | Services reordered; TB and malaria projects labelled "Research project" | Awaiting pull request and merge |
| `research-images-team-roles` | — | Pictures on research projects; team positions (step 13). Built on top of the branch above. | Awaiting pull request and merge |

Merged branches can be deleted on GitHub; their history stays in `main`.

---

## 8. Content rules

These keep the site credible with funders, partners and clients, who do check claims.

1. **Only publish facts we can back up.** Every number on the site comes from our own studies.
   Don't add client counts, years in business, "trusted by" logos or percentages unless they are
   true and verifiable.
2. **Partners are institutions we have actually worked with.**
3. **Research numbers must match the final source paper** (in `research_projects/`). Abstracts
   are copied word for word. When in doubt, quote the paper.
4. **Describe our AI work accurately.** We use existing AI tools and models; we have not built our
   own AI model. Say "we use AI to…", not "we build AI" or "our AI".
5. **AI claims must be specific.** Say what the tool or model does and how the results were
   checked, as the TB study does, rather than general claims about "cutting-edge AI".
6. **Every image needs alt text** describing what it shows. Decorative images use `alt=""`.
   Only use pictures we took, bought or that are free to use (e.g. Unsplash, Pexels), never
   another organisation's branded material.
7. **Write plainly.** Short sentences and no jargon on the home page; technical detail belongs on
   case-study pages. Describe us simply ("a data analytics and research organisation"), not
   with phrases like "founded by four biostatisticians".

---

## 9. Design system

The look follows Ernest's personal site (light page, white cards, gold highlights),
with its teal replaced by the blues of the logo (`src/assets/mark.png`: sky `#26a7f3`, blue
`#2f69e2`, deep swoosh `#154d9b`, violet `#4627c7`).

| Token (in `global.css`) | Value | Used for |
| ----------------------- | ----- | -------- |
| `--ink` | `#0f1b33` | Body text, headings |
| `--muted` | `#4a5670` | Secondary text |
| `--navy` | `#0e2a5c` | Header, dark cards, buttons, contact panel |
| `--navy-2` | `#163a7a` | Hover on dark surfaces |
| `--blue` | `#1f5bd6` | Accent text, links, icons (logo blue, darkened for contrast) |
| `--sky`, `--violet` | `#26a7f3`, `#4627c7` | Gradients only; not for text |
| `--blue-soft` | `#e8effc` | Icon tiles, tags |
| `--gold` | `#e3a92b` | Highlights on navy, "Work with us" button, active menu underline |
| `--bg` | `#f1f4f9` | Page background |
| `--line` | `#dfe5ef` | Borders |
| `--on-navy` | `#c9d5ec` | Body text on navy |

- **Fonts:** Bricolage Grotesque for headings, Manrope for body text. Both load from Google Fonts in
  `src/layouts/Base.astro`.
- **Shared classes** in `global.css`: `.content` (main column), `.section`, `.section-title`
  (heading with a rule), `.section-intro`, `.card`, `.icon-tile`, `.tags`, `.pill`,
  `.banner-sky|deep|violet|gold`, `.btn` with `.btn-dark` or `.btn-outline`, `.arrow-link`.
- **Gold is never text on white.** It fails contrast; use it on navy only.
- **Every layout must work on a phone.** Below 1080px the menu collapses behind a menu button. Check at narrow
  widths in your browser's device toolbar before merging.

---

## 10. Troubleshooting

**The build fails on GitHub but works on my computer.**
Open the failed run in the **Actions** tab and read the `npm run build` step. If it mentions the
Node version, check `.nvmrc` and the `setup-node` step in `.github/workflows/deploy.yml`. Always
commit `package-lock.json` when you add or update a package.

**`npm run build` reports TypeScript errors.**
`astro check` runs before every build. The error names the file and line. A common cause is a
missing field when adding a case study (see the field table in section 6).

**A link works locally but is broken on the live site.**
It is probably missing the base path. Use `url("/path")` from `src/lib/url.ts`.

**`localhost:5173` shows an old version of the site.**
Port 5173 belonged to the old Lovable/Vite project. This site runs on port 4321:
<http://localhost:4321/website/>.

**"Port 4321 is in use" when starting the dev server.**
Another dev or preview server is still running. Close the other terminal, or stop the process
using that port, then run `npm run dev` again.

**Git says "unable to create file … File exists" when switching branches (Windows).**
A running `npm run dev` server or an editor is holding files open. Stop the dev server with
`Ctrl+C`, then run the git command again.

**Git says "detected dubious ownership in repository" (Windows, external or F: drive).**
Run once, with your own folder path:
```sh
git config --global --add safe.directory "F:/Local Disk/Insight_Analytics_Africa/web_project"
```

**`git push` asks for a password or is rejected.**
You need push access to `insightanalyticsafrica-ug/website`. On computers with more than one
GitHub account, check which account the remote uses with `git remote -v`. On the founder's
computer the remote uses the SSH alias `github-org` from `~/.ssh/config`; on other computers use
`git@github.com:insightanalyticsafrica-ug/website.git`.

**The site deployed but still shows the old version.**
Wait two minutes, then hard-refresh (`Ctrl+Shift+R`). Check that the deploy job in the
**Actions** tab finished successfully.

---

## 11. Open to-dos

Items that still need real content or a decision:

- [ ] **Delete merged branches** on GitHub (`ai-tone`, `redesign-research-update` and other
      merged branches). Their history stays in `main`.
- [ ] **Malaria report code link.** Check that
      `github.com/Vivid-Insights/human-agentic-data-analysis` (branch `uganda-malaria`) is public.
- [ ] **Background image.** `src/assets/hero-bg.jpg` appears to be AI-generated. That is fine for
      an abstract background, but consider licensing or commissioning a similar image later.
- [ ] **AI services.** "AI-powered systems development" (`services` in `site.ts`) overlaps with
      the "AI in our work" section. Merge or reword it.
- [ ] **An AI-assisted project.** Add a project about a system or tool we built using AI, such as
      the field data-quality monitor.
- [ ] **Partners.** Add any other institutions we have genuinely worked with. Replace the SORUDA
      logo with the original file from SORUDA when available.
- [ ] **Team details.** Optionally add a specialism or one-line bio for each team member.
- [ ] **Old copies of the site.** `F:\Local Disk\Insight_Analytics_Africa\website` (the old Lovable
      React site), the private repository `ekiru111/insight-africa-ui` and the Lovable project still
      exist. Delete them, or at least disconnect Lovable, so nobody edits the wrong site.
- [ ] **Custom domain (optional).** Set `site` to the domain and `base` to `"/"` in
      `astro.config.mjs`, add a `public/CNAME` file containing the domain, and configure DNS.
