<script setup lang="ts">
defineProps<{
    label?: string
    shortcut?: string
}>()
</script>

<template>
    <span role="tooltip"
        class="pointer-events-none flex gap-1 py-0.5 px-1.5 rounded-full bg-on-swatch-dark outline-2 outline-on-swatch-light shadow-md preset-9 text-on-swatch-light text-nowrap">
        {{ label }}
        <span class="opacity-80" v-if="shortcut">{{ shortcut }}</span>
    </span>
</template>