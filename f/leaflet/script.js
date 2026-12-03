const conteneur = document.querySelector("#carte");

// 1. La carte, en mode « image »
const carte = L.map(conteneur, {
  crs: L.CRS.Simple,
  minZoom: -2,
  maxZoom: 2,
});

// 2. L'image du monde : [hauteur, largeur] en pixels
const limites = [[0, 0], [1000, 1600]];
L.imageOverlay("/Fragment/assets/carte-monde.svg", limites).addTo(carte);
carte.fitBounds(limites);

// 3. L'icône des repères
const repere = L.icon({
  iconUrl: "/Fragment/assets/repere.svg",
  iconSize: [40, 40],
  iconAnchor: [20, 40], // le point de l'icône posé sur la carte (en bas au centre)
  popupAnchor: [0, -40], // la bulle s'ouvre au-dessus de l'icône
});

// 4. Un repère par zone : [y, x]
L.marker([720, 350], { icon: repere })
  .addTo(carte)
  .bindPopup("<b>Zone 1</b><br>La forêt brumeuse");

L.marker([440, 430], { icon: repere })
  .addTo(carte)
  .bindPopup("<b>Zone 2</b><br>Le château du village");

L.marker([640, 1380], { icon: repere })
  .addTo(carte)
  .bindPopup("<b>Zone 3</b><br>Le phare de l'île");

L.marker([300, 1200], { icon: repere })
  .addTo(carte)
  .bindPopup("<b>Zone 4</b><br>Les ruines englouties");

// Cliquer sur la carte affiche les coordonnées dans la console
carte.on("click", (e) => console.log(e.latlng));
