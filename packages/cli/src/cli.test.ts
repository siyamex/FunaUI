import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { detectProjectEnvironment, runCli } from "./index";

describe("@funaui/cli", () => {
  it("lists available components", () => {
    const res = runCli(["list"]);
    expect(res.exitCode).toBe(0);
    expect(res.output.join("\n")).toContain("button");
    expect(res.output.join("\n")).toContain("magnetic-button");
  });

  it("supports init --dry-run without writing files", () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "funaui-cli-"));
    fs.writeFileSync(
      path.join(tmpDir, "package.json"),
      JSON.stringify({ dependencies: { next: "15.0.0", react: "19.0.0" } }),
    );
    const env = detectProjectEnvironment(tmpDir);
    expect(env.framework).toBe("nextjs");

    const res = runCli(["init", "--dry-run"], tmpDir);
    expect(res.exitCode).toBe(0);
    expect(fs.existsSync(path.join(tmpDir, "funaui.config.json"))).toBe(false);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it("errors cleanly on unknown component in add", () => {
    const res = runCli(["add", "nonexistent-widget"]);
    expect(res.exitCode).toBe(1);
  });
});
