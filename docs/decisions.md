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

---

## Project defaults

Defaults for every new project, not specific to sp:

- TypeScript, strict
- ES modules (`"type": "module"`)
- Vitest, test-first (TDD)
