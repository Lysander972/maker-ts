# TS 游戏工作区技能

从根目录 [AGENTS.md](../../AGENTS.md) 开始。克隆后在 TS 游戏工作区根目录运行 `npm ci --include=dev`，用 `npm run` 调用本地开发依赖。用 `npm run maker -- doctor` 查看项目状态。生成图片用 `npm run maker -- image generate`。玩法和界面写在 src/，在 .project/ 编辑 JSON，测试写在 test/，素材在 assets/。本地编译、预览、验证和查帮助无需绑定。排查脚本栈见[运行诊断](taptap-maker-local/references/diagnostics.md)。

| 技能                                                                      | 使用场景                                |
| ------------------------------------------------------------------------- | --------------------------------------- |
| [maker-game-change](maker-game-change/SKILL.md)                           | 从需求到玩法、测试与证据                |
| [maker-sdk-lookup](maker-sdk-lookup/SKILL.md)                             | 查询类型、签名和运算符                  |
| [maker-i18n-workflow](maker-i18n-workflow/SKILL.md)                       | 配置语言、翻译文案和资源、验证占位符    |
| [taptap-maker-local](taptap-maker-local/SKILL.md)                         | 绑定、构建、预览和交付                  |
| [taptap-maker-dev-kit-guide](taptap-maker-dev-kit-guide/SKILL.md)         | 定位引擎声明与项目示例                  |
| [taptap-maker-plugin-lifecycle](taptap-maker-plugin-lifecycle/SKILL.md)   | 检查插件与独立 MCP 重复注册             |
| [update-taptap-mcp](update-taptap-mcp/SKILL.md)                           | 升级内置 Maker 库并核对项目绑定         |
| [maker-project-check](maker-project-check/SKILL.md)                       | 检查模块、资源依赖和包体                |
| [maker-ui-workflow](maker-ui-workflow/SKILL.md)                           | 编写 TSX 页面、绑定交互、验证多语言布局 |
| [maker-ui-bbox-workflow](maker-ui-bbox-workflow/SKILL.md)                 | 复核切图、缺图和错位                    |
| [seedream-ui-workflow](seedream-ui-workflow/SKILL.md)                     | 分层提取透明素材与坐标                  |
| [ui-split](ui-split/SKILL.md)                                             | 切图并核对文字和素材绑定                |
| [lua-ui-to-json](lua-ui-to-json/SKILL.md)                                 | 将已有界面迁到 TSX 并检查生成的 UI JSON |
| [maker-scene-furniture-workflow](maker-scene-furniture-workflow/SKILL.md) | 家具拆件、摆放和入场时序                |
| [maker-sprite-stack-workflow](maker-sprite-stack-workflow/SKILL.md)       | 四视图切片、载具与分层动画              |
| [maker-hd2d-scene-workflow](maker-hd2d-scene-workflow/SKILL.md)           | 六层景深、雾和相机视差                  |

工作区依赖的 maker-ts 内置 TapTap Team 的 [Maker CLI · @taptap/maker-mcp 1.0.1](https://www.npmjs.com/package/@taptap/maker-mcp/v/1.0.1)。Copyright (c) 2025-2026 TapTap Team。MIT 许可见 [LICENSE](LICENSE)，第三方声明见 `node_modules/maker-ts/THIRD_PARTY_NOTICES.md`。

前三项为本项目自有技能。其余 13 项基于 [TapTap Maker 开源技能](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills) 按本工作区调整，保留[上游许可](LICENSE)和[UI 转换许可](lua-ui-to-json/LICENSE)。
