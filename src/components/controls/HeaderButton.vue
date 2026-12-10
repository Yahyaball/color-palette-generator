<script setup lang="ts">
import BaseTooltip from '../menus/BaseTooltip.vue';

const props = defineProps<{
    modelValue?: boolean
    showText?: boolean
    label?: string
    shortcut?: string
    rightTooltip?: boolean
}>()
const emit = defineEmits(['update:modelValue'])

function handleToggle() {
    emit('update:modelValue', !props.modelValue)
}
</script>

<template>
    <button type="button"
        class="relative h-5 min-w-5 flex items-center justify-center rounded-full not-disabled:hover:bg-surface-alt not-disabled:cursor-pointer group disabled:opacity-40 group outline-0 transition-[background-color,box-shadow] duration-220 gap-1 preset-8 font-bold text-text ring-inset ring-2"
        :class="{ 'bg-surface-alt ring-text-muted': modelValue, 'p-1.5': showText, 'ring-transparent': !modelValue }"
        @click="handleToggle">
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 size-[calc(100%+0.625rem)] ring-inset ring-3 rounded-full ring-transparent group-focus-visible:ring-focus" />
        <slot name="icon"></slot>
        <slot v-if="showText"></slot>
        <BaseTooltip aria-hidden="true" v-if="label || shortcut"
            :class="`absolute hidden md:block landscape:max-lg:hidden group-disabled:invisible opacity-0 z-50 delay-120 group-hover:opacity-100 group-focus-visible:group-enabled:opacity-100 transition-opacity duration-220 ease-in-out ${rightTooltip ? 'left-[calc(100%+0.5rem)]' : 'top-[calc(100%+0.5rem)]'}`"
            :label="label" :shortcut="shortcut" />
    </button>
</template>