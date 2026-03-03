# 个人品牌展示网站

专业、现代、简洁的个人品牌展示平台。设计面向行业同行和潜在合作者，展现专业形象与核心价值。

## 📋 功能概览

### ✨ 核心功能
- **导航栏** - 粘性导航，响应式设计，移动端汉堡菜单
- **Hero Banner** - 品牌故事与核心定位展示
- **个人简介区** - 职业背景、统计数据、核心技能展示
- **作品展示区** - 卡片式网格布局，支持分类筛选
- **文章博客区** - 最新文章列表，支持标签和阅读时间提示
- **联系方式** - 多渠道联系信息与社交媒体链接
- **页脚** - 版权信息

### 🎨 设计特性
- **现代风格** - 蓝紫色渐变主题，极简设计语言
- **响应式** - 完美适配手机、平板、桌面
- **深色模式** - 自动适配系统主题偏好
- **动画效果** - 滚动淡入、卡片悬停提升
- **无障碍** - 完整的 ARIA 标签和键盘导航

## 📁 文件结构

```
self-intro-site/
├── index.html          # 主页面结构
├── styles.css          # 完整样式表（响应式、深色模式）
├── script.js           # 功能脚本（导航、筛选、动画）
└── README.md           # 本文件
```

## 🚀 快速开始

### 1. 本地预览
直接在浏览器打开 `index.html` 文件即可预览：
```bash
# macOS
open index.html

# Linux
xdg-open index.html

# 或使用本地服务器
python -m http.server 8000
# 然后访问 http://localhost:8000
```

### 2. 自定义内容

#### 修改个人信息
编辑 `index.html` 中的以下部分：
```html
<!-- 品牌信息 -->
<div class="brand-name">Chen CAO</div>
<div class="brand-sub">Internet Operations</div>

<!-- Hero 标题 -->
<h1 class="hero-title">打造个人品牌，<br>连接行业通道</h1>
```

#### 更新作品展示
在 `.projects-grid` 中添加或修改项目卡片：
```html
<article class="project-card" data-category="growth">
  <div class="project-image">
    <div class="image-placeholder">📈</div>  <!-- 改为实际图片 -->
  </div>
  <div class="project-content">
    <h3>项目标题</h3>
    <p>项目描述...</p>
    <div class="project-tags">
      <span class="tag">标签1</span>
      <span class="tag">标签2</span>
    </div>
  </div>
</article>
```

#### 添加博客文章
在 `.blog-grid` 中添加新的博客卡片：
```html
<article class="blog-card">
  <div class="blog-date">2025-12-15</div>
  <h3>文章标题</h3>
  <p>文章摘要...</p>
  <div class="blog-meta">
    <span class="blog-tag">标签</span>
    <span class="blog-read-time">8分钟阅读</span>
  </div>
</article>
```

#### 更新联系方式
修改 `.contact-methods` 中的邮箱和电话：
```html
<a href="mailto:your-email@example.com" class="contact-method">
  <span class="contact-icon">✉️</span>
  <div>
    <h4>电子邮件</h4>
    <p>your-email@example.com</p>
  </div>
</a>
```

## 🎨 自定义主题色

编辑 `styles.css` 中的 CSS 变量：
```css
:root {
  --primary: #0071e3;        /* 主色 */
  --primary-light: #0a84ff;  /* 浅色变量 */
  --primary-dark: #0052a3;   /* 深色变量 */
  --secondary: #7c3aed;      /* 辅助色 */
  
  /* 改为您喜欢的颜色 */
}
```

## 📱 响应式断点

- **桌面** (≥1024px) - 3 列网格
- **平板** (768px - 1023px) - 2 列网格
- **手机** (< 768px) - 1 列网格，汉堡菜单

## ⚙️ 功能说明

### 项目筛选
页面自动支持项目分类筛选，按钮对应 `data-filter` 属性：
- `all` - 显示所有项目
- `growth` - 增长相关
- `activation` - 激活相关
- `lifecycle` - 生命周期相关

### 平滑滚动
所有锚点链接 (`href="#section-id"`) 自动支持平滑滚动

### 动画效果
- `.reveal` 类元素在进入视口时淡入
- 卡片 Hover 时提升并显示阴影
- 响应系统 `prefers-reduced-motion` 设置

### 移动导航
- 768px 以下自动显示汉堡菜单
- 点击链接后自动关闭菜单
- 支持 Esc 键关闭

## 🌐 部署建议

### GitHub Pages（推荐）
1. 创建 GitHub 仓库
2. 上传代码到 `main` 分支
3. 在 Settings → Pages 中启用 GitHub Pages
4. 选择 `main` 分支作为源

### 其他平台
- **Netlify** - 直接连接 Git 仓库，自动部署
- **Vercel** - 用于静态网站的理想选择
- **云服务器** - 上传文件到服务器

## 📋 优化清单

在发布前检查以下项目：

- [ ] 替换示例图片（在 `.image-placeholder` 中用 `<img>` 替换）
- [ ] 更新联系方式和社交媒体链接
- [ ] 自定义主题色匹配品牌
- [ ] 添加真实的项目和文章内容
- [ ] 测试所有链接是否有效
- [ ] 验证在不同设备上的显示效果
- [ ] 添加 favicon
- [ ] 设置 meta 标签SEO信息
- [ ] 压缩任何使用的图片资源

## 🔧 高级定制

### 添加实际图片
替换 `.image-placeholder` DIV：
```html
<!-- 之前 -->
<div class="image-placeholder">📈</div>

<!-- 之后 -->
<img src="path/to/image.jpg" alt="项目标题" class="project-image">
```

### 集成表单
可添加联系表单（需后端处理）：
```html
<form id="contact-form" action="/submit" method="POST">
  <input type="email" name="email" required>
  <textarea name="message" required></textarea>
  <button type="submit" class="btn primary-btn">发送</button>
</form>
```

### 添加动态内容
可使用 JavaScript 框架（React/Vue）增强功能。

## 🤝 贡献与反馈

有改进建议？欢迎反馈或 Pull Request。

## 📄 许可证

自由使用和修改。

---

**祝您打造出色的个人品牌展示网站！** 🎉

