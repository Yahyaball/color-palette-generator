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
</script>

<template>
  <div class="flex flex-col bg-background px-1.5 pb-1.5 pt-2.5 h-dvh gap-1.5">
    <header class="flex flex-col gap-1.5">
      <div class="flex justify-between">
        <Logo aria-label="Paintbox" />
        <div class="flex gap-1">
          <div class="flex gap-0.5">
            <HeaderButton aria-label="undo" disabled>
              <Undo />
            </HeaderButton>
            <HeaderButton aria-label="redo" disabled>
              <Redo />
            </HeaderButton>
          </div>
          <HeaderButton aria-label="copy all">
            <CopyAll />
          </HeaderButton>
        </div>
      </div>
      <div class="flex gap-1">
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
    <main class="flex flex-col gap-1 flex-1">
      <BaseSwatch color="eee8df" ink="dark" layout="row" base-class="size-full" />
      <BaseSwatch color="eee8df" ink="dark" layout="row" base-class="size-full" />
      <BaseSwatch color="eee8df" ink="dark" layout="row" base-class="size-full" />
      <BaseSwatch color="eee8df" ink="dark" layout="row" base-class="size-full" />
      <BaseSwatch color="eee8df" ink="dark" layout="row" base-class="size-full" />
    </main>
    <footer class="flex gap-1">
      <PaletteTypeButton class="flex-3/5" />
      <BaseGenerate size="medium" class="flex-2/5" />
    </footer>
  </div>
</template>
