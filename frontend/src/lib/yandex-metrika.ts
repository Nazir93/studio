/** Идентификатор JS-цели в кабинете Метрики (тип «JavaScript-событие»). */
export const YM_LEAD_SUBMIT_GOAL = "lead_submit";

declare global {
  interface Window {
    ym?: (
      counterId: number,
      method: string,
      ...args: unknown[]
    ) => void;
  }
}

function getMetrikaId(): number | null {
  const raw = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID?.trim();
  if (!raw) return null;
  const id = Number(raw);
  return Number.isFinite(id) ? id : null;
}

/**
 * Отправляет цель Метрики. Если передан callback — вызывается после отправки
 * (или по таймауту, если ym ещё не загрузился).
 */
export function reachYandexGoal(goal: string, onDone?: () => void): void {
  const id = getMetrikaId();
  const finish = () => {
    onDone?.();
  };

  if (!id || typeof window === "undefined" || typeof window.ym !== "function") {
    finish();
    return;
  }

  let settled = false;
  const safeFinish = () => {
    if (settled) return;
    settled = true;
    finish();
  };

  // Fallback, если callback Метрики не пришёл (блокировщик / сеть)
  const timer = window.setTimeout(safeFinish, 400);

  try {
    window.ym(id, "reachGoal", goal, undefined, () => {
      window.clearTimeout(timer);
      safeFinish();
    });
  } catch {
    window.clearTimeout(timer);
    safeFinish();
  }
}
