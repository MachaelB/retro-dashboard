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
      description: "Kaartspel-retro met decks Cloud Programma, GCP en GCP-G (versleuteld).",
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
      colour: "#d7262e"
      // Optioneel: snelkoppelingen naar specifieke teams/klanten, bijv.
      // links: [{ label: "Team X · Sprint 3", url: "https://machaelb.github.io/mm-retro/?retro=team-x-sprint-3" }]
    },
    {
      name: "Tavern Retro",
      description: "Fantasy-rollenspelretro: helden, de sprint als reis, monsters, vallen en schatten. Campagnes versleuteld per team.",
      url: "https://machaelb.github.io/tavern-retro/",
      repo: "MachaelB/tavern-retro",
      tags: ["thema", "rollenspel"],
      colour: "#7b2cbf"
    }
  ]
};
