<script setup lang="ts">
const props = defineProps<{
    modelValue?: boolean
    disabled?: boolean
}>()
const emit = defineEmits(['update:modelValue'])

function handleToggle() {
    emit('update:modelValue', !props.modelValue)
}
</script>

<template>
    <button type="button"
        class="size-5 flex items-center justify-center rounded-full not-disabled:hover:bg-surface-alt not-disabled:cursor-pointer group disabled:*:opacity-40 group outline-0 transition-[background-color] duration-220"
        :class="{ 'bg-surface-alt ring-inset ring-2 ring-text-muted': modelValue }" @click="handleToggle"
        :disabled="disabled">
        <div
            class="absolute pointer-events-none size-6.25 ring-inset ring-3 rounded-full ring-transparent group-focus-visible:ring-focus" />
        <slot></slot>
    </button>
</template>