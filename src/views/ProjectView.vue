<script setup>
import ProjectCard from '@/components/ProjectCard.vue'
import { useProjectsStore } from '@/stores/projects'

const store = useProjectsStore()
</script>

<template>
    <section class="page container">
        <div class="projects__header">
            <h1 class="gradient-text">Projects</h1>
            <p>A selection of things I've built. Click any card for the full story.</p>
        </div>

        <ul class="projects__grid" role="list">
            <li v-for="project in store.projects" :key="project.id">
                <ProjectCard :project="project" />
            </li>
        </ul>
    </section>
</template>

<style scoped>
.projects__header {
  text-align: center;
  margin-bottom: 4rem;
  padding-top: 2rem;
}

.projects__header h1 {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.projects__header p {
  font-size: 1.25rem;
  color: var(--text-muted);
  max-width: 600px;
  margin: 0 auto;
}

.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
  padding-bottom: 4rem;
}
</style>
