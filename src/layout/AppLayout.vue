<template>
  <div class="app-shell">
    <router-view />
  </div>
</template>

<style scoped lang="scss">
.app-shell {
  min-height: 100vh;
  background:
    radial-gradient(circle at top, rgba(17, 94, 89, 0.18), transparent 36%),
    linear-gradient(180deg, #f6fbfb 0%, #eef4f5 100%);
}
</style>
