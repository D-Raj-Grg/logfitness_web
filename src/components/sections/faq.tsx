import { Plus } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/faq";

/** Native <details> accordion: no JavaScript, answers are in the HTML. */
export function FAQ() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="border-b border-border/60">
      <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Good to know"
          title="Questions, answered"
          description="Hours, prices and what's inside — the things people ask the front desk most."
        />
        <div className="mt-12 divide-y divide-border/60 rounded-xl border border-border/60 bg-card/50">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
                <h3 className="text-base font-medium text-foreground">{f.q}</h3>
                <Plus className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </section>
  );
}
