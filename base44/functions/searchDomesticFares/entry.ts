import { createClientFromRequest } from "npm:@base44/sdk";
import { deskFaresToNormalized, fetchProviderFares, type NormalizedFare } from "../../shared/domesticFares.ts";

export default async function (req: Request): Promise<Response> {
  try {
    const body = await req.json().catch(() => ({}));
    const origin = String(body.origin || "").trim().toUpperCase();
    const destination = String(body.destination || "").trim().toUpperCase();
    const date = String(body.date || "").trim();
    const passengers = Math.max(1, Number(body.passengers) || 1);

    if (!origin || !destination || !date) {
      return Response.json(
        { error: "Origin, destination, and date are required." },
        { status: 400 },
      );
    }
    if (origin === destination) {
      return Response.json(
        { error: "Choose two different Nepal airports." },
        { status: 400 },
      );
    }

    const base44 = createClientFromRequest(req);
    const providers = await base44.asServiceRole.entities.AirlineProvider.list("sort_order", 50);
    const deskRows = await base44.asServiceRole.entities.DomesticFare.filter(
      { published: true },
      "sort_order",
      200,
    );

    const providerReports = [];
    const liveFares: NormalizedFare[] = [];

    for (const provider of providers || []) {
      const result = await fetchProviderFares(provider, { origin, destination, date, passengers });
      providerReports.push({
        code: provider.code,
        name: provider.name,
        enabled: Boolean(provider.enabled),
        status: result.status,
        detail: result.detail,
        fare_count: result.fares.length,
      });
      liveFares.push(...result.fares);
    }

    const deskFares = deskFaresToNormalized(deskRows || [], { origin, destination, date, passengers });
    const fares = [...liveFares, ...deskFares].sort((a, b) => a.price_npr - b.price_npr);
    const liveConnected = providerReports.some((row) => row.status === "live");

    return Response.json({
      origin,
      destination,
      date,
      passengers,
      fares,
      meta: {
        live_connected: liveConnected,
        live_count: liveFares.length,
        desk_count: deskFares.length,
        providers: providerReports,
        note: liveConnected
          ? "Live airline pricing is mixed with any desk rates for this route."
          : "No live airline response yet. Showing desk rates when available. Add airline API keys under Admin → Domestic airlines.",
      },
    });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not search domestic fares." },
      { status: 500 },
    );
  }
}
