# NeoTacticMap

[Open the map](https://vincentchoi33.github.io/passability-sam-mvp-20260629/) · [Browser implementation](index.html) · [Sample segmentation overlay](sam_outputs/sam3_overlay.jpg)

A browser prototype for exploring how terrain and vehicle assumptions affect estimated routes. It combines map features, elevation and image segmentation in a grid. Each cell shows the reasons behind its estimated cost.

## Explore the map

The interface is in Korean. You can inspect the [sample overlay](sam_outputs/sam3_overlay.jpg) or run the offline checks below without sending any locations. For the interactive version, select a start and destination on the map. Review the terrain layer, inspect a cell and compare the route estimates. Changing rainfall or travel speeds changes the assumptions behind the comparison.

The map uses Leaflet. External map, elevation, segmentation and routing services may be unavailable or require separate configuration. The static site includes a sample segmentation result for one area.

SAM inference and Naver directions start unconfigured in a fresh browser. Use **서버 설정** under SAM3.1 or **서버 저장** under Naver to enter a server you control. An empty address disconnects it. The browser remembers these choices locally and ignores server addresses and Google Maps keys in shared links. Never put keys in URLs. A configured service can receive selected coordinates. The map may also contact third-party tile, elevation and map-data providers. Use only public test locations.

## Run locally

From the repository root, start a local server with Python 3.

```sh
python3 -m http.server 8140 --bind 127.0.0.1
```

Open [the local map](http://127.0.0.1:8140/). No build step is required. Internet access is needed for external map assets.

## Sample data

| File | Contents |
| --- | --- |
| [Segmentation grid](sam_outputs/segmentation_grid.json) | Cell classifications and the geographic extent of the sample |
| [Detections](sam_outputs/sam3_detections.json) | SAM 3.1 detection results |
| [Overlay](sam_outputs/sam3_overlay.jpg) | A visual reference for the sample area |

The sample describes a 5 km square divided into 500 × 500 cells of 10 m each. The file contains 29,344 distinct cell records and 252 detections. An omitted cell does not establish clear terrain. The browser checks whether the sample matches the selected area before applying it.

The grid identifies its source as SAM 3.1 text-prompt segmentation. The files alone do not establish the imagery license, checkpoint version or accuracy.

## Check the sample offline

With Node.js 22 or newer, run the following from the repository root.

```sh
node --test tests/sample.test.cjs
```

Four checks cover server preferences, grid dimensions, duplicate cells and agreement between the two detection lists. They need no package install, map service or model. They do not evaluate route quality.

## Interpreting the results

The prototype can substitute synthetic elevation or surface features when live data is missing. It also uses rules and assumed road widths. A favorable color cannot establish that a particular vehicle will fit or that the ground will support it. Treat the results as an exploratory visualization.

For a standalone layer of potential obstacles and uncertain terrain, see [NeoTerrainMap](https://github.com/VincentChoi33/neoterrain-map).
