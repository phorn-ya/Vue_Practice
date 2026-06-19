<script setup>
import { useProjectsStore } from '@/stores/projects'

const store = useProjectsStore()
</script>

<template>
    <section class="page container">
        <div class="home__hero">
            <p class="home__eyebrow">Frontend developer</p>
            <h1>Hi, I'm&nbsp;YA.</h1>
            <p class="home__tagline">
                I build fast, accessible web applications with Vue&nbsp;3. Currently
                open to full-time and contract roles.
            </p>

            <div class="home__actions">
                <RouterLink :to="{ name: 'projects' }" class="btn btn--primary">
                    See my {{ store.total }} projects →
                </RouterLink>
                <RouterLink :to="{ name: 'about' }" class="btn">
                    About me
                </RouterLink>
            </div>
        </div>

        <div class="home__meta">
            <div class="meta-item">
                <span class="meta-item__number">{{ store.total }}+</span>
                <span class="meta-item__label">Projects shipped</span>
            </div>
            <div class="meta-item">
                <span class="meta-item__number">2+</span>
                <span class="meta-item__label">Years with Vue</span>
            </div>
            <div class="meta-item">
                <span class="meta-item__number">100%</span>
                <span class="meta-item__label">Passion for clean code</span>
            </div>
        </div>
    </section>
</template>
