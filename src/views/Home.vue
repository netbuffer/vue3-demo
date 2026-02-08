<template>
  <div>
    <h1>Vue 能力测试平台</h1>
    <p>通过不同的测试页面，体验Vue 3的各种功能</p>
    
    <div>
      <h2>测试页面导航</h2>
      <ul>
        <li>
          <router-link to="/qrcode">
            <h3>二维码生成器</h3>
            <p>输入文本，实时生成二维码</p>
          </router-link>
        </li>
        <li>
          <router-link to="/helloworld">
            <h3>Hello World</h3>
            <p>基础Vue 3功能演示</p>
          </router-link>
        </li>
        <!-- 后续可以添加更多测试页面 -->
      </ul>
    </div>
  </div>
</template>

<script setup>
// Home.vue
</script>
