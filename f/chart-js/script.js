import Chart from "chart.js/auto";

const ctx = document.querySelector("#stats-classes");

if (ctx) {
  new Chart(ctx, {
    type: "radar",
    data: {
      labels: ["Force", "Agilité", "Magie", "Défense", "Vitesse"],
      datasets: [
        { label: "Guerrière", data: [9, 5, 2, 8, 4] },
        { label: "Mage", data: [2, 4, 10, 3, 6] },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        title: { display: true, text: "Les classes du jeu" },
      },
    },
  });
}
