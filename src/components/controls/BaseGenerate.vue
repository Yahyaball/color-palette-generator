<script setup lang="ts">
import { tv, type VariantProps } from 'tailwind-variants';
import { computed } from 'vue';
import Generate from '../../assets/images/icon-generate.svg'

const generateStyles = tv({
    base: 'relative cursor-pointer group flex items-center h-6 rounded-full bg-text text-surface gap-1 outline-none ring-4 ring-inset ring-transparent active:ring-background/25 justify-center transition-shadow duration-220 ease-in-out',
    variants: {
        size: {
            medium: 'px-2.5',
            large: 'px-4'
        }
    }
})

type GenerateVariants = VariantProps<typeof generateStyles>

const props = withDefaults(
    defineProps<{
        size?: GenerateVariants['size']
    }>(),
    { size: 'large' }
)

const styles = computed(() => generateStyles({ size: props.size }))
</script>

<template>
    <button type="button" :class="styles">
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 size-[calc(100%+0.5rem)] rounded-full ring-2 ring-inset ring-transparent group-hover:ring-text transition-shadow duration-220 ease-in-out" />
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 size-[calc(100%+0.625rem)] rounded-full ring-3 ring-inset ring-transparent group-focus-visible:ring-focus" />
        <Generate aria-hidden="true" />
        <span class="flex gap-1.5 preset-7 font-bold items-center">
            Generate
            <span v-if="size === 'large'" class="opacity-80 ring-2 ring-inset px-1 rounded-lg">Space</span>
        </span>
    </button>
</template>