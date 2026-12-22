# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [0.2.0] - 2026-12-22

### Added

- Plural names: regular words are pluralized automatically
- `--plural` flag to set the plural of irregular words
- Placeholders `{{NAME}}`, `{{names}}`, `{{Names}}` and `{{names-kebab}}`
- Local presets: a project's `sp-presets/<name>/` is used instead of the built-in preset with the same name
- `Preset: <name> (built-in|local)` line at the start of the output
- Optional `nextSteps` in `preset.json`, printed after a real run

### Changed

- The built-in `module` preset now generates 17 files (model, repositories, responses, constants, and test files as `it.todo` skeletons) into a plural folder, `src/modules/{{names-kebab}}/`

## [0.1.0] - 2026-12-13

### Added

- `sp make` command to scaffold code from presets
- `--dry-run` / `-n` flag to preview generated files without writing
- `--force` / `-f` flag to overwrite existing files from previous runs
- Built-in `module` preset for scaffolding ExpressJS modules
- Conflict detection: prevent accidental overwriting of existing files
