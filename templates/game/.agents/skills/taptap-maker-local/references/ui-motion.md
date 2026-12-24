# 在 TS 中实现界面动效

从已有动效提取节点、初末值、延迟、时长、缓动和重复规则。用 TSX 声明初态和稳定 id，参考 .maker/examples/store/src/main.ts 在 UI.LoadJSON 后取得控件。在 docs/maker-api.md 和 maker/ui 声明中核对实际可用的属性与方法。

由一个 TS 更新入口累计时间，按时长计算进度。在切页、重入或销毁时停止旧更新，恢复可点击状态。将时间到属性的映射放入可测试的 TS 函数，覆盖首帧、边界和终态。按[截图预览](preview.md)分别检查过渡帧与结束帧。
