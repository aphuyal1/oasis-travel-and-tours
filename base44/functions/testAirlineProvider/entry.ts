import { createClientFromRequest } from "npm:@base44/sdk";
import { fetchProviderFares } from "../../shared/domesticFares.ts";

export default async function (req: Request): Promise<Response> {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user || user.role !== "admin") {
      return Response.json({ error: "Admin sign-in required." }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    const providerId = String(body.provider_id || "").trim();
    if (!providerId) {
      return Response.json({ error: "provider_id is required." }, { status: 400 });
    }

    const provider = await base44.asServiceRole.entities.AirlineProvider.get(providerId);
    if (!provider) {
      return Response.json({ error: "Airline provider not found." }, { status: 404 });
    }

    const origin = String(body.origin || "KTM").toUpperCase();
    const destination = String(body.destination || "PKR").toUpperCase();
    const date = String(body.date || new Date().toISOString().slice(0, 10));
    const result = await fetchProviderFares(
      { ...provider, enabled: true },
      { origin, destination, date, passengers: 1 },
    );

    return Response.json({
      provider: { id: provider.id, name: provider.name, code: provider.code },
      search: { origin, destination, date },
      status: result.status,
      detail: result.detail,
      fare_count: result.fares.length,
      sample: result.fares.slice(0, 3),
    });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Airline test failed." },
      { status: 500 },
    );
  }
}
