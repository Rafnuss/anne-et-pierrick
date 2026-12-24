const files = import.meta.glob("./assets/illustrations/scenes/*.webp", {
  eager: true,
  import: "default",
});
const layer = (name, reveal, delay) => ({
  src: files[`./assets/illustrations/scenes/${name}.webp`],
  reveal,
  delay,
});

// The scenery is laid down first, then Anne and Pierrick appear.
export const scenes = {
  accueil: [
    layer("accueil-ciel", "fade", 0),
    layer("accueil-decor", "down", 0.9),
    layer("accueil-sapins", "fade", 0.6),
    layer("accueil-eglise", "fade", 0.3),
    layer("accueil-couple", "fade", 1.8),
  ],
  lieux: [layer("lieux-decor", "fade", 0), layer("lieux-couple", "fade", 0.6)],
  programme: [
    layer("programme-decor", "down", 0),
    layer("programme-couple", "fade", 1),
  ],
  voyage: [
    layer("voyage-decor", "fade", 0),
    layer("voyage-feu", "up", 1.4),
    layer("voyage-couple", "fade", 0.6),
  ],
  contact: [
    layer("contact-decor", "down", 0),
    layer("contact-couple", "fade", 1),
  ],
};
