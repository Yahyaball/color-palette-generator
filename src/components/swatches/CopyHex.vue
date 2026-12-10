<script setup lang="ts">
import { tv, type VariantProps } from 'tailwind-variants';
import Copy from '../../assets/images/icon-copy.svg'
import Check from '../../assets/images/icon-check.svg'
import { computed, Transition } from 'vue';

const copyHexStyles = tv({
    slots: {
        base: 'relative h-5 flex items-center gap-0.5 px-1 cursor-pointer group rounded-full outline-0',
        text: 'px-0.5 uppercase',
        button: 'rounded-full',
        underline: 'opacity-0 absolute left-0 h-0.25 w-full group-hover:opacity-100',
        focusRingOuter: 'absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 ring-inset ring-transparent size-[calc(100%+0.875rem)] group-focus-visible:ring-on-swatch-dark ring-7 rounded-full',
        focusRing: 'absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 ring-inset ring-transparent size-[calc(100%+0.625rem)] group-focus-visible:ring-on-swatch-light ring-3 rounded-full',
    },
    variants: {
        size: {
            large: {
                text: 'preset-4',
                button: 'p-1',
                underline: 'bottom-0.5'
            },
            small: {
                text: 'preset-5',
                button: 'p-0.5',
                underline: 'bottom-0.25'
            },
        },
        ink: {
            dark: {
                base: 'text-on-swatch-dark',
                button: 'group-hover:bg-on-swatch-dark-hover',
                underline: 'bg-on-swatch-dark',
            },
            light: {
                base: 'text-on-swatch-light',
                button: 'group-hover:bg-on-swatch-light-hover',
                underline: 'bg-on-swatch-light',
            }
        }
    }
})

type CopyHexVariants = VariantProps<typeof copyHexStyles>

const props = withDefaults(
    defineProps<{
        ink?: CopyHexVariants['ink']
        size?: CopyHexVariants['size']
        copied?: boolean
        color?: string
        icon?: boolean
    }>(),
    {
        ink: 'dark',
        size: 'large',
        icon: true
    }
)

const styles = computed(() => copyHexStyles({ ink: props.ink, size: props.size }))
</script>

<template>
    <button type="button" :class="styles.base()"
        :aria-label="`hashtag ${color?.split('').join(' ')}, double tap to copy`">
        <div :class="styles.focusRingOuter()" />
        <div :class="styles.focusRing()" />
        <span :class="styles.text()">
            <Transition name="hex">
                <span :key="color" class="relative">
                    #{{ color }}
                    <div :class="styles.underline()" />
                </span>
            </Transition>
        </span>
        <div v-if="icon" :class="styles.button()">
            <Check aria-hidden="true" v-if="copied" />
            <Copy aria-hidden="true" v-else />
        </div>
    </button>
</template>

<style scoped>
.hex-enter-active,
.hex-leave-active {
    transition: opacity 0s calc((var(--swatch-delay, 0) + 1) * 90ms);
}

.hex-enter-from,
.hex-leave-20 {
    opacity: 0;
}

.hex-leave-active {
    position: absolute;
}
</style>