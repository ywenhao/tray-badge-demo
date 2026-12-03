# 托盘角标和系统通知测试

每种技术的示例有独立目录和启动方式，方便用同一组操作比较系统托盘和原生通知。

| 示例 | 从仓库根目录启动 |
| --- | --- |
| [Electron](electron/README.md) | `pnpm --dir electron install`，然后 `pnpm --dir electron start` |
| [Native Shell（NSH）](nsh/README.md) | `./nsh/run.sh` |

从托盘菜单切换无未读、红点、`1`、`99`、`100`，并选择「测试系统通知」。`100` 的图标显示为 `99`，悬停提示仍显示实际数量。两个示例都在 Fedora KDE Plasma 验证过。
