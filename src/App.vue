<script setup>
import { defineAsyncComponent, onMounted, onUnmounted, ref } from "vue";
import {
  accommodationUrl,
  clUrl,
  couple,
  helpers,
  parkingUrl,
  places,
  soleilUrl,
  wedding,
} from "./content.js";
import SceneDrawing from "./SceneDrawing.vue";
import { scenes } from "./scenes.js";

const isArtifact = import.meta.env.MODE === "artifact";
const VenueMap = isArtifact
  ? defineAsyncComponent(() => import("./StaticMap.vue"))
  : defineAsyncComponent(() => import("./VenueMap.vue"));
const chapters = [
  {
    id: "accueil",
    nav: "Accueil",
    title: "On se marie !",
    layers: scenes.accueil,
    alt: "Anne et Pierrick enlacés au bas d’un chemin qui monte vers une petite église.",
  },
  {
    id: "lieux",
    nav: "Lieux",
    title: "Les lieux",
    layers: scenes.lieux,
    alt: "Anne et Pierrick tiennent une carte du Noirmont à Saignelégier ; Pierrick pointe la direction.",
  },
  {
    id: "programme",
    nav: "Programme",
    title: "Le programme",
    layers: scenes.programme,
    alt: "Anne et Pierrick dansent dans une salle en bois, sous une guirlande lumineuse.",
  },
  {
    id: "voyage",
    nav: "Venir",
    title: "Venir et dormir",
    layers: scenes.voyage,
    alt: "Anne et Pierrick boivent un verre au bord du feu.",
  },
  {
    id: "contact",
    nav: "Contact",
    title: "Cadeau et contact",
    layers: scenes.contact,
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
          <p>
            Nous nous réjouissons de vous retrouver et de partager cette belle
            journée avec vous !
          </p>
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
            La gare du Noirmont est à quelques minutes à pied de l’église. Vous
            trouverez tous les horaires sur
            <a href="https://www.cff.ch" target="_blank" rel="noopener">cff.ch</a>.
          </p>
          <p>
            Pour rejoindre le vin d’honneur, prenez le train de 14 h 29 ou de
            15 h 29 jusqu’à Saignelégier. Et pour rentrer après la fête, des bus
            de nuit vous ramènent aux Emibois et au Noirmont à 0 h 40, 2 h et
            2 h 45.
          </p>

          <h3>En voiture</h3>
          <p>
            Le Noirmont se trouve à environ 25 minutes de La Chaux-de-Fonds et à
            40 minutes de Delémont. De l’église, il faut ensuite 10 minutes pour
            rejoindre la halle du Marché-Concours.
          </p>
          <p>
            Au Noirmont, vous pouvez vous garer autour de l’église ou devant la
            <a :href="parkingUrl" target="_blank" rel="noopener"
              >halle polyvalente</a
            >. À Saignelégier, il y a de la place tout autour de la halle.
          </p>

          <h3>Où dormir</h3>
          <p>
            Envie de prolonger la fête tous ensemble ? Nous louons une
            <a :href="places[2].url" target="_blank" rel="noopener"
              >colonie de vacances aux Emibois</a
            >, avec des lits en dortoir. Les places sont limitées : si cela vous
            tente, faites-nous signe rapidement ! Nous ajouterons bientôt ici le
            numéro de la personne qui s’en occupe.
          </p>
          <p>
            Vous préférez l’hôtel ? À Saignelégier, le
            <a :href="clUrl" target="_blank" rel="noopener"
              >Centre de Loisirs (CL)</a
            >
            et l’<a :href="soleilUrl" target="_blank" rel="noopener"
              >Hôtel du Soleil</a
            >
            sont à 2 minutes à pied de la salle. Jura Tourisme propose aussi
            <a :href="accommodationUrl" target="_blank" rel="noopener"
              >d’autres logements dans la région</a
            >.
          </p>
        </template>

        <template v-else>
          <h3>Cadeau de mariage</h3>
          <p>
            Votre présence est déjà un beau cadeau ! Nous n’avons pas de liste
            de mariage, mais si vous souhaitez nous offrir quelque chose, un
            petit coup de pouce financier nous fera très plaisir.
          </p>
          <h3>Nous écrire</h3>
          <p>
            <a :href="'mailto:' + couple.email">{{ couple.email }}</a
            ><br />{{ couple.address }}
          </p>
          <h3>Pour le jour J</h3>
          <template v-if="helpers.length">
          <p>
            Une question, ou l’envie de préparer une animation ? Ces personnes
            se feront un plaisir de vous répondre.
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
            Une question, ou l’envie de préparer une animation ? Nous ajouterons
            bientôt ici les coordonnées de nos deux personnes de contact.
          </p>
        </template>
      </div>

      <figure class="chapter-drawing">
        <SceneDrawing :layers="chapter.layers" :alt="chapter.alt" />
      </figure>
    </section>
  </main>
</template>
