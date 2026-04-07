# MiniProgram-Marketing-Toolkit (浅草版)

**Author**: Gu0 Qiang
**Email**: gu0bug0@gmail.com
**License**: MIT

## 1. 项目概述
本项目是一个轻量级微信小程序互动营销模块集合。都是在个人使用场景下开发，效果狠好，剥离开业务逻辑单独上传。旨在提供标准化的互动营销页面，通过模块化设计支持快速集成至现有的原生微信小程序中，有效驱动低成本的用户增长与活跃度提升。

### 界面效果演示
为了更直观地展现程序体验，附上两项核心功能界面的实际效果：

| Weather 环境展示 (主页) | Fortune 抽签展示 |
| :---: | :---: |
| <img src="./docs/Weather.jpg" height="400" alt="Weather Screenshot"/> | <img src="./docs/Fortune.jpg" height="400" alt="Fortune Screenshot"/> |

## 2. 核心功能矩阵

| 模块标识 | 功能定义 | 核心机制与增长策略 | 状态 |
| :--- | :--- | :--- | :--- |
| `Weather` | LBS 气象与环境查询 | 集成和风天气 API，基于用户地理位置（经纬度）拉取实时气象与空气质量。支持默认降级城市。 | 可用 |
| `Fortune` | 浅草寺运势抽签 | 内置完整 100 签浅草寺签文。采用防非酋伪随机机制（遇“凶”签会自动后台限制重抽），利用用户心理预期构建互动打卡回路。 | 可用 |
| `ViralShare` | 动态路由裂变分享 | 集成了小程序的 `onShareAppMessage` 与 `onShareTimeline`。分享卡片携带特征参数 (`id` 和 `share`)，支持流媒体用户点击进入直接渲染特定签文结果。 | 可用 |

## 3. 技术栈与运行环境

* **平台要求**: 微信小程序基础库
* **架构模式**: 原生小程序（WXML + WXSS + 原生 JS）
* **网络层**: 抽签模块完全基于本地静态数据字典，实现零网络层依赖；气象模块对接标准的 RESTful API。

## 4. 集成与部署指南

```bash
# 1. 仓库克隆
git clone https://github.com/[你的GitHub用户名]/[仓库名称].git

# 2. 接口及环境配置
# 本项目为脱敏开源版本，需手动前往 /utils/weather.js 及 /pages/index/index.js 
# 将 `your_api_key_here` 替换为你申请的和风天气(QWeather)开发者的 API Key。
# 同时在 app.json 或 project.config.json 中配置合法的 appid。

# 3. 页面模块移植
# 抽离业务模块时，可将独立页面目录直接拷入目标项目：
# （以运势抽签为例，拷贝 pages/fortune 并在目标项目的 app.json 中注册路由）
{
  "pages": [
    "pages/fortune/fortune"
  ]
}
```

## 5. 数据结构说明

本脱敏开源版本移除了业务后端的强依赖，降低了接入成本。

```json
// Fortune 模块底层采用本地 JSON 数组渲染，数据结构释义：
{
  "level": "大吉", 
  "description": "七宝浮图塔\n高峰顶上安...", // 签诗内容
  "advice": "愿望：会充分地实现吧...\n疾病：..." // 白话文解签
}
```

> **注意：**实际生产环境中部署气象模块，需在微信小程序管理后台将 `devapi.qweather.com` 与 `geoapi.qweather.com` 加入 `request` 合法域名白名单。

## 6. 贡献与许可
本项目采用 MIT 协议开源，允许在保留著作权声明（Copyright (c) 2026 Gu0 Qiang）的合理范围内进行二次开发或商业化闭源衍生。
