export type FareSearchInput = {
  origin: string;
  destination: string;
  date: string;
  passengers?: number;
};

export type NormalizedFare = {
  id: string;
  airline_name: string;
  airline_code: string;
  origin: string;
  destination: string;
  flight_number: string;
  depart_time: string;
  arrive_time: string;
  price_npr: number;
  currency: string;
  source: "live" | "desk";
  notes?: string;
};

function asArray(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    for (const key of ["flights", "data", "results", "items", "offers", "schedules"]) {
      if (Array.isArray(record[key])) return record[key] as unknown[];
    }
  }
  return [];
}

function pick(record: Record<string, unknown>, keys: string[]) {
  for (const key of keys) {
    const value = record[key];
    if (value != null && value !== "") return value;
  }
  return undefined;
}

function numberValue(value: unknown) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

export function normalizeAirlinePayload(
  payload: unknown,
  provider: { name: string; code: string },
): NormalizedFare[] {
  return asArray(payload).map((row, index) => {
    const item = (row && typeof row === "object" ? row : {}) as Record<string, unknown>;
    const price =
      numberValue(pick(item, ["price_npr", "price", "fare", "total", "amount", "adult_fare"])) ||
      numberValue(
        item.fare && typeof item.fare === "object"
          ? pick(item.fare as Record<string, unknown>, ["total", "amount", "adult"])
          : undefined,
      );

    return {
      id: String(pick(item, ["id", "flight_id", "offer_id"]) || `${provider.code}-${index}`),
      airline_name: String(pick(item, ["airline_name", "airline", "carrier_name"]) || provider.name),
      airline_code: String(pick(item, ["airline_code", "carrier", "carrier_code"]) || provider.code),
      origin: String(pick(item, ["origin", "from", "departure", "dep"]) || ""),
      destination: String(pick(item, ["destination", "to", "arrival", "arr"]) || ""),
      flight_number: String(pick(item, ["flight_number", "flightNo", "flight", "number"]) || ""),
      depart_time: String(pick(item, ["depart_time", "departure_time", "dep_time", "std"]) || ""),
      arrive_time: String(pick(item, ["arrive_time", "arrival_time", "arr_time", "sta"]) || ""),
      price_npr: price,
      currency: String(pick(item, ["currency", "curr"]) || "NPR"),
      source: "live" as const,
      notes: String(pick(item, ["notes", "cabin", "fare_class"]) || "") || undefined,
    };
  }).filter((fare) => fare.price_npr > 0 || fare.flight_number);
}

export function buildAuth(
  provider: {
    auth_style?: string;
    auth_header_name?: string;
    api_key?: string;
    api_secret?: string;
  },
): { headers: Record<string, string>; query: Record<string, string> } {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
  };
  const query: Record<string, string> = {};
  const key = String(provider.api_key || "").trim();
  const secret = String(provider.api_secret || "").trim();
  if (!key) return { headers, query };

  const style = provider.auth_style || "bearer";
  if (style === "bearer") {
    headers.Authorization = `Bearer ${key}`;
  } else if (style === "basic") {
    const token = btoa(`${key}:${secret}`);
    headers.Authorization = `Basic ${token}`;
  } else if (style === "api_key_query") {
    query.api_key = key;
    if (secret) query.api_secret = secret;
  } else {
    headers[provider.auth_header_name || "X-API-Key"] = key;
    if (secret) headers["X-API-Secret"] = secret;
  }
  return { headers, query };
}

export async function fetchProviderFares(
  provider: {
    id?: string;
    name: string;
    code: string;
    adapter?: string;
    api_base_url?: string;
    search_path?: string;
    auth_style?: string;
    auth_header_name?: string;
    api_key?: string;
    api_secret?: string;
    enabled?: boolean;
  },
  input: FareSearchInput,
): Promise<{ fares: NormalizedFare[]; status: string; detail?: string }> {
  if (!provider.enabled) {
    return { fares: [], status: "disabled" };
  }
  if (provider.adapter === "manual_only") {
    return { fares: [], status: "manual_only" };
  }
  if (!provider.api_base_url || !provider.api_key) {
    return { fares: [], status: "missing_credentials", detail: "API base URL or key is not set." };
  }

  const { headers, query } = buildAuth(provider);
  const path = provider.search_path || "/flights/search";
  const url = new URL(path.replace(/^\//, ""), provider.api_base_url.replace(/\/?$/, "/") );
  Object.entries(query).forEach(([key, value]) => url.searchParams.set(key, value));

  const body = {
    origin: input.origin,
    destination: input.destination,
    date: input.date,
    passengers: input.passengers || 1,
    from: input.origin,
    to: input.destination,
    departure_date: input.date,
  };

  try {
    const response = await fetch(url.toString(), {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
    const text = await response.text();
    let payload: unknown = text;
    try {
      payload = text ? JSON.parse(text) : {};
    } catch {
      payload = { raw: text };
    }
    if (!response.ok) {
      return {
        fares: [],
        status: "error",
        detail: `HTTP ${response.status}: ${typeof payload === "object" ? JSON.stringify(payload).slice(0, 180) : String(payload).slice(0, 180)}`,
      };
    }
    const fares = normalizeAirlinePayload(payload, provider).map((fare) => ({
      ...fare,
      origin: fare.origin || input.origin,
      destination: fare.destination || input.destination,
      id: `${provider.code}-${fare.id}`,
    }));
    return { fares, status: "live", detail: `${fares.length} fare(s)` };
  } catch (error) {
    return {
      fares: [],
      status: "error",
      detail: error instanceof Error ? error.message : "Airline request failed",
    };
  }
}

export function deskFaresToNormalized(rows: Array<Record<string, unknown>>, input: FareSearchInput): NormalizedFare[] {
  return rows
    .filter((row) => {
      const origin = String(row.origin || "").toUpperCase();
      const destination = String(row.destination || "").toUpperCase();
      return origin === input.origin.toUpperCase() && destination === input.destination.toUpperCase();
    })
    .map((row, index) => ({
      id: String(row.id || `desk-${index}`),
      airline_name: String(row.airline_name || "Oasis desk"),
      airline_code: String(row.airline_code || "OH"),
      origin: String(row.origin || input.origin),
      destination: String(row.destination || input.destination),
      flight_number: String(row.flight_number || ""),
      depart_time: String(row.depart_time || ""),
      arrive_time: String(row.arrive_time || ""),
      price_npr: numberValue(row.price_npr),
      currency: String(row.currency || "NPR"),
      source: "desk" as const,
      notes: String(row.notes || "Desk rate until the airline API is live") || undefined,
    }))
    .filter((fare) => fare.price_npr > 0);
}
