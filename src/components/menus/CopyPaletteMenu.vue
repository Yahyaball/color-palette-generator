<script setup lang="ts">
import { tv, type VariantProps } from 'tailwind-variants';
import CopyOption from './CopyOption.vue';
import { computed } from 'vue';

const copyStyles = tv({
    base: 'p-1 rounded-[1.25rem] bg-surface ring-1 ring-inset ring-divider shadow-lg',
    variants: {
        layout: {
            menu: 'w-34',
            sheet: 'w-34 h-[18.45rem]',
            landscape: 'w-[28.6875rem] h-[18.4375rem]'
        }
    }
})

type CopyVariants = VariantProps<typeof copyStyles>

const props = withDefaults(
    defineProps<{
        layout?: CopyVariants['layout']
        cssVariables?: string
        hexCodes?: string
        variablesCopied?: boolean
        hexCopied?: boolean
        urlCopied?: boolean
    }>(),
    { layout: 'menu' }
)

const styles = computed(() => copyStyles({ layout: props.layout }))

const emit = defineEmits(['copyVariables', 'copyHex', 'copyUrl'])
</script>

<template>
    <dialog popover :class="styles">
        <div class="size-full flex flex-col justify-center-safe">
            <span class="pt-1 pb-0.5 px-1.5 text-text-muted preset-9">
                Copy all five colours as
            </span>
            <ul role="menu">
                <li role="none">
                    <CopyOption format="CSS variables" :preview="cssVariables?.split('\n').slice(0, 1).join()"
                        :class="`${layout === 'menu' ? 'p-1.5 max-h-10' : 'px-1.5 py-1 h-10'}`"
                        @click="emit('copyVariables')" :copied="variablesCopied" />
                </li>
                <li role="none">
                    <CopyOption format="Hex codes" :preview="hexCodes"
                        :class="`${layout === 'menu' ? 'p-1.5 max-h-10' : 'px-1.5 py-1 h-10'}`" @click="emit('copyHex')"
                        :copied="hexCopied" />
                </li>
                <li role="none">
                    <CopyOption format="A link to this palette" preview="Opens these exact colours"
                        :class="`${layout === 'menu' ? 'p-1.5 max-h-10' : 'px-1.5 py-1 h-10'}`" @click="emit('copyUrl')"
                        :copied="urlCopied" />
                </li>
            </ul>
        </div>
    </dialog>
</template>