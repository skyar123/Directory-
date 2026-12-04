import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { buildFeeds } from "./scripts/ics.mjs";
import { buildMap } from "./scripts/map.mjs";

/* every build also writes the events as calendar feeds Google can subscribe
   to (dist/calendar/*.ics), so a new event reaches subscribers on its own */
const calendarFeeds = () => ({
  name: "calendar-feeds",
  apply: "build",
  closeBundle() {
    const n = buildFeeds(fileURLToPath(new URL("./dist/calendar", import.meta.url)));
    console.log(`calendar feeds: ${n.all} events, ${n.team} team picks`);
  },
});

/* and every listing with a street address as a Google My Maps import
   (dist/map/wnc-resources.kml and .csv) */
const mapFiles = () => ({
  name: "map-files",
  apply: "build",
  closeBundle() {
    const n = buildMap(fileURLToPath(new URL("./dist/map", import.meta.url)));
    console.log(`map: ${n.places} places`);
  },
});

export default defineConfig({
  plugins: [react(), calendarFeeds(), mapFiles()],
  // relative base so the built site works from a subpath (GitHub Pages) or a
  // plain file server without reconfiguring
  base: "./",
  build: { outDir: "dist" },
});
