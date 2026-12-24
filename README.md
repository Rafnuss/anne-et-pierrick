# Anne & Pierrick

Site du mariage d’Anne et Pierrick, le **6 mars 2027 au Noirmont (Suisse)** : https://raphaelnussbaumer.com/anne-et-pierrick/

Vue 3, Vite et MapLibre, sur une seule page à dérouler avec un menu fixe.

## Développement

Avec Node.js 24 (`nvm use`) :

```sh
npm ci
npm run dev
```

- `src/content.js` : lieux, programme et contacts.
- `src/App.vue` : textes et structure de la page.
- `src/style.css` : présentation.
- `src/scenes.js` : calques des cinq illustrations et ordre d’apparition.
- `src/assets/illustrations/scenes/` : les calques, sur fond transparent.

`npm run build:artifact` crée une version avec une carte fixe, pour les hébergements qui bloquent la carte interactive.

## Mise en ligne

Chaque push sur `main` construit le site et le déploie sur GitHub Pages (`.github/workflows/pages.yml`).

## À vérifier

Les horaires de train et de bus du 6 mars 2027 ont été consultés le 24 décembre 2026. Les recontrôler fin février.
