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
        class="relative h-5 min-w-5 flex items-center justify-center rounded-full not-disabled:hover:bg-surface-alt not-disabled:cursor-pointer group disabled:*:opacity-40 group outline-0 transition-[background-color] duration-220 gap-1 preset-8 font-bold"
        :class="{ 'bg-surface-alt ring-inset ring-2 ring-text-muted': modelValue, 'p-1.5': $slots.default }"
        @click="handleToggle">
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 size-[calc(100%+0.625rem)] ring-inset ring-3 rounded-full ring-transparent group-focus-visible:ring-focus" />
        <slot name="icon"></slot>
        <slot></slot>
    </button>
</template>