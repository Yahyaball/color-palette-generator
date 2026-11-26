<script setup lang="ts">
import BaseLock from './BaseLock.vue';
import CopyHex from './CopyHex.vue';

</script>

<template>
    <BaseLock size="compactShell" ink="light" locked />
    <CopyHex size="small" ink="light" copied />
</template>