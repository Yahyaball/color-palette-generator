<script setup lang="ts">
import ModeAnalogous from '../../assets/images/icon-mode-analogous.svg'
import ChevronUp from '../../assets/images/icon-chevron-up.svg'
import { tv, type VariantProps } from 'tailwind-variants';
import { computed } from 'vue';

const paletteTypeButtonStyles = tv({
    base: 'relative cursor-pointer flex py-0.5 rounded-full bg-surface-alt items-center hover:bg-divider group outline-0 ring-2 ring-inset ring-transparent',
    variants: {
        open: {
            true: 'ring-text-muted',
        },
        layout: {
            default: 'w-29.5 pl-2 pr-1.5 gap-1',
            rail: 'gap-0.5 pl-1.5 pr-1 w-22'
        }
    }
})

type StyleVariants = VariantProps<typeof paletteTypeButtonStyles>

const props = withDefaults(
    defineProps<{
        open?: boolean
        waiting?: boolean
        layout?: StyleVariants['layout']
    }>(),
    {
        open: false,
        waiting: false,
        layout: 'default'
    }
)

const styles = computed(() => paletteTypeButtonStyles({ open: props.open, layout: props.layout }))
</script>

<template>
    <button type="button" aria-haspopup="true" aria-expanded="false" :class="styles">
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 size-[calc(100%+0.625rem)] ring-3 ring-inset rounded-full ring-transparent group-focus-visible:ring-focus" />
        <ModeAnalogous />
        <div class="flex flex-col text-start flex-1">
            <span v-if="waiting" class="preset-9 text-pending">Tap Generate</span>
            <span v-else class="preset-9 text-text-muted">Palette type</span>
            <span class="preset-8 font-bold text-text">Analogous</span>
        </div>
        <ChevronUp />
    </button>
</template>