import {useCurrentFrame} from "remotion";
import type {QuoteReelProps} from "./contracts";
import {EditorialLayout} from "./editorial/EditorialLayout";
import {getEditorialMotion} from "./motion/editorial-motion";

export const QuoteReel = (props: QuoteReelProps) => {
  const frame = useCurrentFrame();

  return <EditorialLayout {...props} motion={getEditorialMotion(frame)} />;
};
