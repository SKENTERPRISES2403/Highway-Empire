# Highway Empire

A standalone playable browser demo for a highway-territory capture game set on an India map.

This project is separate from SK Enterprises and is intended to live in its own GitHub repository.

## Run

Open `index.html` directly in a browser. A local server is optional.

```powershell
python -m http.server 5177
```

## Prototype scope

- India outline uses a simplified local copy of DataMeet's `india-composite.geojson`.
- Highway routes are simplified major-corridor game data inspired by National Highway route references, not a full official NHAI GIS import.
- Vehicles are fictional to avoid brand/IP issues.
- The demo includes canvas gameplay, AI rivals, toll income, garage unlocks, touch controls, and keyboard controls.

## Data attribution

- India boundary: DataMeet maps, Country / `india-composite.geojson`, https://github.com/datameet/maps/tree/master/Country
- DataMeet notes that the composite outline includes disputed territories and references the Survey of India boundary alignment.
- Highway route names and major corridor references are based on public National Highway route descriptions and OpenStreetMap-style NH route conventions.

For a production-quality map, replace `data/india-simplified.json` and the route list in `src/game.js` with verified GeoJSON/KML/Shapefile data from an official or licensed source.
