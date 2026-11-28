import { defaultLocale } from "@/lib/i18n";

/**
 * Static root entry when middleware is unavailable (`output: 'export'`).
 * Use a relative href so GitHub project Pages (`/ics-website/`) resolves
 * correctly; the deploy workflow also rewrites `out/index.html` as a belt-and-braces redirect.
 */
export default function RootPage() {
  const target = `./${defaultLocale}/`;

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <p>
        <a href={target}>Continue to ICS</a>
      </p>
    </main>
  );
}
