---
name: cover-master
description: 高质量自媒体封面图/配图生成Skill。适用于微信公众号、今日头条、小红书、百家号、知乎、抖音等所有自媒体/内容平台封面。使用Codex内置gpt-image-2引擎（OAuth认证，无需API Key），配合专业级提示词工程生成具有品牌感的封面作品。
allowed-tools:
  - Bash
  - Read
  - Write
---

# cover-master · 封面大师

高质量自媒体封面生成Skill。用Codex内置gpt-image-2引擎+专业提示词工程。
需要Codex OAuth（ChatGPT登录），不需要额外API Key。

## 平台尺寸

| 平台 | 比例 | 尺寸 |
|------|------|------|
| 头条 | 1:1 | 1024x1024 |
| 小红书 | 3:4 | 1024x1365 |
| 百家号 | 3:2 | 1500x1000 |
| 知乎 | 3:2 | 1500x1000 |
| 公众号 | 2.35:1 | 1880x800 |
| 抖音 | 9:16 | 1080x1920 |

## 提示词模板

副业赚钱: Professional financial cover. Warm golden gradient, stacks of gold coins and yuan bills artfully arranged, soft bokeh, clean top third space for title, editorial photography style, cinematic lighting, 8K detail, premium financial magazine aesthetic

逆袭故事: Dramatic transformation. Split: left dark desaturated blue, right warm golden sunlight breaking through clouds, silhouette ascending, cinematic lighting, high contrast, inspirational mood, premium magazine cover quality

科技: Futuristic tech. Deep space blue to purple gradient, glowing neon circuit patterns, abstract neural network visualization, cyberpunk meets clean corporate, holographic light effects, Wired magazine cover quality

职场: Professional corporate. Deep navy blue with subtle geometric pattern, soft golden accent lines, abstract professional silhouettes, Fortune magazine cover quality, cinematic lighting

小红书: Soft elegant lifestyle. Warm pink-peach gradient with cream white overlay, dried flowers or botanical in soft focus, delicate gold foil accents, luxury lifestyle magazine quality, romantic soft lighting

教育: Clean modern educational design. Minimalist composition with geometric shapes, soft blue and white gradient background, knowledge symbol floating, professional editorial design, premium feel

## 使用方式

1. 解析需求（平台、主题、风格）
2. 匹配模板
3. 调用 image_gen 生成
4. 展示并保存

## 前置条件

- 需要 codex login OAuth登录（ChatGPT账号）
- image_gen工具需要OpenAI provider或OAuth认证

## 错误处理

- image_gen不可用 -> 执行 codex login
- 401 Unauthorized -> 切换到OpenAI provider
