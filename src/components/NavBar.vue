<script setup>
const links = [
    {name:'home', label:'Home'},
    {name:'about', label:'About'},
    {name:'projects', label:'Projects'},
]
</script>

<template>
    <header class="navbar">
        <div class="container navbar__inner">
            <router-link :to="{name: 'home'}" class="navbar__brand gradient-text">Ya Phorn</router-link>
            <nav aria-label="Main navigation">
                <ul class="navbar__links" role="list">
                    <li v-for="link in links" :key="link.name">
                        <router-link :to="{ name: link.name }" class="nav-link">
                            {{ link.label }}
                        </router-link>
                    </li>
                </ul>
            </nav>
        </div>
    </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 5rem;
  background: var(--bg-nav);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-color);
  z-index: 100;
  display: flex;
  align-items: center;
  transition: var(--transition);
}

.navbar__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar__brand {
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.5px;
}

.navbar__links {
  display: flex;
  gap: 2.5rem;
}

.nav-link {
  font-weight: 500;
  color: var(--text-muted);
  position: relative;
  padding: 0.5rem 0;
  font-size: 1.05rem;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--accent-color);
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0%;
  height: 2px;
  background: var(--accent-gradient);
  transition: width 0.3s ease;
  border-radius: 2px;
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  width: 100%;
}
</style>