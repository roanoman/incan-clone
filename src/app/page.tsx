interface ColorSwatch {
  name: string;
  hex: string;
  bgClass: string;
}

const COLOR_SWATCHES: readonly ColorSwatch[] = [
  { name: "teal", hex: "#087F8C", bgClass: "bg-teal" },
  { name: "ocean", hex: "#164A58", bgClass: "bg-ocean" },
  { name: "gold", hex: "#E9AA39", bgClass: "bg-gold" },
  { name: "aqua", hex: "#70C9D1", bgClass: "bg-aqua" },
  { name: "cloud", hex: "#F2F7F7", bgClass: "bg-cloud" },
  { name: "ink", hex: "#10262D", bgClass: "bg-ink" },
  { name: "text", hex: "#3F5258", bgClass: "bg-text" },
  { name: "muted", hex: "#6C7F84", bgClass: "bg-muted" },
  { name: "line", hex: "#DFE8E9", bgClass: "bg-line" },
  { name: "footer", hex: "#0E3440", bgClass: "bg-footer" },
];

export default function StyleGuidePage() {
  return (
    <main className="min-h-screen bg-cloud">
      <div className="container-brand section-pad space-y-12">
        <header className="space-y-4 border-b border-line pb-8">
          <p className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[2.3px] text-teal">
            <span className="inline-block h-0.5 w-10 bg-gold" aria-hidden="true" />
            Phase 2 Style Guide
          </p>
          <h1 className="text-4xl sm:text-5xl">
            Building Value.
            <span className="block text-teal">Transforming Properties.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed">
            This is a sample body paragraph using the default body colour and
            Manrope font family loaded through Next.js font optimization.
          </p>
          <p className="max-w-2xl text-sm text-muted">
            This is a sample muted paragraph for secondary notes, captions, and
            supporting metadata.
          </p>
        </header>

        <section aria-labelledby="palette-heading" className="space-y-5">
          <h2 id="palette-heading" className="text-2xl">
            Brand Colour Palette
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {COLOR_SWATCHES.map((swatch) => (
              <div
                key={swatch.name}
                className="overflow-hidden rounded-brand border border-line bg-white shadow-card"
              >
                <div className={`h-20 w-full ${swatch.bgClass}`} />
                <div className="p-3">
                  <p className="text-sm font-bold text-ocean">{swatch.name}</p>
                  <p className="text-xs font-medium text-muted">{swatch.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="components-heading" className="space-y-6">
          <h2 id="components-heading" className="text-2xl">
            Buttons &amp; Card Elevation
          </h2>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="cursor-pointer rounded-brand bg-gold px-6 py-3 text-sm font-bold text-ink transition-opacity hover:opacity-90"
            >
              Solid Gold CTA
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-brand border-2 border-teal px-6 py-3 text-sm font-bold text-teal transition-colors hover:bg-teal hover:text-white"
            >
              Outlined Teal Button
            </button>
          </div>

          <div className="max-w-md rounded-brand border border-line bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-card-lg">
            <p className="mb-2 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[2.3px] text-teal">
              <span
                className="inline-block h-0.5 w-10 bg-gold"
                aria-hidden="true"
              />
              Elevation Sample
            </p>
            <h3 className="mb-2 text-xl">Hoverable Brand Card</h3>
            <p className="text-sm leading-relaxed text-muted">
              Uses white surface, rounded-brand radius, and shadow-card, lifting
              smoothly to shadow-card-lg on hover.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
