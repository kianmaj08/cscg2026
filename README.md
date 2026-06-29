# CSCG 2026 — Write-ups

Statische Website mit meinen Capture-the-Flag Write-ups aus der Cyber Security Challenge Germany 2026.

Kategorien: Misc, Web, Forensics. Vier Challenges, Schritt für Schritt dokumentiert.

## Stack

Reines HTML, CSS und Vanilla-JavaScript. Kein Build-Schritt, keine Dependencies.

```
index.html      Inhalt
styles.css      Terminal/CRT Design
main.js         Copy-Buttons und Scroll-Spy Navigation
public/         Bilder (recovered PNG)
vercel.json     Vercel Config
```

## Lokal anschauen

Einfach `index.html` im Browser öffnen, oder ein kleiner Server:

```bash
python3 -m http.server 8000
# dann http://localhost:8000
```

## Nach GitHub pushen

```bash
git init
git add .
git commit -m "CSCG 2026 write-ups"
git branch -M main
git remote add origin https://github.com/DEIN-USER/cscg-2026.git
git push -u origin main
```

## Auf Vercel deployen

Variante A — über die Website:
1. Auf vercel.com einloggen, "Add New Project"
2. Das GitHub-Repo importieren
3. Framework Preset: "Other" (kein Build nötig)
4. Deploy

Variante B — über die CLI:

```bash
npm i -g vercel
vercel
```

Vercel erkennt die statische Seite automatisch. Jeder Push auf `main` triggert ein neues Deployment.
