<script setup lang="ts">
import { tv, type VariantProps } from 'tailwind-variants';
import BaseLock from './BaseLock.vue';
import CopyHex from './CopyHex.vue';
import { computed } from 'vue';

const baseSwatchStyles = tv({
    slots: {
        base: 'flex rounded-xl ring-inset ring-2 ring-on-swatch-edge'
    },
    variants: {
        layout: {
            column: {
                base: `flex-col justify-end items-start gap-1 py-2 pl-1 pr-2`
            },
            row: {
                base: 'justify-between flex-row-reverse w-[21.4375rem] h-8 items-center py-1.5 pl-0.5 pr-1.5'
            },
            strip: {
                base: 'w-31 h-8 flex-row-reverse justify-between items-center p-1'
            },
            stripIcon: {
                base: 'w-31 h-8 justify-center items-center'
            },
            stripCompact: {
                base: 'w-8 h-7 justify-center items-center'
            },
            rowCompact: { base: 'w-[343px] h-[51px] items-center justify-between flex-row-reverse py-0.5 pl-0.5 pr-1.5' },
        },
    }
})

type BaseSwatchVariants = VariantProps<typeof baseSwatchStyles>

const props = withDefaults(
    defineProps<{
        ink?: 'light' | 'dark'
        layout?: BaseSwatchVariants['layout']
        color?: string
        baseClass?: string
        lock?: boolean
        copied?: boolean
    }>(),
    {
        ink: 'dark',
        layout: 'column'
    }
)

const styles = computed(() => baseSwatchStyles({ layout: props.layout }))

const emit = defineEmits(['lockPalette', 'copyPalette'])
</script>

<template>
    <div :class="styles.base({ class: baseClass })" :style="{ backgroundColor: `#${color}` }">
        <BaseLock :class="layout === 'column' ? 'ml-1' : undefined" :ink="ink"
            :size="layout === 'column' ? 'labelled' : layout === 'stripCompact' ? 'compact' : 'icon'"
            :base-class="layout === 'rowCompact' ? 'size-4' : ''" :locked="lock" @click="emit('lockPalette')"
            :color="color" />
        <CopyHex v-if="layout !== 'stripIcon' && layout !== 'stripCompact'" :ink="ink" :color="color"
            :size="layout === 'strip' ? 'small' : 'large'" :icon="layout !== 'strip'" @click="emit('copyPalette')"
            :copied="copied" />
    </div>
</template>