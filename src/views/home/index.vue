<template>
  <main class="page">
    <section class="hero">
      <div class="hero__copy">
        <p class="hero__eyebrow">
          TODAY'S FOCUS
        </p>
        <h1 class="hero__title">
          {{ auth.profile.name }},
          <br>
          move with intent.
        </h1>
        <p class="hero__desc">
          今晚冲刺 32 分钟燃脂训练，目标把本周运动时长推到 320 分钟。
        </p>
      </div>
      <div class="hero__meter">
        <span class="hero__meter-value">78%</span>
        <span class="hero__meter-label">weekly goal</span>
      </div>
    </section>

    <section class="section">
      <div class="section__head">
        <h2>训练概览</h2>
        <span>Updated 5m ago</span>
      </div>
      <div class="metrics">
        <article class="metric metric--accent">
          <span class="metric__label">活跃分钟</span>
          <strong class="metric__value">286</strong>
          <span class="metric__sub">比上周多 42 分钟</span>
        </article>
        <article class="metric">
          <span class="metric__label">平均心率</span>
          <strong class="metric__value">148</strong>
          <span class="metric__sub">稳定在燃脂区间</span>
        </article>
        <article class="metric">
          <span class="metric__label">连续打卡</span>
          <strong class="metric__value">{{ auth.profile.streakDays }}</strong>
          <span class="metric__sub">保持高强度节奏</span>
        </article>
      </div>
    </section>

    <section class="section plan">
      <div class="section__head">
        <h2>本周计划</h2>
        <span>3 workouts left</span>
      </div>
      <article class="plan__card">
        <div>
          <p class="plan__eyebrow">
            NEXT SESSION
          </p>
          <h3>Evening HIIT Run</h3>
          <p class="plan__desc">
            冲刺跑 + 核心循环，42 分钟，适合下班后直接开始。
          </p>
        </div>
        <button class="plan__button">
          开始训练
        </button>
      </article>
      <ul class="plan__list">
        <li>
          <span>Tue</span>
          <strong>5km 节奏跑</strong>
          <em>done</em>
        </li>
        <li>
          <span>Thu</span>
          <strong>核心稳定训练</strong>
          <em>today</em>
        </li>
        <li>
          <span>Sat</span>
          <strong>长距离耐力骑行</strong>
          <em>queued</em>
        </li>
      </ul>
    </section>
  </main>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
</script>

<style scoped lang="scss">
.page {
  display: grid;
  gap: 18px;
  padding: 22px 18px 0;
}

.hero,
.section,
.plan__card {
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
}

.hero {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 18px;
  align-items: end;
  padding: 24px 20px;
  background:
    radial-gradient(circle at 90% 10%, rgba(255, 122, 0, 0.45), transparent 30%),
    linear-gradient(145deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.02));
  animation: slide-up 460ms ease;
}

.hero__eyebrow,
.plan__eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 2px;
  color: rgba(241, 224, 208, 0.64);
}

.hero__title {
  margin: 14px 0 0;
  font-size: 30px;
  line-height: 1.04;
  color: #fff8ef;
}

.hero__desc {
  max-width: 240px;
  margin: 12px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(230, 235, 244, 0.74);
}

.hero__meter {
  display: grid;
  gap: 4px;
  justify-items: end;
}

.hero__meter-value {
  font-size: 42px;
  font-weight: 700;
  color: #ffd89e;
}

.hero__meter-label {
  font-size: 12px;
  text-transform: uppercase;
  color: rgba(255, 244, 226, 0.62);
}

.section {
  padding: 18px;
  background: rgba(255, 255, 255, 0.04);
  animation: slide-up 560ms ease;
}

.section__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.section__head h2 {
  margin: 0;
  font-size: 18px;
  color: #f8fafc;
}

.section__head span {
  font-size: 12px;
  color: rgba(217, 223, 234, 0.58);
}

.metrics {
  display: grid;
  gap: 12px;
}

.metric {
  display: grid;
  gap: 8px;
  padding: 16px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.04);
}

.metric--accent {
  background: linear-gradient(135deg, rgba(255, 122, 0, 0.18), rgba(0, 196, 140, 0.14));
}

.metric__label,
.metric__sub {
  font-size: 13px;
  color: rgba(221, 226, 236, 0.7);
}

.metric__value {
  font-size: 32px;
  color: #fff;
}

.plan__card {
  display: grid;
  gap: 14px;
  padding: 18px;
  background:
    linear-gradient(150deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02)),
    rgba(255, 255, 255, 0.03);
}

.plan__card h3 {
  margin: 10px 0 0;
  font-size: 24px;
  color: #ffffff;
}

.plan__desc {
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(228, 234, 244, 0.72);
}

.plan__button {
  height: 48px;
  border: none;
  border-radius: 999px;
  color: #09111f;
  font-weight: 700;
  background: linear-gradient(135deg, #ff7a00, #ffd166);
}

.plan__list {
  display: grid;
  gap: 10px;
  padding: 0;
  margin: 14px 0 0;
  list-style: none;
}

.plan__list li {
  display: grid;
  grid-template-columns: 44px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.plan__list li:last-child {
  border-bottom: none;
}

.plan__list span,
.plan__list em {
  font-size: 12px;
  text-transform: uppercase;
  color: rgba(217, 223, 234, 0.56);
}

.plan__list strong {
  font-size: 15px;
  color: #ffffff;
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(14px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
