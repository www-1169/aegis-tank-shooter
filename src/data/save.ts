import type { BattleResult } from "../types";

export interface AegisSave {
  gold: number;
  bossCores: number;
  highScore: number;
  bestWave: number;
  totalKills: number;
  runs: number;
  unlockedTanks: string[];
  settings: {
    screenShake: boolean;
    damageNumbers: boolean;
    quality: "low" | "medium" | "high";
  };
}

const SAVE_KEY = "aegis-save-v1";

export const DEFAULT_SAVE: AegisSave = {
  gold: 0, bossCores: 0, highScore: 0, bestWave: 0, totalKills: 0, runs: 0,
  unlockedTanks: ["crimson"],
  settings: { screenShake: true, damageNumbers: true, quality: "high" },
};

export function loadSave(): AegisSave {
  try {
    const parsed = JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null") as Partial<AegisSave> | null;
    if (!parsed) return DEFAULT_SAVE;
    return { ...DEFAULT_SAVE, ...parsed, unlockedTanks: Array.from(new Set(["crimson", ...(parsed.unlockedTanks ?? [])])), settings: { ...DEFAULT_SAVE.settings, ...(parsed.settings ?? {}) } };
  } catch { return DEFAULT_SAVE; }
}

export function storeSave(save: AegisSave): void { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); }

export function addBattleRewards(save: AegisSave, result: BattleResult): AegisSave {
  return { ...save, gold: save.gold + result.gold, bossCores: save.bossCores + result.tokens, highScore: Math.max(save.highScore, result.score), bestWave: Math.max(save.bestWave, result.wave), totalKills: save.totalKills + result.kills, runs: save.runs + 1 };
}
