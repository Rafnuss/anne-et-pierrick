<script setup>
import carte from "./assets/carte.jpg";

// For hosts that block map tiles. The image covers this box, in Web Mercator metres.
defineProps({ places: { type: Array, required: true } });
const [west, south, east, north] = [771858.4, 5978502.7, 781658.4, 5984902.7];
const R = 6378137;
function position([lon, lat]) {
  const x = (R * lon * Math.PI) / 180;
  const y = R * Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  return {
    left: `${((x - west) / (east - west)) * 100}%`,
    top: `${((north - y) / (north - south)) * 100}%`,
  };
}
</script>

<template>
  <div class="static-map">
    <img
      :src="carte"
      alt="Carte : l’église du Noirmont, les dortoirs des Emibois et la halle du Marché-Concours à Saignelégier."
    />
    <a
      v-for="place in places"
      :key="place.name"
      class="static-pin"
      :style="position(place.coordinates)"
      :href="place.url"
      target="_blank"
      rel="noopener"
      >{{ place.label }}</a
    >
    <small>© swisstopo</small>
  </div>
</template>

<style>
.static-map {
  position: relative;
  border: 1px solid #cfc5ae;
  border-radius: 8px;
  background: #f7f4ec;
  overflow: hidden;
}
.static-map img {
  display: block;
  width: 100%;
  aspect-ratio: 1176 / 768;
  opacity: 0.6;
}
.static-map small {
  position: absolute;
  right: 0;
  bottom: 0;
  padding: 1px 6px;
  color: #393e32;
  background: #fffaf0d9;
  font-size: 13px;
}
.static-pin {
  position: absolute;
  transform: translate(-50%, calc(-100% - 6px));
  padding: 4px 8px;
  border: 1px solid #fffaf1;
  border-radius: 4px;
  background: #953e2c;
  color: #fffaf1;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.static-pin::after {
  content: "";
  position: absolute;
  top: 100%;
  left: calc(50% - 5px);
  border: 5px solid transparent;
  border-top-color: #953e2c;
}
</style>
