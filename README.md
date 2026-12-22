# sp-cli

A configurable code generator CLI that scaffolds new modules from customizable presets.

## Install

Before building, install dependencies (Node 20 or later required):

```bash
npm install
npm run build
npm link
```

## Usage

The command shape is:

```bash
sp make <preset> <name> [--dry-run] [--force] [--plural <plural-name>]
```

**Examples:**

```bash
sp make module user-profile --dry-run
```

**Output:**

```
Preset: module (built-in)
Would create:
src/modules/user-profiles/user-profiles.constants.ts
src/modules/user-profiles/user-profiles.controller.ts
src/modules/user-profiles/user-profiles.model.integration.test.ts
src/modules/user-profiles/user-profiles.model.ts
src/modules/user-profiles/user-profiles.repository.contract.ts
src/modules/user-profiles/user-profiles.repository.fake.test.ts
src/modules/user-profiles/user-profiles.repository.fake.ts
src/modules/user-profiles/user-profiles.repository.mongo.integration.test.ts
src/modules/user-profiles/user-profiles.repository.mongo.ts
src/modules/user-profiles/user-profiles.responses.ts
src/modules/user-profiles/user-profiles.routes.test.ts
src/modules/user-profiles/user-profiles.routes.ts
src/modules/user-profiles/user-profiles.schema.test.ts
src/modules/user-profiles/user-profiles.schema.ts
src/modules/user-profiles/user-profiles.service.test.ts
src/modules/user-profiles/user-profiles.service.ts
src/modules/user-profiles/user-profiles.types.ts
```

For an irregular plural, provide the plural form explicitly:

```bash
sp make module person --plural people
```

**Output:**

```
Preset: module (built-in)
Created:
src/modules/people/people.constants.ts
...
Next steps:
- Import the module in src/routes/index.ts:
  import { createMongoPersonRepository } from '../modules/people/people.repository.mongo.js'
  import { createPersonService } from '../modules/people/people.service.js'
  import { createPersonRouter } from '../modules/people/people.routes.js'
- Wire and mount it in the same file:
  const personService = createPersonService(createMongoPersonRepository())
  router.use('/people', createPersonRouter(personService))
- Format the generated files from the project root: npm run format:server
- Document the /people endpoints in src/docs/openapi.ts
```

**Where files go:** `sp` finds the nearest `package.json` above the current folder and writes files relative to it. Run `sp` from anywhere inside your project.

## Flags

| Flag        | Short | Description                                                             |
| ----------- | ----- | ----------------------------------------------------------------------- |
| `--dry-run` | `-n`  | Show what would be created without writing files                        |
| `--force`   | `-f`  | Overwrite existing files from previous runs                             |
| `--plural`  |       | Plural form for irregular words (regular word pluralized automatically) |

## Presets

A preset folder contains:

- `preset.json` — Metadata about the preset:

  | Property      | Type             | Required | Description                                                                 |
  | ------------- | ---------------- | -------- | --------------------------------------------------------------------------- |
  | `description` | string           | Yes      | The preset's description.                                                   |
  | `outDir`      | string           | Yes      | The relative path from the project root where the preset will be generated. |
  | `nextSteps`   | array of strings | No       | Instructions printed after a successful run; omitted with `--dry-run`.      |

- Template files — files ending in `.tpl` that contain the code to generate. The name keeps the real extension, and placeholders work in it. For example, with `user-profile`:
  - `{{names-kebab}}.controller.ts.tpl` → `user-profiles.controller.ts`

**Built-in preset:**

- **`module`** — Scaffolds an ExpressJS module with controllers, routes, services, types, models, schemas, repositories, and tests. Output goes to `src/modules/{{names-kebab}}/`

**Custom presets:**

A project can have its own presets in an `sp-presets/` folder at the project root (the folder with the nearest `package.json`, see [Where files go](#usage)). Each preset is one folder, named after the preset, containing a `preset.json` and its `.tpl` files:

```
sp-presets/
  module/
    preset.json
    {{names-kebab}}.routes.ts.tpl
```

- **Same name as a built-in preset:** the local preset is used **instead of** the built-in one. They are not merged.
- **A new name:** the local preset is simply an extra preset.

The first line of every run's output, including `--dry-run`, shows which one was used:

```
Preset: module (local)
```

## Name Rules

A name must:

- Start with a letter
- Contain only letters, numbers, hyphens (`-`) and underscores (`_`)
- End with a letter or number
- Not have two separators in a row

For example, `user-profile` and `user_1` are valid, but `2boards`, `boards-` and `first--second` are not.

## Placeholders

Templates use double-curly-brace placeholders that are replaced with the provided name in different casings. Placeholders work in file names, the output directory, and file contents:

| Placeholder       | Description        | Example (`user-profile`) |
| ----------------- | ------------------ | ------------------------ |
| `{{name}}`        | Camel case         | `userProfile`            |
| `{{Name}}`        | Pascal case        | `UserProfile`            |
| `{{name-kebab}}`  | Kebab case         | `user-profile`           |
| `{{NAME}}`        | Constant case      | `USER_PROFILE`           |
| `{{names}}`       | Plural camel case  | `userProfiles`           |
| `{{Names}}`       | Plural Pascal case | `UserProfiles`           |
| `{{names-kebab}}` | Plural kebab case  | `user-profiles`          |

With `--plural`, singular placeholders use the module name, and plural placeholders use the specified plural form.

Example:

```bash
sp make module person --plural people
```

- `{{Name}}` -> `Person`
- `{{Names}}` -> `People`

## Development

**Available npm scripts:**

```bash
npm install          # Install dependencies
npm run build        # Compile TypeScript to JavaScript
npm run typecheck    # Type-check without compiling
npm test             # Run tests once
npm run test:watch   # Run tests in watch mode
npm run format       # Format code with Prettier
npm run format:check # Check code formatting
```

**Documentation:**

See [docs/decisions.md](docs/decisions.md) for architecture decisions and design notes.
