import TeamCard from "./TeamCard";
import { TEAMS, TEAM_SELECTED_EVENT } from "../../lib/teams";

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
