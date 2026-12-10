# Orbistry

A local first workspace for WorldView Entities, Knowledge Cards, source files, and configurable Agents.

## Current behavior

- **WorldView** manages Entities, relationships, source associations, and Knowledge Cards.
- **Knowledge Cards** index assigned local sources and show the supported document, image, PDF, and CSV views.
- **Backend Identity** compiles an Entity's applied index into attributed, locally stored snapshots and searchable chunks. Open **See Backend Identity** from an Entity's menu. Compilation does not execute operations.
- **Assigned Agents** retain their definitions, construction interface, provider settings, scoped chat, history, and Entity Knowledge access.
- The general Engine package registry, package execution, finance, Excel preview, and Engine configuration interfaces have been removed. Backend Identity remains as the sole Engine-related subsystem.
- Supported model providers include Ollama, OpenRouter, Gemini, and NVIDIA NIM.

## Development

Use Node.js 22.18 or newer on Windows:

```powershell
npm ci
npm run dev
npm run typecheck
npm test
npm run build
```

`npm run build` creates the static web export and Electron application assets. `npm start` opens Electron.

## Static assets

- `public/images/` contains the application logo and startup background.
- `public/icons/` contains the icon source image and generated browser/Electron icons. Regenerate them with `npm run prepare:icons`.
- `public/fonts/` contains self-hosted fonts and their license files.
- `public/pdf.worker.min.mjs` is the local PDF.js worker used by the viewer.
- OCR test fixtures and generated Code Atlas diagrams stay beside their tests/tooling; they are not app runtime assets.

## Data and privacy

The default Vault is `%USERPROFILE%\Documents\orbterminal`. Existing Vault files are copied there without deleting the original; `.engine` remains the Engine metadata directory, and application memory uses `.orb`. Legacy `.wonnyy` memory is copied into `.orb`; conversation histories, model runs, and assigned-Agent session/task records are intentionally not copied, so the new Vault starts with fresh sessions. They remain in the old Vault. Electron's private profile remains in its existing AppData location, keeping encrypted provider credentials separate from the Vault. Backend Identity data remains under `.engine/backend-identity` and is excluded from Vault source browsing. Provider requests are made through the selected provider adapter.

## Documentation

- [Entity-centric naming refactor](noncode/docs/architecture/ENTITY_CENTRIC_NAMING_REFACTOR.md)
