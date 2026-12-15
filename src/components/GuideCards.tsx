import Image from "next/image";
import Link from "next/link";
import type { EventGuide } from "@/data/event-guides";

export default function GuideCards({ guides }: { guides: EventGuide[] }) {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 ${
        guides.length % 3 === 0 ? "lg:grid-cols-3" : ""
      }`}
    >
      {guides.map((guide) => (
        <Link key={guide.path} href={guide.path} className="group block">
          <div className="relative aspect-[3/2] overflow-hidden mb-4">
            <Image
              src={guide.hero.image}
              alt={guide.hero.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 50vw"
            />
          </div>
          <h3 className="font-display text-xl md:text-2xl text-primary-dark mb-2 group-hover:text-primary transition-colors">
            {guide.name}
          </h3>
          <p className="font-body text-sm text-charcoal/70 leading-relaxed">
            {guide.hero.description}
          </p>
        </Link>
      ))}
    </div>
  );
}
