import { describe, expect, it } from "vitest";
import { buildTestArgs } from "./test-command";

describe("run-tests argument mapping", () => {
  it("builds a test command with reports", () => {
    expect(
      buildTestArgs({
        project: ".",
        junit: "test-results/results.xml",
        cobertura: "coverage/coverage.xml",
        useParallel: true
      })
    ).toEqual([
      "test",
      "--project",
      ".",
      "--junit",
      "test-results/results.xml",
      "--coverage-cobertura",
      "coverage/coverage.xml",
      "--parallel"
    ]);
  });
});
