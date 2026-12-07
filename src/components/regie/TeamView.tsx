import Link from "next/link";
import { ASSIGNMENT_STATUS_LABEL, formatShortDate, initials } from "@/lib/regie/format";
import type { TechnicianRow } from "@/lib/regie/types";

export default function TeamView({ people }: { people: TechnicianRow[] }) {
  return (
    <>
      <div className="page-head">
        <div>
          <p className="crumb">Équipes</p>
          <h1>Techniciens et affectations</h1>
        </div>
      </div>

      <div className="tech-grid">
        {people.map((person) => (
          <article key={person.id} className="panel tech-card">
            <div className="member">
              <span className="avatar" aria-hidden="true">
                {initials(person.name)}
              </span>
              <span className="member-info">
                <strong>{person.name}</strong>
                <span className="subtle">{person.role}</span>
              </span>
            </div>
            <div className="skills">
              {person.skills.map((skill) => (
                <span key={skill} className="pill neutral">
                  {skill}
                </span>
              ))}
            </div>
            <div>
              {person.assignments.length === 0 ? (
                <p className="subtle">Disponible : aucune affectation à venir.</p>
              ) : (
                person.assignments.map((a) => (
                  <div key={a.eventId} className="tech-assign">
                    <Link href={`/regie/evenements/${a.eventId}`}>
                      {formatShortDate(a.startsAt)} · {a.eventName}
                    </Link>
                    <span className={`pill ${a.status === "confirme" ? "ok" : "warn"}`}>
                      {ASSIGNMENT_STATUS_LABEL[a.status]}
                    </span>
                  </div>
                ))
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
