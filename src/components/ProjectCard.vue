<script setup>
defineProps({
    project: {
        type: Object,
        required: true
    }
})
</script>

<template>
    <article class="card">
        <div class="card__header">
            <h3>{{ project.title }}</h3>
            <span class="card__year">{{ project.year }}</span>
        </div>
        <p class="card__summary"> {{ project.summary }}</p>
        <div class="card__tags">
            <span v-for="tag in project.tags" :key="tag" class="tag">
                {{ tag }}
            </span>
        </div>

        <div class="card__footer">
            <router-link :to="{ name: 'project-detail', params: { id: project.id } }" class="btn btn--primary">
                View project →
            </router-link>
        </div>
    </article>
</template>

<style scoped>
.card {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  transition: var(--transition);
  box-shadow: var(--shadow-sm);
  position: relative;
  overflow: hidden;
}

.card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--accent-gradient);
  opacity: 0;
  transition: var(--transition);
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-hover);
  border-color: var(--accent-color);
}

.card:hover::before {
  opacity: 1;
}

.card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
}

.card__header h3 {
  font-size: 1.5rem;
  margin: 0;
  font-weight: 700;
  color: var(--text-main);
}

.card__year {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--accent-color);
  background: var(--accent-bg);
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  border: 1px solid rgba(139, 92, 246, 0.2);
}

.card__summary {
  color: var(--text-muted);
  flex-grow: 1;
  font-size: 1.1rem;
  line-height: 1.6;
}

.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.card__footer {
  margin-top: auto;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-color);
  display: flex;
}
</style>