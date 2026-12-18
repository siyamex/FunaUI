#!/usr/bin/env node
import { runCli } from "./index";

const result = runCli(process.argv.slice(2));
for (const line of result.output) {
  if (result.exitCode === 0) console.log(line);
  else console.error(line);
}
process.exit(result.exitCode);
