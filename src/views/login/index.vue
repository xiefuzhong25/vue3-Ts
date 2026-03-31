<template>
  <main class="page">
    <section class="panel">
      <header class="panel__header">
        <p class="panel__eyebrow">
          Welcome back
        </p>
        <h1 class="panel__title">
          账号密码登录
        </h1>
        <p class="panel__desc">
          请输入账号与密码完成登录（当前为前端模拟登录，后续可对接 /api）。
        </p>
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
            enterkeyhint="done"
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
          {{ auth.loading ? '登录中...' : '登录' }}
        </button>

        <p class="tip">
          提示: 账号至少 3 位，密码至少 6 位。
        </p>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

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

    await router.replace('/')
  } catch (error) {
    errorText.value = error instanceof Error ? error.message : '登录失败'
  }
}
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 28px 18px 44px;
}

.panel {
  width: 100%;
  max-width: 420px;
  padding: 22px 18px 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.12);
  backdrop-filter: blur(10px);
}

.panel__header {
  margin-bottom: 14px;
}

.panel__eyebrow {
  margin: 0 0 8px;
  font-size: 12px;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: rgba(15, 118, 110, 0.84);
}

.panel__title {
  margin: 0;
  font-size: 24px;
  line-height: 1.2;
  color: #0f172a;
}

.panel__desc {
  margin: 10px 0 0;
  font-size: 13px;
  line-height: 1.7;
  color: #475569;
}

.form {
  display: grid;
  gap: 12px;
  margin-top: 16px;
}

.field {
  display: grid;
  gap: 8px;
}

.field__label {
  font-size: 13px;
  color: #0f172a;
}

.field__input {
  height: 44px;
  padding: 0 14px;
  border-radius: 14px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  background: rgba(248, 250, 252, 0.9);
  color: #0f172a;
  outline: none;
}

.field__input:focus {
  border-color: rgba(15, 118, 110, 0.6);
  box-shadow: 0 0 0 3px rgba(15, 118, 110, 0.12);
}

.field__input:disabled {
  opacity: 0.7;
}

.error {
  margin: 2px 0 0;
  padding: 10px 12px;
  border-radius: 14px;
  font-size: 13px;
  color: #7f1d1d;
  background: rgba(239, 68, 68, 0.1);
}

.button {
  height: 46px;
  border: none;
  border-radius: 999px;
  color: #fff;
  font-size: 15px;
  background: #0f766e;
}

.button:disabled {
  opacity: 0.6;
}

.tip {
  margin: 4px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: #64748b;
  text-align: center;
}
</style>
