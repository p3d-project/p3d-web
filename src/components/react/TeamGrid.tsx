import { TEAM_SELECTED_EVENT, TEAMS } from "../../lib/teams";
import TeamCard from "./TeamCard";

export default function TeamGrid() {
  const handleTeamSelect = (teamId: string) => {
    window.dispatchEvent(
      new CustomEvent(TEAM_SELECTED_EVENT, { detail: teamId }),
    );
  };

  return (
    <div className="team-grid w-full">
      {TEAMS.map((team) => (
        <TeamCard key={team.id} team={team} onSelect={handleTeamSelect} />
      ))}
    </div>
  );
}
