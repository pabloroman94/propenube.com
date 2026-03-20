import { STEPS } from "@/lib/constants";
import { ChatIcon, GearIcon, RocketIcon } from "@/components/Icons";

const stepIcons = { chat: ChatIcon, gear: GearIcon, rocket: RocketIcon };

export default function HowItWorks() {
  return (
    <section className="py-28 px-8 max-w-content mx-auto">
      <div className="text-center mb-16">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
          Cómo empezar
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-[1.15] mb-5">
          Arrancá en 3 pasos.
        </h2>
        <p className="text-sm text-muted-foreground max-w-[480px] mx-auto">
          Sin contratos largos, sin implementaciones eternas. En días estás
          operando.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {/* Connecting line (desktop only) */}
        <div className="hidden md:block absolute top-6 left-[calc(16.66%+1rem)] right-[calc(16.66%+1rem)] h-px bg-border" />

        {STEPS.map((step) => {
          const Icon = stepIcons[step.iconKey];
          return (
            <div key={step.title} className="text-center relative">
              <div className="relative z-10 w-12 h-12 rounded-full border border-border bg-card flex items-center justify-center mx-auto mb-5 text-muted-foreground">
                <Icon className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-medium tracking-tight mb-1.5">
                {step.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[240px] mx-auto">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
