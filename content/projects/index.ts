/**
 * Project registry. Import each project file here.
 * Order in this array doesn't matter — use each project's `order` field.
 */
import type { ProjectInput } from "@/lib/content/schema";
import { brickory } from "./brickory";
import { drafted } from "./drafted";
import { forge } from "./forge";
import { morae } from "./morae";
import { muglife } from "./muglife";
import { neuroedge } from "./neuroedge";
import { wrapster } from "./wrapster";
import { xevon } from "./xevon";
import { zest } from "./zest";

export const projectsContent: ProjectInput[] = [
  morae,
  muglife,
  wrapster,
  forge,
  zest,
  neuroedge,
  drafted,
  brickory,
  xevon,
];
