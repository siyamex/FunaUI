import React from "react";
import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle, Stack } from "@funaui/react";

export default function CliPage() {
  return (
    <Stack gap="2rem">
      <div>
        <Badge variant="primary" size="sm">@funaui/cli</Badge>
        <h1 style={{ margin: "0.5rem 0 0.4rem", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
          FunaUI CLI
        </h1>
        <p style={{ margin: 0, color: "var(--fu-muted-foreground)" }}>
          Detect your project environment, initialize design tokens, and add components with dry-run safety.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Commands</CardTitle>
          <CardDescription>Supports Next.js, Vite, React, TypeScript, and Tailwind CSS detection.</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="docs-code-block">{`# Initialize funaui.config.json in your project
npx @funaui/cli init

# Preview without writing files
npx @funaui/cli init --dry-run

# Add components
npx @funaui/cli add button dialog magnetic-button

# List all available core & experimental lab components
npx @funaui/cli list`}</pre>
        </CardContent>
      </Card>
    </Stack>
  );
}
