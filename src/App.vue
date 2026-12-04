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
import { useMediaQuery, useWindowSize, useUrlSearchParams, onKeyStroke } from '@vueuse/core'
import PaletteButton from './components/controls/PaletteButton.vue'
import { PALETTE_MODES, type PaletteModeId } from './types/PaletteMode'
import { ref, computed, watch } from 'vue'
import PaletteTypeMenu from './components/menus/PaletteTypeMenu.vue'
import { usePaletteStore } from './stores/usePaletteStore'
import BaseToast from './components/feedback/BaseToast.vue'
import useToasterStore from './stores/useToasterStore'
import CopyPaletteMenu from './components/menus/CopyPaletteMenu.vue'
import { storeToRefs } from "pinia"
import type { Ref } from 'vue'

const isTablet = useMediaQuery('(min-width: 48rem)')
const isSmallLandscape = useMediaQuery('(min-width: 64rem)')
const isDesktop = useMediaQuery('(min-width: 80rem)')

const params = useUrlSearchParams('history')

function getInitialMode(): PaletteModeId {
  const raw = params.mode
  if (typeof raw === "string") {
    return PALETTE_MODES.find(m => m.id === raw)?.id ?? 'analogous'
  }
  return 'analogous'
}

const selectedModeId = ref<PaletteModeId>(getInitialMode())

watch(selectedModeId, (val) => {
  params.mode = val
})

const selectedMode = computed(() => PALETTE_MODES.find(m => m.id === selectedModeId.value) ?? PALETTE_MODES[0])

const { width, height } = useWindowSize()

const isLandscape = computed(() => width.value > height.value)

const palette = usePaletteStore()

const { colorPalettesWithInk, canUndo, canRedo } = storeToRefs(palette)
const { generate, toggleLock, undo, redo } = palette

const logoStyle = computed(() => ({
  '--swatch-1': '#' + colorPalettesWithInk.value[0].color,
  '--swatch-2': '#' + colorPalettesWithInk.value[1].color,
  '--swatch-3': '#' + colorPalettesWithInk.value[2].color,
  '--swatch-4': '#' + colorPalettesWithInk.value[3].color,
  '--swatch-5': '#' + colorPalettesWithInk.value[4].color,
}))

const toastStore = useToasterStore()

const isTextCopied = ref([false, false, false, false, false])
const variablesCopied = ref(false)
const hexCopied = ref(false)
const linkCopied = ref(false)

const copyText = async (colorValue: string, id: number) => {
  try {
    await navigator.clipboard.writeText(`#${colorValue.toUpperCase()}`)
    toastStore.success({ text: `Copied #${colorValue.toUpperCase()}`, size: 'hug' })
    isTextCopied.value[id - 1] = true
    setTimeout(() => {
      isTextCopied.value[id - 1] = false
    }, 1200)
  } catch {
    toastStore.failure({ text: `Couldn't copy #${colorValue.toUpperCase()}. Try again.`, size: 'wide' })
  }
}

const cssVariables = computed(() => colorPalettesWithInk.value.map((c, i) => `--color-${i + 1}: #${c.color.toUpperCase()};`).join('\n'))

const closePopover = (targetRef: Ref<boolean>) => setTimeout(() => {
  document.getElementById('copy-palette-menu')?.hidePopover()
  targetRef.value = false
}, 600)

const copyVariables = async () => {
  try {
    await navigator.clipboard.writeText(cssVariables.value)
    toastStore.success({ text: 'Copied as CSS variables', size: 'wide' })
    variablesCopied.value = true
    closePopover(variablesCopied)
  } catch {
    toastStore.failure({ text: "Couldn't copy the palette. Try again.", size: 'wide' })
  }
}

const hexCodes = computed(() => colorPalettesWithInk.value.map(c => `#${c.color.toUpperCase()}`).join(', '))

const copyHex = async () => {
  try {
    await navigator.clipboard.writeText(hexCodes.value)
    toastStore.success({ text: 'Copied as hex codes', size: 'hug' })
    hexCopied.value = true
    closePopover(hexCopied)
  } catch {
    toastStore.failure({ text: "Couldn't copy the palette. Try again.", size: 'wide' })
  }
}

const copyUrl = async () => {
  try {
    await navigator.clipboard.writeText(window.location.href)
    toastStore.success({ text: 'Copied a link to this palette', size: 'wide' })
    linkCopied.value = true
    closePopover(linkCopied)
  } catch {
    toastStore.failure({ text: "Couldn't copy the palette. Try again.", size: 'wide' })
  }
}

onKeyStroke(' ', (e) => {
  e.preventDefault()
  generate(selectedModeId.value)
})

onKeyStroke(['z', 'Z'], (e) => {
  if (e.ctrlKey) {
    if (e.shiftKey) {
      if (!canRedo) return
      e.preventDefault()
      redo()
      return
    }
    if (!canUndo) return
    e.preventDefault()
    undo()
  }
})

const isCopyPopoverOpen = ref(false)

const handleToggle = (e: ToggleEvent) => {
  isCopyPopoverOpen.value = e.newState === 'open'
}
</script>

<template>
  <BaseToast :width="isDesktop ? 'hug' : 'full'" />
  <div
    class="flex flex-col px-[clamp(0.75rem,-0.443rem+5.089vw,2rem)] pb-1.5 pt-2.5 h-dvh gap-1.5 landscape:max-lg:gap-2 landscape:max-lg:px-1.5 landscape:max-lg:pb-1.5 xl:gap-3 xl:py-4 xl:px-6 w-full max-w-180">
    <header class="flex flex-col gap-1.5">
      <div
        class="flex justify-between items-center landscape:max-lg:justify-start md:justify-start landscape:max-lg:gap-1.5 md:gap-3">
        <div class="md:flex-1 landscape:max-lg:flex-1">
          <Logo aria-label="Paintbox" class="w-15 md:w-auto" :style="logoStyle" />
        </div>
        <div v-if="isTablet || isLandscape" class="flex gap-1 w-28.25">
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
        <div class="flex gap-1 md:flex-1 landscape:max-lg:flex-1 md:justify-end landscape:max-lg:justify-end">
          <div class="flex gap-0.5">
            <HeaderButton aria-label="undo" @click="undo" :disabled="!canUndo" label="Undo" shortcut="Ctrl+Z">
              <template #icon>
                <Undo />
              </template>
            </HeaderButton>
            <HeaderButton aria-label="redo" @click="redo" :disabled="!canRedo" label="Redo" shortcut="Ctrl+Shift+Z">
              <template #icon>
                <Redo />
              </template>
            </HeaderButton>
          </div>
          <HeaderButton :label="isDesktop ? undefined : 'Copy palette'" popovertarget="copy-palette-menu"
            class="[anchor-name:--copy-trigger]" :model-value="isCopyPopoverOpen" :show-text="isDesktop">
            <template #icon>
              <CopyAll />
            </template>Copy palette
          </HeaderButton>
          <CopyPaletteMenu id="copy-palette-menu" class="absolute inset-auto m-0 top-[calc(anchor(bottom)+0.5rem)]"
            :class="{ 'left-1/2 -translate-x-1/2 w-[calc(100%-clamp(1.5rem,-0.885rem+10.178vw,4rem))] [position-anchor:--copy-trigger]': !isTablet && !isLandscape, 'w-[calc(100%-13.125rem)] left-1 bottom-1 max-h-[calc(100%-1rem)]': isLandscape && !isSmallLandscape, 'w-43.5 h-[19.9375rem] [position-anchor:--copy-trigger]': isTablet && !isLandscape || isSmallLandscape, 'w-[16.7rem] h-fit [position-anchor:--copy-trigger]': isDesktop }"
            :layout="isLandscape && !isSmallLandscape ? 'landscape' : isDesktop ? 'menu' : 'sheet'"
            :css-variables="cssVariables" :hex-codes="hexCodes" @copy-variables="copyVariables" @copy-hex="copyHex"
            @copy-url="copyUrl" @toggle="handleToggle" :hex-copied="hexCopied" :variables-copied="variablesCopied"
            :url-copied="linkCopied" />
        </div>
      </div>
      <div v-if="!isTablet && !isLandscape" class="flex gap-1">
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
    <div class="flex flex-col gap-1.5 landscape:max-lg:gap-2 landscape:max-lg:flex-row items-start h-full xl:gap-3">
      <main class="flex flex-col gap-1 flex-1 xl:flex-row w-full landscape:max-lg:flex-2/3 h-full xl:gap-1.5">
        <BaseSwatch :color="c.color" v-for="c in colorPalettesWithInk" :key="c.id" :ink="c.ink as 'light' | 'dark'"
          :lock="c.lock" :layout="isDesktop ? 'column' : isLandscape && !isDesktop ? 'rowCompact' : 'row'"
          base-class="size-full" @lock-palette="toggleLock(c.id)" @copy-palette="copyText(c.color, c.id)"
          :copied="isTextCopied[c.id - 1]" />
      </main>
      <footer v-if="isSmallLandscape || (isTablet && !isLandscape)"
        class="flex gap-1 flex-col xl:flex-row xl:gap-1.5 landscape:max-lg:flex-1/3 w-full">
        <div class="flex gap-0.5 w-full xl:flex-2/5">
          <PaletteButton v-for="mode in PALETTE_MODES" :key="mode.id" :size="isDesktop ? 'labelled' : 'cell'"
            :selected="mode.id === selectedModeId" :mode-id="mode.id" class="max-xl:flex-1"
            @select-palette="selectedModeId = $event" />
        </div>
        <div class="flex items-center justify-between gap-1 w-full xl:flex-3/5">
          <p class="preset-8 text-text-muted flex-4/5 xl:flex-2/3">{{ selectedMode.description }}</p>
          <BaseGenerate :size="isDesktop ? 'large' : 'medium'" class="flex-1/5 xl:flex-1/3"
            @click="generate(selectedModeId)" />
        </div>
      </footer>
      <footer v-else-if="isLandscape" class="flex flex-col gap-1.5 w-22">
        <PaletteTypeButton popovertarget="palette-type-menu" class="flex-3/5" :mode-id="selectedModeId" layout="rail" />
        <PaletteTypeMenu id="palette-type-menu"
          class="fixed inset-auto m-0 left-1 bottom-1 w-[calc(100%-13.125rem)] max-h-[calc(100%-1rem)]"
          :selected="selectedModeId" :model-value="selectedModeId"
          @select-palette="selectedModeId = $event as PaletteModeId" target="palette-type-menu" layout="landscape" />
        <BaseGenerate size="medium" @click="generate(selectedModeId)" />
        <p class="preset-8 text-text-muted">{{ selectedMode.description }}</p>
      </footer>
      <footer v-else class="flex gap-1 w-full">
        <PaletteTypeButton popovertarget="palette-type-menu" class="flex-3/5 [anchor-name:--menu-trigger]"
          :mode-id="selectedModeId" />
        <PaletteTypeMenu id="palette-type-menu"
          class="absolute inset-auto m-0 [position-anchor:--menu-trigger] bottom-[calc(anchor(top)+0.5rem)] w-[calc(100%-clamp(1.5rem,-0.885rem+10.178vw,4rem))] left-1/2 -translate-x-1/2"
          :selected="selectedModeId" :model-value="selectedModeId"
          @select-palette="selectedModeId = $event as PaletteModeId" target="palette-type-menu" layout="oneColumn" />
        <BaseGenerate size="medium" class="flex-2/5" @click="generate(selectedModeId)" />
      </footer>
    </div>
  </div>
</template>