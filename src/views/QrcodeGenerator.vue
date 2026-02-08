<template>
  <div>
    <h1>二维码生成器</h1>
    <p>输入文本，实时生成二维码</p>
    <router-link to="/">← 返回首页</router-link>
    
    <div>
      <div>
        <label for="text-input">输入文本：</label>
        <textarea 
          id="text-input" 
          v-model="inputText" 
          placeholder="请输入要生成二维码的文本...\n例如：网站URL、联系信息、文本内容等"
          rows="5"
        ></textarea>
        <div>
          <div>
            <label for="qrcode-size">二维码尺寸：</label>
            <input 
              type="range" 
              id="qrcode-size" 
              v-model.number="qrcodeSize" 
              min="150" 
              max="400" 
              step="10"
            >
            <span>{{ qrcodeSize }}px</span>
          </div>
        </div>
      </div>
      <div>
        <div>
          <qrcode :value="inputText" :size="qrcodeSize" />
        </div>
        <p>扫描上方二维码查看内容</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Qrcode from 'vue-qrcode'

const inputText = ref('https://www.example.com')
const qrcodeSize = ref(280)

// 监听尺寸变化，确保二维码重新渲染
watch(qrcodeSize, (newSize) => {
  // 强制重新渲染二维码
  const temp = inputText.value
  inputText.value = ''
  setTimeout(() => {
    inputText.value = temp
  }, 0)
})
</script>
