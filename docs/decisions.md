# sp — design decisions

Why sp works the way it does. One entry per decision: the context, what was chosen, and why.
Add a new entry when a decision changes; don't rewrite old ones.

---

## 1. Argument parsing: `node:util` `parseArgs`

**Date:** 2026-12-06
**Status:** accepted

**Context.** `sp make module lists --dry-run` arrives as a plain array of strings. Something has to turn it
into a command, a preset, a name and flags, and handle unknown flags and missing arguments.

**Options considered.**

- `util.parseArgs` (built into Node): no dependencies; subcommands and help text are written by hand.
- `commander`: help, version, subcommands and typo suggestions built in; one dependency.

**Decision.** `util.parseArgs` in strict mode (unknown flags throw).

**Why.**

- v0.1 has one command and a few flags, so hand-written routing is small.
- Learning goal: see how a CLI works under the hood.
- A globally installed CLI benefits from zero dependencies.

**Consequence.** All parsing lives in `src/cli/parseArgs.ts`, which returns a plain object
(`{ command, preset, name, dryRun, force }`). The rest of sp only sees that object, so switching to
commander later means replacing one file.

---

## 2. Template format: `.tpl` files with `{{ }}` placeholders

**Date:** 2026-12-06
**Status:** accepted

**Context.** A preset is a set of files that need the given name filled in: in file names, imports,
function names and type names.

**Options considered.**

- Template files on disk with placeholders, rendered by a small self-written function.
- Templates as TypeScript functions returning template literals.
- A template engine (EJS, Handlebars): ruled out, adds a dependency for features v0.1 doesn't need.

**Decision.** File-based templates.

- A preset is a folder: `presets/<preset-name>/` with `preset.json` and `*.tpl` files.
- The same placeholder syntax is used in file names and contents.
- Placeholders for input `user-profile`:
  - `{{name}}` → `userProfile` (camelCase)
  - `{{Name}}` → `UserProfile` (PascalCase)
  - `{{name-kebab}}` → `user-profile`
- An unknown placeholder throws an error.
- The `.tpl` extension keeps TypeScript, ESLint and the editor from treating templates as source.
- No automatic singular/plural in v0.1.
- Built-in presets ship inside the package and are copied next to `dist/` at build time
  (`tsc` ignores non-`.ts` files).

**Why.**

- Templates read like the files they produce.
- The preset folder format doubles as the future format for user-defined presets.
- No logic in templates keeps them simple; variants become separate template files.
- Typos in placeholders are caught by tests and the "unknown placeholder throws" rule.

---

## 3. Output location and conflicts: plan, then apply

**Date:** 2026-12-06
**Status:** accepted

**Context.** sp needs to know where generated files go and what to do when a target file already exists.

**Decision.**

- **Project root** is the nearest folder with a `package.json`, found by walking up from the current
  directory. No `package.json` anywhere → clear error.
- **Output folder** comes from the preset's `preset.json` (`"outDir": "src/modules/{{name-kebab}}"`),
  relative to the project root. No `--dir` override in v0.1.
- **Conflicts: refuse, all-or-nothing.** If any target file exists, nothing is written and the
  conflicting paths are listed. `--force` / `-f` overwrites.
- **Plan, then apply.**
  - `buildPlan()` is pure: it renders templates, resolves paths and checks which files exist,
    and returns `{ path, content, exists }[]`. It never writes.
  - `applyPlan()` is the only code that writes to disk.
  - `--dry-run` / `-n` prints the plan instead of applying it.

**Why.**

- Overwriting silently destroys hand-edited files; skipping leaves a half-generated module.
- All-or-nothing (atomicity) means a run either fully succeeds or changes nothing.
- Separating plan from apply makes `--dry-run` show exactly what a real run would do, and lets
  the logic be tested without touching the disk.

## 4. Presets live at the package root

**Date:** 2026-12-13
**Status:** accepted. Replaces the "copied next to `dist/`" step of decision 2.

**Context.** `tsc` only outputs `.js` files, so the `.tpl` templates are never copied into `dist/`.

**Decision.** Keep `presets/` at the package root, next to `dist/`. The bin file finds it from its own
location (`import.meta.url`), not from the user's current folder. `"files"` in `package.json`
publishes both.

**Why.**

- No build step to copy files, so nothing can get out of sync.
- The path is the same whether sp runs from the repo, from `npm link` or from a global install.

## 5. Local presets overrides built-ins

**Date:** 2026-12-16
**Status:** accepted

**Context:**

- `sp` first will check if the user has a custom preset directory named `sp-presets` and read the presets from there, otherwise will fallback to its built-in presets
- location of `sp-presets` is at the project root (the folder of the nearest `package.json`)

**Decision:**

- **Automatic:** Let `sp` read automatically for a local preset directory
- **Not Manual** Decided that letting the user specify witch presets to use with a the flag `--use-local` will have to add it on every command and will become noise
- **Module mention** After we create a module or using `--dry-run` together with the files `sp` will also mention witch preset directory will use `Preset: module (built-in/local)`

## 6. The `module` preset follows the taskboard`s layout

**Date:** 2026-12-16
**Status:** accepted

**Context:** `sp` built-in presets follows my preferred layout for said presets, taskboard project is the project that will shape most of the `sp` built-in presets

**Decision:**

- **CRUD actions:** database related content will have full working CURD operation with one `name` field
- **tests:** test files will have a skeleton ready with `it.todo('...')` as placeholders

**Why:**

- presets files must pass ESlint and with `tsc`, leave empty interfaces or unused variables will fail
- test files with empty tests like `it('...', () => {})` when running them they will all pass for nothing `it.todo('...')` will keep them green but will be kept at the summary at the end `3 todos`

**Prerequisites:**

- project must have installed the following dependencies:
  - `express`
  - `mongoose`
  - `vitest`
  - `zod`
  - shared code from [decision 8](#8-shared-code-is-imported-not-copied)
  - the `validate` middleware (not a preset yet)
  - the `NotFoundError` (not a preset yet)

## 7. Singular input, generated plural

**Date:** 2026-12-16
**Status:** accepted. this decision supersedes the decision 2 at `No automatic singular to plural`

**Context:** `sp` needs both versions of the word for types, plural api calls etc.

**Decision**

- `sp` will use the following plural rules
  - 'list' -> 'lists' : + s
  - 'story' -> 'stories': consonant + y -> ies
  - 'key' -> 'keys': vowel + y -> ys
  - 'box' -> 'boxes': x, s, ch, sh -> + es
- irregular words like `person` will need to use the flag `--plural` like `--plural people`
- new placeholders continuing from [decision 2](#2-template-format-tpl-files-with---placeholders)
  - `{{NAME}}`: `user-profile` -> `USER_PROFILE`

## 8. Shared code is imported, not copied

**Date:** 2026-12-16
**Status:** accepted

**Context:** taskboard `boards` modules contains code that isn't specific to the `boards` module, instead of coping it on every module, move it under a shared file

**Decision**

- current shared code will move under `server/src/shared/schemas/` and templates will import it
- shared code will go into a `shared` preset in the future

**Consequence**

- Taskboard will have to refactor the code before applying new templates

## 9. New routes are registered by hand

**Date:** 2026-12-16
**Status:** accepted

**Context:** `sp` prints next steps after a new module is created

**Decision**

- `sp` current version (v0.2) will not going to start editing files since is a big task.
- After a command is ran will print next steps related to the command
  - `make` will say to register the new module's routes at `src/routes/index.ts`

---

## Project defaults

Defaults for every new project, not specific to sp:

- TypeScript, strict
- ES modules (`"type": "module"`)
- Vitest, test-first (TDD)
