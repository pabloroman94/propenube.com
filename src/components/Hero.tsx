export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-8 pt-40 pb-28">
      <div className="max-w-[700px]">
        <p className="text-xs text-muted-foreground uppercase tracking-[0.12em] mb-8">
          Software para real estate
        </p>

        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] mb-6">
          Tu operación inmobiliaria,
          <br />
          en orden y en la nube.
        </h1>

        <p className="text-base text-muted-foreground leading-relaxed max-w-[520px] mx-auto mb-12">
          Dejá de perder tiempo con planillas y procesos manuales. Plataformas
          diseñadas para inmobiliarias y desarrolladoras argentinas que quieren
          crecer con la tecnología a su favor.
        </p>

        <div className="flex gap-3 justify-center flex-wrap">
          <a
            href="#contacto"
            className="h-10 px-6 text-sm font-medium text-background bg-foreground rounded-md leading-10 hover:opacity-90 transition-opacity duration-200"
          >
            Agendá una demo
          </a>
          <a
            href="#soluciones"
            className="h-10 px-6 text-sm font-medium text-muted-foreground border border-border rounded-md leading-10 hover:text-foreground hover:border-foreground/20 transition-colors duration-200"
          >
            Conocé nuestras soluciones
          </a>
        </div>
      </div>
    </section>
  );
}
