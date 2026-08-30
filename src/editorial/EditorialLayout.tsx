import type {CSSProperties} from "react";
import {AbsoluteFill} from "remotion";
import type {QuoteReelProps} from "../contracts";
import {
  EDITORIAL_QUOTE_MEASURE_HEIGHT,
  type EditorialMotion,
} from "../motion/editorial-motion";

/*
MOTION THESIS
Focal moment: the small proof bar becomes a typesetter's measure and reveals the quote top to bottom.
Continuity: the selected cool-paper, navy-ink editorial still remains the settled frame.
Feedback: issue notation and attribution arrive only to establish reading order.
Budget: one clip-path, one translating rule, and simple opacity/width transforms; no media or loops.
*/

const sans = 'Arial, "Helvetica Neue", Helvetica, sans-serif';
const serif = 'Georgia, "Times New Roman", serif';

const label: CSSProperties = {
  color: "#16304a",
  fontFamily: sans,
  fontSize: 24,
  fontWeight: 700,
  letterSpacing: "0.16em",
  lineHeight: 1,
  textTransform: "uppercase",
};

type EditorialLayoutProps = QuoteReelProps &
  Readonly<{
    motion: EditorialMotion;
  }>;

export const EditorialLayout = ({
  quote,
  attribution,
  motion,
}: EditorialLayoutProps) => (
  <AbsoluteFill
    style={{
      backgroundColor: "#e9eef2",
      color: "#10283f",
      fontFamily: sans,
      overflow: "hidden",
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(90deg, transparent 0 11%, rgba(36,79,216,0.08) 11% 11.15%, transparent 11.15% 100%)",
      }}
    />

    <header
      style={{
        alignItems: "flex-start",
        display: "flex",
        justifyContent: "space-between",
        left: 112,
        opacity: motion.headerOpacity,
        position: "absolute",
        right: 112,
        top: 108,
      }}
    >
      <div style={label}>Field Note</div>
      <div style={{...label, color: "#244fd8", letterSpacing: "0.08em"}}>
        001 / SMALL
      </div>
    </header>

    <div
      style={{
        backgroundColor: "#244fd8",
        height: 12,
        left: 112,
        position: "absolute",
        top: 198,
        width: motion.accentWidth,
      }}
    />

    <main
      style={{
        clipPath: `inset(0 0 ${(1 - motion.quoteReveal) * EDITORIAL_QUOTE_MEASURE_HEIGHT}px 0)`,
        height: EDITORIAL_QUOTE_MEASURE_HEIGHT,
        left: 112,
        position: "absolute",
        right: 112,
        top: 430,
        transform: `translateY(${motion.quoteOffsetY}px)`,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          color: "#244fd8",
          fontFamily: serif,
          fontSize: 168,
          height: 116,
          lineHeight: 0.9,
          marginLeft: -10,
        }}
      >
        “
      </div>
      <p
        style={{
          fontFamily: serif,
          fontSize: 102,
          fontWeight: 400,
          letterSpacing: "-0.035em",
          lineHeight: 1.04,
          margin: 0,
          maxWidth: 850,
        }}
      >
        {quote}
      </p>
    </main>

    <div
      aria-hidden="true"
      style={{
        backgroundColor: "#244fd8",
        height: 4,
        left: 112,
        opacity: motion.sweepOpacity,
        position: "absolute",
        right: 112,
        top: motion.sweepY,
      }}
    />

    <footer
      style={{
        alignItems: "center",
        bottom: 118,
        display: "flex",
        left: 112,
        opacity: motion.footerOpacity,
        position: "absolute",
        right: 112,
      }}
    >
      <div
        style={{
          backgroundColor: "#244fd8",
          height: 2,
          width: motion.footerRuleWidth,
        }}
      />
      <div style={{...label, fontSize: 23, marginLeft: 28}}>{attribution}</div>
    </footer>
  </AbsoluteFill>
);
