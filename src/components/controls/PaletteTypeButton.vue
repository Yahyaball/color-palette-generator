<script setup lang="ts">
import ChevronUp from '../../assets/images/icon-chevron-up.svg'
import { tv, type VariantProps } from 'tailwind-variants';
import { computed, ref } from 'vue';
import { PALETTE_MODES, type PaletteModeId } from '../../types/PaletteMode';

const paletteTypeButtonStyles = tv({
    base: 'relative cursor-pointer flex py-0.5 rounded-full bg-surface-alt items-center hover:bg-divider group outline-0 ring-2 ring-inset ring-transparent transition-colors duration-220 ease-in-out',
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
        modeId: PaletteModeId
    }>(),
    {
        open: false,
        waiting: false,
        layout: 'default'
    }
)

const styles = computed(() => paletteTypeButtonStyles({ open: props.open, layout: props.layout }))

const mode = computed(() => PALETTE_MODES.find(m => m.id === props.modeId) ?? PALETTE_MODES[0])

const buttonEl = ref<HTMLButtonElement | null>(null)
defineExpose({ focus: () => buttonEl.value?.focus() })
</script>

<template>
    <button ref="buttonEl" type="button" :class="styles">
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 size-[calc(100%+0.625rem)] ring-3 ring-inset rounded-full ring-transparent group-focus-visible:ring-focus" />
        <div class="flex items-center justify-center size-3">
            <component aria-hidden="true" :is="mode.icon" />
        </div>
        <div class="flex flex-col text-start flex-1">
            <span v-if="waiting" class="preset-9 text-pending">Tap Generate</span>
            <span v-else class="preset-9 text-text-muted">Palette type</span>
            <span class="preset-8 font-bold text-text">{{ mode.name }}</span>
        </div>
        <ChevronUp aria-hidden="true" class="text-text" />
    </button>
</template>