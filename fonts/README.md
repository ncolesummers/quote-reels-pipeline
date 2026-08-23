# Fonts (bring your own)

This directory is gitignored except for this file. Fonts are licensed and must never be committed to the repository, in a fork, or in a pull request.

## Why

The Maintainer's brand uses a curated library from Matthew Butterick (MB Type) plus Berkeley Mono. Both are commercial licenses that do not permit redistribution. The pipeline therefore has two font modes (see `docs/PRD.md`, FR-6.1 to FR-6.4):

- `licensed`: the fonts named in `DESIGN.md` are present here. Renders are publishable.
- `fallback`: open fallback fonts are used. Renders are test-only and can never pass G4 ship approval. CI always runs in this mode.

## Local installation (licensed mode)

1. Purchase or locate your licensed font files.
2. Copy the font files (`.otf`, `.ttf`, `.woff2`) into this directory. Subdirectories are fine.
3. Confirm the file names match the entries in `DESIGN.md` under the type system section.
4. Run the font check (command to be defined at M1). The build fails loudly and names the missing file if any required font is absent.

## Fallback fonts

The fallback set will be defined at M1 in `DESIGN.md` and must be open-licensed (for example, SIL OFL). Fallbacks exist so contributors and CI can run every gauntlet check without access to commercial fonts.

## Forkers

Replace the font list in your own `DESIGN.md`, install your fonts here, and never commit them. Nothing in the pipeline code should need to change.
