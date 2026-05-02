import fs from "node:fs/promises";
import path from "node:path";
import * as core from "@actions/core";
import {
  emptyToUndefined,
  findBaltamaticaExecutable,
  getLicenseToken,
  parseBoolean,
  parseStartupOptions,
  runBaltamatica,
  withLicenseEnvironment
} from "@baltamatica-actions/common-utils";

export interface RunTestsInputs {
  project?: string;
  testPath?: string;
  junit?: string;
  cobertura?: string;
  report?: string;
  useParallel?: boolean;
  startupOptions?: string;
  additionalArguments?: string;
  workingDirectory?: string;
  logFile?: string;
  executable?: string;
}

export function buildTestArgs(inputs: RunTestsInputs): string[] {
  const args = [...parseStartupOptions(inputs.startupOptions), "test"];
  if (inputs.project?.trim()) {
    args.push("--project", inputs.project.trim());
  }
  if (inputs.testPath?.trim()) {
    args.push("--test-path", inputs.testPath.trim());
  }
  if (inputs.junit?.trim()) {
    args.push("--junit", inputs.junit.trim());
  }
  if (inputs.cobertura?.trim()) {
    args.push("--coverage-cobertura", inputs.cobertura.trim());
  }
  if (inputs.report?.trim()) {
    args.push("--report", inputs.report.trim());
  }
  if (inputs.useParallel) {
    args.push("--parallel");
  }
  args.push(...parseStartupOptions(inputs.additionalArguments));
  return args;
}

async function writeLogFile(logFile: string, stdout: string, stderr: string): Promise<string> {
  const resolved = path.resolve(logFile);
  await fs.mkdir(path.dirname(resolved), { recursive: true });
  await fs.writeFile(resolved, `${stdout}${stderr}`, "utf8");
  return resolved;
}

export async function runTests(inputs: RunTestsInputs): Promise<number> {
  const token = getLicenseToken();
  if (token) {
    core.setSecret(token);
  }

  const executable = emptyToUndefined(inputs.executable) ?? (await findBaltamaticaExecutable());
  const args = buildTestArgs(inputs);
  const result = await runBaltamatica(executable, args, inputs.workingDirectory || ".", withLicenseEnvironment());

  if (inputs.logFile?.trim()) {
    core.setOutput("log-file", await writeLogFile(inputs.logFile, result.stdout, result.stderr));
  }
  if (inputs.junit?.trim()) {
    core.setOutput("test-results-junit", inputs.junit.trim());
  }
  if (inputs.cobertura?.trim()) {
    core.setOutput("code-coverage-cobertura", inputs.cobertura.trim());
  }
  if (inputs.report?.trim()) {
    core.setOutput("report", inputs.report.trim());
  }
  core.setOutput("exit-code", String(result.exitCode));

  if (result.exitCode !== 0) {
    throw new Error(`Baltamatica tests failed with exit code ${result.exitCode}.`);
  }

  return result.exitCode;
}

export function parseUseParallel(value: string): boolean {
  return parseBoolean(value, false);
}
