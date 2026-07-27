'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

export type DailyLog = {
  completed: boolean;
  completedAt?: string;
  completedExercises: string[];
  sleep?: number;
  energy?: number;
  stiffness?: number;
  notes?: string;
};

type ProgressState = {
  logs: Record<string, DailyLog>;
};

const storageKey = 'routine-workout-progress-v1';
const emptyLog: DailyLog = {
  completed: false,
  completedExercises: [],
};

export function useWorkoutProgress() {
  const [state, setState] = useState<ProgressState>({ logs: {} });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored) setState(JSON.parse(stored) as ProgressState);
    } catch {
      window.localStorage.removeItem(storageKey);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(storageKey, JSON.stringify(state));
  }, [ready, state]);

  const updateLog = useCallback(
    (dateKey: string, update: Partial<DailyLog>) => {
      setState((current) => ({
        logs: {
          ...current.logs,
          [dateKey]: {
            ...emptyLog,
            ...current.logs[dateKey],
            ...update,
          },
        },
      }));
    },
    [],
  );

  const toggleExercise = useCallback((dateKey: string, exerciseId: string) => {
    setState((current) => {
      const log = { ...emptyLog, ...current.logs[dateKey] };
      const exists = log.completedExercises.includes(exerciseId);
      return {
        logs: {
          ...current.logs,
          [dateKey]: {
            ...log,
            completedExercises: exists
              ? log.completedExercises.filter((id) => id !== exerciseId)
              : [...log.completedExercises, exerciseId],
          },
        },
      };
    });
  }, []);

  const finishWorkout = useCallback(
    (dateKey: string, exerciseIds: string[]) => {
      setState((current) => ({
        logs: {
          ...current.logs,
          [dateKey]: {
            ...emptyLog,
            ...current.logs[dateKey],
            completed: true,
            completedAt: new Date().toISOString(),
            completedExercises: exerciseIds,
          },
        },
      }));
    },
    [],
  );

  const stats = useMemo(() => {
    const completedDates = Object.entries(state.logs)
      .filter(([, log]) => log.completed)
      .map(([date]) => date)
      .sort();
    const completedThisMonth = completedDates.filter((key) => {
      const now = new Date();
      return key.startsWith(
        `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`,
      );
    }).length;

    let streak = 0;
    const cursor = new Date();
    for (let index = 0; index < 366; index += 1) {
      const key = [
        cursor.getFullYear(),
        String(cursor.getMonth() + 1).padStart(2, '0'),
        String(cursor.getDate()).padStart(2, '0'),
      ].join('-');
      const day = cursor.getDay();
      if (state.logs[key]?.completed) streak += 1;
      else if (day !== 0 && day !== 4 && index > 0) break;
      cursor.setDate(cursor.getDate() - 1);
    }

    return { completedThisMonth, streak };
  }, [state.logs]);

  return {
    ready,
    logs: state.logs,
    stats,
    updateLog,
    toggleExercise,
    finishWorkout,
  };
}
