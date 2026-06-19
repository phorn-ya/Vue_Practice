import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface Skill {
  label: string
  level: number
}

interface Project {
  id: number
  title: string
  summary: string
  description: string
  tags: string[]
  role: string
  duration: string
  year: number
  github: string
  live: string
  skills: Skill[]
}

// In a real app this data would come from an API call
const projectData: Project[] = [
  {
    id: 1,
    title: 'Weather Dashboard',
    summary: 'Real-time weather app with 5-day forecasts and location search.',
    description:
      'Built with the OpenWeather API, this app lets users search any city and see current conditions alongside a 5-day hourly forecast. Charts are rendered with Chart.js and all state is managed through a Pinia store.',
    tags: ['Vue 3', 'Chart.js', 'Pinia', 'REST API'],
    role: 'Solo developer',
    duration: '3 weeks',
    year: 2024,
    github: 'https://github.com',
    live: 'https://example.com',
    skills: [
      { label: 'Vue 3 Composition API', level: 95 },
      { label: 'Chart.js integration', level: 80 },
      { label: 'REST API / async', level: 90 },
    ],
  },
  {
    id: 2,
    title: 'Task Management App',
    summary: 'Kanban board with drag-and-drop, labels, and local persistence.',
    description:
      'A fully featured kanban board where tasks can be dragged between columns. Uses VueDraggable under the hood and persists all board state to localStorage via a Pinia plugin. Keyboard accessible throughout.',
    tags: ['Vue 3', 'Pinia', 'VueDraggable', 'a11y'],
    role: 'Frontend lead',
    duration: '5 weeks',
    year: 2024,
    github: 'https://github.com',
    live: 'https://example.com',
    skills: [
      { label: 'Pinia state management', level: 88 },
      { label: 'Drag-and-drop UX', level: 72 },
      { label: 'Accessibility (WCAG 2.1)', level: 85 },
    ],
  },
  {
    id: 3,
    title: 'Recipe Finder',
    summary: 'Search and save recipes using the Spoonacular API.',
    description:
      'Type any ingredient or dish name and instantly get matching recipes from the Spoonacular API. Recipes can be bookmarked and the bookmarks list persists in localStorage. Vue Router powers detail pages.',
    tags: ['Vue 3', 'Vue Router', 'API', 'Composition API'],
    role: 'Solo developer',
    duration: '2 weeks',
    year: 2023,
    github: 'https://github.com',
    live: 'https://example.com',
    skills: [
      { label: 'Vue Router (dynamic routes)', level: 92 },
      { label: 'Composition API / composables', level: 88 },
      { label: 'API integration', level: 78 },
    ],
  },
]

export const useProjectsStore = defineStore('projects', () => {
  const projects = ref<Project[]>(projectData)

  const total = computed<number>(() => projects.value.length)

  function getById(id: number | string): Project | null {
    return projects.value.find((p) => p.id === Number(id)) ?? null
  }

  return { projects, total, getById }
})