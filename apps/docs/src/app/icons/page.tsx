"use client";

import React, { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Input,
  Select,
  Stack,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
} from "@funaui/react";
import { getIconSvgString, Icon, ICON_REGISTRY, type IconCategory } from "@funaui/icons";
import * as Icons3DFrontColor from "@nobertdev/react-3d-icons/front-color";
import * as Icons3DDynamicColor from "@nobertdev/react-3d-icons/dynamic-color";
import * as Icons3DDynamicPremium from "@nobertdev/react-3d-icons/dynamic-premium";
import * as Icons3DPremiumFront from "@nobertdev/react-3d-icons/premium-front";
import * as ColoredIcons from "react-icons/fc";

type Style3D = "front-color" | "dynamic-color" | "dynamic-premium" | "premium-front";

const STYLE_3D_MAP: Record<Style3D, Record<string, React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>>> = {
  "front-color": Icons3DFrontColor as unknown as Record<string, React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>>,
  "dynamic-color": Icons3DDynamicColor as unknown as Record<string, React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>>,
  "dynamic-premium": Icons3DDynamicPremium as unknown as Record<string, React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>>,
  "premium-front": Icons3DPremiumFront as unknown as Record<string, React.ComponentType<React.ImgHTMLAttributes<HTMLImageElement>>>,
};

export default function IconsPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | IconCategory>("all");
  const [variant, setVariant] = useState<"outline" | "filled">("outline");
  const [weight, setWeight] = useState<"thin" | "regular" | "bold">("regular");
  const [style3D, setStyle3D] = useState<Style3D>("front-color");

  const totalIconCount =
    ICON_REGISTRY.length +
    Object.keys(Icons3DFrontColor).length * 4 +
    Object.keys(ColoredIcons).filter((n) => n.startsWith("Fc")).length;
  const [size, setSize] = useState(24);

  const filteredOriginal = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ICON_REGISTRY.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  const isValidReactComponent = (val: unknown): boolean =>
    typeof val === "function" ||
    (typeof val === "object" && val !== null && "$$typeof" in val);

  const icons3DEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const mod = STYLE_3D_MAP[style3D];
    return Object.entries(mod).filter(
      ([name, comp]) =>
        name !== "default" &&
        name !== "__esModule" &&
        isValidReactComponent(comp) &&
        (!q || name.toLowerCase().includes(q)),
    );
  }, [query, style3D]);

  const coloredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    const mod = ColoredIcons as unknown as Record<string, React.ComponentType<{ size?: number }>>;
    return Object.entries(mod).filter(
      ([name, comp]) =>
        name.startsWith("Fc") &&
        isValidReactComponent(comp) &&
        (!q || name.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <Stack gap="2rem">
      <header style={{ display: "flex", flexDirection: "column", gap: "0.85rem", paddingTop: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
          <Badge>Iconography Atelier</Badge>
          <span className="fu-eyebrow" style={{ color: "var(--fu-accent)", letterSpacing: "0.14em" }}>
            1,120 Manifest SVGs · {totalIconCount}+ Total Icons
          </span>
        </div>
        <h1
          className="fu-display-serif"
          style={{ margin: 0, fontSize: "clamp(2.15rem, 4.2vw, 3.25rem)", lineHeight: 1.06, letterSpacing: "-0.025em" }}
        >
          Icon{" "}
          <span style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>Explorer</span>
        </h1>
        <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--fu-muted-foreground)", maxWidth: "38rem", lineHeight: 1.65 }}>
          Browse FunaUI original 24×24 vectors (outline, solid, and #C9A96E duotone) alongside MIT-licensed 3D premium icons and colored vector sets.
        </p>
      </header>

      <Input
        label="Search all icon collections"
        placeholder="Search (e.g. star, calendar, bell, sparkle, camera)..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <Tabs defaultValue="3d">
        <TabsList>
          <TabsTrigger value="3d">3D &amp; Premium ({icons3DEntries.length})</TabsTrigger>
          <TabsTrigger value="colored">Colored Vectors ({coloredEntries.length})</TabsTrigger>
          <TabsTrigger value="original">FunaUI Original ({filteredOriginal.length})</TabsTrigger>
        </TabsList>

        {/* 3D & Premium Tab */}
        <TabsContent value="3d">
          <Stack gap="1.25rem">
            <Stack direction="row" gap="1rem" wrap align="flex-end">
              <div style={{ width: "14rem" }}>
                <Select
                  label="3D Render Style"
                  value={style3D}
                  onValueChange={(v) => setStyle3D(v as Style3D)}
                  options={[
                    { value: "front-color", label: "Front Color" },
                    { value: "dynamic-color", label: "Dynamic Color" },
                    { value: "dynamic-premium", label: "Dynamic Premium" },
                    { value: "premium-front", label: "Premium Front" },
                  ]}
                />
              </div>
              <div style={{ width: "9rem" }}>
                <Select
                  label="Preview Size"
                  value={String(size)}
                  onValueChange={(v) => setSize(Number(v))}
                  options={[
                    { value: "24", label: "24px" },
                    { value: "36", label: "36px" },
                    { value: "48", label: "48px" },
                  ]}
                />
              </div>
            </Stack>

            <div className="fu-bento-tray" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(132px, 1fr))" }}>
              {icons3DEntries.map(([name, Comp]) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(`import { ${name} } from "@nobertdev/react-3d-icons/${style3D}";\n\n<${name} width={${size}} height={${size}} />`);
                    toast({ title: `Copied 3D JSX for "${name}"`, variant: "success" });
                  }}
                  className="fu-gallery-card"
                  style={{ cursor: "pointer", textAlign: "center", color: "var(--fu-foreground)" }}
                >
                  <div className="fu-specimen-stage" style={{ height: "5.5rem", padding: "0.5rem" }}>
                    <Comp width={Math.max(size, 36)} height={Math.max(size, 36)} alt={name} style={{ objectFit: "contain" }} />
                  </div>
                  <div className="fu-specimen-meta" style={{ padding: "0.45rem 0.25rem 0.25rem" }}>
                    <div style={{ fontSize: "0.75rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {name}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Stack>
        </TabsContent>

        {/* Colored Vectors Tab */}
        <TabsContent value="colored">
          <div className="fu-bento-tray" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(132px, 1fr))" }}>
            {coloredEntries.map(([name, Comp]) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(`import { ${name} } from "react-icons/fc";\n\n<${name} size={${size}} />`);
                  toast({ title: `Copied Colored JSX for "${name}"`, variant: "success" });
                }}
                className="fu-gallery-card"
                style={{ cursor: "pointer", textAlign: "center", color: "var(--fu-foreground)" }}
              >
                <div className="fu-specimen-stage" style={{ height: "5.5rem", padding: "0.5rem" }}>
                  <Comp size={Math.max(size, 28)} />
                </div>
                <div className="fu-specimen-meta" style={{ padding: "0.45rem 0.25rem 0.25rem" }}>
                  <div style={{ fontSize: "0.75rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {name.replace(/^Fc/, "")}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </TabsContent>

        {/* FunaUI Original Tab */}
        <TabsContent value="original">
          <Stack gap="1.25rem">
            <Stack direction="row" gap="1rem" wrap align="flex-end">
              <div style={{ width: "12rem" }}>
                <Select
                  label="Category"
                  value={category}
                  onValueChange={(v) => setCategory(v as "all" | IconCategory)}
                  options={[
                    { value: "all", label: "All categories" },
                    { value: "interface", label: "Interface" },
                    { value: "navigation", label: "Navigation" },
                    { value: "communication", label: "Communication" },
                    { value: "developer", label: "Developer" },
                    { value: "media", label: "Media" },
                    { value: "security", label: "Security" },
                    { value: "status", label: "Status" },
                    { value: "nature", label: "Nature" },
                  ]}
                />
              </div>
              <div style={{ width: "10rem" }}>
                <Select
                  label="Stroke Weight"
                  value={weight}
                  onValueChange={(v) => setWeight(v as "thin" | "regular" | "bold")}
                  options={[
                    { value: "thin", label: "Thin (1.25)" },
                    { value: "regular", label: "Regular (1.65)" },
                    { value: "bold", label: "Bold (2.1)" },
                  ]}
                />
              </div>
              <div style={{ width: "9rem" }}>
                <Select
                  label="Style"
                  value={variant}
                  onValueChange={(v) => setVariant(v as "outline" | "filled")}
                  options={[
                    { value: "outline", label: "Outline" },
                    { value: "filled", label: "Filled" },
                  ]}
                />
              </div>
            </Stack>

            <div className="fu-bento-tray" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(145px, 1fr))" }}>
              {filteredOriginal.slice(0, 120).map((ic) => (
                <div key={ic.name} className="fu-gallery-card">
                  <div className="fu-specimen-stage" style={{ height: "5.5rem" }}>
                    <Icon name={ic.name} size={size} variant={variant} weight={weight} />
                  </div>
                  <div className="fu-specimen-meta" style={{ display: "flex", flexDirection: "column", gap: "0.45rem", alignItems: "center" }}>
                    <span style={{ fontSize: "0.78rem", fontWeight: 500 }}>{ic.name}</span>
                    <Stack direction="row" gap="0.35rem">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          navigator.clipboard?.writeText(`<Icon name="${ic.name}" size={${size}} variant="${variant}" weight="${weight}" />`);
                          toast({ title: `Copied JSX for "${ic.name}"`, variant: "success" });
                        }}
                      >
                        JSX
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          const svg = getIconSvgString(ic.name, { size, variant });
                          if (svg) navigator.clipboard?.writeText(svg);
                          toast({ title: `Copied SVG for "${ic.name}"`, variant: "info" });
                        }}
                      >
                        SVG
                      </Button>
                    </Stack>
                  </div>
                </div>
              ))}
            </div>
          </Stack>
        </TabsContent>
      </Tabs>
    </Stack>
  );
}
