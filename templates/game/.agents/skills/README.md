# TS 游戏工作区技能

从根目录 [AGENTS.md](../../AGENTS.md) 开始。克隆后在 TS 游戏工作区根目录运行 `npm ci --include=dev`，用 `npx --yes=false maker-ts` 调用本地开发依赖。项目状态用 npx --yes=false maker-ts maker doctor，素材生成用 npx --yes=false maker-ts maker image generate。maker-ts 自动处理绑定、配置检查和产物，无需进入产物目录或调用独立 Maker MCP。玩法和界面写在 src/，在 .project/ 编辑 JSON，测试写在 test/，素材在 assets/。本地编译、预览、验证和查帮助无需绑定。排查脚本栈见[运行诊断](taptap-maker-local/references/diagnostics.md)。

| 技能                                                                      | 使用场景                                |
| ------------------------------------------------------------------------- | --------------------------------------- |
| [maker-game-change](maker-game-change/SKILL.md)                           | 从需求到玩法、测试与证据                |
| [maker-sdk-lookup](maker-sdk-lookup/SKILL.md)                             | 查询类型、签名和运算符                  |
| [taptap-maker-local](taptap-maker-local/SKILL.md)                         | 绑定、构建、预览和交付                  |
| [taptap-maker-dev-kit-guide](taptap-maker-dev-kit-guide/SKILL.md)         | 定位引擎声明与项目示例                  |
| [taptap-maker-plugin-lifecycle](taptap-maker-plugin-lifecycle/SKILL.md)   | 检查插件与独立 MCP 重复注册             |
| [update-taptap-mcp](update-taptap-mcp/SKILL.md)                           | 升级内置 Maker 库并核对项目绑定         |
| [maker-project-check](maker-project-check/SKILL.md)                       | 检查模块、资源依赖和包体                |
| [maker-ui-workflow](maker-ui-workflow/SKILL.md)                           | 将设计稿或切图实现为 TSX 页面           |
| [maker-ui-bbox-workflow](maker-ui-bbox-workflow/SKILL.md)                 | 复核切图、缺图和错位                    |
| [seedream-ui-workflow](seedream-ui-workflow/SKILL.md)                     | 分层提取透明素材与坐标                  |
| [ui-split](ui-split/SKILL.md)                                             | 切图并核对文字和素材绑定                |
| [lua-ui-to-json](lua-ui-to-json/SKILL.md)                                 | 将已有界面迁到 TSX 并检查生成的 UI JSON |
| [maker-scene-furniture-workflow](maker-scene-furniture-workflow/SKILL.md) | 家具拆件、摆放和入场时序                |
| [maker-sprite-stack-workflow](maker-sprite-stack-workflow/SKILL.md)       | 四视图切片、载具与分层动画              |
| [maker-hd2d-scene-workflow](maker-hd2d-scene-workflow/SKILL.md)           | 六层景深、雾和相机视差                  |

工作区依赖的 maker-ts 内置 TapTap Team 的 [Maker CLI · @taptap/maker 0.0.48](https://www.npmjs.com/package/@taptap/maker/v/0.0.48)。Copyright (c) 2025-2026 TapTap Team。随库交付 [MIT 许可](../../.maker/vendor/LICENSE) 和[第三方声明](../../.maker/vendor/THIRD_PARTY_NOTICES.md)。

前两项为本项目自有技能。其余 13 项基于 [TapTap Maker 开源技能](https://github.com/taptap/instant-games-open-mcp/tree/93b98894bdbe0b37e922756bf0c593bc4a26bdd1/skills) 按本工作区调整，保留[上游许可](LICENSE)和[UI 转换许可](lua-ui-to-json/LICENSE)。
