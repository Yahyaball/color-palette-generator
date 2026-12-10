<script setup lang="ts">
import { tv, type VariantProps } from 'tailwind-variants';
import Check from '../../assets/images/icon-check.svg'
import { computed } from 'vue';
import { PALETTE_MODES, type PaletteModeId } from '../../types/PaletteMode';

const paletteButtonStyles = tv({
    base: 'relative group not-aria-pressed:cursor-pointer flex items-center rounded-2xl text-text ring-2 ring-inset ring-transparent hover:ring-divider aria-pressed:bg-surface-alt aria-pressed:ring-text-muted focus-visible:bg-surface-alt focus-visible:ring-text-muted outline-0 transition-[background-color,box-shadow] duration-220 ease-in-out',
    variants: {
        size: {
            labelled: 'min-w-8 flex-col gap-0.5 px-1.5 py-1 preset-9',
            cell: 'w-17.25 flex-col gap-0.5 px-1.5 py-1 preset-9',
            row: 'w-[20.9375rem] gap-1.5 px-2 py-1 preset-7',
            rowCompact: 'w-[20.9375rem] px-2 py-0.5 gap-1.5 preset-7'
        }
    }
})

type StyleVariants = VariantProps<typeof paletteButtonStyles>

const props = withDefaults(
    defineProps<{
        size?: StyleVariants['size']
        selected?: boolean
        modeId: PaletteModeId
    }>(),
    { size: 'labelled', selected: false }
)

const styles = computed(() => paletteButtonStyles({ size: props.size }))

const emit = defineEmits(['select-palette'])

const mode = computed(() => PALETTE_MODES.find(m => m.id === props.modeId) ?? PALETTE_MODES[0])

function handleClick(paletteId: string | undefined) {
    emit('select-palette', paletteId)
}

</script>

<template>
    <button type="button" :aria-pressed="selected" :class="styles" :tabindex="selected ? -1 : 0"
        @click="handleClick(mode.id)">
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 size-[calc(100%+0.625rem)] ring-3 ring-inset rounded-[1.3125rem] ring-transparent group-focus-visible:ring-focus" />
        <div :class="size === 'labelled' ? undefined : 'flex items-center justify-center size-2.5'">
            <component :is="mode.icon" />
        </div>
        <div class="flex flex-col w-full">
            <span class="font-bold flex items-center"
                :class="size === 'row' || size === 'rowCompact' ? 'justify-between' : 'justify-center'">{{ mode.name }}
                <Check aria-hidden="true" v-if="(size === 'row' || size === 'rowCompact') && selected"
                    class="text-text" />
            </span>
            <span v-if="size === 'row' || size === 'rowCompact'" class="preset-8 text-text-muted text-start">{{
                mode.description }}</span>
        </div>
    </button>
</template>