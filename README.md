# NeoTacticMap

[Open the map](https://vincentchoi33.github.io/passability-sam-mvp-20260629/) · [Browser implementation](index.html) · [Sample segmentation overlay](sam_outputs/sam3_overlay.jpg)

A browser prototype for exploring how terrain and vehicle assumptions affect estimated routes. It combines map features, elevation and image segmentation in a grid. Each cell shows the reasons behind its estimated cost.

## Explore the map

The interface is in Korean. Select a start and destination on the map. Review the terrain layer, inspect a cell and compare the route estimates. Changing rainfall or travel speeds changes the assumptions behind the comparison.

The map uses Leaflet. External map, elevation, segmentation and routing services may be unavailable or require separate configuration. The static site includes a sample segmentation result for one area.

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

The sample covers a 5 km square with a 500 × 500 grid of 10 m cells. The browser checks whether the sample matches the selected area before applying it.

## Interpreting the results

The prototype can substitute synthetic elevation or surface features when live data is missing. It also uses rules and assumed road widths. A favorable color cannot establish that a particular vehicle will fit or that the ground will support it. Treat the results as an exploratory visualization.

For a standalone layer of potential obstacles and uncertain terrain, see [NeoTerrainMap](https://github.com/VincentChoi33/neoterrain-map).
