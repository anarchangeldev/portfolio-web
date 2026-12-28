// TEXTS THAT LUKÁŠ HAS NOT APPROVED YET. Nothing else on the site is a draft.
// While a project is here, its page stays out of search engines, the sitemap and the share images.
// Once he approves the wording: move the texts to config/site.ts, the sections to the project page, and delete the entry.
import type { Text } from './site';

/** `slug: { blurb, lead, says }`, spread into the project in config/site.ts */
export const drafts: Record<string, Record<string, Text>> = {};
