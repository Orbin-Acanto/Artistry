import EventGuidePage from "@/components/EventGuidePage";
import { mitzvahGuide } from "@/data/event-guides";
import { guideMetadata } from "@/lib/seo";

export const metadata = guideMetadata(mitzvahGuide);

export default function BarBatMitzvahPage() {
  return <EventGuidePage guide={mitzvahGuide} />;
}
