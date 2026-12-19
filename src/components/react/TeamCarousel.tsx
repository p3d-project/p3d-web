import { useEffect, useRef, useState, type CSSProperties } from "react";
import cogSvg from "../../assets/Cog.svg?url";
import { silhouetteSrc, TEAM_SELECTED_EVENT, TEAMS } from "../../lib/teams";

const COG_VIEWBOX = 3400;
const DESC_CIRCLE_PCT = (748 / COG_VIEWBOX) * 100;
// Internal gear pieces were designed against the original 216.15vw-wide
// desktop stage. Keep them proportional to the fixed stage at each breakpoint.
const DESKTOP_STAGE_WIDTH = 216.15;

const pct = (value: number) => `${((value / COG_VIEWBOX) * 100).toFixed(3)}%`;
const stageCqw = (referenceVw: number) =>
  `${((referenceVw / DESKTOP_STAGE_WIDTH) * 100).toFixed(3)}cqw`;

const MOBILE = {
  descCenter: { x: 1398.6, y: 711.7 },
} as const;

const DESKTOP = {
  descCenter: { x: 1390, y: 730 },
  titleCenter: { x: 1300, y: 280 },
  silhouettes: { x: 580, y: 900 },
} as const;

const marginFor = (count: number) =>
  count === 3 ? -8.333 : count === 2 ? -10 : -3.333;

const DEGREES_PER_STEP = 60;
const DURATION = 520;
const REDUCED_FADE_OUT = 160;
const REDUCED_FADE_IN = 220;

// Revolver-index motion: a fast throw that overshoots the next chamber,
// clicks back past center, then settles into the detent.
const ROTATION_KEYS = [
  { offset: 0, progress: 0, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
  { offset: 0.4, progress: 1.06, easing: "cubic-bezier(0.3, 0, 0.2, 1)" },
  {
    offset: 0.66,
    progress: 0.98,
    easing: "cubic-bezier(0.25, 0.75, 0.3, 1)",
  },
  { offset: 1, progress: 1, easing: "linear" },
] as const;

const rotationFrames = (startAngle: number, deltaAngle: number): Keyframe[] =>
  ROTATION_KEYS.map(({ offset, progress, easing }) => ({
    offset,
    easing,
    transform: `rotate(${startAngle + deltaAngle * progress}deg)`,
  }));

const mod = (value: number, length: number) =>
  ((value % length) + length) % length;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const MOBILE_TITLE_STYLE = {
  WebkitTextStroke: "5px var(--color-light-blue)",
  color: "var(--color-primary)",
  paintOrder: "stroke fill",
} as CSSProperties;

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 148 178"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M66.144 174.088C70.0258 178.017 76.3574 178.055 80.2859 174.173L144.305 110.916C148.234 107.034 148.272 100.702 144.39 96.7739C140.508 92.8453 134.177 92.8074 130.248 96.6892L73.342 152.918L17.1132 96.0117C13.2314 92.0832 6.89988 92.0453 2.97132 95.9271C-0.957233 99.8088 -0.995146 106.14 2.88664 110.069L66.144 174.088ZM74.2573 0.0598755L64.2575 -3.67779e-06L63.2575 167L73.2573 167.06L83.2571 167.12L84.2571 0.119755L74.2573 0.0598755Z" />
    </svg>
  );
}

export default function TeamCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const cogRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const panelsRef = useRef<Array<HTMLDivElement | null>>([]);
  const activeIndexRef = useRef(0);
  const rotationStepRef = useRef(0);
  const animatingRef = useRef(false);
  const activeAnimationsRef = useRef<Animation[]>([]);
  const runIdRef = useRef(0);

  const currentTeam = TEAMS[activeIndex];
  const prevTeam = TEAMS[mod(activeIndex - 1, TEAMS.length)];
  const nextTeam = TEAMS[mod(activeIndex + 1, TEAMS.length)];

  const setPanels = (index: number) => {
    panelsRef.current.forEach((panel, panelIndex) => {
      if (!panel) return;
      const active = panelIndex === index;
      panel.dataset.active = String(active);
      panel.setAttribute("aria-hidden", String(!active));
      panel.style.transform = "";
      panel.style.opacity = "";
    });
  };

  const registerAnimations = (animations: Animation[]) => {
    activeAnimationsRef.current = animations;
    return animations;
  };

  const cancelAnimations = () => {
    const animations = activeAnimationsRef.current;
    activeAnimationsRef.current = [];
    animations.forEach((animation) => {
      try {
        animation.cancel();
      } catch {
        // Already finished or cancelled.
      }
    });
  };

  const resetChrome = () => {
    const cog = cogRef.current;
    if (cog) {
      cog.style.transform = `rotate(${rotationStepRef.current * DEGREES_PER_STEP}deg)`;
    }
    setPanels(activeIndexRef.current);
    const title = titleRef.current;
    if (title) {
      title.textContent = TEAMS[activeIndexRef.current]?.name ?? "";
      title.style.transform = "";
      title.style.opacity = "";
    }
  };

  const animateTitle = async (
    name: string,
    direction: number,
    runId: number,
    runAnimations: Animation[],
  ) => {
    const title = titleRef.current;
    if (!title || title.offsetParent === null) return;

    const out = title.animate(
      [
        { opacity: 1, transform: "translateX(0) rotate(0deg)" },
        {
          opacity: 0,
          transform: `translateX(${direction * 28}px) rotate(${direction * 3}deg)`,
        },
      ],
      {
        duration: DURATION * 0.4,
        easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        fill: "forwards",
      },
    );
    runAnimations.push(out);
    try {
      await out.finished;
    } catch {
      return;
    }
    if (runId !== runIdRef.current) return;

    title.textContent = name;
    const enter = title.animate(
      [
        {
          offset: 0,
          opacity: 0,
          transform: `translateX(${-direction * 28}px) rotate(${-direction * 3}deg)`,
          easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
        },
        {
          offset: 0.433,
          opacity: 1,
          transform: `translateX(${direction * 2}px) rotate(${direction * 0.25}deg)`,
          easing: "cubic-bezier(0.25, 0.75, 0.3, 1)",
        },
        {
          offset: 1,
          opacity: 1,
          transform: "translateX(0) rotate(0deg)",
        },
      ],
      { duration: DURATION * 0.6, fill: "forwards" },
    );
    runAnimations.push(enter);
    out.cancel();
    try {
      await enter.finished;
    } catch {
      return;
    }
    if (runId !== runIdRef.current) return;
    title.style.transform = "";
    title.style.opacity = "";
    enter.cancel();
  };

  // Reduced motion: no rotation, no transforms, only an opacity fade out/in.
  // The cog transform is intentionally left untouched.
  const fadeTeamChange = async (
    newIndex: number,
    outgoing: HTMLElement,
    incoming: HTMLElement,
    nextName: string,
    runId: number,
  ) => {
    const title = titleRef.current;

    incoming.dataset.active = "false";
    incoming.setAttribute("aria-hidden", "true");
    outgoing.dataset.active = "true";
    outgoing.setAttribute("aria-hidden", "false");

    const titleVisible = Boolean(title && title.offsetParent !== null);
    const outAnimations: Animation[] = [
      outgoing.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: REDUCED_FADE_OUT,
        easing: "ease-out",
        fill: "forwards",
      }),
    ];
    if (title && titleVisible) {
      outAnimations.push(
        title.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: REDUCED_FADE_OUT,
          easing: "ease-out",
          fill: "forwards",
        }),
      );
    }
    registerAnimations(outAnimations);

    await Promise.all(
      outAnimations.map((animation) =>
        animation.finished.catch(() => undefined),
      ),
    );
    if (runId !== runIdRef.current) return;

    if (title) title.style.opacity = "0";
    outAnimations.forEach((animation) => animation.cancel());
    outgoing.dataset.active = "false";
    outgoing.setAttribute("aria-hidden", "true");
    outgoing.style.opacity = "";

    incoming.style.opacity = "0";
    incoming.dataset.active = "true";
    incoming.setAttribute("aria-hidden", "false");
    if (title) title.textContent = nextName;
    activeIndexRef.current = newIndex;

    const inAnimations: Animation[] = [
      incoming.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: REDUCED_FADE_IN,
        easing: "ease-in",
        fill: "forwards",
      }),
    ];
    if (title && titleVisible) {
      inAnimations.push(
        title.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: REDUCED_FADE_IN,
          easing: "ease-in",
          fill: "forwards",
        }),
      );
    }
    registerAnimations(inAnimations);

    await Promise.all(
      inAnimations.map((animation) =>
        animation.finished.catch(() => undefined),
      ),
    );
    if (runId !== runIdRef.current) return;

    setPanels(newIndex);
    if (title) {
      title.style.transform = "";
      title.style.opacity = "";
    }
    inAnimations.forEach((animation) => animation.cancel());
    activeAnimationsRef.current = [];

    animatingRef.current = false;
    setActiveIndex(newIndex);
    setAnimating(false);
  };

  const render = (newIndex: number, stepDelta: number) => {
    if (!TEAMS.length || animatingRef.current) return;
    const currentIndex = activeIndexRef.current;
    if (newIndex === currentIndex) return;

    const outgoing = panelsRef.current[currentIndex];
    const incoming = panelsRef.current[newIndex];
    const nextName = TEAMS[newIndex].name;
    if (!outgoing || !incoming || outgoing === incoming) return;

    const runId = ++runIdRef.current;
    animatingRef.current = true;
    setAnimating(true);

    if (prefersReducedMotion()) {
      void fadeTeamChange(newIndex, outgoing, incoming, nextName, runId);
      return;
    }

    const oldAngle = rotationStepRef.current * DEGREES_PER_STEP;
    const nextStep = rotationStepRef.current + stepDelta;
    const newAngle = nextStep * DEGREES_PER_STEP;
    const deltaAngle = stepDelta * DEGREES_PER_STEP;

    outgoing.dataset.active = "true";
    outgoing.setAttribute("aria-hidden", "true");
    incoming.dataset.active = "true";
    incoming.setAttribute("aria-hidden", "false");

    // The outgoing panel rotates with the wheel and the incoming panel
    // rotates in from the previous cog position, so name, description and
    // silhouettes all travel with the cog.
    const cog = cogRef.current;
    const cogAnimation = cog?.animate(rotationFrames(oldAngle, deltaAngle), {
      duration: DURATION,
      fill: "forwards",
    });
    const outgoingAnimation = outgoing.animate(
      ROTATION_KEYS.map(({ offset, progress, easing }) => ({
        offset,
        easing,
        transform: `rotate(${deltaAngle * progress}deg)`,
        opacity: offset >= 0.66 ? 0 : 1,
      })),
      { duration: DURATION, fill: "forwards" },
    );
    const incomingAnimation = incoming.animate(
      ROTATION_KEYS.map(({ offset, progress, easing }) => ({
        offset,
        easing,
        transform: `rotate(${-deltaAngle + deltaAngle * progress}deg)`,
        opacity: offset === 0 ? 0 : 1,
      })),
      { duration: DURATION, fill: "forwards" },
    );

    const animations = [
      cogAnimation,
      outgoingAnimation,
      incomingAnimation,
    ].filter((animation): animation is Animation => Boolean(animation));
    const runAnimations = registerAnimations([...animations]);
    const titleAnimation = animateTitle(
      nextName,
      Math.sign(stepDelta),
      runId,
      runAnimations,
    );

    Promise.all([
      ...animations.map((animation) =>
        animation.finished.catch(() => undefined),
      ),
      titleAnimation,
    ]).then(() => {
      if (runId !== runIdRef.current) return;

      // Apply the resting state before releasing the animations.
      rotationStepRef.current = nextStep;
      activeIndexRef.current = newIndex;
      if (cog) cog.style.transform = `rotate(${newAngle}deg)`;
      setPanels(newIndex);
      const title = titleRef.current;
      if (title) {
        title.textContent = nextName;
        title.style.transform = "";
        title.style.opacity = "";
      }
      runAnimations.forEach((animation) => {
        try {
          animation.cancel();
        } catch {
          // Already finished.
        }
      });
      activeAnimationsRef.current = [];

      animatingRef.current = false;
      setActiveIndex(newIndex);
      setAnimating(false);
    });
  };

  const handlePrev = () => {
    render(mod(activeIndexRef.current - 1, TEAMS.length), -1);
  };

  const handleNext = () => {
    render(mod(activeIndexRef.current + 1, TEAMS.length), 1);
  };

  useEffect(() => {
    const handleTeamSelected = (event: Event) => {
      const teamId = (event as CustomEvent<string>).detail;
      const targetIndex = TEAMS.findIndex((team) => team.id === teamId);
      if (targetIndex === -1) return;

      // Rotate the shorter way to a directly selected team.
      let diff = targetIndex - activeIndexRef.current;
      if (diff > TEAMS.length / 2) diff -= TEAMS.length;
      if (diff < -TEAMS.length / 2) diff += TEAMS.length;
      if (diff !== 0) render(targetIndex, diff);
    };

    const handlePageShow = () => {
      runIdRef.current += 1;
      cancelAnimations();
      animatingRef.current = false;
      setAnimating(false);
      setActiveIndex(activeIndexRef.current);
      resetChrome();
    };

    window.addEventListener(TEAM_SELECTED_EVENT, handleTeamSelected);
    window.addEventListener("pageshow", handlePageShow);
    resetChrome();

    return () => {
      window.removeEventListener(TEAM_SELECTED_EVENT, handleTeamSelected);
      window.removeEventListener("pageshow", handlePageShow);
      runIdRef.current += 1;
      cancelAnimations();
    };
  }, []);

  return (
    <section
      id="team"
      className="bg-dark-navy-blue relative z-10 w-full scroll-mt-16 overflow-hidden pt-10 pb-0 sm:pt-12"
    >
      <h2 className="sr-only">Team details</h2>

      <div className="p3d-container mb-1 w-full sm:mb-2">
        <a
          href="https://docs.p3dual.com/guides/team-application/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-secondary font-bmspace text-dark-navy-blue hover:bg-secondary-dark inline-flex w-full cursor-pointer items-center justify-center px-6 py-4 text-center text-2xl transition-colors duration-200 hover:text-white md:py-5 lg:text-3xl xl:py-6"
        >
          Join Now!
        </a>
      </div>

      <div
        className="relative mt-8 flex h-[600px] w-full flex-col items-center overflow-hidden pt-5 md:mt-6 md:h-[529px] lg:h-[705px] xl:h-[880px]"
        data-team-carousel=""
      >
        <div className="p3d-container relative z-10 mt-2 flex w-full items-center justify-between md:mt-1.5">
          <button
            type="button"
            data-team-prev=""
            disabled={animating}
            onClick={handlePrev}
            aria-label={`Go to ${prevTeam.name}`}
            className="group inline-flex cursor-pointer items-center gap-2 bg-transparent transition-all duration-300 hover:-translate-x-2 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-3 md:gap-2.5"
          >
            <div className="text-secondary size-7 rotate-90 transition-transform duration-300 group-hover:scale-115 sm:size-8">
              <ArrowIcon className="h-full w-full" />
            </div>
            <span
              data-team-prev-label=""
              className="font-noto-sans text-secondary inline-block text-base font-bold sm:text-lg"
            >
              {prevTeam.name}
            </span>
          </button>

          <button
            type="button"
            data-team-next=""
            disabled={animating}
            onClick={handleNext}
            aria-label={`Go to ${nextTeam.name}`}
            className="group inline-flex cursor-pointer items-center gap-2 bg-transparent transition-all duration-300 hover:translate-x-2 disabled:cursor-not-allowed disabled:opacity-40 sm:gap-3 md:gap-2.5"
          >
            <span
              data-team-next-label=""
              className="font-noto-sans text-secondary inline-block text-base font-bold sm:text-lg"
            >
              {nextTeam.name}
            </span>
            <div className="text-secondary size-7 -rotate-90 transition-transform duration-300 group-hover:scale-115 sm:size-8">
              <ArrowIcon className="h-full w-full" />
            </div>
          </button>
        </div>

        <div className="pointer-events-none relative z-10 mt-4 mb-2 flex w-full justify-center md:hidden">
          <p
            ref={titleRef}
            data-team-title=""
            className="font-noto-sans text-5xl font-black tracking-[0.07em] whitespace-nowrap uppercase"
            style={MOBILE_TITLE_STYLE}
          >
            {currentTeam.name}
          </p>
        </div>

        <p className="sr-only" aria-live="polite" data-team-status="">
          Showing {currentTeam.name} team
        </p>

        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="@container absolute -bottom-[863px] left-1/2 mb-4 h-[1244px] w-[1244px] -translate-x-1/2 md:top-[calc(157%+1px)] md:bottom-auto md:mb-0 md:h-[1660px] md:w-[1660px] md:-translate-x-[34%] md:-translate-y-1/2 lg:h-[2213px] lg:w-[2213px] xl:h-[2767px] xl:w-[2767px]">
            <div className="relative h-full w-full rotate-[17deg] md:rotate-0">
              <div
                ref={cogRef}
                className="cog-rotation relative h-full w-full"
                data-team-cog=""
              >
                <img
                  src={cogSvg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 h-full w-full object-contain"
                  style={{
                    willChange: "transform",
                    backfaceVisibility: "hidden",
                    contain: "strict",
                  }}
                />
              </div>

              {TEAMS.map((team, index) => {
                const active = index === activeIndex;
                return (
                  <div
                    key={team.id}
                    ref={(node) => {
                      panelsRef.current[index] = node;
                    }}
                    className="team-panel pointer-events-none absolute inset-0 z-[1]"
                    data-team-panel=""
                    data-team-id={team.id}
                    data-team-name={team.name}
                    data-active={String(active)}
                    aria-hidden={!active}
                  >
                    <h3 className="sr-only">{team.name} team</h3>

                    <div
                      className="pointer-events-none absolute hidden md:block"
                      style={{
                        left: pct(DESKTOP.titleCenter.x),
                        top: pct(DESKTOP.titleCenter.y),
                        transform: "translate(-50%, -50%) rotate(-15deg)",
                      }}
                    >
                      <svg
                        viewBox="0 -45 800 190"
                        style={{
                          width: stageCqw(40.625),
                          height: stageCqw(8.33),
                        }}
                        aria-hidden="true"
                      >
                        <defs>
                          <path
                            id={`team-arc-${team.id}`}
                            d="M 20 135 A 1350 1350 0 0 1 780 135"
                            fill="none"
                          />
                        </defs>
                        <text
                          strokeWidth="8"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          style={
                            {
                              fill: "var(--color-primary)",
                              stroke: "var(--color-light-blue)",
                              fontFamily: "var(--font-noto-sans)",
                              fontWeight: 900,
                              fontSize: "114px",
                              letterSpacing: "0.08em",
                              paintOrder: "stroke fill",
                            } as CSSProperties
                          }
                        >
                          <textPath
                            href={`#team-arc-${team.id}`}
                            startOffset="50%"
                            textAnchor="middle"
                          >
                            {team.name.toUpperCase()}
                          </textPath>
                        </text>
                      </svg>
                    </div>

                    <div
                      className="pointer-events-none absolute hidden md:block"
                      style={{
                        left: pct(DESKTOP.silhouettes.x),
                        top: pct(DESKTOP.silhouettes.y),
                        transform: "translate(-28%, -100%)",
                      }}
                    >
                      <div className="flex items-end justify-start">
                        {team.silhouettesBlue.map((sil, silIndex) => (
                          <img
                            key={sil.alt}
                            src={silhouetteSrc(sil.src)}
                            alt={sil.alt}
                            loading="lazy"
                            decoding="async"
                            className="relative z-10 w-auto object-contain"
                            style={{
                              height: stageCqw(
                                (sil.heightDesktop *
                                  (sil.carousel?.scale ?? 2.2)) /
                                  19.2,
                              ),
                              transform: `translateX(${stageCqw((sil.carousel?.x ?? -75) / 19.2)})`,
                              marginRight:
                                silIndex === team.silhouettesBlue.length - 1
                                  ? 0
                                  : stageCqw(
                                      marginFor(team.silhouettesBlue.length),
                                    ),
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div
                      className="absolute z-[2] flex items-center justify-center md:hidden"
                      style={{
                        left: pct(MOBILE.descCenter.x),
                        top: pct(MOBILE.descCenter.y),
                        width: `${(DESC_CIRCLE_PCT * 0.88).toFixed(3)}%`,
                        aspectRatio: "1 / 1.7",
                        transform: "translate(-50%, -50%) rotate(-17deg)",
                        borderRadius: "50%",
                        overflow: "hidden",
                      }}
                    >
                      <div className="flex h-full w-full items-center justify-center text-center font-serif text-black">
                        <p
                          className="max-h-full max-w-full min-w-0 leading-[1.2] text-balance break-words"
                          style={{ fontSize: "clamp(10px, 1.066cqw, 15px)" }}
                        >
                          {team.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className="absolute z-[2] hidden items-center justify-center md:flex"
                      style={{
                        left: pct(DESKTOP.descCenter.x),
                        top: pct(DESKTOP.descCenter.y),
                        width: `${(DESC_CIRCLE_PCT * 0.78).toFixed(3)}%`,
                        aspectRatio: "1 / 1.35",
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <div className="flex h-full w-full items-center justify-center text-center font-serif text-black">
                        <p
                          className="leading-[1.2]"
                          style={{ fontSize: stageCqw(2.344) }}
                        >
                          {team.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
