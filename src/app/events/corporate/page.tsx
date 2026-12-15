import type { Metadata } from "next";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageGallery from "@/components/ui/ImageGallery";
import FaqList from "@/components/ui/FaqList";
import Image from "next/image";
import Link from "next/link";
import { corporateEventTypes, corporateGallery } from "@/data/events";
import { corporateFaqs, corporateRooms } from "@/data/event-faqs";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Corporate Event Venue on Long Island | Artistry, Roslyn NY",
    description:
      "Corporate dinners, summer outings, meetings, cocktail receptions and award ceremonies at Artistry, inside Nassau County Museum of Art in Roslyn, NY.",
    path: "/events/corporate",
    image: "/media/images/events/corporate/hero.jpg",
  }),
  keywords: [
    "corporate event venue Long Island",
    "corporate venue Roslyn NY",
    "business events Nassau County",
    "corporate dinner venue NY",
    "awards gala Long Island",
    "corporate venue near NYC",
    "corporate retreat Long Island",
    "team building venue Nassau County",
  ],
};

export default function CorporatePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Events", path: "/events" }, { name: "Corporate Events", path: "/events/corporate" }])} />
      <JsonLd data={faqJsonLd(corporateFaqs)} />
      <PageHero
        label="Corporate Events"
        title="Corporate Event Venue on Long Island"
        description="Inspire your team and impress your clients at Nassau County Museum of Art in Roslyn, NY."
        imageSrc="/media/images/events/corporate/hero.jpg"
        imageAlt="Corporate event at Artistry Nassau County Museum of Art"
      />

      {/* Intro */}
      <section className="bg-cream py-10 md:py-section px-6">
        <div className="max-w-8xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <SectionHeader
              label="Why Artistry for Corporate"
              title="Private Event Space for Meetings, Dinners and Outings"
              description="Artistry is a corporate event venue on Long Island, inside Nassau County Museum of Art. We host meetings for 10 to 200 guests, dinners for 10 to 150, cocktail receptions for 50 to 400 and award events for 100 to 500."
            />
            <p className="prose-venue mt-5">
              It is a change of scene from a hotel ballroom. Your group meets in
              a mansion with art on the walls, takes breaks in the gardens, and
              eats food planned by Tardi&apos;s Catering, our exclusive caterer.
              One event coordinator works with you on the room, the menu and the
              A/V.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/#contact" className="btn-primary">
                Request a Proposal
              </Link>
              <Link href="/events/corporate/holiday-parties" className="btn-outline-dark">
                Holiday Parties
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/media/images/events/corporate/about.png"
              alt="Corporate event space at Artistry"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="bg-primary-dark py-10 md:py-section">
        <div className="max-w-8xl mx-auto px-6">
          <SectionHeader
            label="Corporate Event Types"
            title="Every Format, Perfectly Executed"
            centered
            light
            className="mb-10 md:mb-14"
          />
        </div>
        <div className="max-w-8xl mx-auto px-6 lg:px-0 divide-y divide-cream/10">
          {corporateEventTypes.map((type, idx) => (
            <div key={type.slug} className="grid grid-cols-1 lg:grid-cols-2">
              <div
                className={`relative aspect-[4/3] lg:aspect-auto lg:h-[480px] overflow-hidden ${
                  idx % 2 !== 0 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={type.image}
                  alt={type.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div
                className={`flex flex-col justify-center p-6 sm:p-10 lg:p-16 bg-primary-dark ${
                  idx % 2 !== 0 ? "lg:order-1" : ""
                }`}
              >
                <p className="section-label text-cream/50 mb-2">
                  {type.capacity}
                </p>
                <h3 className="font-display text-[clamp(1.25rem,4vw,2.5rem)] leading-tight text-balance break-words uppercase text-cream mb-4">
                  {type.name}
                </h3>
                <p className="font-body text-sm md:text-base leading-relaxed max-w-lg text-cream/70 mb-6">
                  {type.description}
                </p>
                <ul className="space-y-2.5">
                  {type.highlights.map((h) => (
                    <li key={h} className="flex gap-3 items-start">
                      <span className="w-1 h-1 rounded-full bg-cream/60 shrink-0 mt-2" />
                      <span className="font-body text-sm text-cream/75">
                        {h}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rooms */}
      <section className="bg-primary/10 py-10 md:py-section px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Rooms and Capacity"
            title="Which Space Fits Your Event"
            description="Start with the headcount and the format. You can use one space or combine several, such as a presentation in the gallery and lunch in the pavilion."
            className="mb-8 md:mb-12"
          />
          <table className="w-full text-left font-body text-sm md:text-base">
            <thead>
              <tr className="border-b border-primary/30 text-xs uppercase tracking-widest text-charcoal/65">
                <th scope="col" className="py-3 pr-4 font-semibold">Event</th>
                <th scope="col" className="py-3 pr-4 font-semibold">Space</th>
                <th scope="col" className="py-3 font-semibold">Guests</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/15 align-top">
              {corporateRooms.map((room) => (
                <tr key={room.space}>
                  <th scope="row" className="py-4 pr-4 font-normal text-charcoal/70">{room.use}</th>
                  <td className="py-4 pr-4 text-primary-dark font-medium">{room.space}</td>
                  <td className="py-4 text-charcoal/70">{room.capacity}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link
            href="/about/site-map"
            className="inline-flex mt-8 font-body text-sm text-primary underline underline-offset-4 hover:text-primary-dark transition-colors"
          >
            See floor plans on the venue map
          </Link>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream py-10 md:py-section px-6">
        <div className="max-w-8xl mx-auto">
          <SectionHeader
            label="Corporate Gallery"
            title="Events That Make an Impression"
            centered
            className="mb-10"
          />
          <ImageGallery images={corporateGallery} />
        </div>
      </section>

      {/* Questions */}
      <section className="bg-primary/10 py-10 md:py-section px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Common Questions"
            title="Planning a Company Event"
            className="mb-4 md:mb-6"
          />
          <FaqList items={corporateFaqs} />
        </div>
      </section>

      {/* Brochure CTA */}
      <section className="bg-primary py-10 md:py-section px-6 text-center">
        <SectionHeader
          label="Take It With You"
          title="Our Corporate Events Brochure"
          description="A full overview of our spaces, packages, catering menus, and A/V capabilities."
          centered
          light
          className="mb-8"
        />
        <Link href="/brochures/corporate" className="btn-outline">
          View Brochure
        </Link>
      </section>
    </>
  );
}
