# CampusHub T6 — AI assistant, tests and release build

Independent project for the T6 assignment. This demonstration belongs alongside the other five task repositories and the complete CampusHub project.

## Run locally

Install Node.js 20 or newer, then run

    npm install
    npm test
    npm start

Open http://localhost:3000.

## Demonstration

Ask for a plan or quiz. The response shows whether it came from the AI provider or built-in guidance. Run npm test and npm run build.

## Implementation

server.js handles /api/assistant and optional Claude responses. public/model.js provides fallback guidance. tests/ contains automated tests. scripts/build.js creates dist/.

## Build

Run npm run build to create dist/. Run npm run start:production to serve the built assets with the task server.

## Scope and limitations

For provider responses set ANTHROPIC_API_KEY and ANTHROPIC_MODEL in the server environment. Without them the demo uses built-in guidance. The production command serves the built assets.

GitHub Actions runs the tests and build on pushes. The source is independent of the other task repositories.

## Android release

Deploy this T6 server first. The Android wrapper loads its hosted API and interface. In the GitHub repository, set the Actions variable APP_URL to the deployed HTTPS address. Run the Build T6 Android release workflow.

The workflow produces an unsigned release APK. Android requires a signed APK for installation or distribution. The web production build can also run independently with npm run start:production.
