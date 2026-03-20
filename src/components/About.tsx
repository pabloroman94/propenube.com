import { BENEFITS } from "@/lib/constants";
import { ClipboardIcon, ClockIcon, ChartIcon, ShieldIcon } from "./Icons";

const benefitIcons = { clipboard: ClipboardIcon, clock: ClockIcon, chart: ChartIcon, shield: ShieldIcon };

export default function About() {
  return (
    <section
      id="nosotros"
      className="max-w-content mx-auto px-8 py-28 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center"
    >
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
          Nosotros
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-[1.15] mb-5">
          Conocemos el negocio inmobiliario y sabemos cómo simplificarlo.
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Somos un equipo especializado en software para el sector inmobiliario
          argentino. Creamos herramientas que se adaptan a tu forma de trabajar
          — no al revés.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 order-first md:order-last">
        {BENEFITS.map((benefit) => {
          const Icon = benefitIcons[benefit.iconKey];
          return (
            <div
              key={benefit.title}
              className="p-5 border border-border/50 rounded-xl bg-card hover:border-foreground/15 transition-all duration-200"
            >
              <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center mb-3 text-muted-foreground">
                <Icon className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-medium tracking-tight mb-1">
                {benefit.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {benefit.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
