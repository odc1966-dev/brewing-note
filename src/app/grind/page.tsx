"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useStore } from "@/lib/store";
import { CLICK_MAX, CLICK_MIN, e55Of, parseClicks } from "@/lib/grindGuide";
import { E55Calibrate, E55Line, E55Notes, GrindDial, GrindNotes, GrindTable } from "@/components/GrindGuide";
import { Header, Section } from "@/components/ui";

function Guide() {
  const c = Number(useSearchParams().get("c"));
  const brews = useStore((s) => s.brews);
  const gear = useStore((s) => s.gear);
  const match = useStore((s) => s.settings.e55Match);
  // 처음 값: 주소의 c → 가장 최근 C40 기록의 클릭수 → 25
  const [click, setClick] = useState(() => {
    if (Number.isInteger(c) && c >= CLICK_MIN && c <= CLICK_MAX) return c;
    for (const b of [...brews].sort((a, z) => z.createdAt - a.createdAt)) {
      const found = parseClicks(b.grind, gear.find((g) => g.kind === "grinder" && b.gearIds.includes(g.id))?.name);
      if (found) return Math.round(found.from);
    }
    return 25;
  });

  return (
    <div>
      <Header title="분쇄도 가이드" back />
      <div className="px-4">
        <p className="mb-3 px-1 text-sm text-sub">코만단테 C40와 스타시커 E55를 비슷한 굵기끼리 비교해요</p>
        <GrindDial click={click} onChange={setClick} />
        <E55Line click={click} />
        <Section title="같은 줄 = 비슷한 굵기">
          <p className="mb-2 px-1 text-xs text-sub">예: C40 {click}클릭으로 갈던 원두는 E55 {e55Of(click, match)}눈금에서 시작해 보세요. E55는 한 바퀴가 100눈금이에요.</p>
          <GrindTable click={click} onChange={setClick} />
        </Section>
        <Section title="내 E55에 맞추기">
          <E55Calibrate click={click} />
        </Section>
        <Section title="코만단테 읽는 법과 출처">
          <GrindNotes />
        </Section>
        <Section title="E55 읽는 법과 출처">
          <E55Notes />
        </Section>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Guide />
    </Suspense>
  );
}
