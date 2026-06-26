---
name: cover-master
description: 高质量自媒体封面图生成Skill。使用免费的Pollinations.ai AI生图API（无需API Key，无需任何账号），生成专业级自媒体封面。支持今日头条、小红书、百家号、知乎、抖音等多平台。内置专业提示词模板，副业/科技/职场/教育/生活等赛道全覆盖。
allowed-tools:
  - Bash
  - Read
  - Write
  - MCP
---

# cover-master · 封面大师

无需API Key，无需任何账号，纯免费AI生图。生成专业自媒体封面。

## ⚡ 快速开始

当您需要封面时，直接说：
> "帮我生成一张今日头条封面，主题是副业赚钱"

cover-master 会自动：
1. 匹配专业提示词模板
2. 设置正确尺寸
3. 调用 Pollinations.ai 免费 API 生成
4. 保存到项目输出目录

## 平台尺寸

| 平台 | 比例 | 推荐尺寸 |
|------|------|---------|
| 今日头条 | 1:1 | 1024x1024 |
| 小红书 | 3:4 | 1024x1365 |
| 百家号 | 3:2 | 1500x1000 |
| 知乎 | 3:2 | 1500x1000 |
| 公众号 | 2.35:1 | 1880x800 |
| 抖音 | 9:16 | 1080x1920 |

## 提示词模板

### 副业赚钱类
Professional financial magazine cover. Warm golden gradient background, stacks of gold coins and Chinese yuan bills artfully arranged, soft bokeh, clean top third space for title, editorial photography style, cinematic lighting, 8K detail, premium financial publication aesthetic

### 逆袭故事类
Dramatic transformation concept. Split composition: left side dark desaturated blue tones, right side warm golden sunlight breaking through clouds, a determined silhouette ascending upward, cinematic lighting, high contrast, inspirational mood, premium magazine cover quality

### 科技类
Futuristic tech aesthetic. Deep space blue to purple gradient, glowing neon circuit patterns in cyan and magenta, abstract neural network visualization, clean corporate feel, holographic light effects, Wired magazine cover quality, 8K detail

### 职场类
Professional corporate aesthetic. Deep navy blue background with subtle geometric pattern, soft golden accent lines creating depth, clean and sophisticated composition, Fortune magazine cover quality, premium business feel, cinematic lighting

### 小红书精致生活
Soft elegant lifestyle aesthetic. Warm pink-peach gradient with cream white overlay, dried flowers or botanical elements in soft focus foreground, delicate gold foil accents, luxury lifestyle magazine quality, romantic soft lighting

### 干货教育类
Clean modern educational design. Minimalist composition with geometric shapes, soft blue and white gradient background, knowledge symbol floating, professional editorial design, modern magazine aesthetic, premium feel

## 技术方案

使用 Pollinations.ai 免费API（无需Key）：
- 接口: https://image.pollinations.ai/prompt/{prompt}?width={w}&height={h}&seed={seed}&nofeed=true
- 模型: FLUX（高质量开源生图模型）
- 完全免费，无需注册，无需API Key
- 支持自定义尺寸和随机种子

## 使用方式

```javascript
// Node.js调用示例
const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&seed=42&nofeed=true`;
const resp = await fetch(url);
const buffer = await resp.arrayBuffer();
require("fs").writeFileSync("output.jpg", Buffer.from(buffer));
```
