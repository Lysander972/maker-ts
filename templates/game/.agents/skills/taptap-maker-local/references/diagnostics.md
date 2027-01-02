# 从 Maker 调用栈定位 TS 源码

运行命令自动映射 Lua 堆栈，直接按返回的 TS 文件、行、列排查。保留原始调用顺序。

## 查看运行结果

- 内存验收用 `npm run test:runtime -- --json`，标准输出返回结果，标准错误输出日志和调用栈。需要复查时保存两路输出。
- 图形预览用 `npm run test:visual`。复查时看 `_build/verification/<运行 ID>/` 下的 `typescript.log`、`result.json`。`runtime.log` 保留 JSON 原文，`maker-evidence.json` 记录 `locations`、`sourceHash` 和 `artifactHash`。
- 交互试玩查看命令返回的映射消息。需要更多上下文时用 `npm run maker -- runtime logs`。查询云端日志用 `npm run maker -- logs watch`。
- 报告保留错误、位置、版本与复现步骤，去除 PAT、会话凭据和个人信息。

## 方块消行的自动映射结果

```text
src/board.ts:55:5 [scripts/board.lua:115]
src/board.ts:66:12 [scripts/board.lua:123:11]
src/main.ts:103:13 [scripts/main.lua:141]
engine.lua:3
```

从栈顶的 `Board.fits` 查碰撞条件，再查 `Board.landing` 传入的行号和 `paint` 如何使用落点。方括号保留原始位置。脚本位置也支持 `[string "board"]:115`。有列号时完整保留，省略列时取本行首个非空白字符。只接受生成行相同的映射，未匹配的脚本位置与引擎帧原样输出。

Source Map 还原已有帧的源码位置。调用顺序取自原始栈。若已重建，使用当次保存的日志，避免用新映射解释旧日志。改源码后按原场景复验。
