// Everything a page view needs in English. Same shape as content/ro/index.ts.

import type { Dictionary } from "../ro";
import * as clients from "./clients";
import * as home from "./home";
import * as projects from "./projects";
import * as services from "./services";
import * as ui from "./ui";

export const dictionary: Dictionary = { clients, home, projects, services, ui };
