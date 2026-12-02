<script setup lang="ts">
import Logo from './assets/images/logo.svg'
import Undo from './assets/images/icon-undo.svg'
import Redo from './assets/images/icon-redo.svg'
import CopyAll from './assets/images/icon-copy-all.svg'
import Palette from './assets/images/icon-palette.svg'
import Preview from './assets/images/icon-preview.svg'
import HeaderButton from './components/controls/HeaderButton.vue';
import BaseTab from './components/controls/BaseTab.vue';
import BaseSwatch from './components/swatches/BaseSwatch.vue'
import PaletteTypeButton from './components/controls/PaletteTypeButton.vue'
import BaseGenerate from './components/controls/BaseGenerate.vue'
import { useMediaQuery } from '@vueuse/core'
import PaletteButton from './components/controls/PaletteButton.vue'
import { PALETTE_MODES, type PaletteModeId } from './types/PaletteMode'
import { ref, computed } from 'vue'
import PaletteTypeMenu from './components/menus/PaletteTypeMenu.vue'

const isTablet = useMediaQuery('(min-width: 48rem)')
const isDesktop = useMediaQuery('(min-width: 80rem)')

const selectedModeId = ref<PaletteModeId>('analogous')

const selectedMode = computed(() => PALETTE_MODES.find(m => m.id === selectedModeId.value) ?? PALETTE_MODES[0])
</script>

<template>
  <div class="flex flex-col bg-background px-[clamp(0.75rem,-0.443rem+5.089vw,2rem)] pb-1.5 pt-2.5 h-dvh gap-1.5">
    <header class="flex flex-col gap-1.5">
      <div class="flex justify-between items-center md:justify-start md:gap-3">
        <div class="md:flex-1">
          <Logo aria-label="Paintbox" class="w-15 md:w-auto" />
        </div>
        <div v-if="isTablet" class="flex gap-1 w-28.25">
          <BaseTab class="flex-1" :model-value="true">
            <template #icon>
              <Palette />
            </template>
            Palette
          </BaseTab>
          <BaseTab class="flex-1">
            <template #icon>
              <Preview />
            </template>
            Preview
          </BaseTab>
        </div>
        <div class="flex gap-1 md:flex-1 md:justify-end">
          <div class="flex gap-0.5">
            <HeaderButton aria-label="undo" disabled>
              <template #icon>
                <Undo />
              </template>
            </HeaderButton>
            <HeaderButton aria-label="redo" disabled>
              <template #icon>
                <Redo />
              </template>
            </HeaderButton>
          </div>
          <HeaderButton aria-label="copy all">
            <template #icon>
              <CopyAll />
            </template>
            <template v-if="isDesktop">
              Copy palette
            </template>
          </HeaderButton>
        </div>
      </div>
      <div v-if="!isTablet" class="flex gap-1">
        <BaseTab class="flex-1" :model-value="true">
          <template #icon>
            <Palette />
          </template>
          Palette
        </BaseTab>
        <BaseTab class="flex-1">
          <template #icon>
            <Preview />
          </template>
          Preview
        </BaseTab>
      </div>
    </header>
    <main class="flex flex-col gap-1 flex-1 xl:flex-row w-full">
      <BaseSwatch color="eee8df" v-for="n in 5" :key="n" ink="dark" :layout="isDesktop ? 'column' : 'row'"
        base-class="size-full" />
    </main>
    <footer v-if="isTablet" class="flex gap-1 flex-col xl:flex-row xl:gap-1.5">
      <div class="flex gap-0.5 w-full xl:flex-2/5">
        <PaletteButton v-for="mode in PALETTE_MODES" :key="mode.id" :size="isDesktop ? 'labelled' : 'cell'"
          :selected="mode.id === selectedModeId" :mode-id="mode.id" class="max-xl:flex-1"
          @select-palette="selectedModeId = $event" />
      </div>
      <div class="flex items-center justify-between gap-1 w-full xl:flex-3/5">
        <p class="preset-8 text-text-muted flex-4/5 xl:flex-2/3">{{ selectedMode.description }}</p>
        <BaseGenerate :size="isDesktop ? 'large' : 'medium'" class="flex-1/5 xl:flex-1/3" />
      </div>
    </footer>
    <footer v-else class="flex gap-1">
      <PaletteTypeButton popovertarget="palette-type-menu" class="flex-3/5 [anchor-name:--menu-trigger]"
        :mode-id="selectedModeId" />
      <PaletteTypeMenu id="palette-type-menu"
        class="absolute inset-auto m-0 [position-anchor:--menu-trigger] bottom-[calc(anchor(top)+0.5rem)] w-[calc(100%-clamp(1.5rem,-0.885rem+10.178vw,4rem))]"
        :selected="selectedModeId" :model-value="selectedModeId"
        @select-palette="selectedModeId = $event as PaletteModeId" target="palette-type-menu" />
      <BaseGenerate size="medium" class="flex-2/5" />
    </footer>
  </div>
</template>
