import React from "react";
import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Kbd,
  Progress,
  Select,
  Skeleton,
  Spinner,
  Switch,
} from "@funaui/react";
import {
  DetentKnob,
  GlowingSlider,
  GoldStepper,
  HoldToConfirm,
  HolographicCard,
  LiquidGlassBubble,
  LogoTraceLoader,
  MagneticButton,
  MetallicVipCard,
  RadialGaugeRing,
  TactileButton,
  TactilePillSwitch,
} from "@funaui/lab";
import { Icon } from "@funaui/icons";

export type ComponentCategory =
  | "Buttons"
  | "Glass & Cards"
  | "Forms & Inputs"
  | "Badges & Tags"
  | "Controls & Sliders"
  | "Loaders & Progress"
  | "Data & KPIs"
  | "Lab & Luxury";

export interface CatalogComponentEntry {
  id: string;
  name: string;
  category: ComponentCategory;
  style: string;
  code: string;
  render: () => React.ReactNode;
}

const TREATMENTS = ["default", "editorial", "monochrome", "precision", "luxury", "glass"] as const;
const BTN_VARIANTS = ["primary", "secondary", "outline", "ghost", "danger"] as const;
const SIZES = ["sm", "md", "lg"] as const;
const ICONS = ["sparkle", "arrow-right", "check", "plus", "lock", "shield", "zap", "star"] as const;

const buttonEntries: CatalogComponentEntry[] = [];
let idx = 1;
for (const treatment of TREATMENTS) {
  for (const variant of BTN_VARIANTS) {
    for (const size of SIZES) {
      const iconName = ICONS[(idx - 1) % ICONS.length]!;
      const label = `${treatment === "default" ? "" : `${treatment} `}${variant} (${size})`.trim();
      buttonEntries.push({
        id: `btn-${idx++}`,
        name: `Button · ${label}`,
        category: "Buttons",
        style: treatment,
        code: `<Button variant="${variant}" size="${size}" treatment="${treatment}" leftIcon={<Icon name="${iconName}" size={14} />}>${label}</Button>`,
        render: () => (
          <Button
            variant={variant}
            size={size}
            treatment={treatment}
            leftIcon={<Icon name={iconName} size={14} />}
          >
            {variant}
          </Button>
        ),
      });
    }
  }
}

const BADGE_VARIANTS = ["default", "primary", "success", "warning", "danger"] as const;
const BADGE_LABELS = ["Verified", "Atelier", "Live", "Beta", "Pro", "VIP", "Encrypted", "Synced", "v1.0", "Premium"];
const badgeEntries: CatalogComponentEntry[] = [];
for (const variant of BADGE_VARIANTS) {
  for (const size of ["sm", "md"] as const) {
    for (const lbl of BADGE_LABELS) {
      badgeEntries.push({
        id: `badge-${badgeEntries.length + 1}`,
        name: `Badge · ${lbl} (${variant}/${size})`,
        category: "Badges & Tags",
        style: variant,
        code: `<Badge variant="${variant}" size="${size}">${lbl}</Badge>`,
        render: () => (
          <Badge variant={variant} size={size}>
            {lbl}
          </Badge>
        ),
      });
    }
  }
}

const cardEntries: CatalogComponentEntry[] = [];
const CARD_TITLES = [
  "Atelier Surface",
  "Obsidian Panel",
  "Liquid Glass Tile",
  "Champagne Card",
  "Monochrome Frame",
  "Precision Grid",
  "Editorial Note",
  "Vault Summary",
  "Executive Brief",
  "Design Spec",
];
for (const treatment of TREATMENTS) {
  for (const title of CARD_TITLES) {
    cardEntries.push({
      id: `card-${cardEntries.length + 1}`,
      name: `Card · ${title} (${treatment})`,
      category: "Glass & Cards",
      style: treatment,
      code: `<Card treatment="${treatment}" interactive><div className="p-4">${title}</div></Card>`,
      render: () => (
        <Card treatment={treatment} interactive style={{ padding: "0.75rem 1rem", width: "100%" }}>
          <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>{title}</div>
          <div style={{ fontSize: "0.68rem", opacity: 0.7 }}>{treatment}</div>
        </Card>
      ),
    });
  }
}

const formEntries: CatalogComponentEntry[] = [];
const INPUT_LABELS = [
  "Workspace Name",
  "API Key",
  "Email Address",
  "Domain",
  "Webhook URL",
  "Billing Email",
  "Project Slug",
  "Organization",
  "Passcode",
  "Access Token",
];
for (const lbl of INPUT_LABELS) {
  formEntries.push({
    id: `input-${formEntries.length + 1}`,
    name: `Input · ${lbl}`,
    category: "Forms & Inputs",
    style: "default",
    code: `<Input label="${lbl}" placeholder="Enter ${lbl.toLowerCase()}..." />`,
    render: () => <Input label={lbl} placeholder={`Enter ${lbl.toLowerCase()}...`} />,
  });
  formEntries.push({
    id: `input-err-${formEntries.length + 1}`,
    name: `Input · ${lbl} (Validation)`,
    category: "Forms & Inputs",
    style: "error",
    code: `<Input label="${lbl}" error="Invalid ${lbl.toLowerCase()}" />`,
    render: () => <Input label={lbl} error={`Invalid ${lbl.toLowerCase()}`} />,
  });
  formEntries.push({
    id: `select-${formEntries.length + 1}`,
    name: `Select · ${lbl}`,
    category: "Forms & Inputs",
    style: "select",
    code: `<Select label="${lbl}" options={[{ value: "a", label: "Option A" }, { value: "b", label: "Option B" }]} />`,
    render: () => (
      <Select
        label={lbl}
        options={[
          { value: "a", label: "Option A" },
          { value: "b", label: "Option B" },
        ]}
      />
    ),
  });
  formEntries.push({
    id: `checkbox-${formEntries.length + 1}`,
    name: `Checkbox · ${lbl}`,
    category: "Forms & Inputs",
    style: "checkbox",
    code: `<Checkbox label="Enable ${lbl}" defaultChecked />`,
    render: () => <Checkbox label={`Enable ${lbl}`} defaultChecked />,
  });
  formEntries.push({
    id: `switch-${formEntries.length + 1}`,
    name: `Switch · ${lbl}`,
    category: "Forms & Inputs",
    style: "switch",
    code: `<Switch label="${lbl}" defaultChecked />`,
    render: () => <Switch label={lbl} defaultChecked />,
  });
}

const controlEntries: CatalogComponentEntry[] = [];
for (let v = 10; v <= 100; v += 10) {
  controlEntries.push({
    id: `knob-${v}`,
    name: `DetentKnob · ${v}%`,
    category: "Controls & Sliders",
    style: "tactile",
    code: `<DetentKnob defaultValue={${v}} label="Gain" />`,
    render: () => <DetentKnob defaultValue={v} size={56} label="Gain" />,
  });
  controlEntries.push({
    id: `slider-${v}`,
    name: `GlowingSlider · ${v}%`,
    category: "Controls & Sliders",
    style: "neon",
    code: `<GlowingSlider defaultValue={${v}} label="Level" />`,
    render: () => <GlowingSlider defaultValue={v} label="Level" />,
  });
  controlEntries.push({
    id: `pill-switch-${v}`,
    name: `TactilePillSwitch · Preset ${v / 10}`,
    category: "Controls & Sliders",
    style: "neon",
    code: `<TactilePillSwitch defaultChecked={${v % 20 === 0}} label="Channel ${v / 10}" />`,
    render: () => <TactilePillSwitch defaultChecked={v % 20 === 0} label={`Ch ${v / 10}`} />,
  });
}

const loaderEntries: CatalogComponentEntry[] = [];
for (let p = 10; p <= 100; p += 10) {
  loaderEntries.push({
    id: `progress-${p}`,
    name: `Progress · ${p}%`,
    category: "Loaders & Progress",
    style: "bar",
    code: `<Progress value={${p}} />`,
    render: () => <Progress value={p} />,
  });
  loaderEntries.push({
    id: `gauge-${p}`,
    name: `RadialGaugeRing · ${p}%`,
    category: "Loaders & Progress",
    style: "ring",
    code: `<RadialGaugeRing value={${p}} label="Load" size={76} />`,
    render: () => <RadialGaugeRing value={p} label="Load" size={76} />,
  });
  loaderEntries.push({
    id: `spinner-${p}`,
    name: `Spinner · ${16 + (p / 10) * 2}px`,
    category: "Loaders & Progress",
    style: "spinner",
    code: `<Spinner size={${16 + (p / 10) * 2}} />`,
    render: () => <Spinner size={16 + (p / 10) * 2} />,
  });
  loaderEntries.push({
    id: `skeleton-${p}`,
    name: `Skeleton · ${p}% width`,
    category: "Loaders & Progress",
    style: "skeleton",
    code: `<Skeleton width="${p}%" height="1rem" />`,
    render: () => <Skeleton width={`${p}%`} height="1rem" />,
  });
  loaderEntries.push({
    id: `trace-${p}`,
    name: `LogoTraceLoader · ${28 + (p / 10) * 3}px`,
    category: "Loaders & Progress",
    style: "svg",
    code: `<LogoTraceLoader size={${28 + (p / 10) * 3}} />`,
    render: () => <LogoTraceLoader size={28 + (p / 10) * 3} />,
  });
}

const dataEntries: CatalogComponentEntry[] = [];
const AVATAR_NAMES = ["Sophia Alvarez", "Liam Vance", "Elena Rostova", "Marcus Kane", "Nora Chen", "Julian Mercer", "Aria Patel", "Victor Sterling", "Clara Lind", "Devon Brooks"];
for (const person of AVATAR_NAMES) {
  for (const size of SIZES) {
    dataEntries.push({
      id: `avatar-${dataEntries.length + 1}`,
      name: `Avatar · ${person} (${size})`,
      category: "Data & KPIs",
      style: size,
      code: `<Avatar alt="${person}" size="${size}" />`,
      render: () => <Avatar alt={person} size={size} />,
    });
  }
}
const SHORTCUTS = ["⌘K", "⌘S", "⌘P", "⇧⌘P", "⌘Enter", "Esc", "⌥Space", "⌘/", "⌘B", "⌘J"];
for (const key of SHORTCUTS) {
  dataEntries.push({
    id: `kbd-${dataEntries.length + 1}`,
    name: `Kbd · ${key}`,
    category: "Data & KPIs",
    style: "mono",
    code: `<Kbd>${key}</Kbd>`,
    render: () => <Kbd>{key}</Kbd>,
  });
}

const labEntries: CatalogComponentEntry[] = [];
const GLOWS = ["ember", "emerald", "sapphire", "lavender"] as const;
const FINISHES = ["gold", "silver", "obsidian", "crimson"] as const;
for (const glow of GLOWS) {
  for (let i = 1; i <= 5; i++) {
    labEntries.push({
      id: `glass-bubble-${labEntries.length + 1}`,
      name: `LiquidGlassBubble · ${glow} #${i}`,
      category: "Lab & Luxury",
      style: glow,
      code: `<LiquidGlassBubble glow="${glow}" ctaLabel="Action ${i}">Glass ${glow}</LiquidGlassBubble>`,
      render: () => (
        <div style={{ transform: "scale(0.68)" }}>
          <LiquidGlassBubble glow={glow} ctaLabel={`Action ${i}`}>
            <span style={{ fontSize: "0.75rem" }}>{glow}</span>
          </LiquidGlassBubble>
        </div>
      ),
    });
  }
}
for (const finish of FINISHES) {
  for (let i = 1; i <= 5; i++) {
    labEntries.push({
      id: `vip-${labEntries.length + 1}`,
      name: `MetallicVipCard · ${finish} #${i}`,
      category: "Lab & Luxury",
      style: finish,
      code: `<MetallicVipCard finish="${finish}" tier="TIER 0${i}" />`,
      render: () => (
        <div style={{ transform: "scale(0.65)" }}>
          <MetallicVipCard finish={finish} tier={`TIER 0${i}`} />
        </div>
      ),
    });
  }
}
for (let i = 1; i <= 15; i++) {
  labEntries.push({
    id: `tactile-btn-${i}`,
    name: `TactileButton · Depth ${3 + (i % 4)}px (#${i})`,
    category: "Lab & Luxury",
    style: "tactile",
    code: `<TactileButton depth={${3 + (i % 4)}}>Press ${i}</TactileButton>`,
    render: () => <TactileButton depth={3 + (i % 4)}>Press {i}</TactileButton>,
  });
  labEntries.push({
    id: `magnetic-btn-${i}`,
    name: `MagneticButton · Strength ${8 + i} (#${i})`,
    category: "Lab & Luxury",
    style: "magnetic",
    code: `<MagneticButton strength={${8 + i}}>Pull ${i}</MagneticButton>`,
    render: () => <MagneticButton strength={8 + i}>Pull {i}</MagneticButton>,
  });
  labEntries.push({
    id: `hold-btn-${i}`,
    name: `HoldToConfirm · ${600 + i * 100}ms`,
    category: "Lab & Luxury",
    style: "hold",
    code: `<HoldToConfirm durationMs={${600 + i * 100}} onConfirm={() => {}}>Hold ${i}</HoldToConfirm>`,
    render: () => (
      <HoldToConfirm durationMs={600 + i * 100} onConfirm={() => {}}>
        Hold {i}
      </HoldToConfirm>
    ),
  });
  labEntries.push({
    id: `holo-card-${i}`,
    name: `HolographicCard · Tilt ${6 + i}°`,
    category: "Lab & Luxury",
    style: "holographic",
    code: `<HolographicCard maxTilt={${6 + i}}>Card ${i}</HolographicCard>`,
    render: () => (
      <HolographicCard maxTilt={6 + i} style={{ padding: "0.75rem 1rem" }}>
        <span style={{ fontSize: "0.78rem", fontWeight: 600 }}>Holo #{i}</span>
      </HolographicCard>
    ),
  });
}
labEntries.push({
  id: "gold-stepper-1",
  name: "GoldStepper · 3-Step Medallion",
  category: "Lab & Luxury",
  style: "gold",
  code: `<GoldStepper steps={["Design", "Build", "Ship"]} />`,
  render: () => <GoldStepper steps={["Design", "Build", "Ship"]} />,
});

const BUCKETS = [
  labEntries,
  buttonEntries,
  cardEntries,
  controlEntries,
  loaderEntries,
  badgeEntries,
  formEntries,
  dataEntries,
];

const interleaved: CatalogComponentEntry[] = [];
const maxLen = Math.max(...BUCKETS.map((b) => b.length));
for (let i = 0; i < maxLen; i++) {
  for (const bucket of BUCKETS) {
    const item = bucket[i];
    if (item) interleaved.push(item);
  }
}

export const COMPONENT_CATALOG: CatalogComponentEntry[] = interleaved;
