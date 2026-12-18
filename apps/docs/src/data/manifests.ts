import componentsManifest from "../../../../components.manifest.json";
import layoutsManifest from "../../../../layouts.manifest.json";
import iconsManifest from "../../../../icons.manifest.json";

export interface ManifestComponentEntry {
  name: string;
  category: string;
  variants: string[];
  states: string[];
}

export interface ManifestLayoutEntry {
  name: string;
  category: string;
  variants: string[];
  responsive: string[];
}

export const MANIFEST_COMPONENTS = componentsManifest.components as ManifestComponentEntry[];
export const MANIFEST_COMPONENT_GROUPS = componentsManifest.groups as string[];

export const MANIFEST_LAYOUTS = layoutsManifest.layouts as ManifestLayoutEntry[];
export const MANIFEST_LAYOUT_GROUPS = layoutsManifest.groups as string[];

export const MANIFEST_ICON_CATEGORIES = iconsManifest.categories as Record<string, string[]>;
export const MANIFEST_ICON_TOTAL = iconsManifest.total as number;
