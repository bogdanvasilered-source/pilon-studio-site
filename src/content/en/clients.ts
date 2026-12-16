// English labels for the same clients. Consent has one source: content/ro/clients.ts.

import { clients as ro, type Client, type ClientId } from "../ro/clients";

export type { Client, ClientId };

export const clients: Record<ClientId, Client> = {
  gofman: { ...ro.gofman, fallbackLabel: "Real-estate agency in Constanța" },
  easy2exam: { ...ro.easy2exam, publicName: "easy2exam · our own product", fallbackLabel: "Our own product" },
  "agentie-bacau": { ...ro["agentie-bacau"], fallbackLabel: "Real-estate agency in Bacău" },
  "agentie-bucuresti": { ...ro["agentie-bucuresti"], fallbackLabel: "Real-estate agency in Bucharest" },
  "agentie-arad": { ...ro["agentie-arad"], fallbackLabel: "Real-estate agency in Arad" },
};

export function clientLabel(id: ClientId) {
  const c = clients[id];
  return c.consent ? c.publicName : c.fallbackLabel;
}

export function mayShowMedia(id: ClientId) {
  return clients[id].consent;
}
