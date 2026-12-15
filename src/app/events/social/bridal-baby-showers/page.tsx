import EventGuidePage from "@/components/EventGuidePage";
import { showerGuide } from "@/data/event-guides";
import { guideMetadata } from "@/lib/seo";

export const metadata = guideMetadata(showerGuide);

export default function ShowersPage() {
  return <EventGuidePage guide={showerGuide} />;
}
