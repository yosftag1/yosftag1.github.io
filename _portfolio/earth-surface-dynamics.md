---
title: "Earth Surface Dynamics"
excerpt: "Full-stack geospatial monitoring web app powered by Google Earth Engine, FastAPI, and React/Leaflet to track wildfires, urban growth, deforestation, and land-use change."
collection: portfolio
order: 2
header:
  teaser: "projects/earth-surface-dynamics/canada-fires-2023.png"
---

[**Live Demo**](https://earth-surface-dynamics.onrender.com) · [**GitHub Repository**](https://github.com/yosftag1/Earth-Surface-Dynamics)

## Project Overview

**Earth Surface Dynamics** is an interactive web application for monitoring and visualizing long-term landscape transformations from satellite imagery. Built to make large-scale environmental and human-driven change easy to explore and share, the platform combines **Google Earth Engine** datasets with interactive map layers, change/diff maps, and multi-decade time-lapse animations.

![Dubai Coast Urban Expansion Time-Lapse](/images/projects/earth-surface-dynamics/dubai-expansion-timelapse.gif)
*RGB satellite time-lapse tracking artificial coastal and urban expansion in Dubai (2000–2016).*

## Showcase

![Canada 2023 Wildfires](/images/projects/earth-surface-dynamics/canada-fires-2023.png)
*Wildfire monitoring using thermal FIRMS hotspot data across Canada (2023).*

![Shanghai Urban Change Map](/images/projects/earth-surface-dynamics/shanghai-change-map.png)
*Urban and land-use transformation around Shanghai (1995–2024).*

<div style="display: flex; gap: 16px; align-items: flex-start; flex-wrap: wrap;">
  <div style="flex: 1 1 300px;">
    <img src="/images/projects/earth-surface-dynamics/pearl-river-change-map.png" alt="Pearl River Delta Change Map">
  </div>
  <div style="flex: 1 1 300px;">
    <img src="/images/projects/earth-surface-dynamics/rondonia-diff-map.png" alt="Rondonia Deforestation Diff Map">
  </div>
</div>
<p style="text-align: center; font-style: italic; font-size: 0.85em;">Left: Pearl River Delta land-cover transition map (1990–2024). Right: Rondônia fishbone deforestation diff map (1985–2024).</p>

## Satellite Datasets Integrated

| Dataset / Sensor | Application |
|------------------|-------------|
| **Google Dynamic World V1** | Near-real-time land-use / land-cover classification |
| **Landsat & Sentinel-2 SR Harmonized** | Multi-decade optical RGB, NDVI, and urban growth tracking |
| **Sentinel-1 (SAR)** | All-weather radar monitoring (e.g., river mining scars) |
| **MODIS MCD12Q1** | Global land-cover change analysis |
| **VIIRS Nighttime Lights** | Human activity and infrastructure expansion |
| **FIRMS** | Active thermal wildfire hotspots and intensity |
| **JRC Global Surface Water** | Surface water extent and hydrological shifts |

## System Architecture

- **Frontend (`frontend/`)**: React 18, Leaflet, Recharts, and Axios for interactive map exploration, timeline scrubbing, and change statistics.
- **Backend (`backend/`)**: FastAPI service powered by `earthengine-api` exposing endpoints for land-cover layout prediction, layout-change computation, satellite time-series extraction, and time-lapse GIF generation.
- **Testing & Deployment**: Includes `pytest` validation suites for Landsat data and change detection, deployed on Render with environment-based GEE service account credentials.

## Links

- **Live Web App:** [earth-surface-dynamics.onrender.com](https://earth-surface-dynamics.onrender.com)
- **Source Code:** [github.com/yosftag1/Earth-Surface-Dynamics](https://github.com/yosftag1/Earth-Surface-Dynamics)
