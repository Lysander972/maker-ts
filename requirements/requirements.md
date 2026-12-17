# Maker Toolchain

`feat~maker-toolchain~1`

The Maker Toolchain provides a TypeScript game development environment with project scaffolding, static inspection, compilation and native preview.

Needs: req

## CLI diagnostics

`req~cli-check-diagnostics~1`

Status: approved

The `check` command shall return project-relative file paths, line and column numbers, rule identifiers, diagnostic messages, and a failing exit status when it finds violations.

Rationale:
Agents and developers need actionable diagnostics from the same check service through both the CLI and structured output.

Covers: feat~maker-toolchain~1

Needs: impl, utest

## maker init

`req~cli-init~1`

Status: approved

`maker init` shall create a game workspace with strict TypeScript checking, Maker API declarations and documentation, a specification-driven workflow and Agent Skills, then exit.

Covers: feat~maker-toolchain~1

## maker build

`req~cli-build~1`

Status: approved

`maker build` shall compile the workspace once into Lua and Maker UI JSON, then exit. Compilation may discard TypeScript source information such as type annotations. Generated Lua shall preserve game behavior and call engine Lua APIs with the correct receiver and arguments.

Covers: feat~maker-toolchain~1

## maker preview

`req~cli-preview~1`

Status: approved

`maker preview` shall run the compiled artifacts in Maker Runtime, render one preview and exit.

Covers: feat~maker-toolchain~1

## maker dev

`req~cli-dev~1`

Status: approved

`maker dev` shall watch workspace files and automatically rebuild changed game sources until stopped. The one-shot commands shall run independently of this session.

Covers: feat~maker-toolchain~1
