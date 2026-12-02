# Archivio

Gallery website for an interior designer. Plain HTML, CSS and JavaScript, built with Vite.

## Run

    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/

## Structure

- `index.html`: page markup (hero, archive, studio, contact, project viewer)
- `src/styles.css`: design tokens (colors, type) at the top, then each section
- `src/data.js`: the projects shown in the gallery
- `src/main.js`: filters and the project viewer
- `public/images/`: put your photos here and reference them as `/images/name.jpg`

## Adding photos

Save photos in `public/images/` with these exact names (.jpg). Any missing file keeps its placeholder.

    hero.jpg              full-screen background behind the ARCHIVIO title
    villa-lorenzi.jpg
    sala-consiglio.jpg
    hotel-benaco.jpg
    casa-dei-tessuti.jpg
    osteria-alta.jpg
    studio-adige.jpg
    palazzo-bra.jpg
    the-meeting-room.jpg

Use landscape photos around 1600 px wide, compressed under 400 KB each.
Rename a project in `src/data.js` and its image filename changes with it.
