<template>
  <div class="shell">
    <router-view />

    <nav
      v-if="showTabBar"
      class="dock"
    >
      <RouterLink
        class="dock__item"
        to="/"
      >
        <span class="dock__icon">01</span>
        <span class="dock__label">训练</span>
      </RouterLink>
      <RouterLink
        class="dock__item"
        to="/profile"
      >
        <span class="dock__icon">02</span>
        <span class="dock__label">我的</span>
      </RouterLink>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const showTabBar = computed(() => route.meta.showTabBar !== false)
</script>

<style scoped lang="scss">
.shell {
  min-height: 100vh;
  padding-bottom: 92px;
  background:
    radial-gradient(circle at top, rgba(255, 122, 0, 0.2), transparent 30%),
    radial-gradient(circle at 80% 20%, rgba(0, 196, 140, 0.14), transparent 24%),
    linear-gradient(180deg, #09111f 0%, #111a2f 52%, #0a1220 100%);
}

.dock {
  position: fixed;
  left: 50%;
  bottom: 18px;
  z-index: 20;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  width: min(92vw, 360px);
  padding: 10px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 26px;
  background: rgba(8, 13, 24, 0.84);
  backdrop-filter: blur(18px);
  transform: translateX(-50%);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.32);
}

.dock__item {
  display: grid;
  gap: 6px;
  justify-items: center;
  padding: 10px 12px;
  border-radius: 18px;
  color: rgba(228, 232, 245, 0.72);
  transition:
    transform 180ms ease,
    color 180ms ease,
    background-color 180ms ease;
}

.dock__icon {
  font-size: 11px;
  letter-spacing: 1.6px;
  opacity: 0.9;
}

.dock__label {
  font-size: 13px;
}

.dock__item.router-link-active {
  color: #fff7ec;
  background: linear-gradient(135deg, rgba(255, 122, 0, 0.26), rgba(0, 196, 140, 0.2));
}
</style>
