// Mode démo du fragment (jamais dans un vrai projet) :
// remplace emailjs.send() par une simulation, sans compte EmailJS ni courriel réel.
// Envoi réussi après 1 seconde, sauf si le sujet contient « erreur ».
emailjs.send = (service, modele, params) =>
  new Promise((resoudre, rejeter) => {
    setTimeout(() => {
      if (params.mon_sujet.toLowerCase().includes("erreur")) {
        rejeter({ status: 400, text: "Erreur simulée" });
      } else {
        resoudre({ status: 200, text: "OK" });
      }
    }, 1000);
  });
