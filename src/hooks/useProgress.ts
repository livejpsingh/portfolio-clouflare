import { useCallback, useEffect, useState } from 'react';
import type { StageKey } from '../data/types';

const STORAGE_KEY = 'z2p-progress-v1';

type ProgressMap = Record<string, StageKey[]>;

function loadProgress(): ProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressMap>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors in private browsing
    }
  }, [progress]);

  const isStageDone = useCallback(
    (moduleId: string, stageKey: StageKey) => {
      return progress[moduleId]?.includes(stageKey) ?? false;
    },
    [progress],
  );

  const toggleStageDone = useCallback((moduleId: string, stageKey: StageKey) => {
    setProgress((prev) => {
      const current = prev[moduleId] ?? [];
      const next = current.includes(stageKey)
        ? current.filter((k) => k !== stageKey)
        : [...current, stageKey];
      return { ...prev, [moduleId]: next };
    });
  }, []);

  const completedStagesCount = Object.values(progress).reduce(
    (sum, stages) => sum + stages.length,
    0,
  );

  return { progress, isStageDone, toggleStageDone, completedStagesCount };
}
