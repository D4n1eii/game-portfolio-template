import fs from "node:fs";

const APP_IDS = [698670, 274520, 282140, 38400, 257850];

const games = [];

for (const appId of APP_IDS) {
  const res = await fetch(`https://store.steampowered.com/api/appdetails?appids=${appId}&l=english`);
  const json = await res.json();
  const data = json[String(appId)]?.data;

  if (!data) {
    console.warn(`No data returned for App ID ${appId}`);
    continue;
  }

  games.push({
    title: data.name,
    studio: data.developers?.[0] ?? "",
    genre: data.genres?.[0]?.description ?? "Game",
    note: data.short_description,
    cover: data.header_image,
    url: `https://store.steampowered.com/app/${appId}/`,
  });
}

const output = `// Auto-generated from Steam Store API - do not edit manually
export interface GeneratedGame {
  title: string;
  studio: string;
  genre: string;
  note: string;
  cover: string;
  url?: string;
}

export const favoriteGames: GeneratedGame[] = ${JSON.stringify(games, null, 2)};
`;

fs.writeFileSync("src/favoriteGames.generated.ts", output, "utf8");
console.log(`Saved ${games.length} games to src/favoriteGames.generated.ts`);