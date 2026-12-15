import Link from "next/link";
import type { Faq } from "@/data/faq";

export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y divide-primary/10">
      {items.map((item) => (
        <div key={item.question} className="py-6 md:py-8">
          <h3 className="font-display text-lg md:text-2xl text-primary-dark mb-3">
            {item.question}
          </h3>
          <p className="font-body text-sm md:text-base leading-relaxed text-charcoal/70 max-w-3xl">
            {item.answer}
          </p>
          {item.link && (
            <Link
              href={item.link.href}
              className="inline-flex mt-4 font-body text-xs tracking-widest uppercase text-primary hover:text-primary-dark transition-colors"
            >
              {item.link.label} →
            </Link>
          )}
        </div>
      ))}
    </div>
  );
}
