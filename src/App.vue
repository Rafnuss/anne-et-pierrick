<script setup>
import { defineAsyncComponent, onMounted, onUnmounted, ref } from "vue";
import {
  accommodationUrl,
  clUrl,
  couple,
  dormContact,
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
    id: "programme",
    nav: "Programme",
    title: "Le programme",
    layers: scenes.programme,
    alt: "Anne et Pierrick dansent dans une salle en bois, sous une guirlande lumineuse.",
  },
  {
    id: "lieux",
    nav: "Lieux",
    title: "Les lieux",
    layers: scenes.lieux,
    alt: "Anne et Pierrick tiennent une carte du Noirmont à Saignelégier ; Pierrick pointe la direction.",
  },
  {
    id: "voyage",
    nav: "Transports et hébergements",
    title: "Hébergements et transports",
    layers: scenes.voyage,
    alt: "Anne et Pierrick boivent un verre au bord du feu.",
  },
  {
    id: "contact",
    nav: "Contacts",
    title: "Contacts et cadeau",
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
        :aria-current="chapter.id === selected ? 'true' : undefined"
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
          :is="index === 0 ? 'h1' : 'h2'"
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
            <li v-for="place in places.filter((p) => p.schedule)" :key="place.name">
              <h3>{{ place.name }}</h3>
              <p>{{ place.description }}</p>
              <ul class="bullets">
                <li v-for="item in place.schedule" :key="item.time">
                  <strong>{{ item.time }}</strong> : {{ item.text }}
                </li>
                <li>
                  <a :href="place.url" target="_blank" rel="noopener"
                    >Voir l’itinéraire sur Google Maps<span class="sr-only">
                      vers {{ place.name }}</span
                    ></a
                  >
                </li>
              </ul>
            </li>
          </ul>
          <div class="map-stage" :class="{ 'is-static': isArtifact }"><VenueMap :places="places" /></div>
        </template>

        <template v-else-if="chapter.id === 'programme'">
          <ol class="schedule">
            <li v-for="event in wedding.programme" :key="event.time">
              <span class="schedule-time">{{ event.time }}</span>
              <div>
                <h3>{{ event.title }}</h3>
                <p v-if="event.description">{{ event.description }}</p>
              </div>
            </li>
          </ol>
          <p class="brunch">{{ wedding.brunch }}</p>
        </template>

        <template v-else-if="chapter.id === 'voyage'">
          <h3>Où dormir ?</h3>
          <h4>Colonie</h4>
          <ul class="bullets">
            <li>
              Nous avons loué une
              <a :href="places[2].url" target="_blank" rel="noopener"
                >colonie de vacances aux Emibois</a
              >, avec des lits en dortoir. Les places sont limitées : si cela
              vous tente, faites-nous signe rapidement !
            </li>
            <li>
              Personne de contact : {{ dormContact.name }} ({{
                dormContact.role
              }}),
              <a :href="tel(dormContact.phone)">{{ dormContact.phone }}</a
              >,
              <a :href="'mailto:' + dormContact.email">{{
                dormContact.email
              }}</a>
            </li>
          </ul>
          <h4>Hôtels</h4>
          <ul class="bullets">
            <li>
              <a :href="clUrl" target="_blank" rel="noopener"
                >Centre de Loisirs (CL)</a
              >
              : à 5 minutes à pied du lieu de réception.
            </li>
            <li>
              <a :href="soleilUrl" target="_blank" rel="noopener"
                >Hôtel du Soleil</a
              >
              : à 2 minutes à pied du lieu de réception.
            </li>
            <li>
              <a :href="accommodationUrl" target="_blank" rel="noopener"
                >Autres hébergements dans la région</a
              >
              proposés par Jura Tourisme.
            </li>
          </ul>

          <h3>Comment venir ?</h3>
          <h4>En train</h4>
          <ul class="bullets">
            <li>
              La gare du Noirmont se trouve à 10 minutes à pied de l’église.
            </li>
            <li>
              La gare de Saignelégier se trouve à 10 minutes à pied du lieu de
              la réception.
            </li>
            <li>
              Horaires et billets sur le
              <a href="https://www.sbb.ch/fr" target="_blank" rel="noopener"
                >portail en ligne des CFF</a
              >.
            </li>
          </ul>
          <h4>En voiture</h4>
          <ul class="bullets">
            <li>
              Environ 10 minutes entre le lieu de la cérémonie à l’<a
                :href="places[0].url"
                target="_blank"
                rel="noopener"
                >Église Saint-Hubert du Noirmont</a
              >
              et le lieu de la réception à la
              <a :href="places[1].url" target="_blank" rel="noopener"
                >Halle du Marché-Concours</a
              >
              à Saignelégier.
            </li>
            <li>
              Où se garer :
              <ul class="bullets">
                <li>
                  Au Noirmont, autour de l’église ou devant la
                  <a :href="parkingUrl" target="_blank" rel="noopener"
                    >halle polyvalente</a
                  >.
                </li>
                <li>
                  À Saignelégier, des places de parc sont disponibles tout
                  autour de la Halle.
                </li>
              </ul>
            </li>
          </ul>
        </template>

        <template v-else>
          <h3>Pour le jour J</h3>
          <p>
            Envie de proposer une animation, de participer au concert de l’apéro
            ou de concocter une petite surprise ? Toutes les idées sont les
            bienvenues !
          </p>
          <p>
            Guy et Benoît seront vos interlocuteurs pour accueillir vos
            propositions et coordonner les différentes interventions. N’hésitez
            pas à leur faire signe !
          </p>
          <ul class="helpers">
            <li v-for="helper in helpers" :key="helper.name">
              <span
                ><strong>{{ helper.name }}</strong> ({{ helper.role }})</span
              >
              <a v-if="helper.phone" :href="tel(helper.phone)">{{
                helper.phone
              }}</a>
              <a v-if="helper.email" :href="'mailto:' + helper.email">{{
                helper.email
              }}</a>
              <span v-if="!helper.phone && !helper.email"
                >Coordonnées à venir</span
              >
            </li>
          </ul>
          <h3>Cadeau de mariage</h3>
          <p>
            Le plus beau cadeau, c’est de vous avoir à nos côtés pour cette
            journée !
          </p>
          <p>
            Nous n’avons pas de liste de mariage, mais si vous souhaitez nous
            faire un cadeau, une petite participation à nos futurs projets nous
            fera très plaisir.
          </p>
          <h3>Nous écrire</h3>
          <p>
            <a :href="'mailto:' + couple.email">{{ couple.email }}</a
            ><br />{{ couple.address }}
          </p>
        </template>
      </div>

      <figure class="chapter-drawing">
        <SceneDrawing :layers="chapter.layers" :alt="chapter.alt" />
      </figure>
    </section>
  </main>
</template>
