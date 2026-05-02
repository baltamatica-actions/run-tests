import * as core from "@actions/core";
import { emptyToUndefined } from "@baltamatica-actions/common-utils";
import { parseUseParallel, runTests, RunTestsInputs } from "./test-command";

function readInputs(): RunTestsInputs {
  return {
    project: emptyToUndefined(core.getInput("project")) ?? ".",
    testPath: emptyToUndefined(core.getInput("test-path")),
    junit: emptyToUndefined(core.getInput("test-results-junit")),
    cobertura: emptyToUndefined(core.getInput("code-coverage-cobertura")),
    report: emptyToUndefined(core.getInput("report")),
    useParallel: parseUseParallel(core.getInput("use-parallel")),
    startupOptions: emptyToUndefined(core.getInput("startup-options")),
    additionalArguments: emptyToUndefined(core.getInput("additional-arguments")),
    workingDirectory: core.getInput("working-directory") || ".",
    logFile: emptyToUndefined(core.getInput("log-file")),
    executable: emptyToUndefined(core.getInput("executable"))
  };
}

async function main(): Promise<void> {
  try {
    await runTests(readInputs());
  } catch (error) {
    core.setFailed(error instanceof Error ? error.message : String(error));
  }
}

void main();
