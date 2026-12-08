import type { ImageMetadata } from "astro";

/** Character silhouettes (green for the team grid, blue for the carousel). */
import aigisGreen from "../assets/silhouettes/green/aigis.webp";
import akihikoGreen from "../assets/silhouettes/green/akihiko.webp";
import fuukaGreen from "../assets/silhouettes/green/fuuka.webp";
import junpeiGreen from "../assets/silhouettes/green/junpei.webp";
import kenGreen from "../assets/silhouettes/green/ken.webp";
import koromaruGreen from "../assets/silhouettes/green/koromaru.webp";
import kotoneGreen from "../assets/silhouettes/green/kotone.webp";
import makotoGreen from "../assets/silhouettes/green/makoto.webp";
import mitsuruGreen from "../assets/silhouettes/green/mitsuru.webp";
import shinjiroGreen from "../assets/silhouettes/green/shinjiro.webp";
import yukariGreen from "../assets/silhouettes/green/yukari.webp";

import aigisBlue from "../assets/silhouettes/blue/aigis.webp";
import akihikoBlue from "../assets/silhouettes/blue/akihiko.webp";
import fuukaBlue from "../assets/silhouettes/blue/fuuka.webp";
import junpeiBlue from "../assets/silhouettes/blue/junpei.webp";
import kenBlue from "../assets/silhouettes/blue/ken.webp";
import koromaruBlue from "../assets/silhouettes/blue/koromaru.webp";
import kotoneBlue from "../assets/silhouettes/blue/kotone.webp";
import makotoBlue from "../assets/silhouettes/blue/makoto.webp";
import mitsuruBlue from "../assets/silhouettes/blue/mitsuru.webp";
import shinjiroBlue from "../assets/silhouettes/blue/shinjiro.webp";
import yukariBlue from "../assets/silhouettes/blue/yukari.webp";

export interface Silhouette {
  src: ImageMetadata | string;
  alt: string;
  /** Pixel height used by the team grid below the lg breakpoint. */
  heightMobile: number;
  /** Pixel height used by the team grid at lg and up (converted to vw). */
  heightDesktop: number;
  /** Carousel-only scale and horizontal offset, in the old 1920px reference unit. */
  carousel?: { scale: number; x: number };
}

/** Event name shared by TeamGrid (publisher) and TeamCarousel (subscriber). */
export const TEAM_SELECTED_EVENT = "teamSelected";

/** Resolve silhouette src whether Astro passes ImageMetadata or a URL string. */
export function silhouetteSrc(src: Silhouette["src"]): string {
  return typeof src === "string" ? src : src.src;
}

export interface TeamData {
  id: string;
  /** CSS grid-area name (must be a valid identifier). */
  area: string;
  name: string;
  description: string;
  /** Green silhouettes for the team grid. */
  silhouettes: Silhouette[];
  /** Blue silhouettes for the carousel. */
  silhouettesBlue: Silhouette[];
}

export const TEAMS: TeamData[] = [
  {
    id: "game-dev",
    area: "game",
    name: "Game Dev",
    description:
      "Responsible for designing, architecting and programming various game & game-related codebases.",
    silhouettes: [
      {
        src: makotoGreen,
        alt: "Makoto Yuki",
        heightMobile: 215,
        heightDesktop: 255,
      },
      {
        src: kotoneGreen,
        alt: "Kotone Shiomi",
        heightMobile: 215,
        heightDesktop: 255,
      },
    ],
    silhouettesBlue: [
      {
        src: makotoBlue,
        alt: "Makoto Yuki",
        heightMobile: 215,
        heightDesktop: 255,
        carousel: { scale: 2.2, x: -75 },
      },
      {
        src: kotoneBlue,
        alt: "Kotone Shiomi",
        heightMobile: 215,
        heightDesktop: 255,
        carousel: { scale: 2.2, x: -30 },
      },
    ],
  },
  {
    id: "web-dev",
    area: "web",
    name: "Web Dev",
    description:
      "Responsible for implementing and maintaining the various websites & web-based tools that the project hosts.",
    silhouettes: [
      { src: aigisGreen, alt: "Aigis", heightMobile: 215, heightDesktop: 255 },
    ],
    silhouettesBlue: [
      {
        src: aigisBlue,
        alt: "Aigis",
        heightMobile: 215,
        heightDesktop: 255,
        carousel: { scale: 2.3, x: -100 },
      },
    ],
  },
  {
    id: "ux-ui",
    area: "ux",
    name: "UX/UI",
    description:
      "Responsible for creating the project’s visual designs including art standards, in-game interfaces (menus, etc.), website design, and overall layout and user flow.",
    silhouettes: [
      {
        src: yukariGreen,
        alt: "Yukari Takeba",
        heightMobile: 215,
        heightDesktop: 255,
      },
    ],
    silhouettesBlue: [
      {
        src: yukariBlue,
        alt: "Yukari Takeba",
        heightMobile: 215,
        heightDesktop: 255,
        carousel: { scale: 2.3, x: -95 },
      },
    ],
  },
  {
    id: "3d",
    area: "three",
    name: "3D",
    description:
      "Responsible for creating the 3D assets & animations (environments, character models, etc.) used in the game.",
    silhouettes: [
      {
        src: kenGreen,
        alt: "Ken Amada",
        heightMobile: 215,
        heightDesktop: 255,
      },
      {
        src: koromaruGreen,
        alt: "Koromaru",
        heightMobile: 108,
        heightDesktop: 128,
      },
    ],
    silhouettesBlue: [
      {
        src: kenBlue,
        alt: "Ken Amada",
        heightMobile: 215,
        heightDesktop: 255,
        carousel: { scale: 2.2, x: -95 },
      },
      {
        src: koromaruBlue,
        alt: "Koromaru",
        heightMobile: 108,
        heightDesktop: 128,
        carousel: { scale: 2.2, x: -50 },
      },
    ],
  },
  {
    id: "graphics",
    area: "graphics",
    name: "Graphics",
    description:
      "Responsible for the graphics of the project, including pixel art, texturing, graphic design, & website assets.",
    silhouettes: [
      {
        src: akihikoGreen,
        alt: "Akihiko Sanada",
        heightMobile: 230,
        heightDesktop: 255,
      },
      {
        src: mitsuruGreen,
        alt: "Mitsuru Kirijo",
        heightMobile: 230,
        heightDesktop: 255,
      },
      {
        src: shinjiroGreen,
        alt: "Shinjiro Aragaki",
        heightMobile: 250,
        heightDesktop: 275,
      },
    ],
    silhouettesBlue: [
      {
        src: akihikoBlue,
        alt: "Akihiko Sanada",
        heightMobile: 230,
        heightDesktop: 255,
        carousel: { scale: 1.77, x: -115 },
      },
      {
        src: mitsuruBlue,
        alt: "Mitsuru Kirijo",
        heightMobile: 230,
        heightDesktop: 255,
        carousel: { scale: 1.77, x: -130 },
      },
      {
        src: shinjiroBlue,
        alt: "Shinjiro Aragaki",
        heightMobile: 250,
        heightDesktop: 275,
        carousel: { scale: 1.77, x: -155 },
      },
    ],
  },
  {
    id: "music",
    area: "music",
    name: "Music",
    description:
      "Responsible for producing original songs and sound effects for the project, inspired by existing Persona 3 audio design.",
    silhouettes: [
      {
        src: junpeiGreen,
        alt: "Junpei Iori",
        heightMobile: 215,
        heightDesktop: 255,
      },
    ],
    silhouettesBlue: [
      {
        src: junpeiBlue,
        alt: "Junpei Iori",
        heightMobile: 215,
        heightDesktop: 255,
        carousel: { scale: 2.2, x: -75 },
      },
    ],
  },
  {
    id: "video",
    area: "video",
    name: "Video",
    description:
      "Responsible for producing & mastering videos used across the project (promo videos, tutorials, in-game video optimization, etc.)",
    silhouettes: [
      {
        src: fuukaGreen,
        alt: "Fuuka Yamagishi",
        heightMobile: 200,
        heightDesktop: 235,
      },
    ],
    silhouettesBlue: [
      {
        src: fuukaBlue,
        alt: "Fuuka Yamagishi",
        heightMobile: 200,
        heightDesktop: 235,
        carousel: { scale: 2.3, x: -105 },
      },
    ],
  },
];

/** O(1) lookup by team id. */
export const TEAMS_BY_ID: Readonly<Record<string, TeamData>> =
  Object.fromEntries(TEAMS.map((team) => [team.id, team]));
