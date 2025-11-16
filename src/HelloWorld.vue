<template>
  <div class="hello">
    <h1>{{ msg }}</h1>
    <button @click="increment">点击次数: {{ count }}</button>
    <p>这是一个 Vue3 Hello World 演示项目</p>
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

<style scoped>
.hello {
  text-align: center;
  padding: 20px;
}

h1 {
  color: #42b883;
  margin-bottom: 20px;
}

button {
  background-color: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  margin: 10px;
}

button:hover {
  background-color: #369870;
}

p {
  color: #666;
  font-size: 16px;
}
</style>
