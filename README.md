# Run Baltamatica Tests

Run Baltamatica tests with a standardized GitHub Actions interface.

```yaml
steps:
  - uses: actions/checkout@v6
  - uses: baltamatica-actions/setup-baltamatica@v1
  - uses: baltamatica-actions/run-tests@v1
    with:
      test-results-junit: test-results/results.xml
      code-coverage-cobertura: coverage/coverage.xml
      report: test-results/report.html
```

The action maps inputs to a future-friendly CLI shape:

```bash
baltamatica -nodesktop test --project . --junit test-results/results.xml --coverage-cobertura coverage/coverage.xml
```

If a project has not adopted the Baltamatica test CLI yet, use
`baltamatica-actions/run-command` and call a custom script during the transition.

## Outputs

| Output | Description |
| --- | --- |
| `exit-code` | Baltamatica process exit code. |
| `log-file` | Combined stdout/stderr log path, when `log-file` is set. |
| `test-results-junit` | JUnit XML path, when requested. |
| `code-coverage-cobertura` | Cobertura XML path, when requested. |
| `report` | HTML report path, when requested. |
