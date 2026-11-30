import { DentilDrawing } from './dentil-drawing';

/** "What's a dentil?": a dictionary entry beside a drawing of a cornice with its row of dentils. */
export function DentilDefinition() {
  return (
    <div className="grid items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
      <div className="flex flex-col gap-5">
        <p className="text-muted-foreground font-mono text-sm">What&apos;s a dentil?</p>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">den·til</h2>
          <span className="text-muted-foreground font-mono text-sm">/ˈdɛn.tɪl/ · noun</span>
        </div>
        <p className="text-lg leading-relaxed text-pretty">
          One of a row of small, evenly spaced blocks under the cornice of a classical building. From the Latin{' '}
          <em>dens</em>, a tooth.
        </p>
        <p className="text-muted-foreground leading-relaxed text-pretty">
          No single dentil holds anything up. Repeated at the same size and spacing, they give a building a steady
          rhythm along its whole length. The components work the same way: each does one dashboard job, and they share
          borders, spacing and your theme, so a page of them reads as one piece.
        </p>
      </div>

      <DentilDrawing />
    </div>
  );
}
