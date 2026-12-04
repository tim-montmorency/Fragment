const lightbox = new PhotoSwipeLightbox({
  gallery: "#galerie",
  children: "a",
  pswpModule: () =>
    import("https://cdn.jsdelivr.net/npm/photoswipe@5.4.4/dist/photoswipe.esm.min.js"), // chargé seulement au premier clic
});

lightbox.init();
