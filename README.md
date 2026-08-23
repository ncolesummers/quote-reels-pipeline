# Quote Reels Pipeline

![Status: prerelease](https://img.shields.io/badge/status-prerelease-orange) ![Milestone: M0](https://img.shields.io/badge/milestone-M0-blue) ![License: MIT proposed](https://img.shields.io/badge/license-MIT%20proposed-lightgrey)

Agent-driven Remotion pipeline for animated quote Reels, with human gates and a mechanical pre-ship gauntlet.

## What this is

Quote Reels Pipeline produces animated quote graphics in a 9:16, 1080x1920 format. Each Reel runs from 6 to 30 seconds and renders as an H.264 MP4 for delivery.

The pipeline is driven by one agent skill encoding Brief, Styleframes, Animatic, and Final Render. Human gates G1 through G4 preserve taste and accountability, while a mechanical gauntlet brings the Audit, Clarify, and Harden checks from web UI work into video production.

## Styleframe first

Going straight from a text brief to code makes the model code toward a paragraph, leaves everyone arguing about a moving target, and tends to make motion generic. The intended result is hard to review when it exists only as implementation.

The fix is to visualize before build: create 3 to 4 static hero frames per direction (proposed), let a human pick, and code the build toward a concrete image. The shape is borrowed from Impeccable's init, visualize, build, gauntlet, maintain loop, but this repo owns its own motion-design vocabulary and does not install Impeccable.

## Brand context

`PRODUCT.md` and `DESIGN.md` hold the persistent brand and workflow context. The palette and type are fixed brand constraints decided before any surface is made.

Fonts are bring-your-own. See [fonts/README.md](fonts/README.md) for the local font convention and licensing boundary.

## Quickstart

The complete quickstart lands at M5. The commands are implemented across M2 (skill funnel) and M3 (gauntlet and Final Render); see [docs/ROADMAP.md](docs/ROADMAP.md).

The planned command shape is:

```sh
# Planned: implemented across M2 and M3, documented fully at M5
install
init
visualize
build
gauntlet
```

The complete workflow will also expose `maintain` for lifecycle work after the first render path is in place.

## Architecture

```mermaid
flowchart LR
  brand["PRODUCT.md + DESIGN.md"] --> brief["Brief"]
  brand --> styleframes["Styleframes"]
  brand --> animatic["Animatic"]
  brand --> finalrender["Final Render"]
  fonts["fonts/"] --> finalrender

  brief --> g1["G1 brief approval"]
  g1 --> styleframes
  styleframes --> precheck["pre-check"]
  precheck --> judge["judge rank"]
  judge --> g2["G2 direction pick"]
  g2 --> animatic
  animatic --> preview["preview"]
  preview --> g3["G3 animatic approval"]
  g3 --> finalrender
  finalrender --> gauntlet["Gauntlet"]
  gauntlet --> g4["G4 ship approval"]
  g4 --> mp4["H.264 MP4"]
```

The repository is organized around the planning surface and the future pipeline:

- `docs/` contains the product requirements, journeys, roadmap, backlog, and decisions.
- `.github/` contains contribution and issue workflow configuration.
- `fonts/` contains instructions for bring-your-own fonts without distributing licensed files.
- `scripts/` contains repository setup helpers.
- `skill/` is planned for the agent command surface.
- `src/` is planned for the Remotion renderer and pipeline implementation.
- `gauntlet/` is planned for candidate checks and the reusable Harden fixture suite.

## Docs

- [Product requirements](docs/PRD.md)
- [User journey](docs/USER-JOURNEY.md)
- [Roadmap](docs/ROADMAP.md)
- [Backlog](docs/BACKLOG.md)
- [Decision log](docs/DECISIONS.md)
- [Contributing](CONTRIBUTING.md)

## Status

Prerelease. M0 (repo and planning) is in progress: planning documents only, no code yet.

M1 will establish brand context and the render skeleton. Later milestones will make the skill funnel reachable, add the full gauntlet and first end-to-end Reel, harden judge and review integration, and prepare the first public release.

## License

MIT proposed, see [ADR-006 in docs/DECISIONS.md](docs/DECISIONS.md#adr-006-license-mit).

Fonts are not covered by this license and are never distributed with this repository.
