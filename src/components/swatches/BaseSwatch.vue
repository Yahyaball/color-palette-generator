<script setup lang="ts">
import { tv, type VariantProps } from 'tailwind-variants';
import BaseLock from './BaseLock.vue';
import CopyHex from './CopyHex.vue';
import { computed, ref, Transition, watch } from 'vue';

const baseSwatchStyles = tv({
    slots: {
        base: 'relative flex rounded-xl ring-inset ring-2 ring-on-swatch-edge **:transition-[color,background-color,box-shadow,opacity] **:duration-220 ease-in-out **:delay-[var(--content-delay,0ms)]'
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
        generation: number
    }>(),
    {
        ink: 'dark',
        layout: 'column'
    }
)

const OFF = { '--content-delay': '0ms' }
const ON = { '--content-delay': 'calc((var(--swatch-delay, 0) + 1) * 90ms)' }

const contentStyle = ref(OFF)
let timer: ReturnType<typeof setTimeout> | undefined

watch(() => props.generation, () => {
    clearTimeout(timer)
    contentStyle.value = ON
    timer = setTimeout(() => { contentStyle.value = OFF }, 700)
})

const styles = computed(() => baseSwatchStyles({ layout: props.layout }))

const emit = defineEmits(['lockPalette', 'copyPalette'])
</script>

<template>
    <div :style="contentStyle" :class="styles.base({ class: baseClass })">
        <Transition name="bg-wipe">
            <div :key="color" class="absolute inset-0 rounded-xl -z-1" :style="{ backgroundColor: `#${color}` }"></div>
        </Transition>
        <BaseLock :class="layout === 'column' ? 'ml-1' : undefined" :ink="ink"
            :size="layout === 'column' ? 'labelled' : layout === 'stripCompact' ? 'compact' : 'icon'"
            :base-class="layout === 'rowCompact' ? 'size-4' : ''" :locked="lock" @click="emit('lockPalette')"
            :color="color" class="relative" />
        <CopyHex v-if="layout !== 'stripIcon' && layout !== 'stripCompact'" :ink="ink" :color="color"
            :size="layout === 'strip' ? 'small' : 'large'" :icon="layout !== 'strip'" @click="emit('copyPalette')"
            :copied="copied" class="relative" />
    </div>
</template>

<style scoped>
.bg-wipe-enter-active,
.bg-wipe-leave-active {
    transition: clip-path 380ms cubic-bezier(0.4, 0, 0.2, 1) calc(var(--swatch-delay, 0) * 60ms);

    @media (prefers-reduced-motion: reduce) {
        transition: opacity 380ms cubic-bezier(0.4, 0, 0.2, 1) calc(var(--swatch-delay, 0) * 60ms);
    }
}

.bg-wipe-enter-from {
    clip-path: inset(0 0 100% 0);

    @media (prefers-reduced-motion: reduce) {
        opacity: 0;
    }
}

.bg-wipe-enter-to,
.bg-wipe-leave-from {
    clip-path: inset(0 0 0 0);

    @media (prefers-reduced-motion: reduce) {
        opacity: 1;
    }
}
</style>