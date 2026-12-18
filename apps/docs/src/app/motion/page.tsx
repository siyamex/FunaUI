"use client";

import React, { useState } from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Stack } from "@funaui/react";
import { FadeIn, MOTION_PRESETS, type MotionPresetName, ScaleIn, SlideIn, Stagger } from "@funaui/motion";

export default function MotionPage() {
  const [replayKey, setReplayKey] = useState(0);
  const [preset, setPreset] = useState<MotionPresetName>("bouncy");

  return (
    <Stack gap="2rem">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <Badge variant="primary" size="sm">@funaui/motion</Badge>
          <h1 style={{ margin: "0.5rem 0 0.4rem", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
            Motion &amp; Animation
          </h1>
          <p style={{ margin: 0, color: "var(--fu-muted-foreground)" }}>
            Transform &amp; opacity primitives that automatically respect prefers-reduced-motion.
          </p>
        </div>
        <Button onClick={() => setReplayKey((k) => k + 1)}>Replay Animations</Button>
      </div>

      <Stack direction="row" gap="0.5rem" wrap>
        {(Object.keys(MOTION_PRESETS) as MotionPresetName[]).map((name) => (
          <Button
            key={name}
            size="sm"
            variant={preset === name ? "primary" : "outline"}
            onClick={() => {
              setPreset(name);
              setReplayKey((k) => k + 1);
            }}
          >
            {name} ({MOTION_PRESETS[name].durationMs}ms)
          </Button>
        ))}
      </Stack>

      <div key={replayKey} className="docs-grid-3">
        <FadeIn preset={preset}>
          <Card>
            <CardHeader>
              <CardTitle>FadeIn</CardTitle>
            </CardHeader>
            <CardContent>Opacity transition using {preset} preset.</CardContent>
          </Card>
        </FadeIn>

        <SlideIn preset={preset} direction="up" distance={20}>
          <Card>
            <CardHeader>
              <CardTitle>SlideIn</CardTitle>
            </CardHeader>
            <CardContent>GPU-composited translate3d entrance.</CardContent>
          </Card>
        </SlideIn>

        <ScaleIn preset={preset}>
          <Card>
            <CardHeader>
              <CardTitle>ScaleIn</CardTitle>
            </CardHeader>
            <CardContent>Subtle scale-up with spring easing.</CardContent>
          </Card>
        </ScaleIn>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Stagger List</CardTitle>
        </CardHeader>
        <CardContent>
          <Stagger key={`stagger-${replayKey}`} staggerMs={70} preset={preset}>
            {["Design Tokens", "Accessible Primitives", "Experimental Lab", "Icon System"].map((item) => (
              <div
                key={item}
                style={{
                  padding: "0.65rem 0.9rem",
                  marginBottom: "0.5rem",
                  borderRadius: "var(--fu-radius)",
                  border: "1px solid var(--fu-border)",
                  backgroundColor: "var(--fu-surface)",
                }}
              >
                {item}
              </div>
            ))}
          </Stagger>
        </CardContent>
      </Card>
    </Stack>
  );
}
