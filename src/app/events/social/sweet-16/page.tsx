import EventGuidePage from "@/components/EventGuidePage";
import { sweet16Guide } from "@/data/event-guides";
import { guideMetadata } from "@/lib/seo";

export const metadata = guideMetadata(sweet16Guide);

export default function Sweet16Page() {
  return <EventGuidePage guide={sweet16Guide} />;
}
