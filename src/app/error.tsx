"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/shared/primitives";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="section section-navy blueprint">
      <div className="wrap message-page">
        <Eyebrow>Page error</Eyebrow>
        <h1>We couldn&apos;t load this page.</h1>
        <p>Try loading it again or return to the homepage.</p>
        <div className="button-row"><Button onClick={reset}>Try Again</Button><Button asChild variant="light"><Link href="/">Back to Home</Link></Button></div>
      </div>
    </section>
  );
}
