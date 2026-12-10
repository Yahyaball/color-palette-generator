import { defineStore } from "pinia";
import useToasterStore from "./useToasterStore";
import { computed, ref, watch } from "vue";
import { getContrast, suggestAAColorVariant } from "accessible-colors";
import convert from "color-convert";
import type { PaletteModeId } from "../types/PaletteMode";
import { useRefHistory, useUrlSearchParams } from "@vueuse/core";

export interface Colors {
  id: number;
  color: string;
}

export const usePaletteStore = defineStore("palette", () => {
  const toastStore = useToasterStore();
  const bands: {
    [key: number]: { lightness: number[]; saturation: number[] };
  } = {
    1: { lightness: [85, 91], saturation: [22, 50] },
    2: { lightness: [68, 76], saturation: [34, 70] },
    3: { lightness: [46, 54], saturation: [42, 72] },
    4: { lightness: [32, 40], saturation: [42, 80] },
    5: { lightness: [17, 25], saturation: [30, 66] },
  };

  const params = useUrlSearchParams("history");

  function getInitialColors(): Colors[] {
    const raw = params.colors;
    if (typeof raw !== "string")
      return [
        { id: 1, color: "eee8df" },
        { id: 2, color: "d8a38c" },
        { id: 3, color: "b6363f" },
        { id: 4, color: "87294d" },
        { id: 5, color: "551b45" },
      ];
    const parts = raw.split(",");
    const valid =
      parts.length === 5 && parts.every((p) => /^[0-9a-f]{6}$/i.test(p));
    if (!valid)
      return [
        { id: 1, color: "eee8df" },
        { id: 2, color: "d8a38c" },
        { id: 3, color: "b6363f" },
        { id: 4, color: "87294d" },
        { id: 5, color: "551b45" },
      ];
    return parts.map((color, i) => ({ id: i + 1, color: color.toLowerCase() }));
  }

  const colorPalettes = ref<Colors[]>(getInitialColors());

  watch(colorPalettes, (val) => {
    params.colors = val.map((c) => c.color).join(",");
  });

  const locks = ref<boolean[]>([false, false, false, false, false]);

  const colorPalettesWithInk = computed(() =>
    colorPalettes.value.map((c, i) => {
      const darkRatio = getContrast("#" + c.color, "#1B1F24");
      const lightRatio = getContrast("#" + c.color, "#FFFFFF");
      const inkChoice = (darkRatio ?? 0) > (lightRatio ?? 0) ? "dark" : "light";
      return {
        ...c,
        ink: inkChoice,
        lock: locks.value[i],
      };
    }),
  );

  function toggleLock(id: number) {
    const color = colorPalettes.value.find((c) => c.id === id);
    if (color) locks.value[id - 1] = !locks.value[id - 1];
  }

  function getStartHue(): number {
    const firstLock = locks.value.findIndex(Boolean);
    if (firstLock !== -1)
      return convert.hex.hsl(colorPalettes.value[firstLock].color)[0];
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
    let lockedIndex = locks.value.findIndex(Boolean);
    if (lockedIndex === -1) lockedIndex = 0;
    return Array.from(
      { length: 5 },
      (_, i) => (((baseHue + (i - lockedIndex) * 20) % 360) + 360) % 360,
    );
  }

  function getHuesForComplementary(): number[] {
    const baseHue = getStartHue();
    let lockedIndex = locks.value.findIndex(Boolean);
    if (lockedIndex === -1) lockedIndex = 0;
    const startHue = lockedIndex > 2 ? (baseHue + 180) % 360 : baseHue;
    return Array.from({ length: 5 }, (_, i) =>
      i > 2 ? (startHue + 180) % 360 : startHue,
    );
  }

  function getHuesForTriadic(): number[] {
    const baseHue = getStartHue();
    let lockedIndex = locks.value.findIndex(Boolean);
    if (lockedIndex === -1) lockedIndex = 0;
    return Array.from(
      { length: 5 },
      (_, i) => (((baseHue + (i - lockedIndex) * 120) % 360) + 360) % 360,
    );
  }

  const generation = ref(0);

  function hasSimilarNeighbors(colors: Colors[]): boolean {
    for (let i = 0; i < colors.length - 1; i++) {
      const ratio = getContrast(
        "#" + colors[i].color,
        "#" + colors[i + 1].color,
      );
      if ((ratio ?? 1) < 1.15) return true;
    }
    return false;
  }

  function generate(modeId: PaletteModeId) {
    if (locks.value.every(Boolean)) {
      toastStore.failure({
        text: "All five colours are locked. Unlock one to get new colours.",
        size: "hug",
      });
      return;
    }
    let attempts = 0;
    do {
      generation.value++;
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
          break;
        case "triadic":
          hues = getHuesForTriadic();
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
        return convert.hsl.hex(hue, sat, light).toLowerCase();
      });
      colorPalettes.value = hexColors.map((color, i) => {
        const existing = colorPalettes.value[i];
        return locks.value[i] ? existing : { id: i + 1, color };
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
        if (locks.value[changeIdx]) continue;
        const changeColor = colorPalettes.value[changeIdx].color;
        const keepColor = colorPalettes.value[keepIdx].color;
        const suggestion = suggestAAColorVariant(
          "#" + changeColor,
          "#" + keepColor,
        );
        if (suggestion !== null) {
          colorPalettes.value[changeIdx].color = suggestion
            .slice(1)
            .toLowerCase();
        }
      }
      attempts++;
    } while (hasSimilarNeighbors(colorPalettes.value) && attempts < 50);
  }

  const { history, undo, redo, redoStack } = useRefHistory(colorPalettes);

  const canUndo = computed(() => history.value.length > 1);
  const canRedo = computed(() => redoStack.value.length > 0);

  function undoToggle() {
    undo();
    generation.value++;
  }

  function redoToggle() {
    redo();
    generation.value++;
  }

  return {
    colorPalettesWithInk,
    generate,
    toggleLock,
    history,
    undo,
    redo,
    canUndo,
    canRedo,
    generation,
    undoToggle,
    redoToggle,
  };
});
