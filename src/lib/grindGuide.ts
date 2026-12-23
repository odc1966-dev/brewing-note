// 코만단테 C40 클릭수 → 분쇄도(μm) 가이드.
// 출처: 커디터(@coditor_) 인스타그램 2026-12-22. C40 3대·디플루이드 옴니·미디엄 라이트 원두 12g,
// 15~35클릭을 그라인더마다 10회 측정. 가이드식은 15클릭 = 470μm, 1클릭마다 +35μm.
// 정확한 측정값이 아닌 참고값이고 36클릭부터는 측정하지 않은 추정값이다.
export const GRIND_SOURCE = { label: "커디터(@coditor_) 인스타그램 · 2026-12-22", url: "https://www.instagram.com/p/DhRgkdNge-a/" };

export const CLICK_MIN = 15;
export const CLICK_MEASURED_MAX = 35;
export const CLICK_MAX = 40;

export const micronOf = (click: number) => Math.round(470 + (click - CLICK_MIN) * 35);
export const isEstimated = (click: number) => click > CLICK_MEASURED_MAX;
export const fmtMicron = (um: number) => um.toLocaleString("en-US");

export const GRIND_ROWS = Array.from({ length: CLICK_MAX - CLICK_MIN + 1 }, (_, i) => {
  const click = CLICK_MIN + i;
  return { click, um: micronOf(click), estimated: isEstimated(click) };
});

/** 장비 이름이 일반 C40 인지(C60·레드클릭스는 클릭 간격이 달라 제외) */
export const isC40 = (name?: string) => !!name && /코만단테|comandante|c40/i.test(name) && !/c60|레드|red/i.test(name);

export interface Clicks {
  from: number;
  to: number;
}

/**
 * 분쇄도 글에서 C40 클릭수를 찾는다. 확실하지 않으면 null.
 * 글에 코만단테·C40·MK4 가 적혀 있으면 그 뒤의 숫자를, 없으면 고른 그라인더가 C40 일 때만 맨 앞 숫자를 쓴다.
 */
export function parseClicks(text: string, grinderName?: string): Clicks | null {
  const parts = text.replace(/\([^)]*\)/g, " ").split(/\s·\s/);
  for (const [i, part] of parts.entries()) {
    const tail = part.split(/코만단테|comandante|c40|mk4/i);
    const named = tail.length > 1;
    if (!named && !(i === 0 && isC40(grinderName))) continue;
    const m = tail[tail.length - 1].trim().match(/^약?\s*(\d+(?:\.\d+)?)(?:\s*[~\-–]\s*(\d+(?:\.\d+)?))?\s*(?:클릭|clicks?)?$/i);
    if (!m) continue;
    const from = Number(m[1]);
    const to = m[2] ? Number(m[2]) : from;
    if (from < CLICK_MIN || to > CLICK_MAX || to < from) return null; // 가이드 표 밖
    return { from, to };
  }
  return null;
}

/** "약 820μm" / "약 680~820μm" / "약 1,345μm 추정" */
export function clicksToText({ from, to }: Clicks) {
  const um = from === to ? fmtMicron(micronOf(from)) : `${fmtMicron(micronOf(from))}~${fmtMicron(micronOf(to))}`;
  return `약 ${um}μm${isEstimated(to) ? " 추정" : ""}`;
}

// ── 스타시커 E55 비교 ──────────────────────────────
// 출처: 네이버 카페 홈바리스타클럽 글의 E55 눈금↔μm 표(언스페셜티 분쇄도 가이드 측정 방식, 사용자가 2026-12-23 제공).
// 표의 규칙: 400μm = 9눈금, 50μm 마다 +9눈금(10~200눈금, 약 400~1,460μm). C40 가이드와 μm 가 같은 눈금을 짝짓는다.
// 다이얼은 한 바퀴 100눈금이고, 두 표의 측정 방식이 달라 실제 굵기는 조금 어긋날 수 있다.
export interface E55Match {
  click: number;
  dial: number;
}

export const isE55 = (name?: string) => !!name && /e\s?-?55/i.test(name);

/** μm → E55 눈금(반올림 전) */
export const e55FromMicron = (um: number) => 9 + ((um - 400) * 9) / 50;

/** C40 클릭수와 μm 가 같은 E55 눈금. 내 E55 로 맞춘 값이 있으면 그 차이만큼 옮긴다 */
export function e55Of(click: number, match?: E55Match) {
  const shift = match ? match.dial - e55FromMicron(micronOf(match.click)) : 0;
  return Math.max(0, Math.round(e55FromMicron(micronOf(click)) + shift));
}

/** 116 → "한 바퀴 + 16" */
export function e55Turns(dial: number) {
  const t = Math.floor(dial / 100);
  const rest = dial % 100;
  if (!t) return "한 바퀴 안쪽";
  return `${t === 1 ? "한" : t === 2 ? "두" : t} 바퀴${rest ? ` + ${rest}` : ""}`;
}
