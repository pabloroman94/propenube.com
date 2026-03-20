import { TESTIMONIALS } from "@/lib/constants";

const borderColor = {
  propflow: "border-l-blue",
  pozzo: "border-l-amber",
};

export default function Testimonials() {
  return (
    <section className="py-28 px-8 max-w-content mx-auto">
      <div className="text-center mb-16">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
          Testimonios
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-[1.15]">
          Lo que dicen nuestros clientes
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[900px] mx-auto">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.name}
            className={`border border-border/50 rounded-xl p-8 bg-card border-l-2 ${borderColor[t.product]} hover:border-foreground/10 transition-all duration-200`}
          >
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-foreground">
                {t.name.charAt(0)}
              </div>
              <div>
                <div className="text-xs font-medium text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground">
                  {t.company}, {t.location}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
