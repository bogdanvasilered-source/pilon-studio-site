// Everything a page view needs in Romanian, passed to the shared views in src/views/.
// content/en/index.ts has the same shape.

import * as clients from "./clients";
import * as home from "./home";
import * as projects from "./projects";
import * as services from "./services";
import * as ui from "./ui";

export const dictionary = { clients, home, projects, services, ui };

export type Dictionary = typeof dictionary;
