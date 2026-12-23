"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, ExternalLink, Minus, Plus, Ruler } from "lucide-react";
import { saveSettings, useStore } from "@/lib/store";
import { NumBox, PrimaryButton } from "@/components/ui";
import { CLICK_MAX, CLICK_MEASURED_MAX, CLICK_MIN, e55Of, e55Turns, fmtMicron, GRIND_ROWS, GRIND_SOURCE, isEstimated, micronOf } from "@/lib/grindGuide";

/** 클릭수를 움직여 μm 를 보는 상자 */
export function GrindDial({ click, onChange }: { click: number; onChange: (c: number) => void }) {
  const est = isEstimated(click);
  const step = "grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-bg active:bg-cream disabled:opacity-35";
  return (
    <div className="rounded-2xl border border-line bg-card p-4">
      <div className="flex items-center justify-between gap-2">
        <button type="button" aria-label="1클릭 곱게" className={step} disabled={click <= CLICK_MIN} onClick={() => onChange(click - 1)}>
          <Minus size={22} />
        </button>
        <div className="text-center" aria-live="polite">
          <div className="text-sm font-semibold text-sub">코만단테 C40 {click}클릭</div>
          <div className="text-[32px] font-extrabold leading-tight tabular-nums">
            <span className="text-lg font-bold">약 </span>
            {fmtMicron(micronOf(click))}
            <span className="text-lg font-bold">μm</span>
          </div>
          <div className={`text-xs font-semibold ${est ? "text-orange-700" : "text-sub"}`}>{est ? "추정값 (측정하지 않은 구간)" : "가이드값 (측정한 구간)"}</div>
        </div>
        <button type="button" aria-label="1클릭 굵게" className={step} disabled={click >= CLICK_MAX} onClick={() => onChange(click + 1)}>
          <Plus size={22} />
        </button>
      </div>
      <input
        type="range"
        aria-label="클릭수"
        min={CLICK_MIN}
        max={CLICK_MAX}
        step={1}
        value={click}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-8 w-full accent-accent"
      />
      <div className="flex justify-between text-[11px] text-sub">
        <span>곱게 {CLICK_MIN}</span>
        <span>굵게 {CLICK_MAX}</span>
      </div>
    </div>
  );
}

/** 지금 고른 C40 클릭수와 비슷한 굵기의 E55 눈금 */
export function E55Line({ click }: { click: number }) {
  const match = useStore((s) => s.settings.e55Match);
  const dial = e55Of(click, match);
  return (
    <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl border border-line bg-accent-soft px-4 py-3">
      <span>
        <span className="block text-sm font-semibold">비슷한 굵기의 스타시커 E55</span>
        <span className="block text-xs text-sub">{match ? "내 E55에 맞춘 값" : "같은 μm로 맞춘 값"}</span>
      </span>
      <span className="shrink-0 text-right">
        <span className="block text-xl font-extrabold tabular-nums">약 {dial}눈금</span>
        <span className="block text-xs text-sub">{e55Turns(dial)}</span>
      </span>
    </div>
  );
}

/** 비교 표: 한 줄 = 비슷한 굵기(C40 클릭 · μm · E55 눈금). 누르면 위 상자가 바뀐다 */
export function GrindTable({ click, onChange }: { click: number; onChange: (c: number) => void }) {
  const match = useStore((s) => s.settings.e55Match);
  const cols = "grid w-full grid-cols-[1fr_1.1fr_1.3fr] items-center gap-2 px-4";
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-card">
      <div className={`${cols} bg-cream py-2 text-xs font-semibold text-sub`}>
        <span>코만단테 C40</span>
        <span className="text-center">굵기(μm)</span>
        <span className="text-right">스타시커 E55{match ? " (내 기준)" : ""}</span>
      </div>
      {GRIND_ROWS.map((r) => {
        const on = r.click === click;
        return (
          <button
            key={r.click}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(r.click)}
            className={`${cols} min-h-11 border-t border-line text-sm tabular-nums ${on ? "bg-espresso text-white" : r.estimated ? "bg-cream/60" : ""}`}
          >
            <span className="text-left font-semibold">{r.click}클릭</span>
            <span className={`text-center text-xs ${on ? "" : "text-sub"}`}>
              {r.estimated && <span className={`mr-1 text-[11px] ${on ? "" : "text-orange-700"}`}>추정</span>}
              {fmtMicron(r.um)}
            </span>
            <span className="text-right font-semibold">
              {!match && <span className="font-normal">약 </span>}
              {e55Of(r.click, match)}눈금
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** 내 E55 보정: 같은 굵기로 갈린 C40 클릭수와 E55 숫자 한 쌍을 저장 */
export function E55Calibrate({ click }: { click: number }) {
  const match = useStore((s) => s.settings.e55Match);
  const [dial, setDial] = useState("");
  const v = Number(dial);
  const ok = dial.trim() !== "" && Number.isFinite(v) && v >= 0 && v <= 400;
  return (
    <div className="rounded-2xl border border-line bg-card p-4 text-sm">
      <p className="leading-relaxed">
        E55는 기기마다 영점이 달라요. 같은 원두를 C40 <b>{click}클릭</b>(위에서 고른 값)과 비슷한 굵기로 갈았을 때의 E55 숫자를 적으면 표 전체가 내 기기에 맞춰져요.
      </p>
      <div className="mt-3 grid grid-cols-[1fr_1fr] gap-2">
        <NumBox label={`C40 ${click}클릭과 같은 E55`} value={dial} onChange={setDial} placeholder={String(e55Of(click, match))} />
        <PrimaryButton
          type="button"
          disabled={!ok}
          onClick={async () => {
            await saveSettings({ e55Match: { click, dial: v } });
            setDial("");
          }}
        >
          맞추기
        </PrimaryButton>
      </div>
      <p className="mt-2 text-xs text-sub">한 바퀴를 넘으면 100을 더해요. 예: 한 바퀴 돌리고 눈금 16 → 116</p>
      {match && (
        <p className="mt-2 text-xs text-accent">
          지금 기준: C40 {match.click}클릭 = E55 {match.dial}{" "}
          <button type="button" className="min-h-9 px-1 underline" onClick={() => saveSettings({ e55Match: undefined })}>
            처음 값으로
          </button>
        </p>
      )}
    </div>
  );
}

export function E55Notes() {
  return (
    <div className="space-y-3 text-[13px] leading-relaxed">
      <ul className="list-disc space-y-1.5 rounded-2xl bg-cream py-3 pl-8 pr-4">
        <li>E55 눈금은 홈바리스타클럽에 올라온 E55 분쇄도 표에서 C40와 μm가 같은 자리를 찾은 값이에요. 50μm가 9눈금이에요.</li>
        <li>E55 표는 언스페셜티 분쇄도 가이드의 측정 방식, C40 표는 디플루이드 옴니 측정이라 같은 μm라도 실제 굵기는 다를 수 있어요.</li>
        <li>E55는 기기마다 영점이 달라요. 맛이나 굵기가 다르면 위의 ‘내 E55에 맞추기’로 옮겨 주세요.</li>
      </ul>
      <p className="px-1 text-xs text-sub">출처: 네이버 카페 홈바리스타클럽 게시글의 E55 눈금별 분쇄도 표(10~200눈금)</p>
    </div>
  );
}

export function GrindNotes() {
  return (
    <div className="space-y-3 text-[13px] leading-relaxed">
      <ul className="list-disc space-y-1.5 rounded-2xl bg-cream py-3 pl-8 pr-4">
        <li>정확한 측정값이 아닌 참고값이에요. 실제 세 대의 평균보다 약 23μm 크게 잡혀 있어요.</li>
        <li>1클릭에 평균 약 35μm씩 바뀌지만, 모든 클릭이 똑같이 움직이지는 않아요.</li>
        <li>같은 클릭수라도 그라인더끼리 평균 약 64μm(약 2클릭) 차이가 났어요. 다른 사람 레시피는 적힌 클릭수에서 시작해 맛보며 1~2클릭 조절해 보세요.</li>
        <li>{CLICK_MEASURED_MAX + 1}클릭부터는 측정하지 않고 같은 간격으로 이어 계산한 추정값이에요.</li>
        <li>원두와 로스팅 정도에 따라 달라질 수 있어요.</li>
      </ul>
      <p className="px-1 text-xs text-sub">
        측정: 코만단테 C40 3대, 디플루이드 옴니, 미디엄 라이트 로스팅 원두 12g, {CLICK_MIN}~{CLICK_MEASURED_MAX}클릭을 그라인더마다 10회 측정해 평균
      </p>
      <a
        href={GRIND_SOURCE.url}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2.5 text-sm active:bg-cream"
      >
        <ExternalLink size={15} className="shrink-0 text-sub" />
        <span className="min-w-0 flex-1 truncate">{GRIND_SOURCE.label}</span>
      </a>
    </div>
  );
}

/** 다른 화면에서 가이드로 가는 줄 */
export function GrindGuideLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/grind/" className={`flex items-center gap-2.5 rounded-2xl border border-line bg-card px-4 py-3 active:bg-cream ${className}`}>
      <Ruler size={18} className="shrink-0 text-accent" />
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">분쇄도 가이드</span>
        <span className="block truncate text-xs text-sub">코만단테 C40 μm · 스타시커 E55 비교</span>
      </span>
      <ChevronRight size={18} className="text-sub" />
    </Link>
  );
}
