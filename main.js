const { createCanvas } = require('@napi-rs/canvas');
const { app, Menu, nativeImage, Notification, Tray } = require('electron');

const unreadDot = '•';
let tray;
let notification;

function drawTrayIcon(badge) {
  const size = 24;
  const scale = 4;
  const canvas = createCanvas(size * scale, size * scale);
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);

  ctx.fillStyle = '#2563eb';
  ctx.beginPath();
  ctx.roundRect(2, 5, 19, 14, 5);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(6, 17);
  ctx.lineTo(5, 22);
  ctx.lineTo(12, 18);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  for (const x of [7, 11.5, 16]) {
    ctx.beginPath();
    ctx.arc(x, 12, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  if (badge) {
    const isDot = badge === unreadDot;
    const width = badge.length === 1 ? 11.5 : 16;
    ctx.beginPath();
    if (isDot) {
      ctx.arc(18.5, 5.5, 4.3, 0, Math.PI * 2);
    } else {
      ctx.roundRect(23 - width, 0.8, width, 11, 5.5);
    }
    ctx.fillStyle = '#c71c35';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    if (!isDot) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(badge, 23 - width / 2, 6.4);
    }
  }

  return nativeImage.createFromBuffer(canvas.toBuffer('image/png'));
}

function setUnread(unread) {
  let badge = '';
  let summary = '无未读';
  if (unread === unreadDot) {
    badge = unreadDot;
    summary = '有未读';
  } else if (Number.isInteger(unread) && unread > 0) {
    badge = String(Math.min(unread, 99));
    summary = `${unread} 条未读`;
  }
  tray.setImage(drawTrayIcon(badge));
  tray.setToolTip(`托盘测试 · ${summary}`);
  console.log(`[托盘] ${badge || '无角标'}`);
}

function showTestNotification() {
  if (!Notification.isSupported()) {
    console.warn('此桌面环境不支持系统通知');
    return;
  }

  notification?.close();
  notification = new Notification({
    title: '托盘测试',
    body: '这是一条 Electron 系统通知。',
    icon: drawTrayIcon(unreadDot),
  });
  notification.once('show', () => console.log('[通知] 系统已显示测试通知'));
  notification.once('failed', (_event, error) => console.error(`[通知] ${error}`));
  notification.show();
}

app.disableHardwareAcceleration();

if (app.requestSingleInstanceLock()) {
  app.whenReady().then(() => {
    tray = new Tray(drawTrayIcon(''));
    setUnread(0);

    tray.setContextMenu(Menu.buildFromTemplate([
      { label: '无未读', click: () => setUnread(0) },
      { label: '红点', click: () => setUnread(unreadDot) },
      { label: '未读 1', click: () => setUnread(1) },
      { label: '未读 99', click: () => setUnread(99) },
      { label: '未读 100（显示 99）', click: () => setUnread(100) },
      { type: 'separator' },
      { label: '测试系统通知', click: showTestNotification },
      { type: 'separator' },
      { label: '退出托盘测试', role: 'quit' },
    ]));
  }).catch((error) => {
    console.error(error);
    app.exit(1);
  });
} else {
  app.quit();
}
