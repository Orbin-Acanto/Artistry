import EventGuidePage from "@/components/EventGuidePage";
import { outdoorWeddingGuide } from "@/data/event-guides";
import { guideMetadata } from "@/lib/seo";

export const metadata = guideMetadata(outdoorWeddingGuide);

export default function OutdoorWeddingsPage() {
  return <EventGuidePage guide={outdoorWeddingGuide} />;
}
