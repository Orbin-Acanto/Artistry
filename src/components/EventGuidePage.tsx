import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import FaqList from "@/components/ui/FaqList";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import type { EventGuide } from "@/data/event-guides";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

export default function EventGuidePage({ guide }: { guide: EventGuide }) {
  const trail = [
    { name: "Events", path: "/events" },
    guide.parent,
    { name: guide.name, path: guide.path },
  ];
  const parents = [{ name: "Home", path: "/" }, ...trail.slice(0, -1)];
  const fourSpaces = guide.spaces.items.length === 4;

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <JsonLd data={faqJsonLd(guide.faqs)} />
      <PageHero
        label={guide.parent.name}
        title={guide.hero.title}
        description={guide.hero.description}
        imageSrc={guide.hero.image}
        imageAlt={guide.hero.alt}
      />

      {/* Intro */}
      <section className="bg-cream py-10 md:py-section px-6">
        <div className="max-w-8xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8 md:mb-12">
            <ol className="flex flex-wrap gap-x-2 gap-y-1 font-body text-xs tracking-wide text-charcoal/65">
              {parents.map((crumb) => (
                <li key={crumb.path} className="flex gap-2">
                  <Link
                    href={crumb.path}
                    className="hover:text-primary hover:underline underline-offset-4"
                  >
                    {crumb.name}
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
              ))}
              <li aria-current="page">{guide.name}</li>
            </ol>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <SectionHeader
                label={guide.intro.label}
                title={guide.intro.title}
                description={guide.intro.answer}
              />
              {guide.intro.body.map((text) => (
                <p
                  key={text}
                  className="font-body text-sm md:text-base leading-relaxed mt-4 text-charcoal/65"
                >
                  {text}
                </p>
              ))}
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/#contact" className="btn-primary">
                  Request a Tour
                </Link>
                <Link href="#questions" className="btn-outline-dark">
                  Common Questions
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={guide.intro.image}
                alt={guide.intro.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Spaces */}
      <section className="bg-primary-dark py-10 md:py-section px-6">
        <div className="max-w-8xl mx-auto">
          <SectionHeader
            label="Spaces and Capacity"
            title={guide.spaces.title}
            description={guide.spaces.description}
            centered
            light
            className="mb-10 md:mb-14"
          />
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 ${
              fourSpaces ? "" : "lg:grid-cols-3"
            }`}
          >
            {guide.spaces.items.map((space) => (
              <div key={space.name}>
                <div className="relative aspect-[4/3] overflow-hidden mb-5">
                  <Image
                    src={space.image}
                    alt={space.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
                <p className="section-label text-cream/60 mb-1">{space.capacity}</p>
                <h3 className="font-display text-2xl text-cream mb-2">{space.name}</h3>
                <p className="font-body text-sm text-cream/70 leading-relaxed">{space.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planning */}
      <section className="bg-primary/10 py-10 md:py-section px-6">
        <div className="max-w-8xl mx-auto">
          <SectionHeader
            label={guide.planning.label}
            title={guide.planning.title}
            description={guide.planning.description}
            className="mb-8 md:mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 lg:gap-x-16">
            {guide.planning.items.map((item) => (
              <div key={item.title} className="border-t border-primary/20 pt-6">
                <h3 className="font-display text-xl md:text-2xl text-primary-dark mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-sm md:text-base text-charcoal/70 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section id="questions" className="bg-cream py-10 md:py-section px-6 scroll-mt-24">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Common Questions"
            title={`Questions About ${guide.name}`}
            className="mb-4 md:mb-6"
          />
          <FaqList items={guide.faqs} />
          <div className="mt-2 flex flex-wrap gap-x-8 gap-y-3 border-t border-primary/20 pt-8">
            {guide.related.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-sm text-primary underline underline-offset-4 hover:text-primary-dark transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-primary py-10 md:py-section px-6 text-center">
        <SectionHeader
          label="Plan Your Event"
          title={guide.cta.title}
          description={guide.cta.description}
          centered
          light
          className="mb-8"
        />
        <Link href="/#contact" className="btn-outline">
          Contact Our Team
        </Link>
      </section>
    </>
  );
}
