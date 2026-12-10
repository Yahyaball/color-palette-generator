<script setup lang="ts">
import LogoFellside from '../../assets/images/logo-fellside.svg'
import IllustrationHero from '../../assets/images/illustration-hero.svg'
import IllustrationBrackenfoldEdge from '../../assets/images/illustration-brackenfold-edge.svg'
import IllustrationMirefootWater from '../../assets/images/illustration-mirefoot-water.svg'
import IllustrationHazelClough from '../../assets/images/illustration-hazel-clough.svg'

defineProps<{ dark: boolean }>()
</script>

<template>
    <div
        class="bg-(--swatch-1) text-(--ink-page) **:transition-[color,background-color,box-shadow] duration-380 **:duration-380 ease-in-out">
        <div>
            <div
                class="flex items-center justify-between px-2.5 py-2 md:px-2.5 md:py-4 xl:px-6 xl:py-1.5 landscape:max-lg:px-2.5 landscape:max-lg:py-1">
                <span class="gap-1 flex items-center preset-6 font-bold tracking-[-2%]">
                    <LogoFellside aria-hidden="true" class="**:transition-colors ease-in-out" />
                    Fellside
                </span>
                <div class="flex items-center gap-4">
                    <ul class="hidden preset-8 font-bold gap-3 md:flex landscape:max-lg:hidden">
                        <li>Routes</li>
                        <li>Maps</li>
                        <li>Journal</li>
                    </ul>
                    <button type="button"
                        class="py-1 px-2 rounded-full ring-(--ink-page) ring-2 ring-inset preset-8 font-bold">Get
                        the
                        app</button>
                </div>
            </div>
            <div
                class="flex flex-col gap-3 pt-2 pb-5 px-2.5 w-full md:flex-row-reverse md:gap-4 md:pt-10 md:px-4 md:items-center xl:gap-8 xl:pt-5 xl:pb-6 xl:px-6 landscape:max-lg:flex-col-reverse landscape:max-lg:gap-3 landscape:max-lg:pt-1 landscape:max-lg:px-2.5">
                <IllustrationHero aria-hidden="true"
                    :class="`w-full rounded-2xl md:flex-1 h-auto xl:flex-2/3 xl:h-36 outline-2 -outline-offset-2 **:transition-colors ${dark ? 'outline-(--ink-page)/35' : 'outline-transparent'}`" />
                <div class="gap-2.5 flex flex-col md:flex-1 xl:flex-1/3">
                    <h2 class="preset-1">Find a walk worth the whole weekend</h2>
                    <p class="preset-7 xl:preset-6">Fellside plans routes that fit your legs, the weather and the time
                        you've got, with
                        a café or a pub
                        along the way.</p>
                    <div class="flex gap-1.5 preset-7 font-bold xl:preset-6">
                        <button type="button"
                            class="bg-(--swatch-3) h-6 px-2.5 rounded-full text-(--ink-buttons) xl:px-3">Plan
                            a
                            walk</button>
                        <button type="button"
                            class="h-6 px-2.5 rounded-full ring-2 ring-inset ring-(--ink-page) xl:px-3">See the
                            routes</button>
                    </div>
                </div>
            </div>
            <div
                class="flex flex-col pb-5 px-2.5 gap-3 md:gap-4 md:pt-5 md:pb-8 md:px-4 xl:gap-2 xl:pt-0 xl:p-6 landscape:max-lg:pt-0 landscape:max-lg:px-2.5 landscape:max-lg:gap-3">
                <div class="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                    <h3 class="preset-2">Walks near you this weekend</h3>
                    <p class="preset-7 font-bold underline">See all 240 walks</p>
                </div>
                <div class="flex flex-col gap-1.5 md:flex-row md:gap-2 landscape:max-lg:flex-col">
                    <div class="gap-1.5 flex flex-col p-1 bg-(--swatch-2) rounded-[1.25rem] text-(--ink-cards)">
                        <IllustrationBrackenfoldEdge aria-hidden="true"
                            class="w-full h-auto rounded-xl **:transition-colors ease-in-out" />
                        <div class="flex flex-col gap-1 px-1.5 pb-1.5 md:justify-between flex-1">
                            <div class="flex flex-col gap-1">
                                <h4 class="preset-6 font-bold">Brackenfold Edge</h4>
                                <p class="preset-8">11.2 km · 4 hours · circular</p>
                            </div>
                            <p class="px-1.5 py-0.5 rounded-full bg-(--swatch-1) w-fit preset-9 text-(--ink-page)">Hilly
                            </p>
                        </div>
                    </div>
                    <div class="gap-1.5 flex flex-col p-1 bg-(--swatch-2) rounded-[1.25rem] text-(--ink-cards)">
                        <IllustrationMirefootWater aria-hidden="true"
                            class="w-full h-auto rounded-xl **:transition-colors ease-in-out" />
                        <div class="flex flex-col gap-1 px-1.5 pb-1.5 md:justify-between flex-1">
                            <div class="flex flex-col gap-1">
                                <h4 class="preset-6 font-bold">Mirefoot Water</h4>
                                <p class="preset-8">6.5 km · 2 hours · circular</p>
                            </div>
                            <p class="px-1.5 py-0.5 rounded-full bg-(--swatch-1) w-fit preset-9 text-(--ink-page)">Easy
                            </p>
                        </div>
                    </div>
                    <div class="gap-1.5 flex flex-col p-1 bg-(--swatch-2) rounded-[1.25rem] text-(--ink-cards)">
                        <IllustrationHazelClough aria-hidden="true"
                            class="w-full h-auto rounded-xl **:transition-colors ease-in-out" />
                        <div
                            class="flex flex-col gap-1 px-1.5 pb-1.5 md:justify-between flex-1 **:transition-colors ease-in-out">
                            <div class="flex flex-col gap-1">
                                <h4 class="preset-6 font-bold">Hazel Clough</h4>
                                <p class="preset-8">8.4 km · 3 hours · there and back</p>
                            </div>
                            <p class="px-1.5 py-0.5 rounded-full bg-(--swatch-1) w-fit preset-9 text-(--ink-page)">Shady
                                in
                                summer</p>
                        </div>
                    </div>
                </div>
            </div>
            <div
                class="bg-(--swatch-4) text-(--ink-footer) flex-col gap-5 flex px-2.5 pt-5 pb-3 md:pt-6 md:pb-3 md:px-4 xl:px-6 landscape:max-lg:pt-5 landscape:max-lg:px-2.5">
                <div class="flex flex-col gap-3 md:flex-row md:justify-between landscape:max-lg:flex-col">
                    <h3 class="w-30 preset-2 md:w-35 xl:w-38">Your next walk starts at the front door</h3>
                    <button type="button"
                        class="h-6 px-3 rounded-full bg-(--swatch-1) text-(--ink-page) preset-6 font-bold w-fit">Plan a
                        walk</button>
                </div>
                <div
                    class="border-t-2 border-(--ink-footer)/25 grid grid-cols-2 pt-4 gap-x-3 gap-y-4 items-start md:grid-cols-4 landscape:max-lg:grid-cols-2">
                    <div class="flex flex-col gap-1.5 col-span-2 md:col-span-1 landscape:max-lg:col-span-2">
                        <span class="gap-1 flex items-center preset-6 font-bold tracking-[-2%]">
                            <LogoFellside aria-hidden="true"
                                class="[--swatch-3-no-toggle:var(--ink-footer)] [--swatch-5:var(--ink-footer)] **:transition-colors ease-in-out" />
                            Fellside
                        </span>
                        <p class="preset-8 w-25 landscape:max-lg:w-25 md:w-auto xl:w-25">Walks planned around your legs,
                            the
                            weather and the pub.
                        </p>
                    </div>
                    <ul class="flex flex-col gap-1 preset-8">
                        <li class="font-bold">Walks</li>
                        <li>Near you</li>
                        <li>Circular</li>
                        <li>Family days out</li>
                    </ul>
                    <ul class="flex flex-col gap-1 preset-8">
                        <li class="font-bold">Company</li>
                        <li>About us</li>
                        <li>Journal</li>
                        <li>Careers</li>
                    </ul>
                    <ul class="flex flex-col gap-1 preset-8">
                        <li class="font-bold">Help</li>
                        <li>Walking safely</li>
                        <li>Contact</li>
                        <li>Get the app</li>
                    </ul>
                </div>
                <small class="preset-9">© 2026 Fellside · Privacy · Terms</small>
            </div>
        </div>
    </div>
</template>