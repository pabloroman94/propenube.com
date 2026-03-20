"use client";

type Props = {
  variant: "propflow" | "pozzo";
};

const propflowListings = [
  { type: "Depto 3 amb.", zone: "Palermo", price: "USD 185.000", rooms: "3", m2: "75 m²" },
  { type: "PH 4 amb.", zone: "Caballito", price: "USD 142.000", rooms: "4", m2: "110 m²" },
  { type: "Depto 2 amb.", zone: "Belgrano", price: "USD 98.500", rooms: "2", m2: "52 m²" },
];

const pozzoData = [
  { name: "Torre Norte — Lote A1", progress: 78, status: "En obra", statusColor: "bg-amber/10 text-amber" },
  { name: "Edificio Central — 2D", progress: 100, status: "Entregado", statusColor: "bg-green/10 text-green" },
  { name: "Torre Sur — Lote B3", progress: 45, status: "En obra", statusColor: "bg-amber/10 text-amber" },
  { name: "Edificio Central — PB", progress: 100, status: "Escriturado", statusColor: "bg-blue/10 text-blue" },
];

export default function ProductMockup({ variant }: Props) {
  if (variant === "propflow") {
    return (
      <div className="rounded-lg border border-border/40 bg-muted/50 p-4 mb-7 overflow-hidden">
        {/* Mini browser bar */}
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border/30">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
            <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/30" />
          </div>
          <div className="flex-1 h-4 rounded bg-muted flex items-center px-2">
            <span className="text-[0.55rem] text-muted-foreground">tuinmobiliaria.com</span>
          </div>
        </div>
        {/* Search bar */}
        <div className="flex gap-1.5 mb-3">
          <div className="flex-1 h-6 rounded bg-muted flex items-center px-2">
            <span className="text-[0.6rem] text-muted-foreground">Buscar por zona...</span>
          </div>
          <div className="h-6 px-2 rounded bg-blue/20 text-blue flex items-center">
            <span className="text-[0.6rem] font-medium">Buscar</span>
          </div>
        </div>
        {/* Listings */}
        <div className="space-y-2">
          {propflowListings.map((row) => (
            <div key={row.type + row.zone} className="flex items-center justify-between gap-2 text-[0.7rem] py-1.5 border-b border-border/30 last:border-0">
              <div className="flex-1 min-w-0">
                <span className="text-foreground font-medium">{row.type}</span>
                <span className="text-muted-foreground"> · {row.zone}</span>
              </div>
              <span className="text-[0.6rem] text-muted-foreground">{row.rooms} amb · {row.m2}</span>
              <span className="text-foreground font-medium whitespace-nowrap text-[0.65rem]">{row.price}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border/40 bg-muted/50 p-4 mb-7 overflow-hidden">
      <div className="text-[0.65rem] uppercase tracking-wider text-muted-foreground mb-3">Avance de proyecto</div>
      <div className="space-y-3">
        {pozzoData.map((row) => (
          <div key={row.name} className="space-y-1">
            <div className="flex items-center justify-between gap-3 text-[0.75rem]">
              <span className="text-muted-foreground truncate flex-1">{row.name}</span>
              <span className={`px-2 py-0.5 rounded-full text-[0.65rem] font-medium whitespace-nowrap ${row.statusColor}`}>
                {row.status}
              </span>
            </div>
            <div className="h-1 bg-border/30 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-amber"
                style={{ width: `${row.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
