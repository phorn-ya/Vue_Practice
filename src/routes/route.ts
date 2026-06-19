import Home from "@/views/Home.vue";
import About from "@/views/About.vue";
import Project from "@/views/Project.vue";
import ProjectView from "@/views/ProjectView.vue";
import NotFound from "@/views/NotFound.vue";

export const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: { title: 'Home' },
  },
  {
    path: '/about',
    name: 'about',
    component: About,
    meta: { title: 'About' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: ProjectView,
    meta: { title: 'Projects' },
  },
  {
    path: '/projects/:id',
    name: 'project-detail',
    component: Project,
    meta: { title: 'Project Detail' },
    // Passes route param as a component prop — cleaner than $route.params inside component
    props: true,
  },
  {
    // Catch-all — must always be last
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFound,
    meta: { title: '404 — Not Found' },
  },
]