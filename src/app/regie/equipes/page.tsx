import TeamView from "@/components/regie/TeamView";
import { getTechnicians } from "@/lib/regie/queries";

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const people = await getTechnicians();
  return <TeamView people={people} />;
}
