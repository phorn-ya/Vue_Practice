<script setup>
import { useRoute } from 'vue-router'

// Show the user what URL they tried to reach
const route = useRoute()
</script>

<template>
    <section class="page container not-found">
        <p class="not-found__code">404</p>
        <h1>Page not found</h1>
        <p class="not-found__detail">
            No route matches
            <code>{{ route.fullPath }}</code>
        </p>
        <RouterLink :to="{ name: 'home' }" class="btn btn--primary">
            Go home
        </RouterLink>
    </section>
</template>

