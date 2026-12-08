export interface Release {
  version: string;
  date: string;
  dateTime: string;
  description: string;
  href: string;
}

/** Legacy releases, newest first. */
export const RELEASES: Release[] = [
  {
    version: "v1.1.0",
    date: "Sept 2nd, 2026",
    dateTime: "2026-09-02",
    description:
      "Introduced under-the-hood changes including major bug fixes, the introduction of Aegis Engine, and the initial versions of new and revamped game engine systems (including Text, Camera, UI)",
    href: "https://github.com/p3d-project/persona-3-dual/releases/tag/v1.1.0",
  },
  {
    version: "v1.0.0",
    date: "June 28th, 2026",
    dateTime: "2026-06-28",
    description:
      "Milestone 1 marks the first major release of Persona 3 Dual. It introduces initial 3D exploration across multiple key locations, basic character interactions, a functional battle system demo, and core UI and settings features.",
    href: "https://github.com/p3d-project/persona-3-dual/releases/tag/v1.0.0",
  },
  {
    version: "v0.6.0",
    date: "June 26th, 2026",
    dateTime: "2026-06-26",
    description:
      "A pre-release for v1.0.0 focused on testing for Milestone 1. Standardizes character dialogue formatting, updates model assets, and fixes critical turn-handling and save file bugs across platforms.",
    href: "https://github.com/p3d-project/persona-3-dual/releases/tag/0.6",
  },
  {
    version: "v0.5.0",
    date: "June 22nd, 2026",
    dateTime: "2026-06-22",
    description:
      "A test release targeting video playback and rendering fixes. Resolves z-fighting visual glitches in 3D environments, improves cutscene aspect ratios, and resolves title screen input bugs.",
    href: "https://github.com/p3d-project/persona-3-dual/releases/tag/0.5",
  },
  {
    version: "v0.4.0",
    date: "June 20th, 2026",
    dateTime: "2026-06-20",
    description:
      "Early preview release for testing core gameplay features. Integrates preliminary 3D environment exploration, basic character dialogue interactions, and debug tools.",
    href: "https://github.com/p3d-project/persona-3-dual/releases/tag/0.4",
  },
  {
    version: "v0.3.0",
    date: "May 29th, 2026",
    dateTime: "2026-05-29",
    description:
      "Early preview release, introducing early 3D camera controls, movement, and initial battle system prototypes.",
    href: "https://github.com/p3d-project/persona-3-dual/releases/tag/0.3",
  },
  {
    version: "v0.2.0",
    date: "April 27th, 2026",
    dateTime: "2026-04-27",
    description:
      "Technical update focusing on media pipelines and performance optimizations. Adds introductory video support, transitions audio to uncompressed format, and implements automated asset processing pipelines.",
    href: "https://github.com/p3d-project/persona-3-dual/releases/tag/0.2",
  },
  {
    version: "Beta",
    date: "April 18th, 2026",
    dateTime: "2026-04-18",
    description:
      "Initial public beta release of the project. Establishes core project architecture and rebrands the project from 'Persona 3 DS' to 'Persona 3 Dual'.",
    href: "https://github.com/p3d-project/persona-3-dual/releases/tag/Beta",
  },
];
