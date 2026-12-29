# Figma React app

A React and TypeScript app built from a Figma design.

- `npm run dev` starts the app locally.
- `npm run lint`, `npm test` and `npm run build` are the checks CI runs.

## Structure

- `src/screens/` has one folder per Figma screen. `registry.ts` maps each Figma frame to its route.
- `src/components/` holds components shared between screens.
- `src/styles/tokens.css` holds the design's colors, fonts and spacing.
- `src/assets/` holds images and icons exported from Figma.
