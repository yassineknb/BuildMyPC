import { GAMING_GUIDES } from "./gaming";
import { COMPONENT_GUIDES } from "./components";
import type { Guide } from "./types";

export type { Guide, GuideSection } from "./types";
export const GUIDES: Guide[] = [...GAMING_GUIDES, ...COMPONENT_GUIDES];
export const GUIDE_BY_SLUG = new Map(GUIDES.map((guide) => [guide.slug, guide]));
export const GUIDE_CATEGORIES = Array.from(new Set(GUIDES.map((guide) => guide.category)));
