import type { CSSProperties } from "react";
import { silhouetteSrc, type TeamData } from "../../lib/teams";

interface Props {
  team: TeamData;
  onSelect: (teamId: string) => void;
}

export default function TeamCard({ team, onSelect }: Props) {
  return (
    <a
      href="#team"
      data-team={team.id}
      aria-label={`View ${team.name} team`}
      onClick={() => onSelect(team.id)}
      className="group mx-auto flex h-full w-full min-w-0 origin-center scale-75 flex-col items-center justify-between border-0 bg-transparent p-0 text-center transition-transform duration-200 select-none sm:scale-100"
      style={{ gridArea: team.area }}
    >
      <h3 className="font-noto-sans text-dark-navy-blue mb-2 w-full px-1 text-base font-black break-words whitespace-normal transition-transform duration-200 group-hover:scale-105 sm:text-lg lg:text-lg xl:text-2xl">
        {team.name}
      </h3>

      <div className="flex w-full min-w-0 items-end justify-center gap-1.5 lg:gap-3">
        {team.silhouettes.map((sil) => (
          <img
            key={sil.alt}
            src={silhouetteSrc(sil.src)}
            alt={sil.alt}
            loading="eager"
            decoding="async"
            className="h-[var(--h-md)] w-auto max-w-full object-contain object-bottom transition-transform duration-200 group-hover:scale-105 lg:h-[var(--h-lg)] xl:h-[var(--h-xl)]"
            style={
              {
                "--h-md": `${sil.heightMobile}px`,
                "--h-lg": `${Math.round(sil.heightDesktop * 0.65)}px`,
                "--h-xl": `${Math.round(sil.heightDesktop * 0.82)}px`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </a>
  );
}
