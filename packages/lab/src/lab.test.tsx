import "@testing-library/jest-dom/vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import {
  DetentKnob,
  FintechWalletCard,
  GlassPricingGrid,
  GlowingSlider,
  GoldStepper,
  HolographicCard,
  LiquidGlassBubble,
  LuxuryLeaderboard,
  MagneticButton,
  MetallicVipCard,
  RadialGaugeRing,
  ReceiptPrinter,
  SplitGlassAuth,
  TactileButton,
  TactilePillSwitch,
} from "./index";

describe("@funaui/lab", () => {
  it("supports keyboard stepping on DetentKnob", async () => {
    const user = userEvent.setup();
    const { container } = render(<DetentKnob defaultValue={50} step={10} label="Volume" />);
    const slider = screen.getByRole("slider", { name: "Volume" });

    slider.focus();
    await user.keyboard("{ArrowUp}");
    expect(slider).toHaveAttribute("aria-valuenow", "60");

    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("renders MagneticButton, TactileButton, HolographicCard, and ReceiptPrinter cleanly", async () => {
    const { container } = render(
      <div>
        <MagneticButton>Pull</MagneticButton>
        <TactileButton>Press</TactileButton>
        <HolographicCard>Holo</HolographicCard>
        <ReceiptPrinter />
      </div>,
    );

    expect(screen.getByRole("button", { name: "Pull" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Press" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Print Receipt" })).toBeInTheDocument();

    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("renders Magnific-inspired PremiumKit components cleanly and accessibly", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <div>
        <LiquidGlassBubble glow="ember" ctaLabel="Launch">
          <span>Glow Surface</span>
        </LiquidGlassBubble>
        <MetallicVipCard finish="gold" />
        <LuxuryLeaderboard />
        <GlowingSlider label="Brightness" />
        <GlassPricingGrid />
        <GoldStepper />
      </div>,
    );

    const slider = screen.getByRole("slider", { name: "Brightness" });
    slider.focus();
    await user.keyboard("{ArrowRight}");
    expect(slider).toHaveAttribute("aria-valuenow", "73");

    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("renders MagnificWidgets (FintechWalletCard, RadialGaugeRing, TactilePillSwitch, SplitGlassAuth)", async () => {
    const { container } = render(
      <div>
        <TactilePillSwitch label="Power" />
        <RadialGaugeRing value={82} label="Speed" />
        <FintechWalletCard />
        <SplitGlassAuth />
      </div>,
    );
    expect(screen.getByRole("switch", { name: "Power" })).toBeInTheDocument();
    expect(screen.getByText("$365.78")).toBeInTheDocument();
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});
