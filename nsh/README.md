# NSH 托盘红点与系统通知

用 Native Shell（NSH）0.8.0 复现托盘未读角标和原生系统弹窗。

## 启动

```sh
cd ~/code/www/tray-badge-demo/nsh
./run.sh
```

这台 Fedora 的启动脚本会读取本目录 `.runtime/` 里的 WebKitGTK 6 和 JavaScriptCoreGTK 6 运行库。其他机器准备好 NSH 和平台运行依赖后，可以在示例目录直接运行 `nsh run .`。Fedora 可用 `sudo dnf install webkitgtk6.0 javascriptcoregtk6.0` 安装这两个依赖。macOS 测试原生通知时使用签名的应用包并在系统中授权。[NSH 通知文档](https://nsh.dev/modules/nsh#notifications)

## 操作

点击系统托盘的蓝色图标，在菜单中切换无未读、红点、`1`、`99` 或 `100`。`100` 与 `99` 使用同一张角标图，悬停提示仍显示 `100` 条未读。选择「测试系统通知」发送系统弹窗，再选「无未读」可以清除角标。关闭窗口后仍能从托盘使用菜单，选「退出托盘测试」结束。

`App.tsx` 使用 `Tray.set()` 切换 PNG 图标和悬停提示，并通过 `Notifications.show()` 发通知。[NSH 托盘文档](https://nsh.dev/modules/nsh-desktop#tray)
