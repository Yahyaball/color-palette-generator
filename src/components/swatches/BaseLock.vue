<script setup lang="ts">
import LockOpen from '../../assets/images/icon-lock-open.svg'
import LockClosed from '../../assets/images/icon-lock-closed.svg'
import { computed, ref } from 'vue';
import { tv, type VariantProps } from 'tailwind-variants';

const isHovered = ref(false)
const lockStyles = tv({
    slots: {
        base: 'lock-button relative cursor-pointer preset-6 font-bold h-5 flex items-center justify-center group outline-0 focus-visible:ring-transparent',
        focusRingOuter: 'absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 ring-inset ring-transparent size-[calc(100%+0.875rem)] group-focus-visible:ring-on-swatch-dark ring-7',
        focusRing: 'absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 ring-inset ring-transparent size-[calc(100%+0.625rem)] group-focus-visible:ring-on-swatch-light ring-3',
        lock: 'flex items-center justify-center rounded-full',
        lockIcon: 'size-2.5'
    },
    variants: {
        ink: {
            dark: {
                base: 'text-on-swatch-dark hover:bg-on-swatch-dark-hover'
            },
            light: {
                base: 'text-on-swatch-light hover:bg-on-swatch-light-hover'
            }
        },
        size: {
            labelled: {
                base: 'gap-1 px-2 min-w-15.25 ring-inset ring-2 ring-on-swatch-dark rounded-full',
                focusRingOuter: 'rounded-full',
                focusRing: 'rounded-full'
            },
            icon: {
                base: 'size-5 ring-inset ring-2 ring-on-swatch-dark rounded-full',
                focusRingOuter: 'rounded-full',
                focusRing: 'rounded-full'
            },
            compact: {
                base: 'size-full rounded-xl',
                focusRingOuter: 'rounded-[1.1875rem]',
                focusRing: 'rounded-[1.0625rem]',
                lock: 'size-2.5',
                lockIcon: 'size-2'
            },
            compactShell: {
                base: 'w-8 h-7 rounded-xl',
                focusRingOuter: 'rounded-[1.1875rem]',
                focusRing: 'rounded-[1.0625rem]',
                lock: 'size-2.5 *:size-2'
            },
        },
        locked: {
            true: {
                base: ''
            },
            false: {
                base: ''
            }
        }
    },
    compoundSlots: [
        {
            size: ['labelled', 'icon'],
            locked: true,
            slots: ['base'],
            class: 'text-on-swatch-light bg-on-swatch-dark hover:bg-on-swatch-dark ring-transparent',
        },
        {
            size: ['compact', 'compactShell'],
            locked: true,
            slots: ['base'],
            class: 'hover:bg-transparent',
        },
        {
            size: ['compact', 'compactShell'],
            locked: true,
            slots: ['lock'],
            class: 'text-on-swatch-light bg-on-swatch-dark',
        },
        {
            size: ['labelled', 'icon'],
            locked: false,
            ink: 'light',
            slots: ['base'],
            class: 'ring-on-swatch-light'
        },
        {
            size: ['labelled', 'icon'],
            locked: true,
            ink: 'light',
            slots: ['base'],
            class: 'bg-on-swatch-light text-on-swatch-dark hover:bg-on-swatch-light'
        },
        {
            size: ['compact', 'compactShell'],
            locked: true,
            ink: 'light',
            slots: ['lock'],
            class: 'text-on-swatch-dark bg-on-swatch-light',
        },
    ]
})

type LockVariants = VariantProps<typeof lockStyles>

const props = withDefaults(
    defineProps<{
        ink?: LockVariants['ink']
        size?: LockVariants['size']
        locked?: boolean
        baseClass?: string
        color?: string
    }>(),
    {
        ink: 'dark',
        size: 'labelled',
        locked: false
    }
)

const styles = computed(() => lockStyles({ ink: props.ink, size: props.size, locked: props.locked }))
</script>

<template>
    <button type="button" :class="styles.base({ class: baseClass })" @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
        :aria-label="locked ? `hashtag ${color?.split('').join(' ')} locked, double tap to unlock` : `hashtag ${color?.split('').join(' ')} unlocked, double tap to lock`">
        <div :class="styles.focusRingOuter()" />
        <div :class="styles.focusRing()" />
        <div :class="styles.lock()">
            <LockClosed aria-hidden="true" v-if="locked ? !isHovered : isHovered" :class="styles.lockIcon()" />
            <LockOpen aria-hidden="true" v-else :class="styles.lockIcon()" />
        </div>
        <span v-if="size === 'labelled'">
            {{ locked ? 'Locked' : 'Lock' }}
        </span>
    </button>
</template>