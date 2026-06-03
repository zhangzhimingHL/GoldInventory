<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  let initialY = 0

  const handleTouchStart = (e: TouchEvent) => {
    initialY = e.touches[0].clientY
  }

  const handleTouchMove = (e: TouchEvent) => {
    const currentY = e.touches[0].clientY
    const scrollTop = window.scrollY || document.documentElement.scrollTop
    const maxScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight

    // 到顶部还往下拉，或到底部还往上拉 → 阻止弹性滚动
    if ((scrollTop <= 0 && currentY > initialY) ||
        (scrollTop >= maxScroll - 1 && currentY < initialY)) {
      e.preventDefault()
    }
  }

  document.addEventListener('touchstart', handleTouchStart, { passive: false })
  document.addEventListener('touchmove', handleTouchMove, { passive: false })

  onUnmounted(() => {
    document.removeEventListener('touchstart', handleTouchStart)
    document.removeEventListener('touchmove', handleTouchMove)
  })
})
</script>

<template>
  <div class="app">
    <router-view />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
}

input, textarea {
  -webkit-user-select: auto;
  user-select: auto;
}

html, body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #f5f5f5;
  height: 100%;
  overscroll-behavior: none;
}

.app {
  min-height: 100vh;
}
</style>
