# Hunt Mate

A personal hunting app for New Zealand that runs in your phone's browser and can be added to your Home Screen. It was called Hunt book before version 1.3.

- **Log:** your hunts and results, pulled from the diary, with season totals. Quick buttons for a sighting, sign, kill or blank day in the field; anything logged while a diary hunt is on is added to that hunt, with the place and wind filled in.
- **Diary:** a hunting diary with dropdowns for every field. Moon phase, wind, temperature, visibility, weather and season fill in automatically from the place and dates. You can import an existing diary from Notes, copy entries back out as text, and see patterns across your hunts.
- **Map:**
  - NZ Topo50 (with or without grid) and aerial maps from LINZ, switched with the round button on the map.
  - Two-finger rotation, with a compass button that puts north back up.
  - DOC huts, campsites, tracks, hunting areas and conservation land from DOC's open data. Tap them for details.
  - Wind arrows bent by the terrain, deer zones, sun and shade, slope angle and hillshade.
  - Route recording, a measure tool with distances, bearings and climb, and a spot card for any place you tap.
  - Your pins, hunt spots and tracks, and your mates' positions.
  - Offline areas that keep all of this on your phone.
- **Stalk planner:** wind (fill it in from the forecast), thermals through the day, and first and last light.
- **Species:** the seven NZ deer species, with rut timing and DOC's access rules, plus red deer field notes.

## Setting it up

1. Turn on GitHub Pages for this repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, / (root) → Save**. After a minute or two the app is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
2. Open that address in Safari on your iPhone, then tap **Share → Add to Home Screen**.
3. In the app, open **Settings** (the gear) and paste a LINZ key. Get one at [basemaps.linz.govt.nz](https://basemaps.linz.govt.nz): open the menu and copy an API link, which contains your key after `api=`. Standard keys last 90 days; you can ask LINZ for a developer key that doesn't expire by emailing basemaps@linz.govt.nz.
4. On the Map tab, tap the GPS button and allow location (and motion, for the compass) when asked.

## Updating

Upload the changed files to the repository (**Add file → Upload files**), then open the app with reception. Version 1.3 adds `leaflet-rotate.js` and `LEAFLET-ROTATE-LICENSE.txt`, and changes `index.html`, `sw.js`, `manifest.webmanifest`, `README.md` and the three icon files.

An app already on your Home Screen keeps its old name and icon. To get the new ones, first export a backup (**Settings → Export backup**). Then remove the app, add it to the Home Screen again, and import the backup. Removing the app can delete what it has saved on the phone. The LINZ key isn't in the backup, so paste it in again.

## Mates

- Open **Map → Mates**. One person taps **Start a group** and sends the code to the others, who tap **Join with a code**.
- Everyone who shares can see the others on the map, with how long ago each position was sent.
- Positions are encrypted on the phone with a key made from the group code. They then go through [ntfy.sh](https://ntfy.sh), a free public relay, so the relay only sees scrambled text.
- Sharing needs mobile data on both phones and works while Hunt Mate is open.
- With no data, **Text my position** writes a text with your NZTM grid reference and latitude and longitude. A mate can paste it into **Add a position from a text** to put you on their map.

## Good to know

- Your log, diary, pins, photos and tracks are stored only on your phone. Use **Settings → Export backup** now and then.
- Weather fills in whenever you open the app with reception; web apps can't fetch in the background. Open it before you leave so the forecast for your hunt is saved.
- Save the areas you hunt under **Offline maps** before you go. The DOC layers and terrain data are saved with them. Areas you've only browsed are kept too, but older map tiles are cleared to save space.
- Route recording works while Hunt Mate is open on screen. iPhones stop web apps using GPS when the screen locks, so a gap is joined with a straight line. **Keep screen on** on the recording card helps, at the cost of battery, where the phone allows it.
- The compass is corrected for New Zealand's magnetic declination using an approximation, so treat it and the magnetic bearings as a guide. The walking direction from GPS doesn't depend on it.
- Wind arrows, thermals, scent and deer-zone guidance are rules of thumb, and the weather is model data rather than station readings. DOC boundaries are approximate; always check your permit conditions.

## Credits

- Topo and aerial maps, elevation and Topo50 map data © Toitū Te Whenua Land Information New Zealand (LINZ), CC BY 4.0.
- Hunting areas, huts, campsites, tracks and public conservation land © Department of Conservation, CC BY 4.0, from DOC's open data services.
- Weather data by [Open-Meteo.com](https://open-meteo.com), CC BY 4.0 (free for non-commercial use).
- Sun and moon calculations adapted from [SunCalc](https://github.com/mourner/suncalc) © Vladimir Agafonkin (BSD 2-Clause licence), with extra moon terms from Jean Meeus's *Astronomical Algorithms*.
- Species facts from DOC's deer hunting pages, checked December 2026. Red deer field notes are summarised in our own words from Paul Rattray's *Secrets of the Reds: A Complete Guide to Hunting Red Deer* (3rd edition, 2022).
- Maps drawn with [Leaflet](https://leafletjs.com) 1.9.4 (BSD 2-Clause licence, see `LEAFLET-LICENSE.txt`).
- Map rotation by [leaflet-rotate](https://github.com/Raruto/leaflet-rotate) 0.6.2 by Raruto and contributors, GNU GPL v3 (see `LEAFLET-ROTATE-LICENSE.txt`). Hunt Mate's copy is changed so a two-finger twist must pass 12° before the map turns; the change is marked in the file.
- Mates' positions are relayed by [ntfy.sh](https://ntfy.sh).
