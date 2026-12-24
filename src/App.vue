<script setup>
import { defineAsyncComponent, onMounted, onUnmounted, ref } from "vue";
import {
  accommodationUrl,
  couple,
  helpers,
  parkingUrl,
  places,
  wedding,
} from "./content.js";
import accueil from "./assets/illustrations/album/accueil.webp";
import lieux from "./assets/illustrations/album/lieux.webp";
import programme from "./assets/illustrations/album/programme.webp";
import voyage from "./assets/illustrations/album/voyage.webp";
import contact from "./assets/illustrations/album/contact.webp";

const isArtifact = import.meta.env.MODE === "artifact";
const VenueMap = isArtifact
  ? defineAsyncComponent(() => import("./StaticMap.vue"))
  : defineAsyncComponent(() => import("./VenueMap.vue"));
const chapters = [
  {
    id: "accueil",
    nav: "Accueil",
    title: "On se marie !",
    image: accueil,
    alt: "Anne et Pierrick enlacés au bas d’un chemin qui monte vers une petite église.",
  },
  {
    id: "lieux",
    nav: "Lieux",
    title: "Les lieux",
    image: lieux,
    alt: "Anne et Pierrick tiennent une carte du Noirmont à Saignelégier ; Pierrick pointe la direction.",
  },
  {
    id: "programme",
    nav: "Programme",
    title: "Le programme",
    image: programme,
    alt: "Anne et Pierrick dansent dans une salle en bois, sous une guirlande lumineuse.",
  },
  {
    id: "voyage",
    nav: "Venir",
    title: "Venir et dormir",
    image: voyage,
    alt: "Anne et Pierrick boivent un verre au bord du feu.",
  },
  {
    id: "contact",
    nav: "Contact",
    title: "Cadeau et contact",
    image: contact,
    alt: "Anne et Pierrick en habits de mariage, main dans la main sur un chemin.",
  },
];

const selected = ref("accueil");
// The current chapter is the last one that starts above the middle of the screen.
function updateSelected() {
  const current = chapters.findLast(
    ({ id }) =>
      document.getElementById(id).getBoundingClientRect().top <=
      window.innerHeight / 2,
  );
  selected.value = current?.id ?? "accueil";
}
onMounted(() => {
  window.addEventListener("scroll", updateSelected, { passive: true });
  window.addEventListener("resize", updateSelected);
  // Sections do not exist yet when the browser first looks for the hash.
  const hash = location.hash.slice(1);
  const id = hash === "cadeaux" ? "contact" : hash;
  if (chapters.some((chapter) => chapter.id === id))
    document.getElementById(id).scrollIntoView({ behavior: "instant" });
  updateSelected();
});
onUnmounted(() => {
  window.removeEventListener("scroll", updateSelected);
  window.removeEventListener("resize", updateSelected);
});

const tel = (phone) => "tel:" + phone.replaceAll(" ", "");
</script>

<template>
  <header class="masthead">
    <a class="site-name" href="#accueil" aria-label="Anne et Pierrick, accueil"
      >Anne <span>&</span> Pierrick</a
    >
    <nav class="story-nav" aria-label="Rubriques">
      <a
        v-for="chapter in chapters"
        :key="chapter.id"
        :href="'#' + chapter.id"
        :aria-current="chapter.id === selected ? 'true' : undefined"
        >{{ chapter.nav }}</a
      >
    </nav>
  </header>

  <main>
    <section
      v-for="(chapter, index) in chapters"
      :id="chapter.id"
      :key="chapter.id"
      class="chapter"
      :aria-labelledby="chapter.id + '-title'"
    >
      <div class="chapter-text">
        <component
          :is="index === 0 ? 'h1' : 'h2'"
          :id="chapter.id + '-title'"
          class="chapter-title"
          >{{ chapter.title }}</component
        >

        <template v-if="chapter.id === 'accueil'">
          <p class="wedding-date">
            <time :datetime="wedding.dateISO">Le {{ wedding.date }}</time
            ><br />au Noirmont, dans le Jura suisse
          </p>
          <p>On est contents de vous accueillir pour notre mariage !</p>
        </template>

        <template v-else-if="chapter.id === 'lieux'">
          <ul class="places">
            <li v-for="place in places" :key="place.name">
              <h3>{{ place.name }}</h3>
              <p>
                {{ place.description }}
                <a :href="place.url" target="_blank" rel="noopener"
                  >Itinéraire<span class="sr-only">
                    vers {{ place.name }} (Google Maps)</span
                  ></a
                >
              </p>
            </li>
          </ul>
          <div class="map-stage" :class="{ 'is-static': isArtifact }"><VenueMap :places="places" /></div>
        </template>

        <ol v-else-if="chapter.id === 'programme'" class="schedule">
          <li v-for="event in wedding.programme" :key="event.time">
            <span class="schedule-time">{{ event.time }}</span>
            <div>
              <h3>{{ event.title }}</h3>
              <p v-if="event.description">{{ event.description }}</p>
            </div>
          </li>
        </ol>

        <template v-else-if="chapter.id === 'voyage'">
          <h3>En train</h3>
          <p>
            La gare du Noirmont est à quelques minutes à pied de l’église.
            Horaires sur
            <a href="https://www.cff.ch" target="_blank" rel="noopener">cff.ch</a>.
          </p>
          <p>
            Pour le vin d’honneur, des trains partent vers Saignelégier à
            14 h 29 et 15 h 29. Après la soirée, des bus de nuit
            retournent aux Emibois et au Noirmont à 0 h 40, 2 h et
            2 h 45.
          </p>

          <h3>En voiture</h3>
          <p>
            Le Noirmont est à environ 25 minutes de La Chaux-de-Fonds et
            40 minutes de Delémont. Comptez ensuite 10 minutes jusqu’à la
            halle du Marché-Concours.
          </p>
          <p>
            Places de parc autour de l’église ou devant la
            <a :href="parkingUrl" target="_blank" rel="noopener"
              >halle polyvalente</a
            >
            au Noirmont, et tout autour de la halle à Saignelégier.
          </p>

          <h3>Où dormir</h3>
          <p>
            Nous louons une
            <a :href="places[2].url" target="_blank" rel="noopener"
              >colonie de vacances aux Emibois</a
            >, avec des places en dortoir. Le nombre de places est limité : si
            ça vous intéresse, annoncez-vous rapidement. Le numéro de la personne
            responsable sera ajouté ici dès que nous l’aurons.
          </p>
          <p>
            À Saignelégier, le Centre de Loisirs (CL) et l’Hôtel du Soleil sont à
            2 minutes à pied de la salle. Jura Tourisme recense aussi
            <a :href="accommodationUrl" target="_blank" rel="noopener"
              >d’autres logements dans la région</a
            >.
          </p>
        </template>

        <template v-else>
          <h3>Cadeau de mariage</h3>
          <p>
            Nous n’avons pas de liste de mariage, mais quelques sous pour nous
            soutenir nous feront très plaisir.
          </p>
          <h3>Nous écrire</h3>
          <p>
            <a :href="'mailto:' + couple.email">{{ couple.email }}</a
            ><br />{{ couple.address }}
          </p>
          <h3>Pour le jour J</h3>
          <template v-if="helpers.length">
          <p>
            Une question, ou envie de participer à une animation ? Contactez-les !
          </p>
          <ul class="helpers">
            <li v-for="helper in helpers" :key="helper.name">
              <strong>{{ helper.name }}</strong>
              <a :href="tel(helper.phone)">{{ helper.phone }}</a>
              <a :href="'mailto:' + helper.email">{{ helper.email }}</a>
            </li>
          </ul>
          </template>
          <p v-else>
            Une question, ou envie de participer à une animation ? Les
            coordonnées de nos deux personnes de contact seront ajoutées ici
            prochainement.
          </p>
        </template>
      </div>

      <figure class="chapter-drawing">
        <img
          :src="chapter.image"
          :alt="chapter.alt"
          decoding="sync"
        />
      </figure>
    </section>
  </main>
</template>
