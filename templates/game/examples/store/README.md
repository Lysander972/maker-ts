# 商店购买验收

在空工程中，把本例的 `src/` 和 `assets/` 内容分别复制到工程同名目录。这会替换空工程的入口。

`src/store-state.ts` 定义商品、余额和购买规则。`src/main.ts` 创建商店实例并绑定事件。`src/shop.tsx` 默认导出函数组件 `Shop`，在 `Props` 中用 `ButtonClickHandler` 声明购买事件，通过 `onClick={purchase}` 引用。`UI.LoadJSON(Shop, { purchase: … })` 自动推断按钮类型。价格和余额文件从 `maker/assets` 的静态索引取值，例如 `assets.data.price$txt`。启动时触发两次购买，第二次点击应被禁用。价格为 30。

1. 运行 `pnpm run typecheck`、`pnpm run check` 和 `pnpm run build`。
2. 保留 `assets/data/balance.txt` 中的 20，运行 `pnpm run verify --expect STORE_ASSERT_INSUFFICIENT`。页面应显示余额 20、余额不足提示和禁用按钮。
3. 运行 `pnpm run preview --width 390 --height 844 --screenshot-frame 60`，再用宽 320、高 568 重试。检查商品全名换行后完整可见。
4. 将余额文件改为 100，运行 `pnpm run verify --expect STORE_ASSERT_PURCHASED`，再按上述两种尺寸截图。页面应显示余额 70 和购买成功提示。
5. 在 `.maker/verification/` 按运行 ID 查看报告、日志、截图和 `maker-evidence.json`。用 `pnpm run maker runtime status` 查看本机引擎，缺少时运行 `pnpm run maker runtime install`。

用 `pnpm run dev` 持续重建。编辑 `build-artifacts/assets/ui/shop.ui.json` 后先运行 `pnpm run import assets/ui/shop.ui.json` 导回 TSX，再构建并核对节点 ID。
