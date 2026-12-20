"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary caught:", error);
  }, [error]);

  return (
    <Section tone="paper" className="pt-36 pb-24">
      <Container size="prose" className="text-center">
        <div className="flex flex-col items-center gap-5">
          <p className="type-eyebrow text-brass-600">Something went wrong</p>
          <h1 className="type-h1 text-forest-700">Unable to load this page</h1>
          <p className="text-mist">
            Please try again, or return to the homepage to reach us directly.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Button onClick={reset} variant="primary">
              Try again
            </Button>
            <ButtonLink href="/" variant="secondary">
              Back to Home
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
