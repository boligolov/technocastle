---
title: "BlockCharts"
description: "A chart library built from blocks: scales, bars, axes and tooltips are separate tiny pieces, and a page loads only the ones its charts need."
tags: ["Open Source", "JavaScript", "TypeScript", "Visualization", "AI Agents"]
lang: en
date: 2026-11-27
projectSlug: "blockcharts"
status: active
url: "https://blockcharts.online"
---

BlockCharts is a JavaScript chart library cut into blocks. A scale, a bar, a line, an axis, a legend, a tooltip — each one is a separate small block of 0.4 to 12 KB. Any chart is put together from these blocks like a set of bricks: pick the scales, add bars or lines, axes and tooltips, and the chart is ready.

That is the main idea. A chart library is usually one big bundle that every page downloads whole, even if it shows a single bar chart. BlockCharts works the other way round: a page carries a small core and exactly the blocks its charts use — nothing more. No extra kilobytes of JavaScript "just in case". The library has no dependencies, and a finished report makes no network requests.

A chart is described by a JSON spec, with no code, and the spec shows plainly which blocks it is built from:

<pre>
{
  "data": "sales",
  "scales": {
    "x": { "type": "band" },
    "y": { "type": "linear", "zero": true }
  },
  "guides": [
    { "type": "grid", "scale": "y" },
    { "type": "axis", "scale": "x" },
    { "type": "axis", "scale": "y" }
  ],
  "marks": [{ "type": "rect", "x": "region", "y": "total" }],
  "interaction": [{ "type": "tooltip" }]
}
</pre>

It is fast enough, too: a dashboard of 20 charts takes it 46.5 ms to draw, against 75.6 ms for Chart.js and 92.2 ms for ECharts. Only uPlot, made for time series on canvas, is faster, and Observable Plot is on a par. Details are on the [benchmarks](https://blockcharts.online/benchmarks/) page.

It draws bars (stacked, grouped, 100%), lines and areas, scatter and bubble charts, hexbins and density contours, pie and donut charts, heatmaps and calendars, histograms, box plots and violins, waterfalls, funnels, treemaps, Sankey and Marimekko diagrams, candlesticks, and KPI tiles with sparklines. Interactions include tooltips, a crosshair, zoom and brush, legend filters and animation. Charts render to SVG or canvas.

Install it with `npm install blockcharts`. There are ready components for React, Vue, Svelte and Angular, plain JavaScript works too, and TypeScript types are included. There is also a skill for Claude that turns a CSV file or a table into a dashboard in a single HTML file, which opens straight from disk and works offline.

The project is in alpha, under the MIT license.

[Website and docs](https://blockcharts.online) · [Example gallery](https://blockcharts.online/examples/) · [Source code on GitHub](https://github.com/boligolov/blockcharts)
