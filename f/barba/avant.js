// Correctif pour l'aperçu du studio et le mode « modifiable » (jamais nécessaire sur un vrai site).
// Le résultat y est un srcdoc (about:srcdoc) :
//  - Barba croit que les liens mènent vers un autre domaine et laisse le navigateur
//    recharger la page au complet, ce qui coupe la musique;
//  - le navigateur refuse history.pushState.
// Les clics sur les liens passent donc par barba.go(), et l'URL de l'aperçu ne change pas.
if (location.protocol === "about:") {
  for (const methode of ["pushState", "replaceState"]) {
    const originale = history[methode].bind(history);
    history[methode] = (...args) => {
      try {
        originale(...args);
      } catch (e) {
        // URL refusée dans un srcdoc : ignorée
      }
    };
  }

  document.addEventListener(
    "click",
    (e) => {
      const lien = e.target.closest("a[href]");
      if (!lien || lien.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (new URL(lien.href).origin !== new URL(document.baseURI).origin)
        return;
      e.preventDefault();
      e.stopPropagation();
      barba.go(lien.href);
    },
    true,
  );
}
