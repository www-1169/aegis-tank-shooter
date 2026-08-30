import type { AegisSave } from "../data/save";

interface MainMenuProps { onStart: () => void; onSettings: () => void; save: AegisSave; }

export function MainMenu({ onStart, onSettings, save }: MainMenuProps) {
  return <div className="screen">
    <div className="menu-bg" />
    <div className="menu-content">
      <div className="logo-sub">PROJECT</div><h1 className="logo">AEGIS</h1>
      <div className="logo-cn">苍穹战车</div><div className="logo-tag">TANKS · BATTLE · SURVIVE</div>
      <div className="profile-strip"><span>GOLD <b>{save.gold.toLocaleString()}</b></span><span>CORES <b>{save.bossCores}</b></span><span>HIGH SCORE <b>{save.highScore.toLocaleString()}</b></span><span>RUNS <b>{save.runs}</b></span></div>
      <button type="button" className="btn btn-primary" onClick={onStart}>▶ START BATTLE</button>
      <div className="menu-secondary"><button type="button" className="btn btn-ghost" onClick={onSettings}>SETTINGS</button></div>
      <div className="menu-hint">WASD MOVE · MOUSE AIM / FIRE · SHIFT DASH · ESC PAUSE</div>
    </div>
  </div>;
}
