import type { Metadata } from "next";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import ImageGallery from "@/components/ui/ImageGallery";
import FaqList from "@/components/ui/FaqList";
import GuideCards from "@/components/GuideCards";
import Image from "next/image";
import Link from "next/link";
import { socialEventTypes, socialPackages, socialGallery } from "@/data/events";
import { socialFaqs } from "@/data/event-faqs";
import { LAWN_MAX, mitzvahGuide, showerGuide, sweet16Guide } from "@/data/event-guides";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Private Party Venue on Long Island | Artistry, Roslyn NY",
    description:
      "Birthdays, anniversaries, Communions, Mitzvahs, Sweet 16s and showers at Nassau County Museum of Art in Roslyn, NY. Rooms, packages and pricing.",
    path: "/events/social",
  }),
  keywords: [
    "Bar Mitzvah venue Long Island",
    "Bat Mitzvah venue NY",
    "milestone celebration venue Nassau County",
    "social events Roslyn NY",
    "Communion venue Long Island",
    "Sweet 16 venue Long Island",
    "social event venue near NYC",
    "milestone event venue Nassau County",
  ],
};

export default function SocialEventsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Events", path: "/events" }, { name: "Social Events", path: "/events/social" }])} />
      <JsonLd data={faqJsonLd(socialFaqs)} />
      <PageHero
        label="Social Events"
        title="Private Party Venue on Long Island"
        description="Life's most meaningful moments deserve a setting to match."
        imageSrc="/media/images/events/Social%20Events/52161352704_f08a6f394d_h-edit_02.jpeg"
        imageAlt="Social event celebration at Artistry"
      />

      {/* Event Types */}
      <section className="bg-cream py-10 md:py-section px-6">
        <div className="max-w-8xl mx-auto">
          <div className="mb-12 md:mb-16">
            <SectionHeader
              label="Social Events"
              title="Every Celebration Is Personal"
              description={`Artistry is a private party venue on Long Island, inside Nassau County Museum of Art in Roslyn, NY. We host Bar and Bat Mitzvahs, Sweet 16s, showers, Communions, birthdays, anniversaries and retirement parties in eight indoor and outdoor spaces, for up to ${LAWN_MAX} guests.`}
              centered
            />
          </div>
          <div className="divide-y divide-primary/10">
            {socialEventTypes.map((type, idx) => (
              <div
                key={type.slug}
                className="grid grid-cols-1 lg:grid-cols-2 items-center"
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden ${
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
                  className={`py-8 px-4 md:px-8 lg:px-12 ${idx % 2 !== 0 ? "lg:order-1" : ""}`}
                >
                  <h2 className="font-display text-[clamp(1.75rem,6vw,3.5rem)] leading-tight text-balance break-words uppercase text-primary-dark mb-4">
                    {type.name}
                  </h2>
                  <p className="font-body text-sm md:text-base leading-relaxed text-charcoal/65 max-w-lg mb-4">
                    {type.description}
                  </p>
                  <p className="font-body text-sm text-charcoal/55 leading-relaxed">
                    {type.details}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link href="/#contact" className="btn-primary">
                      Inquire About {type.name}
                    </Link>
                    {type.href && (
                      <Link href={type.href} className="btn-outline-dark">
                        Rooms and Details
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Party guides */}
      <section className="bg-primary/10 py-10 md:py-section px-6">
        <div className="max-w-8xl mx-auto">
          <SectionHeader
            label="Party Guides"
            title="Start With Your Celebration"
            description="Guest limits by room, menu ideas and straight answers for the parties we are asked about most."
            className="mb-8 md:mb-12"
          />
          <GuideCards guides={[mitzvahGuide, sweet16Guide, showerGuide]} />
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="bg-primary-dark py-10 md:py-section px-6 scroll-mt-24">
        <div className="max-w-8xl mx-auto">
          <SectionHeader
            label="Event Packages"
            title="Pick a Starting Point"
            description="All packages are priced per person and can be adjusted to fit your guest count and preferences. Pricing is available upon request."
            centered
            light
            className="mb-10 md:mb-14"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {socialPackages.map((pkg) => (
              <div
                key={pkg.name}
                className="border border-cream/20 p-6 md:p-8 hover:border-cream/50 transition-colors flex flex-col"
              >
                {pkg.subtitle && (
                  <p className="section-label text-cream/50 mb-2">
                    {pkg.subtitle}
                  </p>
                )}
                <h3 className="font-display text-2xl text-cream mb-1">
                  {pkg.name}
                </h3>
                {pkg.minGuests && (
                  <p className="font-body text-xs tracking-widest uppercase text-cream/35 mb-4">
                    {pkg.minGuests}
                  </p>
                )}
                <p className="font-body text-sm text-cream/65 leading-relaxed mb-6">
                  {pkg.description}
                </p>
                <div className="flex-1 mb-8 space-y-3">
                  {pkg.inherits ? (
                    <>
                      <p className="font-body text-xs uppercase tracking-widest text-cream/40">
                        All of {pkg.inherits}, and adds:
                      </p>
                      <ul className="space-y-2.5">
                        {pkg.adds!.map((item) => (
                          <li key={item} className="flex gap-3 items-start">
                            <span className="w-1 h-1 rounded-full bg-cream/60 shrink-0 mt-2" />
                            <span className="font-body text-sm text-cream/75">
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <ul className="space-y-2.5">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex gap-3 items-start">
                          <span className="w-1 h-1 rounded-full bg-cream/60 shrink-0 mt-2" />
                          <span className="font-body text-sm text-cream/75">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <Link
                  href="/#contact"
                  className="btn-outline w-full text-center mt-auto"
                >
                  Inquire
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-cream py-10 md:py-section px-6">
        <div className="max-w-5xl mx-auto">
          <SectionHeader
            label="Common Questions"
            title="Private Party Questions"
            className="mb-4 md:mb-6"
          />
          <FaqList items={socialFaqs} />
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-primary/10 py-10 md:py-section px-6">
        <div className="max-w-8xl mx-auto">
          <SectionHeader
            label="Social Events Gallery"
            title="A Few of Our Favorite Occasions"
            centered
            className="mb-10"
          />
          <ImageGallery images={socialGallery} />
        </div>
      </section>

      {/* Brochure CTA */}
      <section className="bg-primary py-10 md:py-section px-6 text-center">
        <SectionHeader
          label="Take It With You"
          title="Our Social Events Brochure"
          description="A full overview of our spaces, packages, and what to expect when you host your celebration at Artistry."
          centered
          light
          className="mb-8"
        />
        <Link href="/brochures/social" className="btn-outline">
          View Brochure
        </Link>
      </section>
    </>
  );
}
