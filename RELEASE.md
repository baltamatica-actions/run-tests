# Release Checklist

```bash
npm ci
npm run build
npm test
npm run lint
git diff --exit-code -- dist
```

Before promoting a release, verify that the Baltamatica CLI still supports the
documented `test` command flags for JUnit, Cobertura, HTML reports, and parallel
execution.

If any report flag changes in Baltamatica, release `run-tests` with updated
documentation and starter workflow examples in the same maintenance window.
