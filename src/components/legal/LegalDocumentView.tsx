import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderText } from "@/components/ui/PlaceholderText";
import type { LegalDocument } from "@/types/domain";

interface LegalDocumentViewProps {
  document: LegalDocument;
}

export function LegalDocumentView({ document }: LegalDocumentViewProps) {
  return (
    <Section tone="paper" className="pt-28 md:pt-36">
      <Container size="wide">
        <div className="mb-12 max-w-[42.5rem]">
          <SectionHeading
            eyebrow={document.eyebrow}
            title={document.title}
            lede={document.lede}
            as="h1"
          />
          {document.lastUpdated ? (
            <p className="mt-4 text-sm text-mist">
              Last updated: <PlaceholderText text={document.lastUpdated} />
            </p>
          ) : null}
          {!document.reviewedBy ? (
            <div
              role="note"
              className="mt-6 rounded-[2px] border border-dashed border-brass-600/70 bg-beige-100 px-4 py-3 text-sm text-forest-900"
            >
              Draft for owner and legal review. Confirm all policies and fill
              each <code>[TBD: ...]</code> field before publishing to
              production.
            </div>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <nav
              aria-label="Table of contents"
              className="rounded-[2px] border border-beige-300 bg-beige-100 p-5 lg:sticky lg:top-28"
            >
              <p className="type-eyebrow mb-3 text-brass-600">Contents</p>
              <ul className="flex flex-col gap-2 text-sm">
                {document.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-forest-700 underline-offset-4 hover:underline"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="flex max-w-[42.5rem] flex-col gap-10 lg:col-span-8">
            {document.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 flex flex-col gap-3"
              >
                <h2 className="font-display text-2xl font-medium text-forest-700 md:text-3xl">
                  {section.heading}
                </h2>
                {section.body.map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed text-ink/90">
                    <PlaceholderText text={paragraph} />
                  </p>
                ))}
              </section>
            ))}
          </article>
        </div>
      </Container>
    </Section>
  );
}
