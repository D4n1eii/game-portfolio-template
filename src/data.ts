// ✏️ Everything on the page comes from this file. Replace the placeholder text, links and images with your own.
import { AboutMeData, Featured, Game, GameEngine, Link, MediaItem, MediaType, Platform } from "./types";

// Helpers: shots("folder", ["file1.jpg", ...]) for images in public/images/games/folder, video("YouTube id")
const shots = (folder: string, files: string[]): MediaItem[] =>
  files.map((f) => ({ source: `/images/games/${folder}/${f}`, type: MediaType.Image }));
const video = (id: string): MediaItem => ({ source: `https://www.youtube-nocookie.com/embed/${id}`, type: MediaType.YouTube });

export const PersonalInfo: AboutMeData = {
  name: "Daniel Martins",
  role: "2D Game Programmer",
  logo: "/images/logo.png", // optional, e.g. "/images/logo.png". Without one, your initials are shown
  headline: "Game Programmer for",
  headlineHighlight: "2D Games",
  introduction: "Hello, my name is Daniel. I'm from Portugal. I've been using Unity and C# to develop small 2D games. Currently working on a top-down pixel RPG.",
  education: "I earned my Bachelor's degree in Informatics Engineering at the University of Aveiro between 2023 and 2026.",
  educationExtended: "I earned my Bachelor's degree in Informatics Engineering at the University of Aveiro between 2023 and 2026. Took courses on Artificial Intelligence and Computer Graphics during my final 2 semesters.",
  educationMax:"Bachelors in Informatics Engineering",
  image: "/images/Profile.jpg",
  aboutImage: undefined, // optional second photo for the About section, defaults to image
  cvUrl: "/files/YOUR_CV.pdf.pdf", // set to undefined to hide the CV buttons
  aboutTitle: "A little about me",
    bio: [
    "This is my portfolio where I keep my most important projects displayed."
  ],
  skills: [
    { title: "Game development", items: ["Unity", "Gameplay programming", "Level design"] },
    { title: "Engineering", items: ["C#", "C++", "Python","Java","SQL", "Git","Github","2D Game Dev"] },
  ],
  stats: [
    { value: "1", label: "Years making games" },
    { value: "2", label: "Projects Developed" },
    { value: "PC", label: "Platforms" },
      { value: "Windows", label: "Operating Systems" },
      { value: "English,Portuguese", label: "Fluent in" },


  ],
  contactText: "I'm open to game development roles and collaborations. If you're hiring or building something cool, reach out.",
};

// Shown in the hero and the contact section. Remove the ones you don't use. Icons: see src/iconPaths.ts
export const socials: Link[] = [
  { icon: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/daniel-martins-3046723b4" },
  { icon: "github", label: "GitHub", url: "https://github.com/D4n1eii" },
  { icon: "itch", label: "itch.io", url: "https://d4n1eii.itch.io/" },
  { icon: "udemy", label: "Udemy", url: "https://www.udemy.com/user/daniel-andrade-martins-2/" },
  { icon: "email", label: "Email", url: "mailto:daniel.andrade.martinsdd123bse@gmail.com" },
  { icon: "mastodon", label: "Mastodon", url: "https://mastodon.social/@d4n1eii" },
  { icon: "linktree", label: "Linktree", url: "https://linktr.ee/d4n1eii" },
  { icon: "phone", label: "Phone", url: "tel:+351924490396" },
  { icon: "airwiggles", label: "Airwiggles", url: "https://www.airwiggles.com/u/0a884372" },

];

// Optional big showcase for your main game. Set to undefined to hide it.
// It plays the game's first YouTube video. poster and logo are optional images.
export const featured: Featured | undefined = {
  game: "PixelRPG",
};

export const games: Game[] = [
  {
    name: "PixelRPG",
    description: "Small top-down pixel rpg.",
    genres: ["RPG", "Top-down", "2D","Pixel Art"],
    kind: "original",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [
      { icon: "steam", label: "Wishlist on Steam", url: "https://store.steampowered.com/" },
      { icon: "itch", label: "Play on itch.io", url: "https://YOUR_NAME.itch.io/YOUR_GAME" },
    ],
    media: [video("eDHgjaKh5f4"), ...shots("GAME_NAME", ["Screenshot_1.jpg", "Screenshot_2.jpg", "Screenshot_3.jpg", "Screenshot_4.jpg"])],
  },
  /*{
    name: "Game Jam Entry",
    description: "Made in 48 hours for a game jam. Mention the theme and what you built.",
    genres: ["Puzzle", "2D"],
    kind: "jam",
    platforms: [Platform.Web],
    engine: GameEngine.Godot,
    links: [{ icon: "itch", label: "Play on itch.io", url: "https://YOUR_NAME.itch.io/YOUR_GAME" }],
    source: { name: "Global Game Jam", url: "https://globalgamejam.org/" },
    media: shots("GAME_NAME", ["Screenshot_2.jpg", "Screenshot_1.jpg"]),
  },*/

  {
    name: "Ingredient Mixing Game",
    description: "A game where you're tasked with brewing 25 potions, combining 2 ingredients to brew an unique potion.",
    aiNote: "Moderate AI usage while programming.",
    genres: ["Card Game", "2D"],
    kind: "original",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [
      { icon: "itch", label: "Itch.io", url: "https://d4n1eii.itch.io/ingredient-mixing-game" },
      { icon: "github", label: "Source code", url: "https://github.com/D4n1eii/Ingredient-Mixing-Game" },
    ],
    //media: shots("GAME_NAME", ["Screenshot_3.jpg", "Screenshot_4.jpg"]),
    media: [
        video("tKfrZXJbx60"),
        ...shots("INGREDIENT-MIXING-GAME", ["Screenshot_1.jpg", "Screenshot_2.jpg"]),
    ],
  },
  {
    name: "Astro Assault Clone",
    description: "Developed using Unity and C#, this project was created while following a Udemy course focused on game development.",
    aiNote: "Minimal AI usage while programming.",
    genres: ["Shooter","2D"],   
    kind: "course",
    platforms: [Platform.Windows],
    engine: GameEngine.Unity,
    links: [
        { icon: "itch", label: "Itch.io", url: "https://d4n1eii.itch.io/astro-assault-gameudemy" },
        { icon: "github", label: "Source code", url: "https://github.com/D4n1eii/Astro-Assault" },
    ],
    source: { name: "Learn To Write 2D Games with C# and Unity", url: "https://www.udemy.com/course/unity-game-developers-masterclass-write-games-using-c" },
    //media: shots("GAME_NAME", ["Screenshot_4.jpg", "Screenshot_2.jpg"]),
    //media: [video("YOUR_YOUTUBE_ID")],
    media: [
        video("-T5Pe6VXjYI"),
        ...shots("ASTRO-ASSAULT-CLONE", ["Screenshot_1.jpg", "Screenshot_2.jpg"]),
    ],
  },
];



export interface ShowreelData {
  eyebrow: string;
  title: string;
  lead: string;
  youtubeId?: string; // e.g., "dQw4w9WgXcQ"
  videoUrl?: string;  // optional local MP4 fallback, e.g., "/videos/showreel.mp4"
  poster?: string;    // optional thumbnail image for local MP4
  highlights?: string[];
}

export const showreel: ShowreelData = {
  eyebrow: "Showreel",
  title: "Gameplay & Engine Reel (2026)",
  lead: "A quick compilation of gameplay systems, combat mechanics, and Unity prototypes I've built.",
  youtubeId: "YOUR_YOUTUBE_VIDEO_ID",
  highlights: ["Unity C#", "2D"],
};