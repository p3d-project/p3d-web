import type { ImageMetadata } from "astro";

import timeline1 from "../assets/timeline_1.webp";
import timeline2 from "../assets/timeline_2.webp";
import timeline3 from "../assets/timeline_3.webp";
import timeline4 from "../assets/timeline_4.webp";
import timelineFuture from "../assets/timeline_future.webp";

export interface TimelineEntry {
  date: string;
  dateTime: string;
  description: string;
  image: ImageMetadata;
  alt: string;
}

export const TIMELINE: TimelineEntry[] = [
  {
    date: "2026/02/15",
    dateTime: "2026-02-15",
    description:
      "Persona 3: Iris is born. Established the foundational architecture for a hybrid 2D/3D Persona 3 experience on the Nintendo DS.",
    image: timeline1,
    alt: "Early Persona 3 Dual prototype running on a DS",
  },
  {
    date: "2026/04/27",
    dateTime: "2026-04-27",
    description:
      "Milestone Beta is completed. Renamed the project to Persona 3 Dual, & publicly revealed the game, marking the transition from a private past time to an open-source project.",
    image: timeline2,
    alt: "Persona 3 Dual title screen",
  },
  {
    date: "2026/06/28",
    dateTime: "2026-06-28",
    description:
      "Milestone #1 is released. Shown off as a tech demo with optimized 3D environments, video playback, and a battle system. All on original hardware.",
    image: timeline3,
    alt: "Persona 3 Dual classroom scene",
  },
  {
    date: "2026/11/06",
    dateTime: "2026-11-06",
    description:
      "Milestone #2 is released. Focused on game polish, it replaces early prototype systems and borrowed graphics with an all-new game engine and custom assets, all created in-house.",
    image: timeline4,
    alt: "Persona 3 Dual command menu",
  },
  {
    date: "2027/07/??",
    dateTime: "2027-07",
    description:
      "Milestone #3 is released. Focused on the initial intro sequence, real gameplay elements of the original game start to come to life.",
    image: timelineFuture,
    alt: "Persona 3 Dual Milestone 3 teaser",
  },
];
