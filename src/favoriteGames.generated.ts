export interface GeneratedGame {
  title: string;
  studio: string;
  genre: string;
  note: string;
  cover: string;
  url?: string;
}

export const favoriteGames: GeneratedGame[] = [
  {
    "title": "Scorn",
    "studio": "Ebb Software",
    "genre": "Survival Horror",
    "note": "Scorn is an atmospheric first-person horror adventure game set in a nightmarish universe of odd forms and somber tapestry.",
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/698670/header.jpg?t=1706178006",
    "url": "https://store.steampowered.com/app/698670/"
  },
  {
    "title": "Darkwood",
    "studio": "Acid Wizard Studio",
      "genre": "Survival Horror",
    "note": "Darkwood - a new perspective on survival horror. Scavenge and explore a rich, ever-changing free-roam world by day, then hunker down in your hideout and pray for the morning light.",
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/274520/18f5a6c6452d6292ebf9e4fcc199ce0759fb9a98/header.jpg?t=1796661798",
    "url": "https://store.steampowered.com/app/274520/"
  },
  {
    "title": "SOMA",
    "studio": "Frictional Games",
    "genre": "Psychological Horror",
    "note": "From the creators of Amnesia: The Dark Descent comes SOMA, a sci-fi horror game set below the waves of the Atlantic ocean. Struggle to survive a hostile world that will make you question your very existence.",
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/282140/header.jpg?t=1786607913",
    "url": "https://store.steampowered.com/app/282140/"
  },
  {
    "title": "Fallout: A Post Nuclear Role Playing Game",
    "studio": "Interplay Inc.",
    "genre": "Top-down RPG",
    "note": "You've just unearthed the classic post-apocalyptic role-playing game that revitalized the entire CRPG genre. The Fallout® SPECIAL system allows drastically different types of characters, meaningful decisions and development that puts you in complete control. Explore the devastated ruins of a golden age civilization.",
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/38400/header.jpg?t=1572025441",
    "url": "https://store.steampowered.com/app/38400/"
  }
];
