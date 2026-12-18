"use client";

import React, { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Select,
  Skeleton,
  Spinner,
  Stack,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  useToast,
} from "@funaui/react";
import { Icon } from "@funaui/icons";

export default function ComponentsPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  return (
    <Stack gap="2.5rem">
      <div>
        <Badge variant="primary" size="sm">@funaui/react</Badge>
        <h1 style={{ margin: "0.5rem 0 0.4rem", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
          Core UI Components
        </h1>
        <p style={{ margin: 0, color: "var(--fu-muted-foreground)" }}>
          Accessible, tree-shakeable React components powered by @funaui/core CSS tokens.
        </p>
      </div>

      {/* Button */}
      <Card id="button">
        <CardHeader>
          <CardTitle>Button</CardTitle>
          <CardDescription>Primary, secondary, outline, ghost, and danger variants with loading states.</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="preview">
            <TabsList>
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="code">Code</TabsTrigger>
              <TabsTrigger value="api">API</TabsTrigger>
              <TabsTrigger value="a11y">Accessibility</TabsTrigger>
            </TabsList>
            <TabsContent value="preview">
              <Stack direction="row" gap="0.65rem" wrap align="center">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
              </Stack>
            </TabsContent>
            <TabsContent value="code">
              <pre className="docs-code-block">{`import { Button } from "@funaui/react";\n\n<Button variant="primary" size="md">Save Changes</Button>\n<Button loading>Saving...</Button>`}</pre>
            </TabsContent>
            <TabsContent value="api">
              <pre className="docs-code-block">{`variant?: "primary" | "secondary" | "outline" | "ghost" | "danger"\nsize?: "sm" | "md" | "lg"\nloading?: boolean\nleftIcon?: ReactNode\nrightIcon?: ReactNode`}</pre>
            </TabsContent>
            <TabsContent value="a11y">
              <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--fu-muted-foreground)" }}>
                Uses native &lt;button&gt; with type=&quot;button&quot; default, aria-busy when loading, and :focus-visible outline ring.
              </p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Forms */}
      <Card id="forms">
        <CardHeader>
          <CardTitle>Form Controls</CardTitle>
          <CardDescription>Input, Select, Switch, and Checkbox with accessible labels and error states.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="docs-grid-2">
            <Stack gap="0.85rem">
              <Input label="Email address" placeholder="you@example.com" helperText="We never share your email." />
              <Input label="API Key" error="Invalid token format" defaultValue="fu_invalid" />
            </Stack>
            <Stack gap="0.85rem">
              <Select
                label="Region"
                options={[
                  { value: "us", label: "US East (Virginia)" },
                  { value: "eu", label: "EU Central (Frankfurt)" },
                  { value: "ap", label: "AP South (Tokyo)" },
                ]}
              />
              <Switch label="Enable automatic backups" defaultChecked />
              <Checkbox label="Accept MIT license terms" defaultChecked />
            </Stack>
          </div>
        </CardContent>
      </Card>

      {/* Overlays & Feedback */}
      <Card id="overlays">
        <CardHeader>
          <CardTitle>Overlays &amp; Feedback</CardTitle>
          <CardDescription>Dialog (Escape + focus restore), Tooltip, Toast, Spinner, and Skeleton.</CardDescription>
        </CardHeader>
        <CardContent>
          <Stack direction="row" gap="0.75rem" wrap align="center">
            <Button onClick={() => setDialogOpen(true)}>Open Dialog</Button>
            <Button
              variant="secondary"
              onClick={() =>
                toast({
                  title: "Deployment queued",
                  description: "Build #42 will finish shortly.",
                  variant: "info",
                })
              }
            >
              Show Toast
            </Button>
            <Tooltip content="Accessible hover & focus tooltip">
              <Button variant="outline" leftIcon={<Icon name="info" size={15} />}>
                Hover or Focus
              </Button>
            </Tooltip>
            <Spinner />
            <Skeleton width="7rem" height="1.25rem" />
          </Stack>
        </CardContent>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Workspace Action</DialogTitle>
            <DialogDescription>
              Press Escape or click outside to dismiss. Focus automatically returns to the trigger.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setDialogOpen(false)}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Stack>
  );
}
