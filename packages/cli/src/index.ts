import fs from "node:fs";
import path from "node:path";

export interface ProjectEnvironment {
  framework: "nextjs" | "vite" | "react" | "unknown";
  typescript: boolean;
  tailwind: boolean;
  packageManager: "pnpm" | "npm" | "yarn" | "bun";
}

export const AVAILABLE_REGISTRY = {
  core: [
    "button",
    "icon-button",
    "badge",
    "card",
    "input",
    "textarea",
    "checkbox",
    "switch",
    "select",
    "dialog",
    "tabs",
    "tooltip",
    "toast",
    "spinner",
    "skeleton",
    "divider",
    "stack",
    "container",
  ],
  lab: [
    "magnetic-button",
    "tactile-button",
    "hold-to-confirm",
    "holographic-card",
    "detent-knob",
    "logo-trace-loader",
    "receipt-printer",
  ],
} as const;

export function detectProjectEnvironment(cwd: string): ProjectEnvironment {
  const pkgPath = path.join(cwd, "package.json");
  let deps: Record<string, string> = {};

  if (fs.existsSync(pkgPath)) {
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8")) as {
        dependencies?: Record<string, string>;
        devDependencies?: Record<string, string>;
      };
      deps = { ...(pkg.dependencies ?? {}), ...(pkg.devDependencies ?? {}) };
    } catch {
      // Ignore malformed package.json
    }
  }

  let framework: ProjectEnvironment["framework"] = "unknown";
  if (deps.next) framework = "nextjs";
  else if (deps.vite) framework = "vite";
  else if (deps.react) framework = "react";

  const typescript =
    fs.existsSync(path.join(cwd, "tsconfig.json")) || Boolean(deps.typescript);
  const tailwind = Boolean(deps.tailwindcss);

  let packageManager: ProjectEnvironment["packageManager"] = "npm";
  if (fs.existsSync(path.join(cwd, "pnpm-lock.yaml"))) packageManager = "pnpm";
  else if (fs.existsSync(path.join(cwd, "yarn.lock"))) packageManager = "yarn";
  else if (fs.existsSync(path.join(cwd, "bun.lockb"))) packageManager = "bun";

  return { framework, typescript, tailwind, packageManager };
}

export interface CliResult {
  exitCode: number;
  output: string[];
}

export function runCli(argv: string[], cwd = process.cwd()): CliResult {
  const dryRun = argv.includes("--dry-run");
  const args = argv.filter((a) => !a.startsWith("--"));
  const command = args[0] ?? "help";

  if (command === "help" || argv.includes("--help") || argv.includes("-h")) {
    return {
      exitCode: 0,
      output: [
        "FunaUI CLI v0.1.0",
        "",
        "Usage:",
        "  funaui init [--dry-run]            Initialize FunaUI config and tokens",
        "  funaui add <name...> [--dry-run]   Add one or more FunaUI components",
        "  funaui list                        List available components",
      ],
    };
  }

  if (command === "list") {
    return {
      exitCode: 0,
      output: [
        "Core UI (@funaui/react):",
        `  ${AVAILABLE_REGISTRY.core.join(", ")}`,
        "",
        "Experimental Lab (@funaui/lab):",
        `  ${AVAILABLE_REGISTRY.lab.join(", ")}`,
      ],
    };
  }

  if (command === "init") {
    const env = detectProjectEnvironment(cwd);
    const configPath = path.join(cwd, "funaui.config.json");
    const config = {
      $schema: "https://funaui.dev/schema.json",
      framework: env.framework,
      typescript: env.typescript,
      tailwind: env.tailwind,
      theme: "default",
      aliases: {
        components: "@/components/funaui",
      },
    };

    if (!dryRun) {
      fs.writeFileSync(configPath, JSON.stringify(config, null, 2) + "\n", "utf8");
    }

    return {
      exitCode: 0,
      output: [
        `Detected: framework=${env.framework}, ts=${env.typescript}, tailwind=${env.tailwind}, pm=${env.packageManager}`,
        dryRun
          ? `[dry-run] Would write ${configPath}`
          : `Created ${configPath}`,
        `Install packages: ${env.packageManager} add @funaui/core @funaui/react @funaui/icons`,
      ],
    };
  }

  if (command === "add") {
    const targets = args.slice(1);
    if (targets.length === 0) {
      return {
        exitCode: 1,
        output: ["Error: specify at least one component name. Run `funaui list` to see options."],
      };
    }

    const lines: string[] = [];
    for (const target of targets) {
      const normalized = target.toLowerCase();
      if ((AVAILABLE_REGISTRY.core as readonly string[]).includes(normalized)) {
        lines.push(
          `${dryRun ? "[dry-run] " : ""}Ready: import from "@funaui/react" (${normalized})`,
        );
      } else if ((AVAILABLE_REGISTRY.lab as readonly string[]).includes(normalized)) {
        lines.push(
          `${dryRun ? "[dry-run] " : ""}Ready: import from "@funaui/lab" (${normalized})`,
        );
      } else {
        return {
          exitCode: 1,
          output: [`Error: unknown component "${target}". Run \`funaui list\` to see options.`],
        };
      }
    }
    return { exitCode: 0, output: lines };
  }

  return {
    exitCode: 1,
    output: [`Unknown command "${command}". Run \`funaui --help\` for usage.`],
  };
}
