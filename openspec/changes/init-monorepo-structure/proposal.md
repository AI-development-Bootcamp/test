# Change: Initialize Monorepo Structure

## Why
Set up the root-level project structure with npm scripts to run both client and server, plus essential configuration files (.gitignore, README.md).

## What Changes
- Create root `package.json` with workspace scripts (`dev`, `server`, `client`, `install:all`)
- Create `.gitignore` for node_modules and build artifacts
- Create `README.md` with workshop instructions in Hebrew and English

## Impact
- Affected specs: monorepo (new capability)
- Affected code: Root level files only
