# Electron 托盘角标和系统通知测试

用 Electron 验证系统托盘未读角标和原生通知。已在 KDE Plasma 上实测。运行需要 Node.js 22.12 或更新版本，以及 pnpm。

```sh
cd ~/code/www/tray-badge-demo/electron
pnpm install
pnpm start
```

右键点击系统托盘里的蓝色气泡，可以切换无未读、红点、`1`、`99` 和 `100`。`100` 会在图标上显示为 `99`，悬停仍显示实际未读数量。选择「测试系统通知」会发出一条系统弹窗。用「退出托盘测试」结束运行。

接到应用中时，在未读状态变化后调用 `setUnread`。传入 `0` 清除角标，`'•'` 显示红点，正整数显示数字。消息到达时可以调用与 `showTestNotification` 相同的 `Notification` API，标题和内容换成真实消息信息。
