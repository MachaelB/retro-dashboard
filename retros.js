// Lijst met retro-tools op het dashboard.
// Nieuwe retro-repo? Voeg hier een regel toe, of geef de repo op GitHub de
// topic "retro-tool": dan verschijnt hij automatisch (zie autoDiscover).

window.RETRO_DASHBOARD = {
  title: "Retro's",
  subtitle: "Alle retro-formats van Machael op één plek",
  githubUser: "MachaelB",
  autoDiscover: { topic: "retro-tool" },   // zet op null om uit te schakelen

  retros: [
    {
      name: "Retros Against Humanity",
      description: "Kaartspel-retro. Decks: origineel en GCP Tech.",
      url: "https://machaelb.github.io/retros-against-humanity/",
      repo: "MachaelB/retros-against-humanity",
      tags: ["spel", "energizer"],
      colour: "#111111"
    },
    {
      name: "M&M Retro",
      description: "Pak een snoepje, de kleur bepaalt de vraag. Per team en klant aan te passen via de link.",
      url: "https://machaelb.github.io/mm-retro/",
      repo: "MachaelB/mm-retro",
      tags: ["laagdrempelig", "sprint-retro"],
      colour: "#d7262e",
      // Snelkoppelingen naar specifieke teams/klanten (optioneel)
      links: [
        { label: "DISA · Sprint 4", url: "https://machaelb.github.io/mm-retro/?retro=disa-sprint-4" },
        { label: "Mendix · Sprint 5", url: "https://machaelb.github.io/mm-retro/?retro=mendix-sprint-5" }
      ]
    },
    {
      name: "D&D Retro",
      description: "Dungeons & Dragons-retro, gevuld met data per retro.",
      url: "",
      repo: "",
      tags: ["thema"],
      colour: "#7b2cbf",
      status: "In ontwikkeling"
    }
  ]
};
