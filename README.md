# sp-cli

A configurable code generator CLI that scaffolds new modules from customizable presets.

## Install

Build the project and link it globally:

```bash
npm run build
npm link
```

## Usage

The command shape is:

```bash
sp make <preset> <name>
```

**Example:**

```bash
sp make module user-profile
```

**Output:**

```
Created:
src/modules/user-profile/userProfile.controller.ts
src/modules/user-profile/userProfile.routes.ts
src/modules/user-profile/userProfile.service.ts
src/modules/user-profile/userProfile.types.ts
```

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

## Placeholders

Templates use double-curly-brace placeholders that are replaced with the provided name in different casings:

| Placeholder      | Description | Example (`user-profile`) |
| ---------------- | ----------- | ------------------------ |
| `{{name}}`       | Camel case  | `userProfile`            |
| `{{Name}}`       | Pascal case | `UserProfile`            |
| `{{name-kebab}}` | Kebab case  | `user-profile`           |

## Development

**Available npm scripts:**

```bash
npm run build        # Compile TypeScript to JavaScript
npm run typecheck    # Type-check without compiling
npm test             # Run tests
npm test:watch       # Run tests in watch mode
npm format           # Format code with Prettier
npm format:check     # Check code formatting
```

**Documentation:**

See [docs/decisions.md](docs/decisions.md) for architecture decisions and design notes.
