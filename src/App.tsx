// 应用入口：管理总状态机 MENU → TANK_SELECT → PLAYING → RESULT

import { useState } from "react";
import { MainMenu } from "./components/MainMenu";
import { TankSelect } from "./components/TankSelect";
import { GameCanvas } from "./components/GameCanvas";
import { ResultScreen } from "./components/ResultScreen";
import { DEFAULT_TANK } from "./data/tanks";
import type { BattleResult, Phase } from "./types";
import { addBattleRewards, loadSave, storeSave, type AegisSave } from "./data/save";
import "./App.css";

export default function App() {
  const [phase, setPhase] = useState<Phase>("MENU");
  const [tankId, setTankId] = useState(DEFAULT_TANK);
  const [result, setResult] = useState<BattleResult | null>(null);
  const [runId, setRunId] = useState(0);
  const [save, setSave] = useState<AegisSave>(() => loadSave());
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleDeploy = (id: string) => {
    setTankId(id);
    setRunId((n) => n + 1);
    setPhase("PLAYING");
  };

  const handleEnd = (r: BattleResult) => {
    setSave((current) => { const next = addBattleRewards(current, r); storeSave(next); return next; });
    setResult(r);
    setPhase("RESULT");
  };

  return (
    <div className="app-root">
      {phase === "MENU" && <MainMenu save={save} onStart={() => setPhase("TANK_SELECT")} onSettings={() => setSettingsOpen(true)} />}

      {phase === "TANK_SELECT" && (
        <TankSelect save={save} onSave={(next) => { storeSave(next); setSave(next); }} onSelect={handleDeploy} onBack={() => setPhase("MENU")} />
      )}

      {phase === "PLAYING" && <GameCanvas key={runId} tankId={tankId} onEnd={handleEnd} />}

      {phase === "RESULT" && result && (
        <ResultScreen
          result={result}
          onRetry={() => {
            setRunId((n) => n + 1);
            setPhase("PLAYING");
          }}
          onMenu={() => setPhase("MENU")}
        />
      )}
      {settingsOpen && <div className="settings-overlay"><div className="settings-panel">
        <div className="eyebrow">SYSTEM CONFIGURATION</div><h2>SETTINGS</h2>
        <label><span>Screen shake</span><input type="checkbox" checked={save.settings.screenShake} onChange={(e) => setSave((s) => ({ ...s, settings: { ...s.settings, screenShake: e.target.checked } }))} /></label>
        <label><span>Damage numbers</span><input type="checkbox" checked={save.settings.damageNumbers} onChange={(e) => setSave((s) => ({ ...s, settings: { ...s.settings, damageNumbers: e.target.checked } }))} /></label>
        <label><span>Quality</span><select value={save.settings.quality} onChange={(e) => setSave((s) => ({ ...s, settings: { ...s.settings, quality: e.target.value as AegisSave["settings"]["quality"] } }))}><option value="low">LOW</option><option value="medium">MEDIUM</option><option value="high">HIGH</option></select></label>
        <button type="button" className="btn btn-primary" onClick={() => { storeSave(save); setSettingsOpen(false); }}>SAVE & CLOSE</button>
      </div></div>}
    </div>
  );
}
