<script setup lang="ts">
import PaletteButton from '../controls/PaletteButton.vue';
import { PALETTE_MODES } from '../../types/PaletteMode';

const props = defineProps<{
    selected: string
    modelValue: string
    target?: string
    layout?: 'oneColumn' | 'landscape'
}>()

const emit = defineEmits<{ (e: 'select-palette', value: string): void }>()
</script>

<template>
    <div popover aria-label="Palette type" class="p-1 rounded-2xl bg-surface ring-1 ring-inset ring-divider shadow-lg">
        <ul class="flex flex-col gap-0.5">
            <li v-for="mode in PALETTE_MODES" :key="mode.id">
                <PaletteButton :mode-id="mode.id" :selected="mode.id === selected" :autofocus="mode.id === selected"
                    :size="layout === 'landscape' ? 'rowCompact' : 'row'" class="w-full"
                    :class="layout === 'landscape' ? undefined : 'h-11.5'" :value="mode.id"
                    @click="emit('select-palette', mode.id)" :popovertarget="target" popovertargetaction="hide" />
            </li>
        </ul>
    </div>
</template>