// Dans le projet Vite, PhotoSwipeLightbox et PhotoSwipe sont importés en haut du fichier (voir les notes)

const lightbox = new PhotoSwipeLightbox({
  gallery: "#galerie", // le conteneur de la galerie
  children: "a", // les liens à l'intérieur
  pswpModule: () =>
    import("https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.min.js"), // chargé seulement au premier clic

});

lightbox.init();
