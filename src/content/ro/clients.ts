// Who we may name in public. `consent` is the owner's switch, one per client:
//   true  -> the public name and frames or video from their clips may be shown;
//   false -> only `fallbackLabel` with figures. No frames and no video: the footage carries
//            their logo and phone number, so it identifies them.
// Flip `consent` to true only after the client has agreed in writing.

export type ClientId = "gofman" | "easy2exam" | "agentie-bacau" | "agentie-bucuresti" | "agentie-arad";

export type Client = {
  id: ClientId;
  publicName: string;
  fallbackLabel: string;
  consent: boolean;
};

export const clients: Record<ClientId, Client> = {
  gofman: { id: "gofman", publicName: "Gofman Estate", fallbackLabel: "Agenție imobiliară din Constanța", consent: true },
  easy2exam: { id: "easy2exam", publicName: "easy2exam · proiect propriu", fallbackLabel: "Proiect propriu", consent: true },
  "agentie-bacau": { id: "agentie-bacau", publicName: "Agenție imobiliară din Bacău", fallbackLabel: "Agenție imobiliară din Bacău", consent: false },
  "agentie-bucuresti": { id: "agentie-bucuresti", publicName: "Agenție imobiliară din București", fallbackLabel: "Agenție imobiliară din București", consent: false },
  "agentie-arad": { id: "agentie-arad", publicName: "Agenție imobiliară din Arad", fallbackLabel: "Agenție imobiliară din Arad", consent: false },
};

/** The name that may appear on the site today. */
export function clientLabel(id: ClientId) {
  const c = clients[id];
  return c.consent ? c.publicName : c.fallbackLabel;
}

/** Frames and video from a client's clips are allowed only with consent. */
export function mayShowMedia(id: ClientId) {
  return clients[id].consent;
}
