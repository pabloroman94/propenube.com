import { PRODUCTS } from "@/lib/constants";
import ProductMockup from "@/components/ProductMockup";

const colorMap = {
  propflow: {
    badgeBg: "bg-blue/10",
    badgeText: "text-blue",
    badgeBorder: "border-blue/20",
    iconBg: "bg-blue/10",
    iconText: "text-blue",
    hoverBorder: "hover:border-blue/30",
    ctaHover: "hover:text-blue",
  },
  pozzo: {
    badgeBg: "bg-amber/10",
    badgeText: "text-amber",
    badgeBorder: "border-amber/20",
    iconBg: "bg-amber/10",
    iconText: "text-amber",
    hoverBorder: "hover:border-amber/30",
    ctaHover: "hover:text-amber",
  },
};

export default function Products() {
  return (
    <section id="soluciones" className="py-28 px-8 max-w-content mx-auto">
      <div className="text-center mb-16">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
          Soluciones
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-[1.15] mb-5">
          Una plataforma para cada
          <br />
          lado del negocio.
        </h2>
        <p className="text-sm text-muted-foreground max-w-[520px] mx-auto">
          Dos productos que cubren toda la cadena: desde la inmobiliaria que
          comercializa, hasta la desarrolladora que construye.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PRODUCTS.map((product) => {
          const colors = colorMap[product.id];
          return (
            <div
              key={product.id}
              className={`border border-border/50 rounded-xl p-8 bg-card transition-all duration-200 ${colors.hoverBorder}`}
            >
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wide mb-5 border ${colors.badgeBg} ${colors.badgeText} ${colors.badgeBorder}`}
              >
                {product.badge}
              </div>

              <h3 className="text-2xl font-semibold tracking-tight mb-1">
                {product.name}
              </h3>
              <p className="text-xs text-muted-foreground mb-5">
                {product.subtitle}
              </p>
              <ProductMockup variant={product.id} />

              <ul className="flex flex-col gap-3 list-none">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-muted-foreground leading-normal"
                  >
                    <span
                      className={`min-w-[18px] h-[18px] rounded flex items-center justify-center text-[0.6rem] mt-px ${colors.iconBg} ${colors.iconText}`}
                    >
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={product.href}
                target={product.href.startsWith("http") ? "_blank" : undefined}
                rel={product.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className={`group flex items-center gap-1.5 mt-7 pt-5 border-t border-border text-xs font-medium text-muted-foreground transition-colors duration-200 ${colors.ctaHover}`}
              >
                {product.cta}
                <span className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
