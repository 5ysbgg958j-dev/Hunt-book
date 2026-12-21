# Hunt Mate

A personal hunting app for New Zealand that runs in your phone's browser and can be added to your Home Screen. It was called Hunt book before version 1.3.

- **Log:** your hunts and results, pulled from the diary, with season totals. Quick buttons for a sighting, sign, kill or blank day in the field; anything logged while a diary hunt is on is added to that hunt, with the place and wind filled in.
- **Diary:** a hunting diary with dropdowns for every field. Moon phase, wind, temperature, visibility, weather and season fill in automatically from the place and dates. You can import an existing diary from Notes, copy entries back out as text, and see patterns across your hunts.
- **Map:**
  - NZ Topo50 (with or without grid) and aerial maps from LINZ, switched with the round button on the map.
  - Two-finger rotation, with a compass button that puts north back up.
  - Quick buttons down the left side to switch hunting areas, tracks and huts, streams and water, wind, deer zones, sun and shade, and the grid on and off.
  - A blue NZTM grid like NZ Topo's, labelled and spaced to suit the zoom (100 m to 100 km), on any base map. A crosshair in the middle shows its grid coordinates and height.
  - A satellite button for GPS: tap it to turn GPS on or off. Grey is off, flashing amber is searching, green is a good fix (within 20 m), amber is fair (20 to 50 m) and red is weak or blocked. The number under it is the accuracy in metres.
  - DOC huts, campsites, tracks, hunting areas (shaded by permit status) and conservation land from DOC's open data. A key at the top shows how many hunting areas are in view; tap it for the list.
  - Tap a DOC track or one of your tracks for its elevation and distance profile, with your GPS position on the slope.
  - Streams and water: perennial streams, intermittent streams, and lakes, tarns, ponds, swamps, springs and waterfalls, each as a layer you can switch on and off.
  - Wind arrows bent by the terrain, deer zones, sun and shade, slope angle and hillshade.
  - Route recording that keeps the screen on, with a black **Pocket** screen for your pocket and dashed lines where the track has gaps.
  - A measure tool with distances, bearings, climb and a profile, and a spot card for any place you tap, showing the slope, which way it faces, and the wind and sun at the time you pick.
  - Every card and window has a × in the corner to close it.
  - Your pins, hunt spots and tracks, and your mates' positions.
  - Offline areas that keep all of this on your phone.
- **Stalk planner:** wind (fill it in from the forecast), thermals through the day, and first and last light.
- **Species:** the seven NZ deer species, with rut timing and DOC's access rules, plus red deer field notes.
- **Calls:** what each NZ deer species sounds like, including stag, hind, fawn and distress calls, with recordings you add yourself to play back in the field.

## Setting it up

1. Turn on GitHub Pages for this repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main, / (root) → Save**. After a minute or two the app is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
2. Open that address in Safari on your iPhone, then tap **Share → Add to Home Screen**.
3. In the app, open **Settings** (the gear) and paste a LINZ key. Get one at [basemaps.linz.govt.nz](https://basemaps.linz.govt.nz): open the menu and copy an API link, which contains your key after `api=`. Standard keys last 90 days; you can ask LINZ for a developer key that doesn't expire by emailing basemaps@linz.govt.nz.
4. On the Map tab, tap the GPS button and allow location (and motion, for the compass) when asked.

## Updating

Upload the changed files to the repository (**Add file → Upload files**), then open the app with reception. Versions 1.4 and 1.5 change `index.html`, `sw.js` and `README.md`. (Version 1.3 added `leaflet-rotate.js` and `LEAFLET-ROTATE-LICENSE.txt` and changed the icons, so upload those too if you skipped 1.3.)

An app already on your Home Screen keeps its old name and icon. To get the new ones, first export a backup (**Settings → Export backup**). Then remove the app, add it to the Home Screen again, and import the backup. Removing the app can delete what it has saved on the phone. The LINZ key isn't in the backup, so paste it in again.

## Mates

- Open **Map → Mates**. One person taps **Start a group** and sends the code to the others, who tap **Join with a code**.
- Everyone who shares can see the others on the map, with how long ago each position was sent.
- Positions are encrypted on the phone with a key made from the group code. They then go through [ntfy.sh](https://ntfy.sh), a free public relay, so the relay only sees scrambled text.
- Sharing needs mobile data on both phones and works while Hunt Mate is open.
- With no data, **Text my position** writes a text with your NZTM grid reference and latitude and longitude. A mate can paste it into **Add a position from a text** to put you on their map.

## Streams: perennial or intermittent?

LINZ's Topo50 data shows where streams are, but New Zealand's national map data doesn't record whether a stream flows all year. Hunt Mate estimates it:

- For each point along a stream, the phone works out the stream's **catchment** (the area of land that drains to that point) from the LINZ elevation model, using the Priority-Flood method.
- Streams with a catchment under the size you choose (10, 25, 50 or 100 ha; 25 ha to start with) are drawn dashed as **intermittent**, because small headwater streams are the ones most likely to dry up in a dry summer. Bigger ones are drawn solid as **perennial**, thicker as the catchment grows.
- It's an estimate, not a survey. Rainfall, rock type, springs, swamps and the season all change whether a stream runs. Use your own knowledge of the area and carry water.
- Sorting starts at zoom 12 (scale bar about 1 km). Zoomed out further, all streams are drawn in one style. Tap a stream to see its estimated catchment.

## Calls

The Calls tab describes each call and what it tells you. Hunt Mate doesn't come with recordings: most deer recordings online are copyrighted, so you add your own.

- **Add file** takes an audio file from your phone (MP3, M4A or WAV work best on iPhone).
- **Record** records with the phone's microphone, for up to 2 minutes.
- **Find recordings online** searches [Freesound](https://freesound.org), where many recordings are free to download with an account. Each one has its own licence, so check it before you share a recording with anyone.
- Recordings are kept on your phone and play without reception. They aren't in the backup file.
- Calling can bring in other hunters as well as deer. Wear blaze orange, keep cover behind you, and identify every target beyond doubt. Check your permit conditions before using a phone or electronic caller.

## Good to know

- Your log, diary, pins, photos and tracks are stored only on your phone. Use **Settings → Export backup** now and then.
- Weather fills in whenever you open the app with reception; web apps can't fetch in the background. Open it before you leave so the forecast for your hunt is saved.
- Save the areas you hunt under **Offline maps** before you go. The DOC layers, streams and terrain data are saved with them, so stream sorting and track profiles work offline too. Areas you've only browsed are kept too, but older map tiles are cleared to save space.
- Web apps can't use GPS while the phone is locked, because iPhones pause them. So while you record, Hunt Mate keeps the screen on (**Keep screen on** on the recording card, on by default). On an iPhone this needs iOS 18.4 or later when Hunt Mate is opened from the Home Screen; if your screen still locks, set Auto-Lock to Never while you hunt. Tap **Pocket** before the phone goes in your pocket: the black screen stops bumps pressing buttons and, on phones with OLED screens, uses far less battery than the map. Slide to unlock.
- If the phone is locked anyway, you switch apps, Hunt Mate is closed, you pause, or GPS drops out for a while, the stretch it missed shows as a dashed line. Recording picks up again as soon as you're back; after Hunt Mate has been closed, tap **Resume**. Dashed gaps are kept in saved tracks and in GPX files (as separate track segments).
- For an unbroken track with the phone locked away, record in a native app that tracks in the background and import the GPX file under **Saved → Bring pins and tracks across**.
- Browsers don't say how many satellites the phone can see, so the satellite button's colour comes from the accuracy the phone reports.
- The compass is corrected for New Zealand's magnetic declination using an approximation, so treat it and the magnetic bearings as a guide. The walking direction from GPS doesn't depend on it.
- Wind arrows, thermals, scent and deer-zone guidance are rules of thumb, and the weather is model data rather than station readings. DOC boundaries are approximate; always check your permit conditions.
- Track profiles use the LINZ elevation model, so short climbs and drops can be smoothed out. The walking time uses Naismith's rule (5 km/h plus an hour for every 600 m of climb); bush tracks are often slower.

## Credits

- Topo and aerial maps, elevation and Topo50 map data © Toitū Te Whenua Land Information New Zealand (LINZ), CC BY 4.0.
- Hunting areas, huts, campsites, tracks and public conservation land © Department of Conservation, CC BY 4.0, from DOC's open data services.
- Weather data by [Open-Meteo.com](https://open-meteo.com), CC BY 4.0 (free for non-commercial use).
- Sun and moon calculations adapted from [SunCalc](https://github.com/mourner/suncalc) © Vladimir Agafonkin (BSD 2-Clause licence), with extra moon terms from Jean Meeus's *Astronomical Algorithms*.
- Species facts from DOC's deer hunting pages, checked December 2026. Red deer field notes are summarised in our own words from Paul Rattray's *Secrets of the Reds: A Complete Guide to Hunting Red Deer* (3rd edition, 2022).
- Maps drawn with [Leaflet](https://leafletjs.com) 1.9.4 (BSD 2-Clause licence, see `LEAFLET-LICENSE.txt`).
- Map rotation by [leaflet-rotate](https://github.com/Raruto/leaflet-rotate) 0.6.2 by Raruto and contributors, GNU GPL v3 (see `LEAFLET-ROTATE-LICENSE.txt`). Hunt Mate's copy is changed so a two-finger twist must pass 12° before the map turns; the change is marked in the file.
- Mates' positions are relayed by [ntfy.sh](https://ntfy.sh).
- Stream catchments are worked out with the Priority-Flood method described by Barnes, Lehman and Mulla (2014), *Computers & Geosciences* 62: 117–127.
