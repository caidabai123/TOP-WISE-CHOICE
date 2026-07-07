<template>
  <div class="app-shell">
    <Header />
    <main class="main-content">
      <RouterView />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { RouterView } from "vue-router"
import Header from "./components/Header.vue"
import Footer from "./components/Footer.vue"
</script>

<style scoped>
.app-shell {
  min-height: 100vh;
  background: var(--color-bg-primary);
}

.main-content {
  padding-top: 80px;
}

@media (max-width: 768px) {
  .main-content {
    padding-top: 72px;
  }
}

@media (max-width: 480px) {
  .main-content {
    padding-top: 64px;
  }
}
</style>