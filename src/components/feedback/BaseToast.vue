<script setup lang="ts">
import Check from '../../assets/images/icon-check.svg'
import Alert from '../../assets/images/icon-alert.svg'
import { tv, type VariantProps } from 'tailwind-variants';
import { Teleport, TransitionGroup } from 'vue';
import useToasterStore from '../../stores/useToasterStore';

const toastStyles = tv({
    base: 'bg-on-swatch-dark gap-1 py-1 px-2 text-on-swatch-light flex items-center rounded-[1.25rem] shadow-md outline-2 outline-on-swatch-light preset-8 font-bold',
    variants: {
        width: {
            full: 'w-full',
            hug: 'w-fit',
            wide: 'w-39 justify-center'
        }
    }
})

type ToastVariants = VariantProps<typeof toastStyles>

const props = withDefaults(
    defineProps<{
        width?: ToastVariants['width']
    }>(),
    { width: 'full' }
)
const toastStore = useToasterStore()
</script>

<template>
    <Teleport to="body">
        <TransitionGroup name="toast" tag="ul"
            class="toast-track fixed top-0 items-center z-50 w-full flex flex-col gap-1 pt-2.5 xl:pt-14 pointer-events-none">
            <li v-for="toast in toastStore.toasts"
                :class="toastStyles({ width: props.width === 'full' ? 'full' : toast.size })" :key="toast.text"
                :aria-live="toast.status === 'success' ? 'polite' : 'assertive'" aria-atomic="true">
                <component :is="toast.status === 'success' ? Check : Alert" />
                {{ toast.text }}
            </li>
        </TransitionGroup>
    </Teleport>
</template>

<style scoped>
.toast-track {
    --toast-pad: clamp(0.75rem, -0.443rem + 5.089vw, 2rem);
    padding-inline: var(--toast-pad)
}

@media (orientation: landscape) and (max-width: 63.999rem) {
    .toast-track {
        --toast-pad: 1.5rem
    }
}

.toast-leave-active.w-full {
    width: calc(100% - 2 * var(--toast-pad))
}

.toast-leave-active.w-fit {
    width: min(max-content, calc(100% - 2 * var(--toast-pad)))
}

.toast-enter-active,
.toast-move,
.toast-leave-active {
    transition: opacity 220ms cubic-bezier(0.4, 0, 0.2, 1), transform 220ms cubic-bezier(0.4, 0, 0.2, 1);

    @media (prefers-reduced-motion: reduce) {
        transition: opacity 220ms cubic-bezier(0.4, 0, 0.2, 1);
    }
}

.toast-enter-from,
.toast-leave-to {
    opacity: 0;
    transform: translateY(-0.5rem);

    @media (prefers-reduced-motion: reduce) {
        transform: translateY(0);
    }
}

.toast-leave-active {

    position: absolute
}
</style>