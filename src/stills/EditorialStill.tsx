import type {QuoteReelProps} from "../contracts";
import {EditorialLayout} from "../editorial/EditorialLayout";
import {SETTLED_EDITORIAL_MOTION} from "../motion/editorial-motion";

/*
THESIS: Small is treated as editorial confidence, not timidity; no social-card shell.
OWN-WORLD: Cool paper, navy ink, one ultramarine rule, sharp column geometry.
STORY: A compact proof can create an outsized lesson.
FIRST VIEWPORT: Issue notation above, quote centered in a generous field, attribution grounded below.
FORM: Restrained publication opener with the quote as the page, not content inside a container.
*/

export const EditorialStill = ({quote, attribution}: QuoteReelProps) => (
  <EditorialLayout
    quote={quote}
    attribution={attribution}
    direction="editorial"
    motion={SETTLED_EDITORIAL_MOTION}
  />
);
