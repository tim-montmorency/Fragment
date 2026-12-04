import PhotoSwipeLightbox from "https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe-lightbox.esm.min.js";

const lightbox = new PhotoSwipeLightbox({
  gallery: "#galerie", // le conteneur de la galerie
  children: "a", // les liens à l'intérieur
  pswpModule: () =>
    import("https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.min.js"), // chargé seulement au premier clic
});

lightbox.init();
