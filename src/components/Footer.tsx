import { NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-border py-16 px-8">
      <div className="max-w-content mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="md:col-span-1">
          <span className="font-semibold text-sm tracking-tight">
            propenube
          </span>
          <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
            Plataformas cloud para el sector inmobiliario argentino.
          </p>
        </div>

        {/* Producto */}
        <div>
          <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Producto
          </h4>
          <ul className="flex flex-col gap-2.5 list-none">
            <li>
              <a href="#soluciones" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200">
                PropFlow
              </a>
            </li>
            <li>
              <a href="#soluciones" className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200">
                Pozzo
              </a>
            </li>
          </ul>
        </div>

        {/* Empresa */}
        <div>
          <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Empresa
          </h4>
          <ul className="flex flex-col gap-2.5 list-none">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Contacto
          </h4>
          <ul className="flex flex-col gap-2.5 list-none">
            <li>
              <a
                href="mailto:hola@propenube.com"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                hola@propenube.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-content mx-auto mt-12 pt-6 border-t border-border">
        <span className="text-xs text-muted-foreground">
          © 2026 Propenube. Todos los derechos reservados.
        </span>
      </div>
    </footer>
  );
}
