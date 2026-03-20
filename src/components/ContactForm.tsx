"use client";

import { useState, FormEvent } from "react";
import { INTEREST_OPTIONS } from "@/lib/constants";

type FormStatus = "idle" | "loading" | "success" | "error";

const inputClass =
  "px-3 py-2.5 bg-transparent border border-border rounded-md text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all duration-200 focus:border-foreground/30";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      interest: (form.elements.namedItem("interest") as HTMLSelectElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Error al enviar la consulta.");
      }

      setStatus("success");
      form.reset();
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Error al enviar la consulta."
      );
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  return (
    <section id="contacto" className="py-28 px-8">
      <div className="max-w-[520px] mx-auto p-8 md:p-10 border border-border/50 rounded-xl bg-card">
        <div className="text-center mb-10">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground mb-4">
            Contacto
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-[1.15] mb-4">
            ¿Querés verlo
            <br />
            en acción?
          </h2>
          <p className="text-sm text-muted-foreground">
            Dejanos tus datos y coordinamos una demo sin compromiso.
          </p>
          <p className="mt-3 text-xs text-green font-medium">
            Precios pensados para Argentina. Pedinos una propuesta a medida.
          </p>
        </div>

        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs text-muted-foreground">
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Tu nombre"
                required
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs text-muted-foreground">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="tu@email.com"
                required
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="interest" className="text-xs text-muted-foreground">
              ¿Qué solución te interesa?
            </label>
            <select
              id="interest"
              name="interest"
              defaultValue=""
              className={`${inputClass} pr-10 cursor-pointer`}
            >
              {INTEREST_OPTIONS.map((opt) => (
                <option
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                  className="bg-background text-foreground"
                >
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className={`mt-2 w-full h-10 text-sm font-medium rounded-md cursor-pointer transition-all duration-200 ${
              status === "success"
                ? "bg-green text-background"
                : status === "error"
                  ? "bg-red-500 text-white"
                  : "bg-foreground text-background hover:opacity-90"
            } disabled:opacity-70 disabled:cursor-not-allowed`}
          >
            {status === "loading"
              ? "Enviando..."
              : status === "success"
                ? "Consulta enviada — te contactamos pronto"
                : status === "error"
                  ? errorMsg || "Error al enviar"
                  : "Enviar consulta"}
          </button>
        </form>
      </div>
    </section>
  );
}
