import { describe, expect, it } from "vitest";
import { HAIR_STRANDS, makeHair, morphWeights, particleCount } from "./shapes";
import { salon } from "@/lib/salon";

describe("Riflessi: animazione hero", () => {
  it("usa 7000 particelle su computer", () => expect(particleCount(false)).toBe(7000));
  it("usa 2500 particelle su telefono", () => expect(particleCount(true)).toBe(2500));
  it("la ciocca ha 60 fili", () => expect(HAIR_STRANDS).toBe(60));
  it("parte dalla ciocca e finisce sulla scritta", () => {
    expect(morphWeights(0)).toMatchObject({ segment: 0, blend: 0 });
    expect(morphWeights(0.5)).toMatchObject({ segment: 1, blend: 0 });
    expect(morphWeights(1)).toMatchObject({ segment: 1, blend: 1 });
  });
  it("a metà di ogni passaggio le particelle sono una nuvola", () => {
    expect(morphWeights(0.25).cloud).toBeCloseTo(1, 5);
    expect(morphWeights(0.75).cloud).toBeCloseTo(1, 5);
    expect(morphWeights(0).cloud).toBe(0);
    expect(morphWeights(1).cloud).toBeCloseTo(0, 5);
  });
  it("funziona anche all'indietro: stesso progresso, stessa forma", () => {
    expect(morphWeights(0.62)).toEqual(morphWeights(0.62));
    expect(morphWeights(0.3).blend).toBeLessThan(morphWeights(0.4).blend);
  });
  it("ogni particella ha coordinate valide", () => {
    const hair = makeHair(7000);
    expect(hair.length).toBe(21000);
    expect(Array.from(hair).every(Number.isFinite)).toBe(true);
  });
});

describe("Riflessi: dati del salone", () => {
  it("prenota con il numero WhatsApp e il messaggio giusti", () => {
    expect(new URL(salon.booking).pathname).toBe("/393396597305");
    expect(new URL(salon.booking).searchParams.get("text")).toBe(
      "Ciao, vorrei prenotare un appuntamento",
    );
  });
  it("le info WhatsApp usano lo stesso numero", () =>
    expect(new URL(salon.info).pathname).toBe("/393396597305"));
  it("il telefono è giusto", () => expect(salon.telephone).toBe("tel:+393396597305"));
  it("mantiene la valutazione Google 4,5", () => expect(salon.rating).toBe(4.5));
});

describe("Riflessi: servizi", async () => {
  const { services, serviceWhatsapp } = await import("@/lib/salon");
  it("ci sono i 6 servizi del cliente, senza prezzi", () => {
    expect(services.map((s) => s.name)).toEqual([
      "Taglio",
      "Piega",
      "Colore",
      "Meches e balayage",
      "Trattamenti",
      "Acconciature per eventi",
    ]);
    expect(JSON.stringify(services)).not.toMatch(/€|euro/i);
  });
  it("ogni servizio ha il suo messaggio WhatsApp precompilato", () => {
    for (const s of services) {
      const url = new URL(serviceWhatsapp(s));
      expect(url.pathname).toBe("/393396597305");
      expect(url.searchParams.get("text")).toBe(`Ciao, vorrei informazioni su: ${s.name}`);
    }
  });
});
