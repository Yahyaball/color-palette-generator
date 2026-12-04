<script setup lang="ts">
import LogoFellside from '../../assets/images/logo-fellside.svg'
import IllustrationHero from '../../assets/images/illustration-hero.svg'
import IllustrationBrackenfoldEdge from '../../assets/images/illustration-brackenfold-edge.svg'
import IllustrationMirefootWater from '../../assets/images/illustration-mirefoot-water.svg'
import IllustrationHazelClough from '../../assets/images/illustration-hazel-clough.svg'
</script>

<template>
    <div class="bg-(--swatch-1) text-(--swatch-5)">
        <div class="flex items-center justify-between py-2 px-2.5">
            <span class="gap-1 flex items-center preset-6 font-bold tracking-[-2%]">
                <LogoFellside />
                Fellside
            </span>
            <button type="button"
                class="py-1 px-2 rounded-full ring-(--swatch-5) ring-2 ring-inset preset-8 font-bold">Get
                the
                app</button>
        </div>
        <div class="flex flex-col gap-3 pt-2 pb-5 px-2.5 w-full">
            <IllustrationHero class="w-full h-20 rounded-2xl" />
            <div class="gap-2.5 flex flex-col">
                <h2 class="preset-1">Find a walk worth the whole weekend</h2>
                <p class="preset-7">Fellside plans routes that fit your legs, the weather and the time you've got, with
                    a café or a pub
                    along the way.</p>
                <div class="flex gap-1.5 preset-7 font-bold">
                    <button type="button" class="bg-(--swatch-3) h-6 px-2.5 rounded-full text-(--swatch-1)">Plan a
                        walk</button>
                    <button type="button" class="h-6 px-2.5 rounded-full ring-2 ring-inset ring-(--swatch-5)">See the
                        routes</button>
                </div>
            </div>
        </div>
        <div class="flex flex-col pb-5 px-2.5 gap-3">
            <div class="flex flex-col gap-1">
                <h3 class="preset-2">Walks near you this weekend</h3>
                <p class="preset-7 font-bold underline">See all 240 walks</p>
            </div>
            <div class="flex flex-col gap-1.5">
                <div class="gap-1.5 flex flex-col p-1 bg-(--swatch-2) rounded-[1.25rem]">
                    <IllustrationBrackenfoldEdge class="w-full h-[9.21875rem] rounded-xl" />
                    <div class="flex flex-col gap-1 px-1.5 pb-1.5">
                        <h4 class="preset-6 font-bold">Brackenfold Edge</h4>
                        <p class="preset-8">11.2 km · 4 hours · circular</p>
                        <p class="px-1.5 py-0.5 rounded-full bg-(--swatch-1) w-fit preset-9">Hilly</p>
                    </div>
                </div>
                <div class="gap-1.5 flex flex-col p-1 bg-(--swatch-2) rounded-[1.25rem]">
                    <IllustrationMirefootWater class="w-full h-[9.21875rem] rounded-xl" />
                    <div class="flex flex-col gap-1 px-1.5 pb-1.5">
                        <h4 class="preset-6 font-bold">Mirefoot Water</h4>
                        <p class="preset-8">6.5 km · 2 hours · circular</p>
                        <p class="px-1.5 py-0.5 rounded-full bg-(--swatch-1) w-fit preset-9">Easy</p>
                    </div>
                </div>
                <div class="gap-1.5 flex flex-col p-1 bg-(--swatch-2) rounded-[1.25rem]">
                    <IllustrationHazelClough class="w-full h-[9.21875rem] rounded-xl" />
                    <div class="flex flex-col gap-1 px-1.5 pb-1.5">
                        <h4 class="preset-6 font-bold">Hazel Clough</h4>
                        <p class="preset-8">8.4 km · 3 hours · there and back</p>
                        <p class="px-1.5 py-0.5 rounded-full bg-(--swatch-1) w-fit preset-9">Shady in summer</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="bg-(--swatch-4) text-(--swatch-1) flex-col gap-5 flex px-2.5 pt-5 pb-3">
            <div class="flex flex-col gap-3">
                <h3 class="w-30 preset-2">Your next walk starts at the front door</h3>
                <button type="button"
                    class="h-6 px-3 rounded-full bg-(--swatch-1) text-(--swatch-5) preset-6 font-bold w-fit">Plan a
                    walk</button>
            </div>
            <div class="border-t-2 border-(--swatch-2)/25 grid grid-cols-2 pt-4 gap-x-3 gap-y-4 items-start">
                <div class="flex flex-col gap-1.5 col-span-2">
                    <span class="gap-1 flex items-center preset-6 font-bold tracking-[-2%]">
                        <LogoFellside class="[--swatch-3:var(--swatch-1)] [--swatch-5:var(--swatch-1)]" />
                        Fellside
                    </span>
                    <p class="preset-8 w-25">Walks planned around your legs, the weather and the pub.</p>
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
</template>