// Dans le projet Vite, PhotoSwipeLightbox et PhotoSwipe sont importés en haut du fichier (voir les notes)

const lightbox = new PhotoSwipeLightbox({
  gallery: "#galerie", // le conteneur de la galerie
  children: "a", // les liens à l'intérieur
  pswpModule: PhotoSwipe, // le cœur de PhotoSwipe (affichage plein écran)
});

lightbox.init();
