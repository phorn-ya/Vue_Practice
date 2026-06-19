<script setup>

import SkillsBar from '@/components/SkillsBar.vue';


const skills = [
    { label: 'Vue 3 / Compositon API', level: 92 },
    { label: 'JavaScript', level: 85 },
    { label: 'CSS & Tailwind', level: 80 }
]

</script>

<template>
    <section>
        <h1>About me</h1>
        <p class="about__intro">
            I got into web development
            through side projects — Vue clicked for me immediately because its
            Composition API maps naturally to how I think about problems.
        </p>
        <div class="about__body">
            <div class="about__text">
                <h2>Background</h2>
                <p>Before writing code professionally, I studied design for two years and
                    worked in product support.</p>
            </div>
            <div class="about__skills">
                <h2>Skills </h2>
                <div class="skills-list">
                    <SkillsBar v-for="skill in skills" 
                    :key="skill.label"
                    :label="skill.label"
                    :level="skill.level">
                    </SkillsBar>
                </div>
            </div>
        </div>
    </section>

</template>
