import { toggleAssignment } from "@/lib/regie/actions";
import { ASSIGNMENT_STATUS_LABEL, initials } from "@/lib/regie/format";
import type { TeamMember } from "@/lib/regie/types";

type Props = { eventId: number; team: TeamMember[] };

export default function TeamPanel({ eventId, team }: Props) {
  const confirmed = team.filter((member) => member.status === "confirme").length;
  return (
    <section className="panel" style={{ flex: "1 1 320px" }} aria-labelledby="team-title">
      <div className="panel-head">
        <h2 id="team-title">Équipe affectée</h2>
        <span className="subtle">
          {confirmed} / {team.length} confirmés
        </span>
      </div>
      <div className="panel-pad">
        {team.length === 0 ? (
          <p className="subtle">Personne n&apos;est encore affecté.</p>
        ) : (
          <ul className="list">
            {team.map((member) => (
              <li key={member.assignmentId} className="member">
                <span className="avatar" aria-hidden="true">
                  {initials(member.name)}
                </span>
                <span className="member-info">
                  <strong>{member.name}</strong>
                  <span className="subtle">{member.role}</span>
                </span>
                <form action={toggleAssignment.bind(null, member.assignmentId, eventId)}>
                  <button
                    type="submit"
                    className={`btn-r${member.status === "confirme" ? " on" : ""}`}
                    aria-label={`${member.name} : ${ASSIGNMENT_STATUS_LABEL[member.status]}, cliquer pour changer`}
                  >
                    {ASSIGNMENT_STATUS_LABEL[member.status]}
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
