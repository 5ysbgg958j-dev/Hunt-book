# Hunt book

A personal hunting app for New Zealand that runs in your phone's browser and can be added to your Home Screen.

- **Log:** sightings, sign, blank days and kills earn points and ranks, with season stats and photos.
- **Map:** NZ Topo50 (with or without grid) and aerial maps from LINZ, DOC hunting permit areas, conservation land, tracks and huts you can switch on and off, your pins and log entries, a GPS position with walking direction and track, a scent cone, and offline saving for areas without reception.
- **Stalk planner:** wind, thermals through the day, and first and last light.
- **Species:** the seven NZ deer species, with rut timing and DOC's access rules.

## Setting it up

1. Turn on GitHub Pages for this repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, / (root) → Save**. After a minute or two the app is live at `https://YOUR-USERNAME.github.io/hunt-book/`.
2. Open that address in Safari on your iPhone, tap **Share → Add to Home Screen**.
3. In the app, open **Settings** (the gear) and paste a LINZ key. Get one at [basemaps.linz.govt.nz](https://basemaps.linz.govt.nz): open the menu and copy an API link, which contains your key after `api=`. Standard keys last 90 days; you can ask LINZ for a developer key that doesn't expire by emailing basemaps@linz.govt.nz.
4. On the Map tab, tap the GPS button and allow location (and motion, for the compass) when asked.

## Good to know

- Your log, pins, photos and track are stored only on your phone. Use **Settings → Export backup** now and then.
- GPS tracking pauses when the screen locks or you switch apps; that's a limit of web apps on iPhone.
- The compass is corrected for New Zealand's magnetic declination using an approximation, so treat it as a guide. The walking direction from GPS doesn't depend on it.
- Wind, thermal and scent guidance are rules of thumb, not a forecast. DOC boundaries are approximate; always check your permit conditions.

## Credits

- Topo and aerial maps © Toitū Te Whenua Land Information New Zealand (LINZ), CC BY 4.0.
- Hunting permit areas, huts, tracks and public conservation land © Department of Conservation, CC BY 4.0.
- Species facts from DOC's deer hunting pages, checked December 2026.
- Maps drawn with [Leaflet](https://leafletjs.com) 1.9.4 (BSD 2-Clause licence, see `LEAFLET-LICENSE.txt`).
