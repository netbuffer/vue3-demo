# vue3-demo
![Vue](https://img.shields.io/static/v1?label=Vue&message=3.5.9&color=42b883)
![Vite](https://img.shields.io/static/v1?label=Vite&message=6.0.3&color=green)
![node](https://img.shields.io/static/v1?label=node&message=24.9.0&color=blue)

这是一个简单的 Vue3 演示项目。

## 依赖版本

- Vue: 3.5.9
- Vite: 6.0.3
- @vitejs/plugin-vue: 6.0.1
- Node.js: 24.9.0+ (当前使用)

## API 文档链接

### 核心框架
- [Vue 3 官方文档](https://vuejs.org/) - 完整的 Vue 3 指南和 API 参考
- [Vue 3 API 参考](https://vuejs.org/api/) - 详细的 API 文档
- [Vue 3 Composition API](https://vuejs.org/guide/extras/composition-api-faq.html) - Composition API 常见问题

### 构建工具
- [Vite 官方文档](https://vite.dev/) - Vite 构建工具完整指南
- [Vite 配置参考](https://vite.dev/config/) - Vite 配置选项
- [@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue) - Vue 插件文档

### 运行环境
- [Node.js 官方文档](https://nodejs.org/docs/) - Node.js API 文档
- [Node.js ES Modules](https://nodejs.org/api/esm.html) - ES 模块支持
- [npm 文档](https://docs.npmjs.com/) - npm 包管理器文档
- [Node.js 官网下载](https://nodejs.org/en/download) - 查看所有可用版本
- [Node.js 版本历史](https://nodejs.org/en/about/previous-releases) - 历史版本查询

## 安装和运行

**前置要求：**
- Node.js 24.9.0 或更高版本

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

4. 预览构建结果：
```bash
npm run preview
```

## 项目结构

```
vue3-demo/
├── src/
│   ├── App.vue          # 根组件
│   ├── HelloWorld.vue   # Hello World 组件
│   └── main.js          # 入口文件
├── index.html           # HTML 模板
├── package.json         # 项目配置和依赖
├── vite.config.js       # Vite 配置
└── README.md            # 项目说明
```

## 功能特性

- 使用 Vue 3 Composition API
- 响应式数据绑定
- 事件处理
- 组件化开发
- 使用 Vite 作为构建工具
