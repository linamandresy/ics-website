import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function RootNotFound() {
  return (
    <html lang="en-CA">
      <body className="min-h-screen bg-ics-black font-sans text-ics-paper antialiased">
        <main id="main" className="py-32">
          <Container>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ics-green-bright">
              404
            </p>
            <h1 className="mt-4 font-display text-4xl">This page is not on the map.</h1>
            <p className="mt-4 max-w-md text-white/65">
              The route you asked for does not exist. Head back to the site and we will get you to the right place.
            </p>
            <div className="mt-8">
              <Link
                href="/en"
                className="clip-cut-sm inline-flex h-12 items-center justify-center bg-ics-green px-6 font-display text-[0.95rem] font-medium tracking-wide text-ics-black"
              >
                Back to ICS
              </Link>
            </div>
          </Container>
        </main>
      </body>
    </html>
  );
}
