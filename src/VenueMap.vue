<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import {
  LngLatBounds,
  Map,
  Marker,
  NavigationControl,
  Popup,
  setWorkerUrl,
} from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";

setWorkerUrl(workerUrl);

const props = defineProps({ places: { type: Array, required: true } });
const container = ref(null);
const unavailable = ref(false);
let map;

onMounted(() => {
  try {
    const bounds = props.places.reduce(
      (bounds, place) => bounds.extend(place.coordinates),
      new LngLatBounds(),
    );
    const fitOptions = {
      padding: { top: 56, bottom: 40, left: 82, right: 82 },
      duration: 0,
    };
    map = new Map({
      container: container.value,
      bounds,
      fitBoundsOptions: fitOptions,
      maxZoom: 20,
      style:
        "https://vectortiles.geo.admin.ch/styles/ch.swisstopo.lightbasemap.vt/style.json",
      // The page itself scrolls: one finger or a plain wheel must not catch on the map.
      cooperativeGestures: true,
      locale: {
        "NavigationControl.ZoomIn": "Zoom avant",
        "NavigationControl.ZoomOut": "Zoom arrière",
        "AttributionControl.ToggleAttribution": "Sources de la carte",
        "CooperativeGesturesHandler.WindowsHelpText":
          "Ctrl + molette pour zoomer sur la carte",
        "CooperativeGesturesHandler.MacHelpText":
          "⌘ + défilement pour zoomer sur la carte",
        "CooperativeGesturesHandler.MobileHelpText":
          "Utilisez deux doigts pour déplacer la carte",
      },
      dragRotate: false,
      touchPitch: false,
      attributionControl: { compact: true },
    });
    // Fit all pins until the visitor chooses a different view.
    let userMovedMap = false;
    map.on("movestart", (event) => {
      if (event.originalEvent) userMovedMap = true;
    });
    map.on("resize", () => {
      if (!userMovedMap) map.fitBounds(bounds, fitOptions);
    });
    map.touchZoomRotate.disableRotation();
    map.addControl(new NavigationControl({ showCompass: false }), "top-left");
    map
      .getCanvas()
      .setAttribute(
        "aria-label",
        "Carte interactive du Noirmont et de Saignelégier",
      );
    for (const place of props.places) {
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "venue-pin";
      pin.textContent = place.label;
      const popup = new Popup({ offset: 30, focusAfterOpen: false }).setText(
        place.description,
      );
      new Marker({ element: pin, anchor: "bottom" })
        .setLngLat(place.coordinates)
        .setPopup(popup)
        .addTo(map);
    }
    let loaded = false;
    map.once("load", () => {
      loaded = true;
      unavailable.value = false;
    });
    map.on("error", () => {
      if (!loaded) unavailable.value = true;
    });
  } catch {
    unavailable.value = true;
  }
});

onUnmounted(() => map?.remove());
</script>

<template>
  <div class="venue-map">
    <div class="venue-map-frame">
      <div ref="container" class="venue-map-canvas"></div>
      <p v-if="unavailable" class="venue-map-status" role="status">
        La carte est indisponible pour le moment.
      </p>
    </div>
  </div>
</template>

<style>
.venue-map {
  height: 100%;
}
.venue-map-frame {
  position: relative;
  height: 100%;
  background: #eee7d7;
  border: 1px solid #cfc5ae;
  border-radius: 8px 6px 10px 5px;
  overflow: hidden;
}
.venue-map-canvas {
  height: 100%;
}
.venue-map-status {
  position: absolute;
  left: 8px;
  bottom: 8px;
  max-width: calc(100% - 16px);
  margin: 0;
  padding: 4px 8px;
  border-radius: 4px;
  color: #393e32;
  background: #fffaf0;
  pointer-events: none;
  text-align: center;
  font-size: 13px;
}
.venue-pin {
  padding: 5px 8px;
  cursor: pointer;
  background: #953e2c;
  color: #fffaf1;
  border: 1px solid #fffaf1;
  border-radius: 4px;
  font:
    600 12px/1.5 "DM Sans",
    sans-serif;
  box-shadow: 0 1px 4px #302c2650;
}
.venue-pin::after {
  content: "";
  position: absolute;
  inset: 100% auto auto calc(50% - 4px);
  border: 4px solid transparent;
  border-top-color: #953e2c;
}
.venue-map :is(.maplibregl-popup-content, .maplibregl-ctrl-attrib) {
  color: #393e32;
}
.venue-map .maplibregl-ctrl-group {
  background: #fffaf0;
}
</style>
