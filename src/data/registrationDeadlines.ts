// Registration cut-offs that close a form early, keyed by track id.
// Times are WIB (UTC+7), the event's local time.
export const PLC_REGISTRATION_DEADLINE = "2026-11-20T09:00:00+07:00";
// Sat 28 Nov, 24:00 WIB
export const IOT_REGISTRATION_DEADLINE = "2026-11-29T00:00:00+07:00";

export const TRACK_REGISTRATION_DEADLINES: Record<string, string> = {
  plc: PLC_REGISTRATION_DEADLINE,
  iot: IOT_REGISTRATION_DEADLINE,
};

// Tracks whose deadline has passed. Listing them here lets the page render
// closed on the server instead of flipping after the client clock is read.
export const CLOSED_TRACK_IDS: ReadonlySet<string> = new Set(["plc"]);
