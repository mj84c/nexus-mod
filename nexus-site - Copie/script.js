// Gestion des onglets
const tabs = document.querySelectorAll('.sidebar nav ul li');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Retirer active partout
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    // Ajouter active sur l'onglet cliqué et contenu correspondant
    tab.classList.add('active');
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// Envoi formulaire Discord webhook
document.getElementById('recrutementForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const data = {
    nom: this.nom.value,
    age: this.age.value,
    discord: this.discord.value,
    discordTime: this.discordTime.value,
    modExperience: this.modExperience.value,
    hours: this.hours.value,
    rulesFamiliarity: this.rulesFamiliarity.value,
    ruleBreachResponse: this.ruleBreachResponse.value,
    techSkills: this.techSkills.value,
    whyModerator: this.whyModerator.value,
    conflictHandling: this.conflictHandling.value
  };

  const webhookURL = "https://discord.com/api/webhooks/1402576691666223114/z0zH_nTGmC30FpgAADa8mxw5s3M-qGdasaO2wVIZWqwzXOEJTuwdxiocYJja9axfix4S";

  const embed = {
    title: "📝 Nouvelle candidature Modérateur",
    color: 16711680, // rouge
    fields: [
      { name: "👤 Nom / Prénom", value: data.nom, inline: true },
      { name: "🎂 Âge", value: data.age, inline: true },
      { name: "💬 Pseudo Discord", value: data.discord, inline: true },
      { name: "⏳ Utilisation Discord", value: data.discordTime },
      { name: "🛡️ Expérience modération", value: data.modExperience },
      { name: "⏰ Heures disponibles / semaine", value: data.hours },
      { name: "📜 Connaissance des règles", value: data.rulesFamiliarity },
      { name: "⚠️ Réaction à une infraction", value: data.ruleBreachResponse },
      { name: "🤖 Compétences techniques", value: data.techSkills },
      { name: "⭐ Pourquoi modérateur ?", value: data.whyModerator },
      { name: "🤝 Gestion de conflit", value: data.conflictHandling }
    ],
    footer: { text: "Nexus Mod - Recrutement" },
    timestamp: new Date()
  };

  fetch(webhookURL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embeds: [embed] })
  })
  .then(response => {
    if (response.ok) {
      alert("✅ Candidature envoyée avec succès !");
      this.reset();
    } else {
      alert("❌ Erreur lors de l’envoi. Vérifie ton webhook.");
    }
  })
  .catch(error => {
    console.error("Erreur lors de l’envoi :", error);
    alert("❌ Une erreur est survenue.");
  });
});
