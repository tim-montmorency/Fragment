const formulaire = document.querySelector("#formulaire-contact");

// Initialisation
emailjs.init({ publicKey: "VOTRE_PUBLIC_KEY" });

const SERVICE_ID = "service_xxx";
const TEMPLATE_ID = "template_xxx";

const bouton = formulaire.querySelector("button[type='submit']");
const retour = document.querySelector("#retour-envoi");

formulaire.addEventListener("submit", (event) => {
  event.preventDefault(); // évite le rechargement de la page
  bouton.disabled = true; // évite les envois en double

  // [variable EmailJS] : [champ du formulaire]
  const templateParams = {
    mon_sujet: formulaire.sujet.value, // <input name="sujet">
    mon_message: formulaire.message.value, // <textarea name="message">
    email: formulaire.courriel.value, // <input name="courriel">
  };

  emailjs
    .send(SERVICE_ID, TEMPLATE_ID, templateParams)
    .then(() => {
      // ✅ Succès
      retour.className = "alert alert-success";
      retour.textContent = "Merci ! Votre message a bien été envoyé.";
      formulaire.reset();
    })
    .catch(() => {
      // ❌ Erreur
      retour.className = "alert alert-error";
      retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer plus tard.";
    })
    .finally(() => {
      bouton.disabled = false;
    });
});
