export const wedding = {
  date: 'samedi 6 mars 2027',
  dateISO: '2027-03-06',
  programme: [
    { time: '13 h 30', title: 'La cérémonie', description: 'Église du Noirmont' },
    { time: '16 h', title: 'Le vin d’honneur', description: 'Halle du Marché-Concours, Saignelégier' },
    { time: '19 h', title: 'La soirée', description: 'Halle du Marché-Concours, Saignelégier' },
  ],
}

// Coordonnées en longitude, latitude. `label` est le texte court affiché sur la carte.
export const places = [
  {
    name: 'Église du Noirmont',
    label: 'Église',
    coordinates: [6.957459, 47.226602],
    description: 'La cérémonie, à 13 h 30.',
    url: 'https://maps.app.goo.gl/sycGDDxU36ABHbBW6',
  },
  {
    name: 'Halle du Marché-Concours',
    label: 'Marché-Concours',
    coordinates: [6.99802, 47.253804],
    description: 'À Saignelégier. Le vin d’honneur à 16 h, puis la soirée dès 19 h.',
    url: 'https://maps.app.goo.gl/obwJSj8bjMYeRKic6',
  },
  {
    name: 'Colonie des Emibois',
    label: 'Dortoirs',
    coordinates: [6.991389, 47.226389],
    description: 'Les places en dortoir pour la nuit.',
    url: 'https://maps.app.goo.gl/MZTnTT8M8uXD1nts6',
  },
]

export const parkingUrl = 'https://maps.app.goo.gl/LCUWmwKpP2wAboSV6'

export const accommodationUrl = 'https://www.j3l.ch/fr/Z10633/hebergements'

export const couple = {
  email: 'anne.pierrick.nussbaumer@gmail.com',
  address: 'Rue de la Fontenotte 2, 2340 Le Noirmont',
}

// Personnes de contact pour le jour J, à ajouter une fois leur accord reçu.
// Format : { name, email, phone }
export const helpers = []
