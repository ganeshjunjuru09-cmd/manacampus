# Persistent Coding Rules

1. Read `PROJECT_MAP.md` first and consult the relevant sections of `ARCHITECTURE.md`, `MODULES.md`, and `DATA_FLOW.md` before coding.
2. Use the documentation to identify the smallest relevant set of files for each task.
3. Do not rediscover the entire architecture for routine, localized changes.
4. Explore additional files when a real dependency, missing fact, or potential regression requires it.
5. Make the smallest complete change that satisfies the request.
6. Preserve existing working features, routes, APIs, authentication, database behavior, and integrations unless explicitly instructed otherwise.
7. Avoid unrelated refactoring, dependency upgrades, formatting changes, and architectural rewrites.
8. Do not introduce mock implementations in place of working functionality.
9. Update documentation whenever a change affects architecture, module responsibilities, routes, integrations, dependencies, data flows, configuration, or project status.
10. Append meaningful completed tasks to `PROJECT_CHANGELOG.md`.
11. Keep all documentation synchronized with the actual codebase.
12. When documentation disagrees with the code, verify the implementation and correct the documentation.
13. Never guess file paths, dependencies, test results, or implementation status.
14. Mark information as unverified whenever it cannot be established reliably.
15. Do not expose secrets or copy sensitive runtime data into documentation.
16. If a task fails, document the failure accurately and do not mark it as completed.
17. Before editing a shared component or changing an interface, check its known dependants and assess potential regressions.
18. Never modify documentation merely to make an incomplete implementation appear finished.

## Future task protocol

READ `AGENTS.md` AND `PROJECT_MAP.md` → CONSULT RELEVANT ARCHITECTURE/MODULE/DATA-FLOW SECTIONS → IDENTIFY TARGET FILES AND DEPENDANTS → MAKE THE SMALLEST COMPLETE CHANGE → VERIFY AFFECTED FUNCTIONALITY → UPDATE RELEVANT DOCUMENTATION → APPEND `PROJECT_CHANGELOG.md` → CONFIRM DOCUMENTATION MATCHES THE CODE.

## Documentation scope

The whole-project documents are authoritative for the complete application. The older `MANACAMPUS_PROJECT_MAP.md` and `MANACAMPUS_CHANGELOG.md` are retained as scoped ManaCampus history and should not override the whole-project documents.
