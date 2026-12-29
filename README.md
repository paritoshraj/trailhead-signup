# Trailhead sign-up

The Trailhead sign-up flow, built with React, TypeScript and Tailwind CSS from the Figma Make file
"Effortless Signup Flow".
It's a preview: no account is created and nothing is sent to a server.

- `npm run dev` starts the app locally.
- `npm run lint`, `npm test` and `npm run build` are the checks CI runs.

## Publishing

Every push to `main` that passes CI is published to https://paritoshraj.github.io/trailhead-signup/
by the `deploy` job in `.github/workflows/ci.yml`. The repository's Pages source must be set to
"GitHub Actions" under Settings > Pages.

## Structure

- `src/screens/` has one folder per screen. `registry.ts` maps each screen to its route.
- `src/screens/signup/` is the sign-up flow: details, password, preferences and the finished page.
- `src/components/` holds components shared between screens.
- `public/images/` holds the photos exported from Figma.
- `design/figma-make/` is a copy of the Figma source this version was built from.

## Syncing with Figma

A weekly check reads the Figma Make file and compares it with `design/figma-make/`. When they
differ, the same change is made in `src/`, and the copy is updated in the same commit.
