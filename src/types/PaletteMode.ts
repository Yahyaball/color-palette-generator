import ModeRandom from "../assets/images/icon-mode-random.svg?component";
import ModeMonochrome from "../assets/images/icon-mode-monochrome.svg?component";
import ModeAnalogous from "../assets/images/icon-mode-analogous.svg?component";
import ModeComplementary from "../assets/images/icon-mode-complementary.svg?component";
import ModeTriadic from "../assets/images/icon-mode-triadic.svg?component";
import type { Component } from "vue";

export interface PaletteMode {
  id: string;
  name: string;
  description: string;
  icon: Component;
}

export const PALETTE_MODES = [
  {
    id: "random",
    name: "Random",
    description: "Anything goes, a surprise every time",
    icon: ModeRandom,
  },
  {
    id: "monochrome",
    name: "Monochrome",
    description: "One colour, from light to dark",
    icon: ModeMonochrome,
  },
  {
    id: "analogous",
    name: "Analogous",
    description: "Calm colours that sit side by side",
    icon: ModeAnalogous,
  },
  {
    id: "complementary",
    name: "Complementary",
    description: "A colour and its opposite, for strong contrast",
    icon: ModeComplementary,
  },
  {
    id: "triadic",
    name: "Triadic",
    description: "A bold mix built from three far‑apart colours",
    icon: ModeTriadic,
  },
] as const satisfies readonly PaletteMode[];

export type PaletteModeId = (typeof PALETTE_MODES)[number]["id"];
