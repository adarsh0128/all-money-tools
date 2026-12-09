# Golden test cases

Shared, language-agnostic test files (PRD §7: "one golden test file used by both languages").

Each `<name>.json` contains verified input/expected-output pairs for one calculator.
If a Python engine is added in Stage 12, it must pass the same files as the
TypeScript engine.

Every golden case must be checked by someone other than the person who wrote
the function (Stage 3 done-criterion).

## Layout

```
data/golden/
├── sip.json          # Stage 3
├── lumpsum.json
├── ...
```

No files here yet — the engine package currently ships its golden checks in
`packages/engine/src/__tests__`. They will be migrated to this folder as
Stage 3 progresses.
