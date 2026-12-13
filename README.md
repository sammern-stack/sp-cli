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
sp make <preset> <name> [--dry-run] [--force]
```

**Example:**

```bash
sp make module user-profile --dry-run
```

**Output:**

```
Would create:
src/modules/user-profile/user-profile.controller.ts
src/modules/user-profile/user-profile.routes.ts
src/modules/user-profile/user-profile.service.ts
src/modules/user-profile/user-profile.types.ts
```

**Where files go:** `sp` finds the nearest `package.json` above the current folder and writes files relative to it. Run `sp` from anywhere inside your project.

## Flags

| Flag        | Short | Description                                      |
| ----------- | ----- | ------------------------------------------------ |
| `--dry-run` | `-n`  | Show what would be created without writing files |
| `--force`   | `-f`  | Overwrite existing files from previous runs      |

## Presets

A preset folder contains:

- `preset.json` — Metadata about the preset (description and output directory)
- Template files — Files ending in `.tpl` that contain the code to generate

**Built-in preset:**

- **`module`** — Scaffolds an ExpressJS module with controller, service, types, and routes files. Output goes to `src/modules/{{name-kebab}}/`

## Name Rules

A name must:

- Start with a letter
- Contain only letters, numbers, hyphens (`-`) and underscores (`_`)
- End with a letter or number
- Not have two separators in a row

For example, `user-profile` and `user_1` are valid, but `2boards`, `boards-` and `first--second` are not.

## Placeholders

Templates use double-curly-brace placeholders that are replaced with the provided name in different casings. Placeholders work in file names, the output directory, and file contents:

| Placeholder      | Description | Example (`user-profile`) |
| ---------------- | ----------- | ------------------------ |
| `{{name}}`       | Camel case  | `userProfile`            |
| `{{Name}}`       | Pascal case | `UserProfile`            |
| `{{name-kebab}}` | Kebab case  | `user-profile`           |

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
