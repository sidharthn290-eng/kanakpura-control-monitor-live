# Soil Eco / Kanakpura Control Monitor Dashboard

Production-style standalone dashboard for farm monitoring and control.

## Current Scope

- Multi-farm live feed view with Soil Eco branding
- Sensor parameter cards with trend graph popup
- Relay control switchboard
- Zone cards with add/edit drawer
- Schedule cards with add/edit drawer
- Data context with key KPIs, NDVI/BVI map, LiDAR map, and soil report card

## Core Files

- `index.html` - layout and sections
- `styles.css` - UI theme and responsive styles
- `parameters.js` - parameter catalog and metadata
- `app.js` - rendering, interactions, charts, maps, and state

## Run Local

```bash
python -m http.server 8088
```

Open `http://localhost:8088`

## Deployment

- GitHub Pages URL:
  `https://sidharthn290-eng.github.io/kanakpura-control-monitor-dashboard/`
- No login required
