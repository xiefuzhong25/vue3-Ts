<template>
  <main class="page">
    <section class="hero">
      <p class="hero__eyebrow">
        Vue3 Mobile H5 Starter
      </p>
      <h1 class="hero__title">
        {{ appStore.appTitle }}
      </h1>
      <p class="hero__desc">
        开箱即用的移动 H5 初始化模板，内置路由、Pinia、Axios 请求层、vw 适配和常用工具封装。
      </p>
      <div class="hero__chips">
        <span>Vue Router</span>
        <span>Pinia</span>
        <span>Axios</span>
        <span>vw Layout</span>
      </div>
    </section>

    <section class="card-grid">
      <article class="card">
        <h2>请求层状态</h2>
        <p>{{ requestStatus }}</p>
        <button
          class="button"
          :disabled="appStore.isBusy"
          @click="handleMockRequest"
        >
          {{ appStore.isBusy ? loadingText : '模拟请求' }}
        </button>
      </article>

      <article class="card">
        <h2>工具函数示例</h2>
        <ul class="list">
          <li>日期格式：{{ nowText }}</li>
          <li>金额格式：{{ moneyText }}</li>
          <li>手机号脱敏：{{ mobileText }}</li>
          <li>邮箱校验：{{ emailValid ? '通过' : '未通过' }}</li>
        </ul>
      </article>

      <article class="card">
        <h2>Storage 与倒计时</h2>
        <ul class="list">
          <li>本地缓存：{{ cacheText }}</li>
          <li>倒计时：{{ countdown.text }}</li>
        </ul>
        <button
          class="button button--ghost"
          @click="countdown.start"
        >
          开始倒计时
        </button>
      </article>
    </section>
  </main>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'

import { useCountdown } from '@/hooks/useCountdown'
import { useLoading } from '@/hooks/useLoading'
import { useAppStore } from '@/stores/app'
import { formatDateTime } from '@/utils/date'
import { formatMoney, maskMobile } from '@/utils/format'
import { local } from '@/utils/storage'
import { isEmail } from '@/utils/validate'

const appStore = useAppStore()
const { loadingText, startLoading, stopLoading } = useLoading('请求处理中...')
const countdown = useCountdown(60)

const nowText = computed(() => formatDateTime(Date.now()))
const moneyText = computed(() => formatMoney(25888.6))
const mobileText = computed(() => maskMobile('13812345678'))
const emailValid = computed(() => isEmail('starter@example.com'))
const cacheText = computed(() => local.get<string>('demo-key') ?? '未设置')
const requestStatus = computed(() => {
  const dict = {
    idle: '待发起',
    loading: '请求中',
    success: '已完成',
    error: '失败，已由统一拦截器兜底',
  }

  return dict[appStore.networkStatus]
})

const handleMockRequest = async () => {
  appStore.setNetworkStatus('loading')
  startLoading()

  try {
    await new Promise((resolve) => {
      window.setTimeout(resolve, 800)
    })
    appStore.setNetworkStatus('success')
  } catch {
    appStore.setNetworkStatus('error')
  } finally {
    stopLoading()
  }
}

onMounted(() => {
  local.set('demo-key', '模板缓存已生效')
})
</script>

<style scoped lang="scss">
.page {
  min-height: 100vh;
  padding: 32px 20px 48px;
}

.hero {
  padding: 28px 24px;
  border-radius: 24px;
  color: #fff;
  background: linear-gradient(135deg, #0f766e 0%, #134e4a 100%);
  box-shadow: 0 18px 42px rgba(15, 118, 110, 0.22);
}

.hero__eyebrow {
  margin: 0 0 12px;
  font-size: 12px;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  opacity: 0.76;
}

.hero__title {
  margin: 0;
  font-size: 32px;
  line-height: 1.2;
}

.hero__desc {
  margin: 14px 0 0;
  font-size: 14px;
  line-height: 1.7;
  opacity: 0.92;
}

.hero__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 20px;
}

.hero__chips span {
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  font-size: 12px;
  background: rgba(255, 255, 255, 0.1);
}

.card-grid {
  display: grid;
  gap: 16px;
  margin-top: 18px;
}

.card {
  padding: 20px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(10px);
}

.card h2 {
  margin: 0 0 12px;
  font-size: 18px;
  color: #0f172a;
}

.card p {
  margin: 0 0 16px;
  color: #475569;
  font-size: 14px;
}

.list {
  margin: 0;
  padding-left: 18px;
  color: #334155;
  font-size: 14px;
  line-height: 1.8;
}

.button {
  width: 100%;
  height: 44px;
  border: none;
  border-radius: 999px;
  color: #fff;
  font-size: 15px;
  background: #0f766e;
}

.button:disabled {
  opacity: 0.6;
}

.button--ghost {
  color: #0f766e;
  border: 1px solid #0f766e;
  background: transparent;
}
</style>
