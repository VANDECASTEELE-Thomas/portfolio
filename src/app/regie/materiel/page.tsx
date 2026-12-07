import StockView from "@/components/regie/StockView";
import { toInputDate } from "@/lib/regie/format";
import { getStock } from "@/lib/regie/queries";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ date?: string }> };

export default async function StockPage({ searchParams }: Props) {
  const { date } = await searchParams;
  const day = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : toInputDate();
  const rows = await getStock(day);
  return <StockView rows={rows} day={day} />;
}
