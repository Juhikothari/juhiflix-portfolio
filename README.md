# JUHIFLIX — Juhi Kothari's Netflix-Inspired Portfolio

An interactive Netflix-themed portfolio showcasing Juhi Kothari's AI/ML Engineering, Data Engineering, Full-Stack Development, Research Publications, Internships, and Achievements.

## Features

- **Netflix-Style 'J' Intro Animation + Sound**: Animated 3D crimson ribbon **J** with multi-color vertical spectrum streaks and synced `assets/netflix-sound.mp3` audio (with autoplay fallback gate & `↻ Replay Intro` button).
- **Cover Page ("Now Streaming · Select a Channel")**: Cinematic Hero Spotlight with `assets/profile.jpeg`, resume summary, quick metrics, and 4 interactive channel cards opening into dedicated screens:
  1. **01 · About & Skills** — Profile, Education timeline, filterable Technical Stack & Extra Skills.
  2. **02 · Projects** — Filterable AI/ML, Computer Vision, Multi-Agent, and IoT projects with Episode Details modal & GitHub links.
  3. **03 · Internships** — Season-based breakdown of Société Générale Global Solution Centre and Adversity internships.
  4. **04 · Achievements** — Awards (Research Excellence, iCREATE 2025 Best Paper), IEEE Xplore publications, and 6 Infosys Springboard certifications.
- **Contact Screen & Quick Strip**: One-click Email/Phone copy, GitHub & LinkedIn links, downloadable Resume PDF (`assets/Juhi_Kothari_Resume.pdf`), and email composer form.

## Running Locally

Because browsers restrict certain media/fetch features on `file://` URLs, serve the folder over a local HTTP server:

```powershell
cd C:\Users\Juhi\.gemini\antigravity\scratch\juhiflix-portfolio
C:\Users\Juhi\anaconda3\python.exe -m http.server 8080
```

Then open `http://localhost:8080` in your browser.
