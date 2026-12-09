<script setup lang="ts">
import Check from '../../assets/images/icon-check.svg'
import Alert from '../../assets/images/icon-alert.svg'
import { tv, type VariantProps } from 'tailwind-variants';
import { Teleport } from 'vue';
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
        <ul v-if="toastStore.toasts.length"
            class="fixed top-0 items-center px-[clamp(0.75rem,-0.443rem+5.089vw,2rem)] z-50 w-full flex flex-col gap-1 landscape:max-lg:px-1.5 pt-2.5 xl:pt-14 pointer-events-none">
            <li v-for="toast in toastStore.toasts"
                :class="toastStyles({ width: props.width === 'full' ? 'full' : toast.size })" :key="toast.text"
                :aria-live="toast.status === 'success' ? 'polite' : 'assertive'" aria-atomic="true">
                <component :is="toast.status === 'success' ? Check : Alert" />
                {{ toast.text }}
            </li>
        </ul>
    </Teleport>
</template>