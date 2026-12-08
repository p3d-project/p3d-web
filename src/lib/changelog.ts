export interface ChangelogEntry {
  text: string;
  link: string;
  label: string;
}

/** Release notes for the current version, newest first as published upstream. */
export const CHANGELOG: ChangelogEntry[] = [
  {
    text: "fix: iwatodai street pause hud bug",
    link: "https://github.com/p3d-project/persona-3-dual/pull/285",
    label: "#285",
  },
  {
    text: "Fixed Red Debug Text Spilling into Pause Menu and Dialog Screen",
    link: "https://github.com/p3d-project/persona-3-dual/pull/284",
    label: "#284",
  },
  {
    text: "Refactor model magic check",
    link: "https://github.com/p3d-project/persona-3-dual/pull/280",
    label: "#280",
  },
  {
    text: "Remove templates",
    link: "https://github.com/p3d-project/persona-3-dual/pull/299",
    label: "#299",
  },
  {
    text: "Refactored globals.h controllers/components into singleton pattern",
    link: "https://github.com/p3d-project/persona-3-dual/pull/300",
    label: "#300",
  },
  {
    text: "refix: cutscene crash",
    link: "https://github.com/p3d-project/persona-3-dual/pull/309",
    label: "#309",
  },
  {
    text: "Add devcontainer support and Docker-based debugging",
    link: "https://github.com/p3d-project/persona-3-dual/pull/301",
    label: "#301",
  },
  {
    text: "Create MenuBackgroundScreen class",
    link: "https://github.com/p3d-project/persona-3-dual/pull/316",
    label: "#316",
  },
  {
    text: "fix: changed version from 0.6 to 1.0.0",
    link: "https://github.com/p3d-project/persona-3-dual/pull/319",
    label: "#319",
  },
  {
    text: "Build: Added Flag to skip SD Card Generation",
    link: "https://github.com/p3d-project/persona-3-dual/pull/330",
    label: "#330",
  },
  {
    text: "Added compressed music files",
    link: "https://github.com/p3d-project/persona-3-dual/pull/333",
    label: "#333",
  },
  {
    text: "Implement Game Engine HLD into header file",
    link: "https://github.com/p3d-project/persona-3-dual/pull/337",
    label: "#337",
  },
  {
    text: "Allow to skip elizabeth scroll animation on main title",
    link: "https://github.com/p3d-project/persona-3-dual/pull/289",
    label: "#289",
  },
  {
    text: "Updated docs & moved into home directory",
    link: "https://github.com/p3d-project/persona-3-dual/pull/355",
    label: "#355",
  },
  {
    text: "Create EnvironmentView class",
    link: "https://github.com/p3d-project/persona-3-dual/pull/313",
    label: "#313",
  },
  {
    text: "Dockerfile add pre-commit install, comply with linting",
    link: "https://github.com/p3d-project/persona-3-dual/pull/359",
    label: "#359",
  },
  {
    text: "Fix: Added environment generation back into makefile",
    link: "https://github.com/p3d-project/persona-3-dual/pull/361",
    label: "#361",
  },
  {
    text: "Added fog, character outline support",
    link: "https://github.com/p3d-project/persona-3-dual/pull/360",
    label: "#360",
  },
  {
    text: "Create Custom Text Engine",
    link: "https://github.com/p3d-project/persona-3-dual/pull/354",
    label: "#354",
  },
  {
    text: "Document battle related code",
    link: "https://github.com/p3d-project/persona-3-dual/pull/363",
    label: "#363",
  },
  {
    text: "Reduced Audio Stuttering during scene loading",
    link: "https://github.com/p3d-project/persona-3-dual/pull/367",
    label: "#367",
  },
  {
    text: "Added correct music looping point for iwatodai_dorm.pcm in IwatodaiDormView.cpp",
    link: "https://github.com/p3d-project/persona-3-dual/pull/369",
    label: "#369",
  },
  {
    text: "Fix links in README.md for installation and roadmap",
    link: "https://github.com/p3d-project/persona-3-dual/pull/370",
    label: "#370",
  },
  {
    text: "redid animation fixes",
    link: "https://github.com/p3d-project/persona-3-dual/pull/372",
    label: "#372",
  },
  {
    text: "Added art standard colors to custom palette and created TextColor enum",
    link: "https://github.com/p3d-project/persona-3-dual/pull/376",
    label: "#376",
  },
  {
    text: "Added Appear Function for Text",
    link: "https://github.com/p3d-project/persona-3-dual/pull/380",
    label: "#380",
  },
  {
    text: "Create CameraController",
    link: "https://github.com/p3d-project/persona-3-dual/pull/342",
    label: "#342",
  },
  {
    text: "Replaced console in menus with the text controller",
    link: "https://github.com/p3d-project/persona-3-dual/pull/389",
    label: "#389",
  },
  {
    text: "create enemy profiles / fix 2nd battle not finding participants bug",
    link: "https://github.com/p3d-project/persona-3-dual/pull/388",
    label: "#388",
  },
  {
    text: "Fix Music Cutout or Game Reset on Camera Mode Switch",
    link: "https://github.com/p3d-project/persona-3-dual/pull/398",
    label: "#398",
  },
  {
    text: "Added rudimentary color switching to TextController.",
    link: "https://github.com/p3d-project/persona-3-dual/pull/400",
    label: "#400",
  },
  {
    text: "Reset menu hierarchy state on exit",
    link: "https://github.com/p3d-project/persona-3-dual/pull/399",
    label: "#399",
  },
  {
    text: "Deploy Doxygen via GitHub Action",
    link: "https://github.com/p3d-project/persona-3-dual/pull/403",
    label: "#403",
  },
  {
    text: "Added Text Styling",
    link: "https://github.com/p3d-project/persona-3-dual/pull/407",
    label: "#407",
  },
  {
    text: "Add Doxygen site styling",
    link: "https://github.com/p3d-project/persona-3-dual/pull/406",
    label: "#406",
  },
  {
    text: "Update Dialogue Converter for new Text Engine",
    link: "https://github.com/p3d-project/persona-3-dual/pull/409",
    label: "#409",
  },
  {
    text: "Added environments to Makefile clean target",
    link: "https://github.com/p3d-project/persona-3-dual/pull/411",
    label: "#411",
  },
  {
    text: "Migrate BaseMenu to MenuBackgroundScreen",
    link: "https://github.com/p3d-project/persona-3-dual/pull/413",
    label: "#413",
  },
  {
    text: "Clean up BaseView's references",
    link: "https://github.com/p3d-project/persona-3-dual/pull/415",
    label: "#415",
  },
  {
    text: "Port to BlocksDS SDK",
    link: "https://github.com/p3d-project/persona-3-dual/pull/421",
    label: "#421",
  },
  {
    text: "Replaced BattleController with BattleSystem",
    link: "https://github.com/p3d-project/persona-3-dual/pull/433",
    label: "#433",
  },
  {
    text: "Replaced CameraController with CameraSystem + MathManager",
    link: "https://github.com/p3d-project/persona-3-dual/pull/436",
    label: "#436",
  },
  {
    text: "Replaced CharacterController with MovementComponent",
    link: "https://github.com/p3d-project/persona-3-dual/pull/437",
    label: "#437",
  },
  {
    text: "Replaced DialogueController with DialogueComponent",
    link: "https://github.com/p3d-project/persona-3-dual/pull/444",
    label: "#444",
  },
  {
    text: "Replaced SaveController with SaveSystem + IOManager",
    link: "https://github.com/p3d-project/persona-3-dual/pull/445",
    label: "#445",
  },
  {
    text: "Replaced GraphicsController, SpriteController with GraphicsComponent",
    link: "https://github.com/p3d-project/persona-3-dual/pull/446",
    label: "#446",
  },
  {
    text: "Added updated icon",
    link: "https://github.com/p3d-project/persona-3-dual/pull/471",
    label: "#471",
  },
  {
    text: "Replaced TextController with TextManager, TextSystem, & TextComponent",
    link: "https://github.com/p3d-project/persona-3-dual/pull/455",
    label: "#455",
  },
  {
    text: "Fix new textures being visible on old environment when switching",
    link: "https://github.com/p3d-project/persona-3-dual/pull/478",
    label: "#478",
  },
  {
    text: "Activate / end camera and movement in menus",
    link: "https://github.com/p3d-project/persona-3-dual/pull/475",
    label: "#475",
  },
  {
    text: "Replaced UIController with UISystem, & created RenderManager",
    link: "https://github.com/p3d-project/persona-3-dual/pull/464",
    label: "#464",
  },
  {
    text: "Delete CONTRIBUTING.md",
    link: "https://github.com/p3d-project/persona-3-dual/pull/490",
    label: "#490",
  },
  {
    text: "Refactored BaseMenu to work with UISystem",
    link: "https://github.com/p3d-project/persona-3-dual/pull/479",
    label: "#479",
  },
  {
    text: "Add customizable close behavior to UIMenu classes",
    link: "https://github.com/p3d-project/persona-3-dual/pull/505",
    label: "#505",
  },
  {
    text: "Dialogue fix",
    link: "https://github.com/p3d-project/persona-3-dual/pull/506",
    label: "#506",
  },
  {
    text: "Updated version number in settings to v1.1.0",
    link: "https://github.com/p3d-project/persona-3-dual/pull/513",
    label: "#513",
  },
  {
    text: "Update README attributions",
    link: "https://github.com/p3d-project/persona-3-dual/pull/512",
    label: "#512",
  },
  {
    text: "Deleted tools/website folder",
    link: "https://github.com/p3d-project/persona-3-dual/pull/511",
    label: "#511",
  },
  {
    text: "Set correct camera configs for all Views",
    link: "https://github.com/p3d-project/persona-3-dual/pull/514",
    label: "#514",
  },
  {
    text: "TextComponent: Stop text animation bleeding on screen.",
    link: "https://github.com/p3d-project/persona-3-dual/pull/516",
    label: "#516",
  },
  {
    text: "Remove femc",
    link: "https://github.com/p3d-project/persona-3-dual/pull/517",
    label: "#517",
  },
  {
    text: "Rename .h headers to .hpp for C++ convention",
    link: "https://github.com/p3d-project/persona-3-dual/pull/520",
    label: "#520",
  },
  {
    text: "Migrate SignContractView to TextSystem",
    link: "https://github.com/p3d-project/persona-3-dual/pull/518",
    label: "#518",
  },
  {
    text: "Updated skyBackground, skyBackgroundSub to use 16 colour palette",
    link: "https://github.com/p3d-project/persona-3-dual/pull/522",
    label: "#522",
  },
  {
    text: "Updated font to more legible font, correct font sizes",
    link: "https://github.com/p3d-project/persona-3-dual/pull/524",
    label: "#524",
  },
  {
    text: "Reduce uisystem available slots",
    link: "https://github.com/p3d-project/persona-3-dual/pull/527",
    label: "#527",
  },
  {
    text: "Separate global structs/enums from structs/enums.hpp",
    link: "https://github.com/p3d-project/persona-3-dual/pull/504",
    label: "#504",
  },
  {
    text: "Fix memory leak",
    link: "https://github.com/p3d-project/persona-3-dual/pull/526",
    label: "#526",
  },
  {
    text: "EnvironmentView: Set glClearPolyID to 0 to remove outline border.",
    link: "https://github.com/p3d-project/persona-3-dual/pull/535",
    label: "#535",
  },
  {
    text: "Enhance UIScreen & dialogue logic",
    link: "https://github.com/p3d-project/persona-3-dual/pull/538",
    label: "#538",
  },
  {
    text: "Remove duplicate sassert call in TextComponent::configureText",
    link: "https://github.com/p3d-project/persona-3-dual/pull/562",
    label: "#562",
  },
  {
    text: "Auto-derive text spacing from font size",
    link: "https://github.com/p3d-project/persona-3-dual/pull/561",
    label: "#561",
  },
  {
    text: "Replace floats with fixed point math",
    link: "https://github.com/p3d-project/persona-3-dual/pull/547",
    label: "#547",
  },
  {
    text: "Rename menu component files from [name]Component to [name]Menu",
    link: "https://github.com/p3d-project/persona-3-dual/pull/565",
    label: "#565",
  },
  {
    text: "Write new Model Conversion script (glb2model.py)",
    link: "https://github.com/p3d-project/persona-3-dual/pull/537",
    label: "#537",
  },
  {
    text: "Bump pillow from 12.1.1 to 12.3.0 in /tools in the pip group across 1 directory",
    link: "https://github.com/p3d-project/persona-3-dual/pull/569",
    label: "#569",
  },
  {
    text: "Migrate makefiles to CMake",
    link: "https://github.com/p3d-project/persona-3-dual/pull/515",
    label: "#515",
  },
  {
    text: "PauseMenu: Remove obsolete debug dialogue logic.",
    link: "https://github.com/p3d-project/persona-3-dual/pull/571",
    label: "#571",
  },
  {
    text: "Fix ignored selections in Battle Menu",
    link: "https://github.com/p3d-project/persona-3-dual/pull/579",
    label: "#579",
  },
  {
    text: "Create RenderManager Class for 3D Rendering",
    link: "https://github.com/p3d-project/persona-3-dual/pull/578",
    label: "#578",
  },
  {
    text: "Fix videos stopping after a few seconds",
    link: "https://github.com/p3d-project/persona-3-dual/pull/580",
    label: "#580",
  },
  {
    text: "Add new Intro",
    link: "https://github.com/p3d-project/persona-3-dual/pull/584",
    label: "#584",
  },
  {
    text: "Create new audio system",
    link: "https://github.com/p3d-project/persona-3-dual/pull/585",
    label: "#585",
  },
  {
    text: "Remove camera test",
    link: "https://github.com/p3d-project/persona-3-dual/pull/590",
    label: "#590",
  },
  {
    text: "Replace all instances of MusicController with new audio system",
    link: "https://github.com/p3d-project/persona-3-dual/pull/591",
    label: "#591",
  },
  {
    text: "Use alias in deploy command to comment once",
    link: "https://github.com/p3d-project/persona-3-dual/pull/603",
    label: "#603",
  },
  {
    text: "Fix data abort crash in battle",
    link: "https://github.com/p3d-project/persona-3-dual/pull/602",
    label: "#602",
  },
  {
    text: "Fix debug menu losing input focus after selecting a toggle option.",
    link: "https://github.com/p3d-project/persona-3-dual/pull/589",
    label: "#589",
  },
  {
    text: "Updated in-game P3D logo",
    link: "https://github.com/p3d-project/persona-3-dual/pull/605",
    label: "#605",
  },
  {
    text: "Fixed battle not playing music after first encounter",
    link: "https://github.com/p3d-project/persona-3-dual/pull/604",
    label: "#604",
  },
  {
    text: "Added recommended & auto-installable extensions",
    link: "https://github.com/p3d-project/persona-3-dual/pull/606",
    label: "#606",
  },
  {
    text: "Fix off-center text in Intro View",
    link: "https://github.com/p3d-project/persona-3-dual/pull/611",
    label: "#611",
  },
  {
    text: "Unload old font before loading new font",
    link: "https://github.com/p3d-project/persona-3-dual/pull/612",
    label: "#612",
  },
  {
    text: "Add MeshComponent for rendering static meshes",
    link: "https://github.com/p3d-project/persona-3-dual/pull/607",
    label: "#607",
  },
  {
    text: "Change MathManager atan2 to use BlocksDS atan2 implementation",
    link: "https://github.com/p3d-project/persona-3-dual/pull/615",
    label: "#615",
  },
  {
    text: "Add timer util",
    link: "https://github.com/p3d-project/persona-3-dual/pull/610",
    label: "#610",
  },
  {
    text: "Add version number save data",
    link: "https://github.com/p3d-project/persona-3-dual/pull/616",
    label: "#616",
  },
  {
    text: "Fix main menu audio popping",
    link: "https://github.com/p3d-project/persona-3-dual/pull/644",
    label: "#644",
  },
  {
    text: "Fix battle affinity array bounds",
    link: "https://github.com/p3d-project/persona-3-dual/pull/645",
    label: "#645",
  },
  {
    text: "Add new SignContract UI",
    link: "https://github.com/p3d-project/persona-3-dual/pull/646",
    label: "#646",
  },
  {
    text: "Add new HUD UI",
    link: "https://github.com/p3d-project/persona-3-dual/pull/647",
    label: "#647",
  },
  {
    text: "Update YouTube link in README.md with link to channel, new image",
    link: "https://github.com/p3d-project/persona-3-dual/pull/652",
    label: "#652",
  },
  {
    text: "Improve SignContract UI",
    link: "https://github.com/p3d-project/persona-3-dual/pull/651",
    label: "#651",
  },
  {
    text: "Fix CMake clean not deleting generated files in data folder",
    link: "https://github.com/p3d-project/persona-3-dual/pull/620",
    label: "#620",
  },
  {
    text: "Add stair support",
    link: "https://github.com/p3d-project/persona-3-dual/pull/654",
    label: "#654",
  },
  {
    text: "Create audioDb, and add Milestone 2 music in-game",
    link: "https://github.com/p3d-project/persona-3-dual/pull/656",
    label: "#656",
  },
  {
    text: "Support UI Animations",
    link: "https://github.com/p3d-project/persona-3-dual/pull/643",
    label: "#643",
  },
  {
    text: "Use unique_ptr for TextComponent's appearing text",
    link: "https://github.com/p3d-project/persona-3-dual/pull/658",
    label: "#658",
  },
  {
    text: "Add new Pause Menu UI",
    link: "https://github.com/p3d-project/persona-3-dual/pull/648",
    label: "#648",
  },
  {
    text: "Add standardized logging",
    link: "https://github.com/p3d-project/persona-3-dual/pull/661",
    label: "#661",
  },
  {
    text: "Added font licenses",
    link: "https://github.com/p3d-project/persona-3-dual/pull/665",
    label: "#665",
  },
  {
    text: "Add return to menu button",
    link: "https://github.com/p3d-project/persona-3-dual/pull/670",
    label: "#670",
  },
  {
    text: 'Fix text position of "early morning" moving',
    link: "https://github.com/p3d-project/persona-3-dual/pull/671",
    label: "#671",
  },
  {
    text: "Fix screen transition artifacts",
    link: "https://github.com/p3d-project/persona-3-dual/pull/674",
    label: "#674",
  },
  {
    text: "Bump pillow from 12.3.0 to 13.0.0 in /tools in the pip group across 1 directory",
    link: "https://github.com/p3d-project/persona-3-dual/pull/666",
    label: "#666",
  },
  {
    text: "Replace #defines with constexpr",
    link: "https://github.com/p3d-project/persona-3-dual/pull/675",
    label: "#675",
  },
  {
    text: "Add custom text box x-axis boundary",
    link: "https://github.com/p3d-project/persona-3-dual/pull/678",
    label: "#678",
  },
  {
    text: "Refactor MENU_BIND macro to constexpr",
    link: "https://github.com/p3d-project/persona-3-dual/pull/680",
    label: "#680",
  },
  {
    text: "Fix text being cleared after battle ends",
    link: "https://github.com/p3d-project/persona-3-dual/pull/681",
    label: "#681",
  },
  {
    text: "Added new music tracks",
    link: "https://github.com/p3d-project/persona-3-dual/pull/684",
    label: "#684",
  },
];
