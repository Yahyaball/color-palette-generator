import { getContrast, suggestAAColorVariant } from "accessible-colors";
import { computed, ref } from "vue";
import type { PaletteModeId } from "../types/PaletteMode";
import convert from "color-convert";

export interface Colors {
  id: number;
  color: string;
  lock?: boolean;
}

export function useColorPalette() {
  const bands: {
    [key: number]: { lightness: number[]; saturation: number[] };
  } = {
    1: { lightness: [85, 91], saturation: [22, 50] },
    2: { lightness: [68, 76], saturation: [34, 70] },
    3: { lightness: [46, 54], saturation: [42, 72] },
    4: { lightness: [32, 40], saturation: [42, 80] },
    5: { lightness: [17, 25], saturation: [30, 66] },
  };

  const colorPalettes = ref<Colors[]>([
    { id: 1, color: "eee8df", lock: false },
    { id: 2, color: "d8a38c", lock: false },
    { id: 3, color: "b6363f", lock: false },
    { id: 4, color: "87294d", lock: false },
    { id: 5, color: "551b45", lock: false },
  ]);

  const colorPalettesWithInk = computed(() =>
    colorPalettes.value.map((c) => {
      const darkRatio = getContrast("#" + c.color, "#1B1F24");
      const lightRatio = getContrast("#" + c.color, "#FFFFFF");
      const inkChoice = (darkRatio ?? 0) > (lightRatio ?? 0) ? "dark" : "light";
      return {
        ...c,
        ink: inkChoice,
      };
    }),
  );

  function toggleLock(id: number) {
    const color = colorPalettes.value.find((c) => c.id === id);
    if (color) color.lock = !color.lock;
  }

  function getStartHue(): number {
    const firstLock = colorPalettes.value.find((c) => Boolean(c.lock));
    if (firstLock) return convert.hex.hsl(firstLock.color)[0];
    return Math.floor(Math.random() * 360);
  }

  function getHuesForRandom(): number[] {
    return Array.from({ length: 5 }, (_, i) => i * 72 + Math.random() * 72);
  }

  function getHuesForMonochrome(): number[] {
    return new Array<number>(5).fill(getStartHue());
  }

  function getHuesForAnalogous(): number[] {
    const baseHue = getStartHue();
    let lockedIndex = colorPalettes.value.findIndex((c) => Boolean(c.lock));
    if (lockedIndex === -1) lockedIndex = 0;
    return Array.from(
      { length: 5 },
      (_, i) => (((baseHue + (i - lockedIndex) * 20) % 360) + 360) % 360,
    );
  }

  function getHuesForComplementary(): number[] {
    const baseHue = getStartHue();
    let lockedIndex = colorPalettes.value.findIndex((c) => Boolean(c.lock));
    if (lockedIndex === -1) lockedIndex = 0;
    const startHue = lockedIndex > 2 ? (baseHue + 180) % 360 : baseHue;
    return Array.from({ length: 5 }, (_, i) =>
      i > 2 ? (startHue + 180) % 360 : startHue,
    );
  }

  function getHuesForTriadic(): number[] {
    const baseHue = getStartHue();
    let lockedIndex = colorPalettes.value.findIndex((c) => Boolean(c.lock));
    if (lockedIndex === -1) lockedIndex = 0;
    return Array.from(
      { length: 5 },
      (_, i) => (((baseHue + (i - lockedIndex) * 120) % 360) + 360) % 360,
    );
  }

  function generate(modeId: PaletteModeId) {
    let hues: number[] = [];
    switch (modeId) {
      case "random":
        hues = getHuesForRandom();
        break;
      case "monochrome":
        hues = getHuesForMonochrome();
        break;
      case "analogous":
        hues = getHuesForAnalogous();
        break;
      case "complementary":
        hues = getHuesForComplementary();
        console.log(hues);
        break;
      case "triadic":
        hues = getHuesForTriadic();
        console.log(hues);
        break;
    }
    const hexColors = hues.map((hue, i) => {
      const band = bands[i + 1];
      const light =
        band.lightness[0] +
        Math.random() * (band.lightness[1] - band.lightness[0]);
      const sat =
        band.saturation[0] +
        Math.random() * (band.saturation[1] - band.saturation[0]);
      return convert.hsl.hex(hue, sat, light);
    });
    colorPalettes.value = hexColors.map((color, i) => {
      const existing = colorPalettes.value[i];
      return existing.lock ? existing : { id: i + 1, color };
    });
    const pairs = [
      [0, 4],
      [1, 4],
      [2, 0],
      [3, 0],
    ];
    for (const pair of pairs) {
      const changeIdx = pair[0];
      const keepIdx = pair[1];
      const changeColor = colorPalettes.value[changeIdx].color;
      const keepColor = colorPalettes.value[keepIdx].color;
      const suggestion = suggestAAColorVariant(
        "#" + changeColor,
        "#" + keepColor,
      );
      if (suggestion !== null) {
        colorPalettes.value[changeIdx].color = suggestion.slice(1);
      }
    }
  }
  return { colorPalettesWithInk, generate, toggleLock };
}
