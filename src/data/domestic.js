export const starterAirports = [
  { code: "KTM", city: "Kathmandu", name: "Tribhuvan International", region: "Bagmati", published: true, sort_order: 1 },
  { code: "PKR", city: "Pokhara", name: "Pokhara International", region: "Gandaki", published: true, sort_order: 2 },
  { code: "BIR", city: "Biratnagar", name: "Biratnagar Airport", region: "Koshi", published: true, sort_order: 3 },
  { code: "BWA", city: "Bhairahawa", name: "Gautam Buddha International", region: "Lumbini", published: true, sort_order: 4 },
  { code: "KEP", city: "Nepalgunj", name: "Nepalgunj Airport", region: "Lumbini", published: true, sort_order: 5 },
  { code: "BDP", city: "Bhadrapur", name: "Bhadrapur Airport", region: "Koshi", published: true, sort_order: 6 },
  { code: "JKR", city: "Janakpur", name: "Janakpur Airport", region: "Madhesh", published: true, sort_order: 7 },
  { code: "DHI", city: "Dhangadhi", name: "Dhangadhi Airport", region: "Sudurpashchim", published: true, sort_order: 8 },
  { code: "SIF", city: "Simara", name: "Simara Airport", region: "Madhesh", published: true, sort_order: 9 },
  { code: "LUA", city: "Lukla", name: "Tenzing-Hillary Airport", region: "Khumbu", published: true, sort_order: 10 },
  { code: "JMO", city: "Jomsom", name: "Jomsom Airport", region: "Mustang", published: true, sort_order: 11 },
  { code: "BHR", city: "Bharatpur", name: "Bharatpur Airport", region: "Bagmati", published: true, sort_order: 12 },
];

export const starterAirlineProviders = [
  {
    name: "Buddha Air",
    code: "U4",
    adapter: "generic_rest",
    api_base_url: "",
    search_path: "/flights/search",
    auth_style: "bearer",
    auth_header_name: "Authorization",
    api_key: "",
    api_secret: "",
    notes: "Paste the Buddha Air / aggregator API base URL and key when the airline provides them.",
    enabled: false,
    sort_order: 1,
  },
  {
    name: "Yeti Airlines",
    code: "YT",
    adapter: "generic_rest",
    api_base_url: "",
    search_path: "/flights/search",
    auth_style: "api_key_header",
    auth_header_name: "X-API-Key",
    api_key: "",
    api_secret: "",
    notes: "Enable after the Yeti B2B key is issued.",
    enabled: false,
    sort_order: 2,
  },
  {
    name: "Shree Airlines",
    code: "SHA",
    adapter: "generic_rest",
    api_base_url: "",
    search_path: "/flights/search",
    auth_style: "bearer",
    auth_header_name: "Authorization",
    api_key: "",
    api_secret: "",
    notes: "Connect when Shree provides a search endpoint.",
    enabled: false,
    sort_order: 3,
  },
];

export const starterDomesticFares = [
  { airline_name: "Buddha Air", airline_code: "U4", origin: "KTM", destination: "PKR", flight_number: "U4 601", depart_time: "07:15", arrive_time: "07:40", price_npr: 6500, currency: "NPR", notes: "Desk estimate until live API is connected", published: true, sort_order: 1 },
  { airline_name: "Yeti Airlines", airline_code: "YT", origin: "KTM", destination: "PKR", flight_number: "YT 312", depart_time: "09:00", arrive_time: "09:25", price_npr: 6200, currency: "NPR", notes: "Desk estimate until live API is connected", published: true, sort_order: 2 },
  { airline_name: "Buddha Air", airline_code: "U4", origin: "PKR", destination: "KTM", flight_number: "U4 602", depart_time: "16:20", arrive_time: "16:45", price_npr: 6500, currency: "NPR", published: true, sort_order: 3 },
  { airline_name: "Buddha Air", airline_code: "U4", origin: "KTM", destination: "BIR", flight_number: "U4 701", depart_time: "08:10", arrive_time: "08:55", price_npr: 7800, currency: "NPR", published: true, sort_order: 4 },
  { airline_name: "Yeti Airlines", airline_code: "YT", origin: "KTM", destination: "BWA", flight_number: "YT 451", depart_time: "10:30", arrive_time: "11:05", price_npr: 7200, currency: "NPR", published: true, sort_order: 5 },
  { airline_name: "Shree Airlines", airline_code: "SHA", origin: "KTM", destination: "LUA", flight_number: "SHA 101", depart_time: "06:30", arrive_time: "07:05", price_npr: 14500, currency: "NPR", notes: "Weather and weight limits apply on Lukla", published: true, sort_order: 6 },
  { airline_name: "Buddha Air", airline_code: "U4", origin: "KTM", destination: "BHR", flight_number: "U4 221", depart_time: "11:45", arrive_time: "12:10", price_npr: 5800, currency: "NPR", published: true, sort_order: 7 },
  { airline_name: "Yeti Airlines", airline_code: "YT", origin: "KTM", destination: "KEP", flight_number: "YT 501", depart_time: "13:15", arrive_time: "14:05", price_npr: 8900, currency: "NPR", published: true, sort_order: 8 },
];

export function formatNpr(amount) {
  const value = Number(amount) || 0;
  return `NRs ${value.toLocaleString("en-NP")}`;
}
