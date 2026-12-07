import DashboardView from "@/components/regie/DashboardView";
import { getDashboard } from "@/lib/regie/queries";

export const dynamic = "force-dynamic";

export default async function RegieDashboardPage() {
  const data = await getDashboard();
  return <DashboardView data={data} />;
}
