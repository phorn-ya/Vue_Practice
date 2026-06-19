<script setup>
defineProps({
    label: { type: String, required: true },
    level: { type: Number, required: true },
})
</script>

<template>
    <div class="skill">
        <div class="skill__meta">
            <span class="skill__label"> {{ label }}</span>
            <span class="skill__level"> {{ level }}%</span>
        </div>
        <div class="skill__track" role="progressbar" :aria-valuenow="level" aria-valuemin="0" aria-valuemax="100">
            <div class="skill__fill" :style="{ width: level + '%' }" />
        </div>
    </div>
</template>

<style scoped>
.skill {
  margin-bottom: 1.25rem;
}

.skill__meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-weight: 500;
  font-size: 0.95rem;
}

.skill__track {
  height: 8px;
  background-color: var(--border-color);
  border-radius: 9999px;
  overflow: hidden;
  position: relative;
}

.skill__fill {
  height: 100%;
  background: var(--accent-gradient);
  border-radius: 9999px;
  transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

.skill__fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0) 100%);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
</style>