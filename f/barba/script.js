const musique = document.querySelector("#musique");
const boutonSon = document.querySelector("#bouton-son");

// Bouton Musique / Pause
boutonSon.addEventListener("click", () => {
  if (musique.paused) {
    musique.play();
    boutonSon.textContent = "⏸ Pause";
  } else {
    musique.pause();
    boutonSon.textContent = "▶ Musique";
  }
});

barba.init({
  transitions: [
    {
      // 1. La page actuelle s'efface
      leave(data) {
        return gsap.to(data.current.container, {
          opacity: 0,
          y: -20,
          duration: 0.4,
        });
      },

      // 2. La nouvelle page apparaît
      enter(data) {
        data.current.container.remove(); // retire l'ancienne page (sinon elle pousse la nouvelle vers le bas)
        window.scrollTo(0, 0);
        return gsap.from(data.next.container, {
          opacity: 0,
          y: 20,
          duration: 0.4,
        });
      },

      // 3. Met à jour le lien actif de la navbar ;)
      after(data) {
        document.querySelectorAll("nav a").forEach((lien) => {
          lien.classList.toggle(
            "tab-active",
            lien.dataset.navlink === data.next.namespace,
          );
        });
      },
    },
  ],
});
