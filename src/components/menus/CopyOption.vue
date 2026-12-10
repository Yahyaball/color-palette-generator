<script setup lang="ts">
import Check from '../../assets/images/icon-check.svg'

defineProps<{
    format?: string
    preview?: string
    copied?: boolean
}>()
</script>

<template>
    <button
        class="relative flex flex-col text-start w-full justify-center hover:bg-surface-alt cursor-pointer rounded-xl group outline-0 transition-colors duration-220 ease-in-out">
        <div
            class="absolute pointer-events-none top-1/2 left-1/2 -translate-1/2 ring-inset ring-3 ring-transparent size-[calc(100%+0.625rem)] rounded-[1.0625rem] group-focus-visible:ring-focus" />
        <div class="flex items-center justify-between">
            <span class="preset-7 font-bold text-text">{{ format }}</span>
            <Check aria-hidden="true" v-if="copied" class="text-text" />
        </div>
        <span class="preset-8 text-text-muted truncate">{{ preview }}</span>
    </button>
</template>