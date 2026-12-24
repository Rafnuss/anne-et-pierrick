<script setup>
import { onMounted, onUnmounted, ref } from "vue";

// `layers` are same-size images stacked from back to front: { src, reveal, delay }.
defineProps({
  layers: { type: Array, required: true },
  alt: { type: String, required: true },
});
const scene = ref(null);
const playing = ref(false);
let observer;

onMounted(() => {
  observer = new IntersectionObserver(
    async (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const images = [...scene.value.querySelectorAll("img")];
      await Promise.allSettled(images.map((image) => image.decode()));
      playing.value = true;
    },
    { threshold: 0.3 },
  );
  observer.observe(scene.value);
});
onUnmounted(() => observer.disconnect());
</script>

<template>
  <div
    ref="scene"
    class="scene"
    :class="{ 'is-playing': playing }"
    role="img"
    :aria-label="alt"
  >
    <img
      v-for="layer in layers"
      :key="layer.src"
      :src="layer.src"
      :class="layer.reveal"
      :style="{ animationDelay: layer.delay + 's' }"
      alt=""
    />
  </div>
</template>

<style>
@property --shown {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 120%;
}
.scene {
  display: grid;
}
.scene img {
  grid-area: 1 / 1;
  display: block;
  width: 100%;
  height: calc(100svh - var(--header) - 48px);
  max-height: 780px;
  object-fit: contain;
  opacity: 0;
}
.scene.is-playing .fade {
  animation: appear 0.9s ease-out both;
}
.scene.is-playing :is(.down, .up) {
  opacity: 1;
  mask-image: linear-gradient(
    var(--direction),
    #000 var(--shown),
    transparent calc(var(--shown) + 18%)
  );
  animation: lay 1.4s cubic-bezier(0.45, 0.05, 0.3, 1) both;
}
.scene .down {
  --direction: to bottom;
}
.scene .up {
  --direction: to top;
}
@keyframes appear {
  from {
    opacity: 0;
    filter: blur(3px);
  }
  to {
    opacity: 1;
    filter: blur(0);
  }
}
@keyframes lay {
  from {
    --shown: -20%;
  }
  to {
    --shown: 120%;
  }
}
@media (max-width: 760px) {
  .scene img {
    height: clamp(230px, 44svh, 400px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .scene img {
    opacity: 1;
    animation: none !important;
    mask-image: none !important;
  }
}
</style>
