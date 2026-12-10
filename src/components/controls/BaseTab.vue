<script setup lang="ts">
const props = defineProps<{
    modelValue?: boolean
}>()

const emit = defineEmits(['update:modelValue'])

function handleToggle() {
    emit('update:modelValue', !props.modelValue)
}
</script>

<template>
    <button type="button"
        class="relative not-disabled:cursor-pointer h-5 w-fit flex items-center px-1.5 md:px-2 text-text preset-8 font-bold gap-1 rounded-full ring-2 ring-inset group outline-0 justify-center transition-[background-color,box-shadow] duration-220 ease-in-out"
        :class="modelValue ? 'bg-surface-alt ring-text-muted' : 'ring-transparent hover:ring-divider'"
        :aria-pressed="modelValue" @click="handleToggle">
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 rounded-full ring-3 ring-inset ring-transparent group-focus-visible:ring-focus w-[calc(100%+0.625rem)] h-6.25" />
        <slot name="icon"></slot>
        <slot></slot>
    </button>
</template>