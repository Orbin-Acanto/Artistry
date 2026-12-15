import EventGuidePage from "@/components/EventGuidePage";
import { smallWeddingGuide } from "@/data/event-guides";
import { guideMetadata } from "@/lib/seo";

export const metadata = guideMetadata(smallWeddingGuide);

export default function SmallWeddingsPage() {
  return <EventGuidePage guide={smallWeddingGuide} />;
}
