# Rohan XP

A portfolio you walk into. The page opens on a 3D bedroom at dusk; click the old CRT computer and the camera pushes in until the screen fills the view, revealing a Windows-XP-style 3D desktop (built in Three.js) holding my résumé, AI/ML & software engineering projects, photography, graphic design, videos, music, games, and a guestbook.

Portfolio of **Rohan Yadav** — AI/ML Data Scientist, Software Engineer, and Visual Creator based in Mumbai, India.

- **Email:** rohanrampalyadav@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/thisrohann
- **GitHub:** https://github.com/thisrohann
- **Résumé (PDF):** [`site/data/rohan-yadav-resume.pdf`](site/data/rohan-yadav-resume.pdf)

![Rohan's 3D desk](media/rohan-desk.png)

## About & Résumé Snapshot

I am an AI/ML focused data scientist, software engineer, and visual creator pursuing a **B.E. in Computer Science & Engineering (AIML)** at VIVA Institute of Technology, Mumbai University (Nov 2022 – May 2027). My work spans predictive modeling, NLP, RAG architectures, computer vision, OCR, and full-stack data pipelines alongside photography, graphic design, and motion editing.

- **Experience:** Executive Mass Media (Intern) at **Fixmate Hub LLP** (Oct 2025 – Dec 2025, Mumbai) — managed digital marketing across Google, Meta, and Instagram; built SEO/SEM strategies and content pipelines; analyzed CTR, CPC, and ROI reports; coordinated design, content, and technical messaging.
- **Featured Engineering Projects:**
  - **Ira — AI-Powered Agricultural Assistant** *(Lead Developer / Architect)*: Crop disease diagnosis, soil health evaluation, and farm resource planning using computer vision models, a Python/LangChain RAG pipeline, PostGIS geospatial warehouse locators, dynamic NPK/pesticide calculators, and text-to-speech in React Native and Supabase.
  - **MediHub — AI-Powered Medical Assistant Platform** *(Full-Stack AI Engineer)*: Multimodal medical assistant using Google Gemini AI, OCR, and computer vision for medicine identification and handwritten prescription scanning; includes **MedExplain** for translating diagnostic reports into English, Hindi, and Marathi on React, TypeScript, and Supabase (RLS, Edge Functions, JWT auth, drug interaction checks, symptom analysis).
- **Technical Stack:** Python, SQL, JavaScript, TypeScript, React, React Native, Expo, Flask, Flutter · LangChain, RAG, Vector Embeddings, Multilingual NLP, Gemini API · TensorFlow, NumPy, Pandas, Matplotlib, Computer Vision, OCR, Semantic Search · Supabase, PostGIS, Firebase, Edge Functions, PostgreSQL, Power BI, GitHub, Vercel.

## What is in it

**The 3D room (`/room`)**
- A film-quality Blender (Cycles) render you can look around in: click the monitor and a pre-rendered 48-frame push-in carries you onto the CRT glass.
- Dynamic wall art projection (`wall-art.js`): custom posters (*Interstellar*, *The Truman Show*, *Vinland Saga*) and typography/design prints (*Life with Love*, *It Will All Work Out*, *Live in the Moment*, *Touch Some Grass*, *I Learned Everything for Free*) mapped cleanly onto the wall behind the rendered tape and push-pins.
- Interactive objects around the desk and shelves: the boombox streams playlist previews through a Web Audio "old radio" filter chain out of the left speaker, posters open in a lightbox, the lanyard opens the résumé, the camera and magazines open projects, the lamp toggles off, and easter-egg props respond with toasts and a secret counter.
- **"In a hurry?" panel:** quick-access XP modal with summary, PDF CV download, contact links, and top projects without booting the desktop.
- **Personalized links (`/hi/<company>`):** updates the sticky note on the monitor to greet that visitor/company by name.

**The XP desktop (`/`)**
- XP-style shell: boot sequence, login screen, Start menu, taskbar, draggable 3D-shaded windows, voxel desktop icons over a grass hill, time-of-day switcher (`day` / `sunset` / `night`), Run commands, and keyboard shortcuts.
- **My Resume (`apps/resume.js`):** interactive A4 résumé viewer driven by `site/lib/resume-data.js` with zoom, print, and PDF download (`data/rohan-yadav-resume.pdf`).
- **My Projects, Rohan Explorer & Media Player (`apps/projects.js`, `apps/browser.js`, `apps/media.js`):**
  - **AI / Software Case Studies:** **Ira** and **MediHub** served via `/studio-project.html?id=ira|medihub` inside Rohan Explorer (`http://www.rohan.xp/projects/...`).
  - **Videos (9):** personal intro reels, kinetic typography & 3D sticker motion titles, and coastal/nature clips in `site/media/videos/`, played in Media Player.
  - **Graphic Design (13):** Dayframe calendar journals, editorial postcards, bento collages, illustrated ID badge, minimalist botanical illustrations, and the Nature Print series in `site/media/design/`.
  - **Photography (22):** coastal sunsets, misty hills, monsoon studies, and Mumbai heritage architecture in `site/media/photos/`.
- **About Me (`apps/about.js`):** voxel camera portrait, profile summary, highlights, and skill chips.
- **My Music (`apps/music.js`):** Explorer-style music player backed by the Spotify iFrame API and a local playlist snapshot (`playlist.js`).
- **7 Original Games:** Mines, Solitaire, Pinball, Grass Snake, Inbox Zero, Reversi, and Headline Rush.
- **Utilities & Admin:** Contact Me form, Guestbook, Notepad, Paint, Recycle Bin, and an `/admin` dashboard for managing projects, recruiter links, guestbook moderation, and visit logs.

**Portfolio Studio (`/studio.html`)**
- A clean, standalone editorial landing page introducing Rohan Yadav, linking directly to the **Ira** and **MediHub** technical case studies (`/studio-project.html`), résumé PDF download, and the interactive XP desktop (`/?desktop=1`).

All UI artwork, voxel icons, sounds, and games in the desktop are original; Three.js (`r187`) is vendored locally in `site/vendor/three/`.

## How the room works

The room is not lit in real time in the browser. Blender renders it from two viewpoints: the chair (`projA`) and a close-up in front of the monitor (`projB`). In the browser, those two renders are projected back onto the room geometry (a Draco-compressed `room.glb` mesh) while `wall-art.js` composites custom wall posters and drawings onto the projected wall surface in the shader.

Moving between viewpoints by pure re-projection leaves seams where foreground objects cross background surfaces, so the transition itself is pre-rendered as 48 frames along the exact camera path (`push-in.mp4` / `push-out.mp4`), played behind live 3D layers (the CRT screen, handwritten sticky notes, fairy-light glow, dust motes, and 3D wall-art planes occluded by depth-only room meshes). At the end of the push-in, the live desktop runs inside an iframe aligned to the projected CRT corners.

## Layout

```text
site/                    the website (static files + Vercel serverless functions)
  index.html, main.js    XP desktop core (Three.js r187, plain ES modules, no bundler)
  world.js, shell.js, wm.js   3D hill/sky world, Start menu/taskbar, window manager
  studio.html            standalone Portfolio Studio landing page
  studio-project.html    technical case study pages (Ira, MediHub)
  apps/                  desktop windows: about, resume, projects, browser, media, music, contact, guestbook, games
  lib/                   shared modules including resume-data.js, site.js, icons.js, sound.js
  data/                  site.json, cover thumbnails, playlist snapshot, rohan-yadav-resume.pdf
  media/                 portfolio videos, graphic design works, and photography
  room/                  3D room page (room.js, wall-art.js, radio.js, renders, room.glb, push-in/out videos)
  api/                   serverless functions (site data, contact, Spotify, links, guestbook, visits, admin)
  admin/                 admin dashboard
  vendor/                vendored Three.js r187 + Draco decoder
  dev/server.mjs         local dev server mimicking Vercel rewrites and API routes
room/                    headless Blender Python build scripts and textures
media/                   room build snapshots and demo clips
docs/                    design notes and playlist snapshot
```

## Run it locally

```bash
cd site
node dev/server.mjs        # http://127.0.0.1:7500 (room at /room, studio at /studio.html, admin at /admin)
```

No build or install step is required for the front end (use `npm install` in `site/` if testing `@vercel/blob` integration). Useful query flags:
- `/?desktop=1` skips boot and login
- `/?open=resume` (or `projects`, `about`, `contact`, `music`, `snake`, `typer`, etc.) opens a window directly

## Hosting

Configured for Vercel (`site/vercel.json`) with static assets and serverless functions in `site/api/`. Site data, recruiter links, guestbook entries, and visit logs are stored in Vercel Blob (falling back to `site/data/site.json` and `site/dev/.data/*.json` locally).

Environment variables:
- Required in production: `ADMIN_PASSWORD`, `SESSION_SECRET`, `BLOB_READ_WRITE_TOKEN`
- Optional: `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`

## Rebuilding the room

Requires Blender 5.x (the scene is procedural and needs no `.blend` file):

```bash
cd room
python3 gen3.py
BLENDER=/Applications/Blender.app/Contents/MacOS/Blender
$BLENDER --background --factory-startup --python build_room3.py -- preview my-label
$BLENDER --background --factory-startup --python build_room3.py -- final
$BLENDER --background --factory-startup --python build_room3.py -- path
```

## Room build log

Stage-by-stage renders of the 3D room are archived in [`media/snapshots`](media/snapshots) (with tour clips in [`media/video`](media/video)).

| | | |
|---|---|---|
| ![](media/snapshots/01-blockout.jpg) Blockout | ![](media/snapshots/05-fixes-and-real-materials.jpg) Real materials | ![](media/snapshots/13-moodier-final-look.jpg) Golden hour |
| ![](media/snapshots/25-moody-tuned.jpg) Dusk, lights lowered | ![](media/snapshots/28-web-lamp-switched-off.jpg) Lamp off | ![](media/snapshots/27-web-live-site-exact-fit.jpg) Live site on the glass |

## Credits

- **Original Concept, 3D Room & Desktop Architecture:** Based on [`kayzee-xp`](https://github.com/lefotugrapher/kayzee-xp) by **Kshitiz "Kayzee" Mittal** (originally designed and directed by Kayzee and built with Claude Code; live original at [kayzee-room.vercel.app/room](https://kayzee-room.vercel.app/room)).
- **Customization & Portfolio Content:** **Rohan Yadav** — résumé, AI/ML & software engineering case studies (Ira, MediHub), Portfolio Studio pages, custom wall art projection, photography, graphic design, and videos.
- **Core Tech:** [Three.js](https://threejs.org/) (`r187`), [Draco](https://google.github.io/draco/), Blender (Cycles), and Vercel.
