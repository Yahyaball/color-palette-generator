<script setup lang="ts">
import Logo from './assets/images/logo.svg'
import Undo from './assets/images/icon-undo.svg'
import Redo from './assets/images/icon-redo.svg'
import CopyAll from './assets/images/icon-copy-all.svg'
import Palette from './assets/images/icon-palette.svg'
import Preview from './assets/images/icon-preview.svg'
import Moon from './assets/images/icon-moon.svg'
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
import SamplePage from './components/sample/SamplePage.vue'
import { assignJobs, inkFor } from './utils/previewJobs'
import { nextTick } from 'vue'

const isTablet = useMediaQuery('(min-width: 48rem)')
const isSmallLandscape = useMediaQuery('(min-width: 64rem)')
const isDesktop = useMediaQuery('(min-width: 80rem)')
const isTypeMenuOpen = ref(false)
const params = useUrlSearchParams('history')

const handleTypeToggle = async (e: ToggleEvent) => {
  isTypeMenuOpen.value = e.newState === 'open';
  await nextTick()
  if (isTypeMenuOpen.value === false) paletteButtonRef.value?.focus({ preventScroll: true })
}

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

const { colorPalettesWithInk, canUndo, canRedo, generation } = storeToRefs(palette)
const { generate, toggleLock, undoToggle, redoToggle } = palette

const logoStyle = computed(() => ({
  '--swatch-1': '#' + colorPalettesWithInk.value[0].color,
  '--swatch-2': '#' + colorPalettesWithInk.value[1].color,
  '--swatch-3': '#' + colorPalettesWithInk.value[2].color,
  '--swatch-4': '#' + colorPalettesWithInk.value[3].color,
  '--swatch-5': '#' + colorPalettesWithInk.value[4].color,
}))

const darkMode = ref(false)

const colors = computed(() => colorPalettesWithInk.value.map((c) => c.color))
const jobs = computed(() => assignJobs(colors.value, darkMode.value))
const lightJobs = computed(() => assignJobs(colors.value, false))
const colorAtJob = (jobOf: number[], job: number, cs: string[]) => cs[jobOf.indexOf(job)]

const pageStyle = computed(() => {
  const c = colors.value
  const j = jobs.value.jobOf
  const page = colorAtJob(j, 0, c)
  const cards = colorAtJob(j, 1, c)
  const buttons = colorAtJob(j, 2, c)
  const footer = colorAtJob(j, 3, c)
  const text = colorAtJob(j, 4, c)

  const lj = lightJobs.value.jobOf
  const lightPage = colorAtJob(lj, 0, c)
  const noToggleTwo = colors.value[1]
  const noToggleThree = colors.value[2]
  const noToggleFour = colors.value[3]
  const lightText = colorAtJob(lj, 4, c)

  return {
    '--swatch-1': '#' + page,
    '--swatch-2': '#' + cards,
    '--swatch-3': '#' + buttons,
    '--swatch-4': '#' + footer,
    '--swatch-5': '#' + text,
    '--swatch-1-no-toggle': '#' + lightPage,
    '--swatch-2-no-toggle': '#' + noToggleTwo,
    '--swatch-3-no-toggle': '#' + noToggleThree,
    '--swatch-4-no-toggle': '#' + noToggleFour,
    '--swatch-5-no-toggle': '#' + lightText,
    '--ink-page': '#' + inkFor(page, page, text),
    '--ink-cards': '#' + inkFor(cards, page, text),
    '--ink-buttons': '#' + inkFor(buttons, page, text),
    '--ink-footer': '#' + inkFor(footer, page, text),
  }
})

const toastStore = useToasterStore()

const isTextCopied = ref([false, false, false, false, false])
const variablesCopied = ref(false)
const hexCopied = ref(false)
const linkCopied = ref(false)
const paletteButtonRef = ref<HTMLButtonElement | null>(null)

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
  const el = document.getElementById('copy-palette-menu')
  if (el?.matches(':popover-open')) el.hidePopover()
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
  const target = e.target as HTMLElement | null
  if (target?.closest('button, a, input, select, textarea, [contenteditable]')) return
  e.preventDefault()
  generate(selectedModeId.value)
  isWaiting.value = false
})

onKeyStroke(['z', 'Z'], (e) => {
  if (e.ctrlKey || e.metaKey) {
    if (e.shiftKey) {
      if (!canRedo.value) return
      e.preventDefault()
      redoToggle()
      return
    }
    if (!canUndo.value) return
    e.preventDefault()
    undoToggle()
  }
})

const isCopyPopoverOpen = ref(false)

const handleToggle = (e: ToggleEvent) => {
  isCopyPopoverOpen.value = e.newState === 'open'
}

const pageType = ref<'palette' | 'preview'>('palette')
const roles = computed(() => jobs.value.roles)

const isWaiting = ref(false)

watch(selectedModeId, (newValue) => {
  if (newValue) {
    isWaiting.value = true
  }
})

const formattedPaletteText = computed(() => {
  if (!colorPalettesWithInk.value?.length) return ''

  return colorPalettesWithInk.value.slice(0, 5).map((item, index) => `${pageType.value === 'preview' ? roles.value[index] : `Color ${index + 1}`}: hashtag ${item.color.split('').join(' ')}`).join(', ')
})
</script>

<template>
  <BaseToast :width="isDesktop ? 'hug' : 'full'" />
  <p aria-live="polite" class="sr-only">{{ formattedPaletteText }}</p>
  <div
    class="flex flex-col px-[clamp(0.75rem,-0.443rem+5.089vw,2rem)] pb-1.5 pt-2.5 h-dvh gap-[clamp(0.75rem,0.511rem+1.018vw,1rem)] landscape:max-lg:gap-2 landscape:max-lg:px-1.5 landscape:max-lg:pb-1.5 xl:gap-3 xl:py-4 xl:px-6 w-full max-w-180">
    <header class="flex flex-col gap-1.5">
      <div
        class="flex justify-between items-center landscape:max-lg:justify-start md:justify-start landscape:max-lg:gap-1.5 md:gap-3">
        <div class="md:flex-1 landscape:max-lg:flex-1">
          <h1>
            <Logo role="img" aria-label="Paintbox" class="w-15 md:w-auto" :style="logoStyle" />
          </h1>
        </div>
        <div v-if="isTablet || isLandscape" class="flex gap-1 w-28.25">
          <BaseTab class="flex-1" :model-value="pageType === 'palette'" @click="pageType = 'palette'">
            <template #icon>
              <Palette aria-hidden="true" />
            </template>
            Palette
          </BaseTab>
          <BaseTab class="flex-1" :model-value="pageType === 'preview'" @click="pageType = 'preview'">
            <template #icon>
              <Preview aria-hidden="true" />
            </template>
            Preview
          </BaseTab>
        </div>
        <div class="flex-1 flex gap-1 justify-end">
          <HeaderButton v-if="pageType === 'preview'" aria-label="dark preview" label="Dark preview"
            class="-ml-2 landscape:max-lg:-ml-0.5" right-tooltip @click="darkMode = !darkMode" :model-value="darkMode"
            :aria-pressed="darkMode">
            <template #icon>
              <Moon aria-hidden="true" />
            </template>
          </HeaderButton>
          <div class="flex gap-1 md:flex-1 landscape:max-lg:flex-1 md:justify-end landscape:max-lg:justify-end">
            <div class="flex gap-0.5">
              <HeaderButton :aria-label="`${isDesktop ? 'undo, Ctrl+Z' : 'undo'}`" @click="undoToggle"
                :disabled="!canUndo" label="Undo" shortcut="Ctrl+Z">
                <template #icon>
                  <Undo aria-hidden="true" />
                </template>
              </HeaderButton>
              <HeaderButton :aria-label="`${isDesktop ? 'redo, Ctrl+Shift+Z' : 'redo'}`" @click="redoToggle"
                :disabled="!canRedo" label="Redo" shortcut="Ctrl+Shift+Z">
                <template #icon>
                  <Redo aria-hidden="true" />
                </template>
              </HeaderButton>
            </div>
            <HeaderButton aria-label="Copy palette" :label="isDesktop ? undefined : 'Copy palette'"
              popovertarget="copy-palette-menu" class="[anchor-name:--copy-trigger]" :model-value="isCopyPopoverOpen"
              :show-text="isDesktop" :aria-expanded="isCopyPopoverOpen">
              <template #icon>
                <CopyAll aria-hidden="true" />
              </template>Copy palette
            </HeaderButton>
            <CopyPaletteMenu id="copy-palette-menu" class="absolute inset-auto m-0 top-[calc(anchor(bottom)+0.5rem)]"
              :class="{ 'left-1/2 -translate-x-1/2 w-[calc(100%-clamp(1.5rem,-0.885rem+10.178vw,4rem))] [position-anchor:--copy-trigger]': !isTablet && !isLandscape, 'w-[calc(100%-13.125rem)] left-1 bottom-1 max-h-[calc(100%-1rem)]': isLandscape && !isSmallLandscape, 'w-43.5 h-[19.9375rem] [position-anchor:--copy-trigger]': isTablet && !isLandscape || isSmallLandscape, 'w-[16.7rem] h-fit [position-anchor:--copy-trigger]': isDesktop, 'w-[calc(100%-4rem)] h-fit': isTablet && pageType === 'preview' && !isDesktop }"
              :layout="isLandscape && !isSmallLandscape ? 'landscape' : isDesktop || isTablet && pageType === 'preview' ? 'menu' : 'sheet'"
              :css-variables="cssVariables" :hex-codes="hexCodes" @copy-variables="copyVariables" @copy-hex="copyHex"
              @copy-url="copyUrl" @toggle="handleToggle" :hex-copied="hexCopied" :variables-copied="variablesCopied"
              :url-copied="linkCopied" />
          </div>
        </div>
      </div>
      <div v-if="!isTablet && !isLandscape" class="flex gap-1">
        <BaseTab class="flex-1" :model-value="pageType === 'palette'" @click="pageType = 'palette'">
          <template #icon>
            <Palette aria-hidden="true" />
          </template>
          Palette
        </BaseTab>
        <BaseTab class="flex-1" :model-value="pageType === 'preview'" @click="pageType = 'preview'">
          <template #icon>
            <Preview aria-hidden="true" />
          </template>
          Preview
        </BaseTab>
      </div>
    </header>
    <div
      class="flex flex-col gap-1.5 landscape:max-lg:gap-2 landscape:max-lg:flex-row items-start flex-1 min-h-0 xl:gap-3">
      <main v-if="pageType === 'palette'"
        class="flex-1 w-full landscape:max-lg:flex-2/3 xl:gap-1.5 landscape:max-lg:h-full">
        <ul class="flex flex-col gap-[clamp(0.5rem,0.261rem+1.018vw,0.75rem)] h-full xl:flex-row">
          <li v-for="(c, i) in colorPalettesWithInk" :key="c.id" class="flex-1" :style="{ '--swatch-delay': `${i}` }">
            <BaseSwatch :color="c.color" :ink="c.ink as 'light' | 'dark'" :lock="c.lock" :generation="generation"
              :layout="isDesktop ? 'column' : isLandscape && !isDesktop ? 'rowCompact' : 'row'" base-class="size-full"
              @lock-palette="toggleLock(c.id)" @copy-palette="copyText(c.color, c.id)"
              :copied="isTextCopied[c.id - 1]" />
          </li>
        </ul>
      </main>
      <main v-else
        class="flex-1 min-h-0 w-full flex flex-col gap-[clamp(0.75rem,0.511rem+1.018vw,1rem)] landscape:max-lg:h-full">
        <ul v-if="!isLandscape || isSmallLandscape" class="flex gap-1 justify-between xl:gap-1.5">
          <li v-for="(c, i) in colorPalettesWithInk" :key="c.id"
            class="w-full flex flex-col items-center gap-0.5 text-text preset-9 xl:items-start"
            :style="{ '--swatch-delay': `${i}` }">
            <BaseSwatch :color="c.color" :ink="c.ink as 'light' | 'dark'" :lock="c.lock" :generation="generation"
              :layout="isDesktop ? 'strip' : isTablet ? 'stripIcon' : 'stripCompact'" base-class="size-full"
              @lock-palette="toggleLock(c.id)" @copy-palette="copyText(c.color, c.id)" :copied="isTextCopied[c.id - 1]"
              class="h-7" />
            <span v-if="isTablet && !isDesktop" class="flex gap-0.5"><span class="text-text-muted">{{ roles[c.id - 1]
                }}</span> #{{
                  c.color.toUpperCase()
                }}</span>
            <span v-else class="xl:text-text-muted">
              {{ roles[c.id - 1] }}
            </span>
          </li>
        </ul>
        <div class="relative flex-1 min-h-0">
          <div class="absolute size-full rounded-xl ring-2 ring-inset ring-on-swatch-edge pointer-events-none"
            aria-hidden="true" />
          <SamplePage aria-label="Sample page preview" tabindex="0" class="h-full rounded-xl overflow-y-auto"
            :style="pageStyle" :dark="darkMode" />
        </div>
      </main>
      <footer v-if="isSmallLandscape || (isTablet && !isLandscape)"
        class="flex gap-1 flex-col xl:flex-row xl:gap-1.5 landscape:max-lg:flex-1/3 w-full">
        <div class="flex gap-0.5 w-full xl:flex-2/5">
          <PaletteButton v-for="mode in PALETTE_MODES" :key="mode.id" :size="isDesktop ? 'labelled' : 'cell'"
            :selected="mode.id === selectedModeId" :mode-id="mode.id" class="max-xl:flex-1"
            @select-palette="selectedModeId = $event" />
        </div>
        <div class="flex items-center justify-between gap-1 w-full xl:flex-3/5">
          <p class="preset-8 text-text-muted flex-4/5 xl:flex-2/3 flex flex-col" aria-live="polite"><span
              v-if="isWaiting" class="font-bold text-pending">Press Generate
              to
              use
              it</span>{{
                selectedMode.description }}</p>
          <BaseGenerate :size="isDesktop ? 'large' : 'medium'" class="flex-1/5 xl:flex-1/3"
            @click="generate(selectedModeId); isWaiting = false" />
        </div>
      </footer>
      <footer v-else-if="isLandscape" class="flex flex-col gap-1.5 w-22">
        <PaletteTypeButton ref="paletteButtonRef" popovertarget="palette-type-menu" class="flex-3/5"
          :mode-id="selectedModeId" layout="rail" :waiting="isWaiting" :open="isTypeMenuOpen"
          :aria-expanded="isTypeMenuOpen" />
        <PaletteTypeMenu id="palette-type-menu"
          class="fixed inset-auto m-0 left-1 bottom-1 w-[calc(100%-13.125rem)] max-h-[calc(100%-1rem)]"
          :selected="selectedModeId" :model-value="selectedModeId"
          @select-palette="selectedModeId = $event as PaletteModeId" target="palette-type-menu" layout="landscape"
          @toggle="handleTypeToggle" />
        <BaseGenerate size="medium" @click="generate(selectedModeId); isWaiting = false" />
        <p class="preset-8 text-text-muted" aria-live="polite">{{ selectedMode.description }}</p>
        <ul class="flex flex-col gap-1 justify-between xl:gap-1.5">
          <li v-if="pageType === 'preview'" v-for="(c, i) in colorPalettesWithInk"
            class="w-full flex items-center gap-0.5 text-text preset-9 xl:items-start justify-between"
            :style="{ '--swatch-delay': `${i}` }">
            {{ roles[c.id - 1] }}
            <BaseSwatch :color="c.color" :key="c.id" :ink="c.ink as 'light' | 'dark'" :lock="c.lock"
              :generation="generation" layout="stripCompact" base-class="size-full" @lock-palette="toggleLock(c.id)"
              @copy-palette="copyText(c.color, c.id)" :copied="isTextCopied[c.id - 1]" class="w-8 h-[1.8375rem]" />
          </li>
        </ul>
      </footer>
      <footer v-else class="flex gap-1 w-full">
        <PaletteTypeButton ref="paletteButtonRef" popovertarget="palette-type-menu"
          class="flex-3/5 [anchor-name:--menu-trigger]" :mode-id="selectedModeId" :waiting="isWaiting"
          :open="isTypeMenuOpen" :aria-expanded="isTypeMenuOpen" />
        <PaletteTypeMenu id="palette-type-menu"
          class="absolute inset-auto m-0 [position-anchor:--menu-trigger] bottom-[calc(anchor(top)+0.5rem)] w-[calc(100%-clamp(1.5rem,-0.885rem+10.178vw,4rem))] left-1/2 -translate-x-1/2"
          :selected="selectedModeId" :model-value="selectedModeId"
          @select-palette="selectedModeId = $event as PaletteModeId" target="palette-type-menu" layout="oneColumn"
          @toggle="handleTypeToggle" />
        <BaseGenerate size="medium" class="flex-2/5" @click="generate(selectedModeId); isWaiting = false" />
      </footer>
    </div>
  </div>
</template>