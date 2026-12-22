// 레시피의 드리퍼 이름(자유 글)을 몇 가지 종류로 묶는다. 위에서부터 먼저 맞는 규칙을 쓴다.
// 예) "UFO V3 드리퍼 + 하리오 스위치 받침" → UFO, "오레아 V3 + 전용 필터(웨이브 155 호환)" → 오레아
export interface DripperKind {
  key: string;
  label: string;
}

export const DRIPPER_KINDS: DripperKind[] = [
  { key: "v60", label: "하리오 V60" },
  { key: "neo", label: "하리오 V60 네오(스위치 받침 포함)" },
  { key: "switch", label: "하리오 스위치(침지 겸용)" },
  { key: "origami", label: "오리가미" },
  { key: "flat", label: "칼리타 웨이브·플랫 바텀" },
  { key: "ufo", label: "UFO(V2·V3)" },
  { key: "z1", label: "오레아 Z1·Z1 MK2" },
  { key: "orea", label: "오레아 V3·V4·O1" },
  { key: "trap", label: "사다리꼴(칼리타·페가수스 등)" },
  { key: "chemex", label: "케멕스" },
  { key: "clever", label: "클레버(침지)" },
  { key: "cone", label: "그 밖의 원뿔형(고노·카펙·그레이카노 등)" },
  { key: "aero", label: "에어로프레스" },
  { key: "other", label: "그 밖의 드리퍼(솔로·알파 등)" },
  { key: "any", label: "드리퍼 상관없음·미정" },
];

const RULES: [RegExp, string][] = [
  [/아무거나|상관없/, "any"],
  [/에어로프레스|aeropress/i, "aero"],
  [/또는 스위치/, "v60"], // 카스야 아이스 브루: V60 03이 기본
  // 스위치 받침을 함께 쓰는 레시피도 드리퍼 폴더에 모이도록 스위치보다 먼저 본다
  [/V60 네오|하리오 네오|neo/i, "neo"],
  [/ufo/i, "ufo"],
  [/오레아 Z1|orea z1/i, "z1"],
  [/오레아|orea/i, "orea"],
  [/스위치|switch/i, "switch"],
  [/클레버|clever/i, "clever"],
  [/오리가미|origami/i, "origami"],
  [/케멕스|chemex/i, "chemex"],
  [/고노|코니컬|딥27|컨투어|그레이카노|토네이도|피닉스|kono/i, "cone"],
  [/v60/i, "v60"],
  [/웨이브|플랫|에이프릴|디셈버|wave|april/i, "flat"],
  [/칼리타|사다리꼴|페가수스|멜리타|스테드패스트|kalita/i, "trap"],
  [/핸드드립$|^–$|^$/, "any"],
  [/원뿔형/, "cone"],
];

export function dripperKey(brewer: string | undefined | null): string {
  const b = (brewer ?? "").trim();
  for (const [re, key] of RULES) if (re.test(b)) return key;
  return "other";
}

export const dripperLabel = (key: string) => DRIPPER_KINDS.find((d) => d.key === key)?.label ?? key;

/** 기록의 '추출 방식' 칸에 넣을 값 */
export const methodOf = (brewer: string | undefined | null) => (dripperKey(brewer) === "aero" ? "AeroPress" : "핸드드립");
