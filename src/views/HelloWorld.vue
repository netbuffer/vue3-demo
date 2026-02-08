<template>
  <div>
    <h1>Hello World 测试</h1>
    <p>Vue 3 基础功能演示</p>
    <router-link to="/">← 返回首页</router-link>
    
    <div>
      <div>
        <h2>{{ msg }}</h2>
        <button @click="increment">点击次数: {{ count }}</button>
        <p>这是一个 Vue3 Hello World 演示项目</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const msg = ref('Hello, Vue 3!')
const count = ref(0)

const increment = () => {
  count.value++
}
</script>
