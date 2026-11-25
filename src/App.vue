<script setup lang="ts">
import Logo from './assets/images/logo.svg'
import Undo from './assets/images/icon-undo.svg'
import Redo from './assets/images/icon-redo.svg'
import CopyAll from './assets/images/icon-copy-all.svg'
import HeaderButton from './components/controls/HeaderButton.vue';
</script>

<template>
  <header class="flex flex-col gap-1.5">
    <div class="flex justify-between">
      <Logo aria-label="Paintbox" />
      <div class="flex gap-1">
        <div class="flex gap-0.5">
          <HeaderButton aria-label="undo">
            <Undo />
          </HeaderButton>
          <HeaderButton aria-label="redo">
            <Redo />
          </HeaderButton>
        </div>
        <HeaderButton aria-label="copy all">
          <CopyAll />
        </HeaderButton>
      </div>
    </div>
  </header>
</template>
