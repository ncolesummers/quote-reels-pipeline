import type {CSSProperties} from "react";
import {AbsoluteFill} from "remotion";
import type {QuoteReelProps} from "../contracts";
import {TECHNICAL_PALETTE} from "./technical-palette";

/*
THESIS: The first version is a launch event; energy comes from measured compression, not glow.
OWN-WORLD: Black instrumentation panel, sulfur fields, coral signal bars, exposed coordinates.
STORY: Reduce scope, run the experiment, extract the lesson.
FIRST VIEWPORT: A diagonal signal cuts the frame; the quote stacks at billboard scale across it.
FORM: Kinetic technical placard using notation only where it communicates measure and sequence.
*/

const sans = '"Arial Narrow", "Helvetica Neue", Arial, sans-serif';
const mono = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

const micro: CSSProperties = {
  fontFamily: mono,
  fontSize: 22,
  fontWeight: 700,
  letterSpacing: "0.08em",
  lineHeight: 1.25,
  textTransform: "uppercase",
};

export const TechnicalStill = ({quote, attribution}: QuoteReelProps) => (
  <AbsoluteFill
    style={{
      backgroundColor: TECHNICAL_PALETTE.ink,
      color: TECHNICAL_PALETTE.paper,
      fontFamily: sans,
      overflow: "hidden",
    }}
  >
    <div
      style={{
        backgroundColor: TECHNICAL_PALETTE.lime,
        height: 760,
        position: "absolute",
        right: -360,
        top: 90,
        transform: "rotate(28deg)",
        width: 900,
      }}
    />
    <div
      style={{
        backgroundColor: TECHNICAL_PALETTE.coral,
        height: 38,
        left: -100,
        position: "absolute",
        top: 318,
        transform: "rotate(-7deg)",
        width: 940,
      }}
    />

    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        left: 74,
        position: "absolute",
        right: 74,
        top: 70,
      }}
    >
      <div style={{...micro, color: TECHNICAL_PALETTE.lime}}>
        Prototype Signal
      </div>
      <div
        style={{...micro, color: TECHNICAL_PALETTE.ink, textAlign: "right"}}
      >
        V0.1
        <br />
        1080×1920
      </div>
    </header>

    <main
      style={{
        left: 74,
        position: "absolute",
        right: 62,
        top: 438,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          color: TECHNICAL_PALETTE.coral,
          fontFamily: mono,
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: "0.08em",
          marginBottom: 34,
        }}
      >
        INPUT / SCOPE ↓
      </div>
      <p
        aria-label={quote}
        style={{
          fontSize: 124,
          fontStretch: "condensed",
          fontWeight: 900,
          letterSpacing: "-0.04em",
          lineHeight: 0.91,
          margin: 0,
          textTransform: "uppercase",
        }}
      >
        <span
          style={{
            backgroundColor: TECHNICAL_PALETTE.ink,
            color: TECHNICAL_PALETTE.paper,
            display: "table",
            paddingRight: 18,
          }}
        >
          Make the first
        </span>
        <span
          style={{
            backgroundColor: TECHNICAL_PALETTE.ink,
            color: TECHNICAL_PALETTE.paper,
            display: "table",
            paddingRight: 18,
          }}
        >
          version
        </span>
        <span
          style={{
            backgroundColor: TECHNICAL_PALETTE.lime,
            color: TECHNICAL_PALETTE.ink,
            display: "inline-block",
            marginLeft: -10,
            marginTop: 18,
            padding: "8px 18px 14px 10px",
          }}
        >
          small enough
        </span>
        <span
          style={{
            backgroundColor: TECHNICAL_PALETTE.ink,
            color: TECHNICAL_PALETTE.paper,
            display: "table",
            marginTop: 20,
            paddingRight: 18,
          }}
        >
          to teach you
        </span>
        <span style={{color: TECHNICAL_PALETTE.coral, display: "block"}}>
          something.
        </span>
      </p>
    </main>

    <footer
      style={{
        bottom: 70,
        left: 74,
        position: "absolute",
        right: 74,
      }}
    >
      <div
        style={{
          alignItems: "center",
          display: "grid",
          gap: 16,
          gridTemplateColumns: "auto 1fr auto",
        }}
      >
        <div style={{...micro, color: TECHNICAL_PALETTE.lime}}>00:00</div>
        <div
          style={{
            backgroundColor: TECHNICAL_PALETTE.paper,
            height: 3,
            position: "relative",
          }}
        >
          <div
            style={{
              backgroundColor: TECHNICAL_PALETTE.coral,
              height: 18,
              left: "18%",
              position: "absolute",
              top: -7,
              width: 18,
            }}
          />
        </div>
        <div style={{...micro, color: TECHNICAL_PALETTE.lime}}>00:08</div>
      </div>
      <div
        style={{
          ...micro,
          color: TECHNICAL_PALETTE.paper,
          fontSize: 24,
          marginTop: 34,
          textAlign: "right",
        }}
      >
        {attribution}
      </div>
    </footer>
  </AbsoluteFill>
);
