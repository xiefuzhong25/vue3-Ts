<template>
  <main class="login-page">
    <section class="brand-block">
      <p class="brand-block__eyebrow">
        MOVE DAILY
      </p>
      <h1 class="brand-block__title">
        Push your body.
        <br>
        Own your rhythm.
      </h1>
      <p class="brand-block__desc">
        登录后查看你的训练节奏、恢复状态和个人中心。
      </p>
      <div class="brand-block__track">
        <span>5.2 km</span>
        <span>148 bpm</span>
        <span>42 min</span>
      </div>
    </section>

    <section class="panel">
      <header class="panel__header">
        <p class="panel__eyebrow">
          SPORT APP LOGIN
        </p>
        <h2 class="panel__title">
          账号密码登录
        </h2>
      </header>

      <form
        class="form"
        @submit.prevent="handleSubmit"
      >
        <label class="field">
          <span class="field__label">账号</span>
          <input
            v-model.trim="form.account"
            class="field__input"
            type="text"
            inputmode="text"
            autocomplete="username"
            enterkeyhint="next"
            placeholder="请输入账号"
            :disabled="auth.loading"
          >
        </label>

        <label class="field">
          <span class="field__label">密码</span>
          <input
            v-model="form.password"
            class="field__input"
            type="password"
            autocomplete="current-password"
            enterkeyhint="go"
            placeholder="请输入密码"
            :disabled="auth.loading"
            @keydown.enter.prevent="handleSubmit"
          >
        </label>

        <p
          v-if="errorText"
          class="error"
          role="alert"
        >
          {{ errorText }}
        </p>

        <button
          class="button"
          type="submit"
          :disabled="auth.loading"
        >
          {{ auth.loading ? '登录中...' : '进入训练空间' }}
        </button>

        <p class="tip">
          当前为前端模拟登录：账号至少 3 位，密码至少 6 位。
        </p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const form = reactive({
  account: '',
  password: '',
})

const errorText = ref('')

const handleSubmit = async () => {
  errorText.value = ''

  try {
    await auth.login({
      account: form.account,
      password: form.password,
    })

    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/'
    await router.replace(redirect)
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '登录失败'
  }
}
</script>

<style scoped lang="scss">
.login-page {
  min-height: 100vh;
  display: grid;
  align-content: center;
  gap: 18px;
  padding: 24px 18px 36px;
}

.brand-block,
.panel {
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  backdrop-filter: blur(18px);
}

.brand-block {
  padding: 28px 22px;
  background:
    radial-gradient(circle at top right, rgba(255, 122, 0, 0.38), transparent 38%),
    linear-gradient(160deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
  animation: rise 480ms ease;
}

.brand-block__eyebrow,
.panel__eyebrow {
  margin: 0;
  font-size: 11px;
  letter-spacing: 2px;
  color: rgba(255, 255, 255, 0.62);
}

.brand-block__title {
  margin: 16px 0 0;
  font-size: 32px;
  line-height: 1.02;
  color: #fff4ea;
}

.brand-block__desc {
  max-width: 270px;
  margin: 14px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: rgba(239, 242, 248, 0.78);
}

.brand-block__track {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 18px;
}

.brand-block__track span {
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 12px;
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

.panel {
  padding: 22px 18px 18px;
  background: rgba(7, 12, 22, 0.72);
  animation: rise 560ms ease;
}

.panel__header {
  margin-bottom: 18px;
}

.panel__title {
  margin: 10px 0 0;
  font-size: 24px;
  color: #ffffff;
}

.form {
  display: grid;
  gap: 12px;
}

.field {
  display: grid;
  gap: 8px;
}

.field__label {
  font-size: 13px;
  color: rgba(225, 231, 241, 0.9);
}

.field__input {
  height: 48px;
  padding: 0 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  color: #fff;
  background: rgba(255, 255, 255, 0.05);
  outline: none;
}

.field__input::placeholder {
  color: rgba(208, 215, 228, 0.38);
}

.field__input:focus {
  border-color: rgba(255, 122, 0, 0.7);
  box-shadow: 0 0 0 4px rgba(255, 122, 0, 0.12);
}

.error {
  margin: 2px 0 0;
  padding: 10px 12px;
  border-radius: 14px;
  font-size: 13px;
  color: #ffd7d7;
  background: rgba(239, 68, 68, 0.16);
}

.button {
  height: 50px;
  border: none;
  border-radius: 999px;
  color: #08111f;
  font-size: 15px;
  font-weight: 700;
  background: linear-gradient(135deg, #ff7a00 0%, #ffd166 100%);
}

.button:disabled {
  opacity: 0.62;
}

.tip {
  margin: 2px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: rgba(216, 222, 235, 0.62);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(18px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
