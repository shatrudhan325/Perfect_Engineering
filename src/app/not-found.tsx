import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/shared/primitives";

export default function NotFound() {
  return (
    <section className="section section-navy blueprint">
      <div className="wrap message-page">
        <Eyebrow>404</Eyebrow>
        <h1>Page not found.</h1>
        <p>Check the address or return to the homepage to explore Perfect Engineering.</p>
        <Button asChild><Link href="/">Back to Home</Link></Button>
      </div>
    </section>
  );
}
