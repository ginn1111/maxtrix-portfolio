# Domain Docs

Engineering skills consume this repo's domain documentation before exploring code.

## Before exploring, read these

- `GLOSSARY.md` at repo root, when present.
- Relevant ADRs under `docs/adr/`.

Missing files are not errors. Proceed silently. Domain-modeling workflows create them lazily when terms or decisions become resolved.

## Layout

This is a single-context repository:

```text
/
├── GLOSSARY.md
├── docs/adr/
└── app/, components/, data/, lib/
```

## Vocabulary

Use terms defined in `GLOSSARY.md`. Avoid synonyms the glossary rejects. Missing concepts signal either invented language or a gap for `/domain-modeling`.

## ADR conflicts

Surface conflicts explicitly rather than silently overriding an ADR.
