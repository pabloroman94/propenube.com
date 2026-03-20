import { TRUST_ITEMS } from "@/lib/constants";

export default function TrustBar() {
  return (
    <div className="flex justify-center gap-12 md:gap-16 flex-wrap px-8 py-14 border-y border-border">
      {TRUST_ITEMS.map((item, i) => (
        <div key={item.label} className="flex items-center gap-12 md:gap-16">
          <div className="text-center">
            <div className="text-2xl font-semibold tracking-tight text-foreground">
              {item.number}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">
              {item.label}
            </div>
          </div>
          {i < TRUST_ITEMS.length - 1 && (
            <div className="hidden md:block w-px h-8 bg-border" />
          )}
        </div>
      ))}
    </div>
  );
}
