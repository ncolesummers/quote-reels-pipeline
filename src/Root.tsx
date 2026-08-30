import {Composition, Still} from "remotion";
import {
  COMPOSITION_IDS,
  COMPOSITION_SPECS,
  DEFAULT_PROPS,
  STILL_IDS,
} from "./contracts";
import {QuoteReel} from "./QuoteReel";
import {EditorialStill} from "./stills/EditorialStill";
import {TechnicalStill} from "./stills/TechnicalStill";

export const Root = () => (
  <>
    <Composition
      id={COMPOSITION_IDS.quoteReel}
      component={QuoteReel}
      width={COMPOSITION_SPECS.width}
      height={COMPOSITION_SPECS.height}
      fps={COMPOSITION_SPECS.fps}
      durationInFrames={COMPOSITION_SPECS.durationInFrames}
      defaultProps={{...DEFAULT_PROPS, direction: "editorial"}}
    />
    <Still
      id={STILL_IDS.editorial}
      component={EditorialStill}
      width={COMPOSITION_SPECS.width}
      height={COMPOSITION_SPECS.height}
      defaultProps={{...DEFAULT_PROPS, direction: "editorial"}}
    />
    <Still
      id={STILL_IDS.technical}
      component={TechnicalStill}
      width={COMPOSITION_SPECS.width}
      height={COMPOSITION_SPECS.height}
      defaultProps={{...DEFAULT_PROPS, direction: "technical"}}
    />
  </>
);
