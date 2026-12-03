import { cleanup, effect, mount, Notifications, signal, Text, View } from "nsh";
import { currentWindow, Tray } from "nsh/desktop";
import plainIcon from "./icons/plain.png";
import dotIcon from "./icons/dot.png";
import oneIcon from "./icons/1.png";
import maxIcon from "./icons/99.png";

const samples = [
  { label: "无未读", summary: "无未读", icon: plainIcon },
  { label: "红点", summary: "有未读", icon: dotIcon },
  { label: "未读 1", summary: "1 条未读", icon: oneIcon },
  { label: "未读 99", summary: "99 条未读", icon: maxIcon },
  { label: "未读 100（显示 99）", summary: "100 条未读", icon: maxIcon },
] as const;

async function showTestNotification() {
  try {
    const permission = await Notifications.requestPermission();
    if (permission !== "granted") {
      console.warn(`[通知] 当前权限为 ${permission}`);
      return;
    }
    const shown = await Notifications.show({
      id: "nsh-tray-demo-test",
      title: "NSH 托盘测试",
      body: "这是一条 NSH 原生系统通知。",
      silent: true,
    });
    console.log(shown ? "[通知] 系统已接收测试通知" : "[通知] 系统未接收测试通知");
  } catch (error) {
    console.error("[通知] 发送失败", error);
  }
}

function App() {
  const win = currentWindow();
  const unread = signal<(typeof samples)[number]>(samples[0]);
  win.on("closePress", () => win.hide());

  const menu = [
    ...samples.map(sample => ({ label: sample.label, onSelect: () => unread.set(sample) })),
    { type: "separator" as const },
    { label: "测试系统通知", onSelect: () => void showTestNotification() },
    { type: "separator" as const },
    { label: "退出托盘测试", role: "quit" as const },
  ];

  effect(() => {
    const { icon, summary } = unread();
    Tray.set({ icon, tooltip: `NSH 托盘测试 · ${summary}`, menu });
  });
  cleanup(() => Tray.set(null));

  return (
    <View style={{ flex: 1, justifyContent: "center", gap: 8, padding: 20 }}>
      <Text>点击系统托盘图标以切换未读状态或测试通知。</Text>
      <Text>{unread().summary}</Text>
    </View>
  );
}

mount(App);
