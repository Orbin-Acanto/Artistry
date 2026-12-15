import EventGuidePage from "@/components/EventGuidePage";
import { holidayPartyGuide } from "@/data/event-guides";
import { guideMetadata } from "@/lib/seo";

export const metadata = guideMetadata(holidayPartyGuide);

export default function HolidayPartiesPage() {
  return <EventGuidePage guide={holidayPartyGuide} />;
}
