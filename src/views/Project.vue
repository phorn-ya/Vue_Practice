<script setup>
import { computed } from 'vue';
import { useProjectsStore } from '@/stores/projects'
import { useRouter } from 'vue-router';
import SkillBar from '@/components/SkillsBar.vue';

const props = defineProps({
    id: { type: String, required: true },
})

const store = useProjectsStore()
const router = useRouter()
const project = computed(() => store.getById(props.id))

if (!project.value) {
    router.replace({ name: 'not-found' })
}
</script>

<template>
    <section v-if="project" class="page container">
        <router-link :to="{ name: 'projects' }" class="detail__back">
            <span class="icon">←</span> All projects
        </router-link>

        <header class="detail__header">
            <div class="header-content">
                <h1 class="gradient-text">{{ project.title }}</h1>
                <div class="detail__tag">
                    <span v-for="tag in project.tags" :key="tag" class="tag">
                        {{ tag }}
                    </span>
                </div>
            </div>
            <div class="detail__links">
                <a :href="project.github" target="_blank" rel="noopener" class="btn">
                    GitHub ↗
                </a>
                <a :href="project.live" target="_blank" rel="noopener" class="btn btn--primary">
                    Live demo ↗
                </a>
            </div>
        </header>

        <div class="detail__body">
            <div class="detail__main">
                <h2>Overview</h2>
                <p class="description">{{ project.description }}</p>

                <div class="detail__meta">
                    <div class="meta-row">
                        <span class="meta-row__key">Role</span>
                        <span class="meta-row__value">{{ project.role }}</span>
                    </div>
                    <div class="meta-row">
                        <span class="meta-row__key">Duration</span>
                        <span class="meta-row__value">{{ project.duration }}</span>
                    </div>
                    <div class="meta-row">
                        <span class="meta-row__key">Year</span>
                        <span class="meta-row__value">{{ project.year }}</span>
                    </div>
                </div>
            </div>

            <div class="detail__sidebar">
                <h2>Tech breakdown</h2>
                <div class="detail__skills">
                    <SkillBar v-for="skill in project.skills" :key="skill.label" :label="skill.label"
                        :level="skill.level" />
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.detail__back {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
  font-weight: 500;
  color: var(--text-muted);
}

.detail__back:hover {
  color: var(--accent-color);
  transform: translateX(-4px);
}

.detail__header {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-bottom: 4rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid var(--border-color);
}

@media (min-width: 768px) {
  .detail__header {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-end;
  }
}

.header-content h1 {
  font-size: 3rem;
  margin-bottom: 1.5rem;
}

.detail__tag {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.detail__links {
  display: flex;
  gap: 1rem;
}

.detail__body {
  display: grid;
  grid-template-columns: 1fr;
  gap: 4rem;
}

@media (min-width: 992px) {
  .detail__body {
    grid-template-columns: 2fr 1fr;
  }
}

.detail__main h2,
.detail__sidebar h2 {
  font-size: 1.75rem;
  margin-bottom: 1.5rem;
}

.description {
  font-size: 1.15rem;
  color: var(--text-muted);
  line-height: 1.8;
  margin-bottom: 3rem;
}

.detail__meta {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background: var(--bg-card);
  padding: 2rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
}

.meta-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 1rem;
  border-bottom: 1px dashed var(--border-color);
}

.meta-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.meta-row__key {
  color: var(--text-muted);
  font-weight: 500;
}

.meta-row__value {
  font-weight: 600;
}

.detail__skills {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background: var(--bg-card);
  padding: 2rem;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
}
</style>