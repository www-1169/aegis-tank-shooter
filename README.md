# AEGIS: TANKS OF FANTASY

俯视角坦克射击 Roguelite。当前版本包含 10 波战斗、Boss、8 种武器、40 项升级、掉落、战斗商店、Build 标签、结算、永久资源与坦克解锁。

最新战斗增强：突击兵三连射、重型坦克扇形炮、狙击手预警射线、Boss 多阶段弹幕；Boss 具有扩大后的受击区域、顶部血条和阶段/狂暴提示。菜单与 Boss 使用原创二次元科幻军武美术。

## 启动

Windows 用户直接双击 `START_GAME.cmd`。脚本会自动安装依赖、构建游戏并在浏览器打开。

不要直接双击根目录的 `index.html`；它是 Vite 开发入口，浏览器的 `file://` 安全限制会导致白屏。

```bash
npm install
npm run dev
```

生产构建：`npm run build`。构建结果位于 `dist/`。

## 操作

- WASD：移动
- 鼠标：瞄准；按住左键射击
- Shift：冲刺（冲刺期间无敌）
- Esc：暂停 / 继续

## 存档

金币、Boss Core、最高分、累计击杀、出击次数、已解锁坦克和设置保存在浏览器 `localStorage` 的 `aegis-save-v1` 中。
