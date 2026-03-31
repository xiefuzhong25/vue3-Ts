<template>
  <main class="page">
    <section class="profile-card">
      <div class="profile-card__top">
        <div>
          <p class="profile-card__eyebrow">
            ATHLETE PROFILE
          </p>
          <h1>{{ auth.profile.name }}</h1>
          <p class="profile-card__meta">
            {{ auth.profile.level }} · {{ auth.profile.city }}
          </p>
        </div>
        <div class="profile-card__avatar">
          AX
        </div>
      </div>

      <div class="profile-card__stats">
        <article>
          <strong>{{ auth.profile.streakDays }}</strong>
          <span>连续天数</span>
        </article>
        <article>
          <strong>{{ auth.profile.weeklyMinutes }}</strong>
          <span>本周分钟</span>
        </article>
        <article>
          <strong>{{ auth.profile.calories }}</strong>
          <span>消耗卡路里</span>
        </article>
      </div>
    </section>

    <section class="panel">
      <div class="panel__head">
        <h2>训练偏好</h2>
        <span>ready</span>
      </div>
      <ul class="panel__list">
        <li><span>重点方向</span><strong>燃脂 + 跑步耐力</strong></li>
        <li><span>本周目标</span><strong>320 分钟</strong></li>
        <li><span>常用时段</span><strong>19:30 - 21:00</strong></li>
      </ul>
    </section>

    <section class="panel">
      <div class="panel__head">
        <h2>账户操作</h2>
        <span>secure</span>
      </div>
      <div class="actions">
        <button class="ghost-button">
          编辑资料
        </button>
        <button class="ghost-button">
          训练历史
        </button>
        <button
          class="danger-button"
          @click="handleLogout"
        >
          退出登录
        </button>
      </div>
    </section>
  </main>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const handleLogout = async () => {
  auth.logout()
  await router.replace('/login')
}
</script>

<style scoped lang="scss">
.page {
  display: grid;
  gap: 18px;
  padding: 22px 18px 0;
}

.profile-card,
.panel {
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.04);
}

.profile-card {
  background:
    radial-gradient(circle at top right, rgba(0, 196, 140, 0.16), transparent 28%),
    linear-gradient(150deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
}

.profile-card__top {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: flex-start;
}

.profile-card__eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 2px;
  color: rgba(222, 228, 238, 0.58);
}

.profile-card h1 {
  margin: 12px 0 0;
  font-size: 28px;
  color: #ffffff;
}

.profile-card__meta {
  margin: 8px 0 0;
  font-size: 14px;
  color: rgba(224, 231, 242, 0.68);
}

.profile-card__avatar {
  width: 62px;
  height: 62px;
  display: grid;
  place-items: center;
  border-radius: 20px;
  font-weight: 700;
  color: #09111f;
  background: linear-gradient(135deg, #ff7a00, #ffd166);
}

.profile-card__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-top: 18px;
}

.profile-card__stats article {
  display: grid;
  gap: 6px;
  padding: 14px 12px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.04);
}

.profile-card__stats strong {
  font-size: 22px;
  color: #ffffff;
}

.profile-card__stats span,
.panel__head span,
.panel__list span {
  font-size: 12px;
  color: rgba(214, 220, 231, 0.58);
}

.panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.panel__head h2 {
  margin: 0;
  font-size: 18px;
  color: #f8fafc;
}

.panel__list {
  display: grid;
  gap: 14px;
  padding: 0;
  margin: 0;
  list-style: none;
}

.panel__list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.panel__list strong {
  font-size: 14px;
  color: #ffffff;
}

.actions {
  display: grid;
  gap: 12px;
}

.ghost-button,
.danger-button {
  height: 48px;
  border: none;
  border-radius: 18px;
  font-size: 15px;
}

.ghost-button {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.06);
}

.danger-button {
  color: #fff4ea;
  background: rgba(255, 122, 0, 0.18);
}
</style>
