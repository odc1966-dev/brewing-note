// 사용자 제공 문서 「용챔 & 커디터(드리퍼 도감) 브루잉 레시피 총정리」(2026-12-02 받음)에서 옮긴 참고 레시피.
// 문서는 유튜브 영상을 정리한 2차 자료이고, 영상 원문과 하나하나 대조하지는 않았다(각 레시피 note 에 표시).
// 문서에 없는 값은 null. 물(water)은 단계 합계(희석·바이패스 포함)로 자동 계산한다.
// 제외: 에어로프레스·드립백·콜드브루, 숫자 없는 이론편(케멕스 1편), 이미 있는 호프만 1컵·카스야 4:6, 물량이 없는 스위치 5g.
import type { RecipeStep } from "./types";
import type { RefGroup, RefRecipe } from "./refRecipes";

export type Sp = [at: string | null, amount: number, styles?: string, memo?: string, label?: string];

const sec = (t: string) => {
  const [m, s] = t.split(":").map(Number);
  return m * 60 + s;
};

export function steps(spec: Sp[], bloom = true): RecipeStep[] {
  let n = 0;
  return spec.map((x, i) => {
    const isBloom = bloom && i === 0;
    if (!isBloom && !x[4]) n++;
    return {
      id: `s${i}`,
      label: x[4] ?? (isBloom ? "뜸 들이기" : `${n}차 푸어`),
      at: x[0] == null ? null : sec(x[0]),
      amount: x[1],
      styles: x[2] ? x[2].split(",") : [],
      duration: null,
      memo: x[3] ?? "",
    };
  });
}

/** 같은 양을 같은 간격으로 n번: every(5, 60, 40) → 0:00, 0:40, 1:20 … */
export function every(n: number, amount: number, gapSec: number, style = "서클푸어"): Sp[] {
  return Array.from({ length: n }, (_, i) => {
    const t = i * gapSec;
    return [`${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`, amount, i === 0 ? "" : style] as Sp;
  });
}

const DOC = "사용자 제공 문서 「용챔·커디터 브루잉 레시피 총정리」(2026-12) 값이에요. 영상 원문과는 아직 대조하지 않았어요.";
const CODITOR = "커디터 김승백(2022 KBrC 챔피언)";
const YONG = "용챔 정형용(2019 KBrC 챔피언)";
const coditorSrc = (title: string) => [{ label: `커디터 유튜브 [드리퍼 도감] — ${title}`, url: "https://www.youtube.com/@coditor" }];
const yongSrc = (title: string) => [{ label: `용챔 유튜브 — ${title}`, url: "https://www.youtube.com/@yongcham" }];

interface In {
  id: string;
  name: string;
  author: string;
  group: RefGroup;
  serve?: "HOT" | "ICE";
  brewer: string;
  dose: number;
  ice?: number | null;
  temp: number | null;
  tempNote?: string;
  grind?: RefRecipe["grind"];
  bean?: string;
  intent: string;
  st: Sp[];
  bloom?: boolean;
  total?: string;
  note?: string;
  sources?: RefRecipe["sources"];
  year?: number;
  country?: string;
}

function R(o: In): RefRecipe {
  const s = steps(o.st, o.bloom ?? true);
  return {
    id: o.id,
    name: o.name,
    author: o.author,
    group: o.group,
    year: o.year,
    country: o.country ?? "한국",
    serve: o.serve ?? "HOT",
    brewer: o.brewer,
    dose: o.dose,
    water: s.reduce((a, x) => a + (x.amount ?? 0), 0),
    ice: o.serve === "ICE" ? o.ice ?? null : undefined,
    temp: o.temp,
    tempNote: o.tempNote,
    grind: o.grind ?? {},
    bean: o.bean,
    intent: o.intent,
    steps: s,
    total: o.total,
    note: o.note ? `${o.note} ${DOC}` : DOC,
    sources: o.sources ?? [],
  };
}

const C = (o: Omit<In, "author" | "group"> & { ep: string }) =>
  R({ ...o, author: CODITOR, group: "coditor", sources: coditorSrc(o.ep) });
const Y = (o: Omit<In, "author" | "group"> & { ep: string }) =>
  R({ ...o, author: YONG, group: "yongcham", sources: yongSrc(o.ep) });

const COM = "코만단테";

export const DOC_RECIPES: RefRecipe[] = [
  // ───────── 커디터 [드리퍼 도감] ─────────
  C({
    ep: "케멕스 2편(실전 핫)", id: "cod-chemex-hot", name: "케멕스 실전 HOT", brewer: "케멕스 + 전용 사각 필터",
    dose: 22, temp: 85, tempNote: "미디엄 로스팅 기준 85°C", grind: { desc: "미리 분쇄(원문에 없음)" }, bean: "미디엄 블렌드(영상: 페이브 베이커리 아로마)",
    intent: "1차 직후 2초 교반으로 물길을 확보하고, 2·3차는 가운데로 부어요. 뜸은 다크 30초·라이트 40초.",
    st: [["0:00", 40, "", "35초"], ["0:35", 80, "서클푸어", "붓고 2초 교반"], ["1:15", 80, "센터푸어"], ["1:55", 70, "센터푸어"]], total: "약 2:30",
  }),
  C({
    ep: "케멕스 3컵", id: "cod-chemex3-hot", name: "케멕스 3컵 HOT(5·8·7·6)", brewer: "케멕스 3컵 + 3컵 전용 필터",
    dose: 14, temp: 93, grind: { grinder: COM, setting: "20클릭" }, bean: "인도네시아 내추럴(영상)",
    intent: "35초 간격으로 50·80·70·60g. 두꺼운 필터 면을 주둥이 쪽에 두고 먼저 린싱해요. 원두 15~16g으로 늘려도 돼요.",
    st: [["0:00", 50, ""], ["0:35", 80, "서클푸어", "2초 교반"], ["1:10", 70, "서클푸어"], ["1:45", 60, "서클푸어"]], total: "약 2:20",
  }),
  C({
    ep: "케멕스 3컵", id: "cod-chemex3-ice", serve: "ICE", name: "케멕스 3컵 ICE(5·8·7)", brewer: "케멕스 3컵 + 3컵 전용 필터",
    dose: 14, temp: 93, grind: { grinder: COM, setting: "20클릭" }, intent: "핫과 같은 세팅에서 마지막 4차만 빼요.",
    st: [["0:00", 50, ""], ["0:35", 80, "서클푸어", "2초 교반"], ["1:10", 70, "서클푸어"]], total: "약 2:00", note: "얼음 양은 문서에 없어요.",
  }),
  C({
    ep: "하리오 V60", id: "cod-v60-hot", name: "V60 HOT(60g × 5)", brewer: "하리오 V60-02 플라스틱(01 필터)",
    dose: 20, temp: 94, grind: { grinder: COM, setting: "37클릭" }, bean: "게이샤(영상)",
    intent: "40초마다 60g씩 다섯 번. 산뜻하게 마시려면 30초 간격으로 줄여요.",
    st: every(5, 60, 40), total: "3:10~3:15",
  }),
  C({
    ep: "하리오 V60", id: "cod-v60-ice", serve: "ICE", name: "V60 ICE(4·8·8)", brewer: "하리오 V60-02 플라스틱",
    dose: 20, temp: 93, grind: { grinder: COM, setting: "19~20클릭(영상 20)" },
    intent: "1차는 빠르게 붓고 스월, 2차는 가운데로. 얼음잔에 붓고 옆으로 저어 조금만 녹여 식혀요.",
    st: [["0:00", 40, "", "40초"], ["0:40", 80, "서클푸어", "빠르게 붓고 스월"], ["1:20", 80, "센터푸어"]], total: "약 2:15",
  }),
  C({
    ep: "오리가미 S", id: "cod-origami-1", name: "오리가미 S 1인용", brewer: "오리가미 S + 칼리타 웨이브 필터",
    dose: 17, temp: null, grind: { grinder: COM, setting: "30클릭" }, bean: "라이트(영상: 파나마 게이샤)",
    intent: "50g씩 다섯 번, 간격은 라이트 40초·미디엄 35초·다크 30초. 처음에 입자가 고르게 젖도록 빠르게 부어요.",
    st: every(5, 50, 40), total: "약 3:15",
  }),
  C({
    ep: "오리가미 S", id: "cod-origami-2", name: "오리가미 S 2인용", brewer: "오리가미 S + 칼리타 웨이브 필터",
    dose: 20, temp: null, grind: { grinder: COM, setting: "34클릭" }, intent: "40초 간격으로 80g씩 다섯 번.",
    st: every(5, 80, 40), note: "총 시간은 문서에 없어요.",
  }),
  C({
    ep: "칼리타 웨이브", id: "cod-wave185", name: "칼리타 웨이브 185 HOT", brewer: "칼리타 웨이브 185 + 웨이브 필터",
    dose: 19, temp: 85, grind: { grinder: COM, setting: "40클릭", desc: "1,074μm" }, bean: "미디엄 블렌드(영상)",
    intent: "35초 간격으로 60g씩 다섯 번 서클푸어. 필터를 살짝 든 채 벽면부터 린싱해요.",
    st: every(5, 60, 35), total: "약 3:00",
  }),
  C({
    ep: "칼리타 웨이브", id: "cod-wave155", name: "칼리타 웨이브 155 HOT", brewer: "칼리타 웨이브 155 + 웨이브 필터",
    dose: 15, temp: 93, grind: { grinder: COM, setting: "30클릭", desc: "869μm" }, bean: "라이트(영상: 게이샤)",
    intent: "40초 간격으로 50g씩 다섯 번. 마지막 붓기는 조금 굵고 과감하게.",
    st: every(5, 50, 40), total: "3:00~3:20",
  }),
  C({
    ep: "하리오 페가수스", id: "cod-pegasus-l", name: "페가수스(대) HOT", brewer: "하리오 페가수스 대 + 사다리꼴 필터",
    dose: 21, temp: 82, tempNote: "80~85°C", grind: { desc: "매우 굵게" }, bean: "미디엄 블렌드(영상)",
    intent: "추출구 2개 사다리꼴. 40초 간격으로 100g씩 세 번 서클푸어.",
    st: every(3, 100, 40), bloom: false, total: "약 2:01~2:10",
  }),
  C({
    ep: "하리오 페가수스", id: "cod-pegasus-s", name: "페가수스(소) HOT", brewer: "하리오 페가수스 소 + 사다리꼴 필터",
    dose: 17, temp: 85, grind: { desc: "대 사이즈보다 조금 곱게" }, intent: "30초 간격으로 50·100·100g.",
    st: [["0:00", 50, ""], ["0:30", 100, "서클푸어"], ["1:00", 100, "서클푸어"]], total: "약 1:50",
  }),
  C({
    ep: "타라치네 코니컬30", id: "cod-conical30", name: "타라치네 코니컬30 10g(3544)", brewer: "타라치네 코니컬30 + V60 필터 반 접기",
    dose: 10, temp: 93, grind: { grinder: COM, setting: "레드클릭스 25클릭(일반 C40 15클릭)" },
    intent: "입구가 좁아 마지막 4차는 과교반을 막으려고 가운데로 부어요.",
    st: [["0:00", 30, "서클푸어", "30초"], ["0:30", 50, "서클푸어"], ["0:50", 40, "서클푸어"], ["1:10", 40, "센터푸어"]], total: "약 1:40",
  }),
  C({
    ep: "카펙 딥27", id: "cod-deep27-ice", serve: "ICE", name: "카펙 딥27 10g ICE(354)", brewer: "카펙 딥27 + 전용 필터",
    dose: 10, temp: null, grind: { grinder: "코만단테 C60(바라쿠다)", setting: "20클릭(일반 C40 18클릭)" }, bean: "페루 게이샤 워시드(영상)",
    intent: "유리컵에 바로 내린 뒤 얼음을 넣고 바스푼으로 잔 바깥 면을 돌려 식혀요.",
    st: [["0:00", 30, "", "40초"], ["0:40", 50, "서클푸어"], ["1:10", 40, "서클푸어"]], total: "1:40",
  }),
  C({
    ep: "오레아 V3", id: "cod-orea-v3", name: "오레아 V3 HOT(58755)", brewer: "오레아 V3 + 오레아 전용 필터(웨이브 155 호환)",
    dose: 19, temp: 94, grind: { grinder: "코만단테 C40", setting: "30클릭(C60은 32클릭)" }, bean: "콜롬비아 내추럴(영상)",
    intent: "30초 간격 서클푸어로 50·80·70·50·50g. 마지막 5~10g은 가운데로 부어도 돼요. 원두 18~20g으로 조절 가능.",
    st: [["0:00", 50, ""], ["0:30", 80, "서클푸어"], ["1:00", 70, "서클푸어"], ["1:30", 50, "서클푸어"], ["2:00", 50, "서클푸어"]], total: "약 2:10",
  }),
  C({
    ep: "하리오 스위치", id: "cod-switch-hybrid", name: "스위치 하이브리드 HOT(6·14·5·5)", brewer: "하리오 V60 스위치 + V60 필터",
    dose: 17, temp: 93, grind: { grinder: "코만단테 C40", setting: "30클릭", desc: "700~800μm 환산" }, bean: "페루 워시드(영상)",
    intent: "닫은 채 뜸과 1차를 담갔다가 1:15에 열고, 나머지는 열린 채 부어요. 스위치를 닫고 물을 채워 린싱해요.",
    st: [["0:00", 60, "", "스위치 닫고 40초"], ["0:40", 140, "서클푸어", "닫은 채로. 1:15에 스위치 열기"], ["1:20", 50, "서클푸어", "열린 채 넓게"], ["2:00", 50, "서클푸어"]], total: "2:30~2:40",
  }),
  C({
    ep: "뉴 고노", id: "cod-kono-hot", name: "뉴 고노 HOT(5668)", brewer: "뉴 고노 1~2인용 + 전용 필터",
    dose: 15, temp: 85, grind: { grinder: "코만단테 C40", setting: "23클릭" }, bean: "브라질 펄프드 내추럴 미디엄(영상)",
    intent: "30초 간격으로 50·60·60·80g, 마지막은 가운데로. 필터 끝을 뾰족하게 접어 손잡이 쪽에 둬요.",
    st: [["0:00", 50, ""], ["0:30", 60, "서클푸어"], ["1:00", 60, "서클푸어"], ["1:30", 80, "센터푸어"]], total: "약 2:20",
  }),
  C({
    ep: "뉴 고노", id: "cod-kono-ice", serve: "ICE", name: "뉴 고노 ICE(566)", brewer: "뉴 고노 1~2인용 + 전용 필터",
    dose: 15, temp: 85, grind: { grinder: "코만단테 C40", setting: "13클릭(핫보다 10클릭 곱게)" },
    intent: "35초 간격으로 50·60·60g. 얼음 위로 바로 붓지 말고 잔 벽을 따라 천천히 부어 식혀요.",
    st: [["0:00", 50, ""], ["0:35", 60, "서클푸어"], ["1:10", 60, "서클푸어"]], total: "약 2:30",
  }),
  C({
    ep: "오레아 Z1", id: "cod-orea-z1-hot", name: "오레아 Z1 10g HOT", brewer: "오레아 Z1 + 시바리스트 필터 + 멜로 드립 어시스트",
    dose: 10, temp: null, grind: { grinder: "코만단테 C60", setting: "23클릭(C40 20클릭)" }, bean: "콜롬비아 게이샤(영상)",
    intent: "바이패스 없는 구조라 린싱하지 않고, 드립 어시스트를 올려 30초마다 40g씩 다섯 번.",
    st: every(5, 40, 30), total: "2:30",
  }),
  C({
    ep: "오레아 Z1", id: "cod-orea-z1-ice", serve: "ICE", name: "오레아 Z1 10g ICE", brewer: "오레아 Z1 + 시바리스트 필터",
    dose: 10, temp: null, intent: "35초 간격으로 40g씩 세 번(구두 안내).",
    st: every(3, 40, 35), note: "분쇄도·수온·총 시간은 문서에 없어요.",
  }),
  C({
    ep: "UFO 드리퍼", id: "cod-ufo-hot", name: "UFO HOT(60g × 4)", brewer: "UFO 드리퍼 + 전용 필터",
    dose: 14.5, temp: 94, grind: { grinder: "코만단테 C40", setting: "31클릭" }, bean: "에티오피아 슈퍼 내추럴(영상)",
    intent: "80도로 넓은 드리퍼라 40초마다 60g을 빠르게 서클푸어해요.",
    st: every(4, 60, 40), total: "2:30",
  }),
  C({
    ep: "UFO 드리퍼", id: "cod-ufo-ice", serve: "ICE", name: "UFO ICE(60g × 3)", brewer: "UFO 드리퍼 + 전용 필터",
    dose: 14.5, temp: 94, grind: { grinder: "코만단테 C40", setting: "21클릭" },
    intent: "40초마다 60g씩 세 번, 2:00에 드리퍼를 빼고 얼음잔에서 바스푼으로 살짝 녹여요.",
    st: every(3, 60, 40), total: "2:00",
  }),
  C({
    ep: "에이프릴 드리퍼", id: "cod-april-hot", name: "에이프릴 HOT(4764)", brewer: "에이프릴 드리퍼 + 웨이브 필터",
    dose: 14, temp: 92, grind: { grinder: "코만단테 C40", setting: "27클릭" }, bean: "콜롬비아 게이샤(영상)",
    intent: "30초 간격 서클푸어로 40·70·60·40g. 바닥 위주로 린싱해 주름을 살려요.",
    st: [["0:00", 40, ""], ["0:30", 70, "서클푸어"], ["1:00", 60, "서클푸어"], ["1:30", 40, "서클푸어"]], total: "2:30",
  }),
  C({
    ep: "에이프릴 드리퍼", id: "cod-april-ice", serve: "ICE", name: "에이프릴 ICE(476)", brewer: "에이프릴 드리퍼 + 웨이브 필터",
    dose: 14, temp: 92, grind: { grinder: "코만단테 C40", setting: "19클릭" }, intent: "핫에서 마지막 40g만 빼요.",
    st: [["0:00", 40, ""], ["0:30", 70, "서클푸어"], ["1:00", 60, "서클푸어"]], total: "약 1:50",
  }),
  C({
    ep: "하리오 V60 네오", id: "cod-neo-hot", name: "V60 네오 HOT(6·7·7·5·5)", brewer: "하리오 V60 네오 + 하리오 필터",
    dose: 18, temp: 94, tempNote: "라이트 로스팅 기준", grind: { grinder: "코만단테 C40", setting: "24클릭" }, bean: "과테말라 게이샤 워시드(영상)",
    intent: "리브가 촘촘해 빨리 빠지는 드리퍼. 30초 간격으로 60·70·70·50·50g, 4차에 막히면 가운데로.",
    st: [["0:00", 60, ""], ["0:30", 70, "서클푸어"], ["1:00", 70, "서클푸어"], ["1:30", 50, "서클푸어"], ["2:00", 50, "서클푸어"]], total: "2:30",
  }),
  C({
    ep: "하리오 V60 네오", id: "cod-neo-ice", serve: "ICE", name: "V60 네오 ICE(6·7·7)", brewer: "하리오 V60 네오 + 하리오 필터",
    dose: 18, temp: 94, grind: { grinder: "코만단테 C40", setting: "19클릭" }, intent: "핫과 같고 3차(200g)까지만 부어요.",
    st: [["0:00", 60, ""], ["0:30", 70, "서클푸어"], ["1:00", 70, "서클푸어"]],
  }),
  C({
    ep: "미스터 클레버", id: "cod-clever-hot", name: "클레버 HOT(4분 침지)", brewer: "미스터 클레버 3~4인용 + 사다리꼴 필터",
    dose: 20, temp: null, grind: { grinder: "코만단테 C40", setting: "35~40클릭(영상 40)" }, bean: "콜롬비아 내추럴(영상)",
    intent: "물을 한 번에 붓고 15번 저은 뒤 뚜껑 덮고 4분, 서버에 올려 1분쯤 빼요. 과다 추출을 막으려고 빼는 시간은 1분 안팎.",
    st: [["0:00", 300, "", "한 번에 붓고 15회 젓기, 4분 담근 뒤 서버에 올려 약 1분 배수", "붓기(침지)"]], bloom: false, total: "약 5:00",
  }),
  C({
    ep: "미스터 클레버", id: "cod-clever-ice", serve: "ICE", name: "클레버 ICE(4분 침지)", brewer: "미스터 클레버 3~4인용 + 사다리꼴 필터",
    dose: 20, temp: null, grind: { grinder: "코만단테 C40", setting: "20~25클릭(영상 20)" },
    intent: "물 200g을 붓고 20번 저은 뒤 4분, 1분쯤 빼요.",
    st: [["0:00", 200, "", "붓고 20회 젓기, 4분 담근 뒤 약 1분 배수", "붓기(침지)"]], bloom: false, total: "약 5:00",
  }),

  // ───────── 용챔(정형용) ─────────
  Y({
    ep: "푸어오버 원두 10g", id: "yong-v60-10g", name: "V60 10g HOT", brewer: "하리오 V60 02 세라믹",
    dose: 10, temp: 96, tempNote: "라이트 96~98°C, 배전도 높으면 94~95°C", grind: { grinder: COM, setting: "28클릭" },
    intent: "초당 5~6g 유량을 유지하고, 마지막 170g 구간은 높은 낙차로 가운데 부어요.",
    st: [["0:00", 30, "", "30초"], ["0:30", 40, "서클푸어"], ["0:55", 60, "서클푸어"], ["1:20", 40, "센터푸어", "높은 낙차"]], total: "2:10~2:30",
  }),
  Y({
    ep: "라이트 로스트 V60 16g", id: "yong-v60-16g", name: "V60 16g 라이트 HOT", brewer: "하리오 V60 + 카펙 T90 미디엄 필터",
    dose: 16, temp: 96, tempNote: "95~97°C", grind: { grinder: "EK43 / 코만단테", setting: "EK43 순정 11~11.5 · 코만단테 29클릭" },
    intent: "2차는 굵은 물줄기로 터뷸런스, 260g부터 가운데로, 끝나고 스월. 물은 아이시스 8.0이나 평창수 권장.",
    st: [["0:00", 50, "", "35~40초"], ["0:35", 60, "서클푸어"], ["1:05", 70, "서클푸어", "굵은 물줄기"], ["1:35", 50, "서클푸어"], ["2:00", 40, "센터푸어"]], total: "2:40~3:20",
  }),
  Y({
    ep: "라이트 로스트 V60 아이스 17g", id: "yong-v60-17g-ice", serve: "ICE", name: "V60 17g 라이트 ICE(1:11)", brewer: "하리오 V60",
    dose: 17, temp: null, grind: { grinder: "코만단테 / EK43", setting: "코만단테 27클릭 · EK43 핫보다 0.5칸 곱게" },
    intent: "서버에 얼음 없이 다 내린 뒤 얼음 가득한 잔에 한 번에 부어요.",
    st: [["0:00", 45, "", "40초"], ["0:40", 45, "서클푸어"], ["1:10", 45, "서클푸어"], ["1:40", 30, "서클푸어"], ["2:05", 22, "서클푸어"]], total: "약 2:50",
  }),
  Y({
    ep: "HOT 15g NEW Ver", id: "yong-v60-15g-hot", name: "V60 15g 라이트 NEW HOT(1:16)", brewer: "하리오 V60 02 + 카펙 TH-3·아바카 필터",
    dose: 15, temp: 94, tempNote: "94~96°C",
    grind: { grinder: "EK43 / 코만단테", setting: "EK43 영점 14(순정 13~13.5) · 코만단테 MK4 28클릭(MK3 30)" },
    intent: "찬기만 가실 정도로 가볍게 린싱. 1~2차는 굵고 빠르게, 3차는 가늘고 천천히(230g부터 가운데).",
    st: [["0:00", 45, "", "40초"], ["0:40", 70, "서클푸어", "굵고 빠르게"], ["1:10", 75, "서클푸어", "굵고 빠르게"], ["1:45", 50, "센터푸어", "가늘고 천천히"]], total: "2:45",
  }),
  Y({
    ep: "ICE 15g NEW Ver", id: "yong-v60-15g-ice", serve: "ICE", name: "V60 15g 라이트 NEW ICE(1:11)", brewer: "하리오 V60 02 + 카펙 TH-3·아바카 필터",
    dose: 15, temp: 94,
    grind: { grinder: "여러 그라인더", setting: "오드2 7 · K-Ultra 7 · K6 75클릭 · EK43 영점 11.5 · 코만단테 MK4 24클릭(MK3 26)" },
    intent: "핫보다 곱게 갈아 1:11로 진하게 내려요.",
    st: [["0:00", 40, "", "35초"], ["0:35", 45, "서클푸어"], ["1:10", 45, "서클푸어"], ["1:45", 35, "서클푸어"]], total: "약 2:10",
  }),
  Y({
    ep: "HOT 20g 용챔 Ver", id: "yong-v60-20g-hot", name: "V60 20g 용챔 Ver HOT(1:15)", brewer: "하리오 V60",
    dose: 20, temp: 92, tempNote: "92~93°C",
    grind: { grinder: "여러 그라인더", setting: "EK43 12~12.5 · 오드2 7.5~8 · K-Ultra 7.5~8 · K6 80~85 · 키누 27~28 · 코만단테 MK4 27~28(MK3 30)" },
    intent: "35초마다 60g씩 다섯 번, 끝나고 물 10g을 더해요. 교반할 때 블룸 툴을 권해요.",
    st: [...every(5, 60, 35), [null, 10, "", "바이패스 10g", "희석"]], total: "3:00~3:30",
  }),
  Y({
    ep: "ICE 20g 용챔 Ver", id: "yong-v60-20g-ice", serve: "ICE", name: "V60 20g 용챔 Ver ICE(1:10)", brewer: "하리오 V60",
    dose: 20, temp: 91, tempNote: "91~92°C",
    grind: { grinder: "여러 그라인더", setting: "EK43 11.5~12 · 오드2 7~7.5 · K-Ultra 7~7.5 · K6 70~75 · 키누 25~26 · 코만단테 MK4 27~28(영상 28)" },
    intent: "35초마다 40g씩 다섯 번.",
    st: every(5, 40, 35), total: "약 3:00",
  }),
  Y({
    ep: "원푸어 HOT 20g", id: "yong-onepour-hot", name: "초보자 원푸어 HOT", brewer: "하리오 V60",
    dose: 20, temp: 95, grind: { grinder: COM, setting: "26클릭" }, intent: "뜸 40초 뒤 나머지 240g을 한 번에.",
    st: [["0:00", 60, "", "40초"], ["0:40", 240, "서클푸어", "한 번에"]], total: "약 2:00",
  }),
  Y({
    ep: "원푸어 ICE 20g", id: "yong-onepour-ice", serve: "ICE", name: "초보자 원푸어 ICE", brewer: "하리오 V60",
    dose: 20, temp: 94, grind: { grinder: COM, setting: "26클릭" }, intent: "뜸 40초와 스푼 저어 주기 뒤 160g을 한 번에.",
    st: [["0:00", 60, "", "40초, 스푼으로 저어 주기"], ["0:40", 160, "서클푸어", "한 번에"]], total: "1:55",
  }),
  Y({
    ep: "간편 HOT 20g", id: "yong-easy-hot", name: "간편 20g HOT", brewer: "하리오 V60",
    dose: 20, temp: 96, grind: { grinder: "여러 그라인더", setting: "EK43 순정 10~10.5 · 코만단테 26클릭 · 엔코 16~18 · 오드 3.25", desc: "950μm" },
    intent: "뜸 45초 뒤 원푸어.",
    st: [["0:00", 50, "", "45초"], ["0:45", 250, "서클푸어", "한 번에"]], total: "2:00~2:20",
  }),
  Y({
    ep: "간편 ICE 20g", id: "yong-easy-ice", serve: "ICE", name: "간편 20g ICE", brewer: "하리오 V60",
    dose: 20, temp: null, grind: { grinder: "여러 그라인더", setting: "코만단테 24클릭 · 엔코 14~16 · 오드 2.75~3" },
    intent: "뜸 45초와 저어 주기 뒤 원푸어.",
    st: [["0:00", 50, "", "45초, 저어 주기"], ["0:45", 170, "서클푸어", "한 번에"]], total: "2:00~2:20",
  }),
  Y({
    ep: "평창수 HOT 18g", id: "yong-pyeongchang-hot", name: "평창수 18g HOT", brewer: "하리오 V60",
    dose: 18, temp: null, grind: { grinder: COM, setting: "26클릭" }, intent: "평창수에 맞춘 다섯 번 나눠 붓기.",
    st: [["0:00", 50, "", "45초"], [null, 70, "서클푸어"], [null, 70, "서클푸어"], [null, 50, "서클푸어"], [null, 50, "서클푸어"]], total: "약 3:00",
    note: "2차부터의 시각은 문서에 없어요.",
  }),
  Y({
    ep: "평창수 ICE 20g", id: "yong-pyeongchang-ice", serve: "ICE", name: "평창수 20g ICE", brewer: "하리오 V60",
    dose: 20, temp: null, grind: { grinder: COM, setting: "24클릭" }, intent: "평창수에 맞춘 다섯 번 나눠 붓기.",
    st: [["0:00", 50, "", "50초"], [null, 50, "서클푸어"], [null, 50, "서클푸어"], [null, 35, "서클푸어"], [null, 35, "서클푸어"]], total: "약 3:00",
    note: "2차부터의 시각은 문서에 없어요.",
  }),
  Y({
    ep: "초보자 미디엄 HOT 18g", id: "yong-medium-hot", name: "미디엄 로스트 18g HOT(1:14.5)", brewer: "하리오 V60",
    dose: 18, temp: 93, grind: { grinder: "여러 그라인더", setting: "EK43 순정 10.5~11 · 코만단테 28클릭 · 엔코 18~20 · 오드 3.75" },
    intent: "디펙트 빈 골라내기와 채프 날리기를 먼저, 물줄기는 부드럽게.",
    st: [["0:00", 40, "", "40초"], ["0:40", 70, "서클푸어"], ["1:10", 100, "서클푸어"], ["1:45", 50, "서클푸어"]], total: "약 2:20",
  }),
  Y({
    ep: "초보자 미디엄 ICE 20g", id: "yong-medium-ice", serve: "ICE", name: "미디엄 로스트 20g ICE(1:10)", brewer: "하리오 V60",
    dose: 20, temp: 93, grind: { grinder: "여러 그라인더", setting: "EK43 순정 10~10.5 · 코만단테 26클릭 · 엔코 16~18 · 오드 3.25", desc: "900μm" },
    intent: "부드러운 물줄기로 네 번.",
    st: [["0:00", 35, "", "45초"], ["0:45", 65, "서클푸어"], ["1:15", 70, "서클푸어"], ["1:50", 30, "서클푸어"]], total: "약 2:10",
  }),
  Y({
    ep: "다크 20g NEW", id: "yong-dark-20g", name: "다크 로스트 20g NEW(+바이패스)", brewer: "하리오 V60 01 세라믹 + 킨토·카펙 다크 필터",
    dose: 20, temp: 90, grind: { grinder: "EK43 / 코만단테", setting: "EK43 13 · 코만단테 MK4 28클릭(MK3 30)" },
    intent: "린싱 없이 1:10으로 진하게 내리고 물 40g을 더해요.",
    st: [["0:00", 40, "", "40초"], ["0:40", 50, "서클푸어"], ["1:05", 50, "서클푸어"], ["1:30", 30, "서클푸어"], ["1:50", 30, "서클푸어"], [null, 40, "", "바이패스 40g", "희석"]],
  }),
  Y({
    ep: "블렌드 HOT 25g", id: "yong-blend-hot", name: "블렌드 25g HOT(+70°C 바이패스)", brewer: "하리오 V60",
    dose: 25, temp: 90, grind: { grinder: "여러 그라인더", setting: "코만단테 MK4 29클릭 · EK43 12.5~13 · 엔코 20~22 · 오드 4.25", desc: "1100~1200μm" },
    intent: "250g을 내린 뒤 70°C 물 75g을 더해요.",
    st: [["0:00", 40, ""], [null, 70, "서클푸어"], [null, 70, "서클푸어"], [null, 70, "서클푸어"], [null, 75, "", "70°C 물 75g", "희석"]],
    note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "블렌드 ICE 25g", id: "yong-blend-ice", serve: "ICE", name: "블렌드 25g ICE", brewer: "하리오 V60",
    dose: 25, temp: 90, grind: { grinder: "여러 그라인더", setting: "코만단테 MK4 27클릭 · EK43 12~12.5 · 엔코 19~21 · 오드 4", desc: "1000~1100μm" },
    intent: "200g을 내린 뒤 아이스볼로 식혀요.",
    st: [["0:00", 40, ""], [null, 60, "서클푸어"], [null, 50, "서클푸어"], [null, 50, "서클푸어"]], note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "에페이오스 다크 ICE 25g", id: "yong-epeios-dark-ice", serve: "ICE", name: "다크 25g ICE(에페이오스)", brewer: "하리오 V60",
    dose: 25, temp: 90,
    grind: { grinder: "여러 그라인더", setting: "에페이오스 55클릭 · EK43 13.5~14 · 오드2 8~8.25 · K-Ultra 8 · K6 95 · 키누 25~30 · 코만단테 28", desc: "1050~1100μm" },
    intent: "린싱 없이 80g으로 예열하고 다섯 번 나눠 부어요.",
    st: [["0:00", 40, ""], [null, 50, "서클푸어"], [null, 40, "서클푸어"], [null, 30, "서클푸어"], [null, 20, "서클푸어"]], total: "2:20~2:30",
    note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "알파 HOT 15g", id: "yong-alpha-hot", name: "하리오 알파 15g HOT", brewer: "하리오 알파(세라믹) + 카펙 T90",
    dose: 15, temp: 92, tempNote: "라이트 92~93°C",
    grind: { grinder: "여러 그라인더", setting: "EK43 11~11.5 · 오드2·K-Ultra 6.5~7 · K6 70~75 · 키누 24~25 · 코만단테 MK4 23~24(MK3 25, 에티·케냐 26)" },
    intent: "블룸 툴 활용을 권해요. 끝나고 물 10g을 더해요.",
    st: [["0:00", 40, "", "40초"], ["0:40", 70, "서클푸어"], ["1:15", 80, "서클푸어"], ["1:45", 40, "서클푸어"], [null, 10, "", "바이패스 10g", "희석"]], total: "약 2:30",
  }),
  Y({
    ep: "알파 ICE 16g", id: "yong-alpha-ice", serve: "ICE", name: "하리오 알파 16g ICE", brewer: "하리오 알파(세라믹) + 카펙 T90",
    dose: 16, temp: 92, grind: { grinder: "여러 그라인더", setting: "핫보다 EK43·K-Ultra 1칸, 오드2 0.75~1, K6 10클릭, 코만단테 2클릭 곱게" },
    intent: "서버에 얼음을 받쳐(파라곤 효과) 내려요.",
    st: [["0:00", 40, "", "35초, 서버에 얼음"], ["0:35", 40, "서클푸어"], ["1:10", 45, "서클푸어"], ["1:45", 25, "서클푸어"]], total: "2:00~2:30",
    note: "서버 얼음 양은 문서에 없어요.",
  }),
  Y({
    ep: "스위치 10g HOT", id: "yong-switch-10g-hot", name: "스위치 10g 완전 침지 HOT", brewer: "하리오 스위치",
    dose: 10, temp: 95, grind: { grinder: "여러 그라인더", setting: "EK43s 12 · 코만단테 MK4 26~27 · 엔코 18~20 · 오드 3.75", desc: "950~1000μm" },
    intent: "스위치를 닫고 물을 먼저 부은 뒤 원두를 넣어 5번 젓고, 2분 뒤 다시 5번 젓고 열어요.",
    st: [["0:00", 150, "", "스위치 닫고 물 먼저, 원두 넣고 5회 젓기. 2분 뒤 5회 젓고 열기", "붓기(침지)"]], bloom: false, total: "2:50~3:00",
  }),
  Y({
    ep: "스위치 10g ICE", id: "yong-switch-10g-ice", serve: "ICE", name: "스위치 10g 완전 침지 ICE", brewer: "하리오 스위치",
    dose: 10, temp: 96, grind: { grinder: "여러 그라인더", setting: "EK43 순정 10.5~11 · MK4 24~26 · 엔코 16~18 · 오드1 3.25", desc: "900~950μm" },
    intent: "핫과 같은 방식으로 2분 담갔다가 열고 얼음잔에 식혀요.",
    st: [["0:00", 110, "", "스위치 닫고 물 먼저, 원두 넣고 5회 젓기. 2분 뒤 열기", "붓기(침지)"]], bloom: false,
  }),
  Y({
    ep: "스위치 하이브리드 HOT 20g", id: "yong-switch-hybrid-hot", name: "스위치 하이브리드 20g HOT", brewer: "하리오 스위치 02",
    dose: 20, temp: 94, grind: { grinder: "여러 그라인더", setting: "MK4 26 · EK43 순정 12.5~13 · 엔코 20~22 · 오드 4.25 · 오드2 7.5", desc: "1100~1200μm" },
    intent: "열고 흘려 내린 뒤 1:30에 닫고 담가요. 2:00에 상온수 20g, 2:20에 열어요.",
    st: [["0:00", 50, "", "스위치 연 채로 40초"], ["0:40", 150, "서클푸어"], ["1:30", 80, "", "스위치 닫고", "2차 푸어(담그기)"], ["2:00", 20, "", "상온수 20g, 2:20에 열기", "상온수"]], total: "약 3:00",
  }),
  Y({
    ep: "스위치 하이브리드 ICE 20g", id: "yong-switch-hybrid-ice", serve: "ICE", name: "스위치 하이브리드 20g ICE", brewer: "하리오 스위치 02",
    dose: 20, temp: 94, grind: { grinder: "여러 그라인더", setting: "MK4 24 · EK43 11.5~12 · 엔코 18~20 · 오드 2.75", desc: "950~1050μm" },
    intent: "핫과 같은 타이밍으로 50·70·(닫고)70g, 상온수 10g.",
    st: [["0:00", 50, "", "스위치 연 채로 40초"], ["0:40", 70, "서클푸어"], ["1:30", 70, "", "스위치 닫고", "2차 푸어(담그기)"], ["2:00", 10, "", "상온수 10g, 2:20에 열기", "상온수"]],
  }),
  Y({
    ep: "핫/아이스 겸용 20g", id: "yong-switch-both", name: "스위치 겸용 20g(재투입)", brewer: "하리오 스위치 02",
    dose: 20, temp: 93, grind: { grinder: "코만단테 / EK43", setting: "MK4 29클릭 · EK43s 12", desc: "1100~1200μm" },
    intent: "다 빠진 추출액을 스위치를 닫고 다시 부었다가 열어요. 핫은 70~75°C 물 60g을 더하고, 아이스는 얼음으로 식혀요.",
    st: [["0:00", 50, ""], [null, 150, "서클푸어", "다 빠지면 닫고 추출액 다시 붓기, 그다음 열기"], [null, 60, "", "핫만: 70~75°C 물 60g", "희석"]],
  }),
  Y({
    ep: "스위치 HOT 17g", id: "yong-switch-17g", name: "스위치 17g HOT(초반만 닫기)", brewer: "하리오 스위치",
    dose: 17, temp: 95, tempNote: "95~96°C", grind: { grinder: "코만단테 / EK43", setting: "코만단테 29클릭 · EK43 11.5~12", desc: "950μm" },
    intent: "뜸 들이기 처음 6~10초만 스위치를 닫았다가 열고 내려요.",
    st: [["0:00", 50, "", "처음 6~10초만 닫기"], [null, 70, "서클푸어"], [null, 90, "서클푸어"], [null, 50, "서클푸어"]], note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "스위치 ICE 18g", id: "yong-switch-18g-ice", serve: "ICE", name: "스위치 18g ICE(초반만 닫기)", brewer: "하리오 스위치",
    dose: 18, temp: 95, tempNote: "95~96°C", grind: { grinder: "코만단테 / EK43", setting: "코만단테 25클릭 · EK43 10.5~11", desc: "850~900μm" },
    intent: "처음 6~10초만 닫고 내려요.",
    st: [["0:00", 45, "", "처음 6~10초만 닫기"], [null, 55, "서클푸어"], [null, 50, "서클푸어"], [null, 30, "서클푸어"]], note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "하이엔드 ICE 18g", id: "yong-switch-highend-ice", serve: "ICE", name: "스위치 하이엔드 18g ICE", brewer: "하리오 스위치",
    dose: 18, temp: 95, tempNote: "95~96°C", grind: { grinder: COM, setting: "26클릭", desc: "900~950μm" },
    intent: "마지막 30g은 스위치를 닫고 붓고, 2:10에 상온수 10g을 넣으며 열어요.",
    st: [["0:00", 45, "", "처음 6~10초만 닫기"], [null, 55, "서클푸어"], [null, 50, "서클푸어"], [null, 30, "", "스위치 닫고"], ["2:10", 10, "", "상온수 10g 넣고 열기", "상온수"]],
    note: "앞 세 번의 양은 같은 문서의 18g ICE와 같다고 보고 넣었어요.",
  }),
  Y({
    ep: "블룸 15g HOT", id: "yong-switch-bloom-15g", name: "스위치 블룸 15g HOT", brewer: "하리오 스위치 + 01 필터",
    dose: 15, temp: 92, grind: { grinder: "코만단테 / EK43", setting: "코만단테 24~25클릭 · EK43 11.5" },
    intent: "린싱 없이 블룸 툴을 쓰고, 60g 뜸(10초 닫기) 뒤 230g까지 한 번에.",
    st: [["0:00", 60, "", "10초 닫았다 열기"], [null, 170, "서클푸어", "230g까지 한 번에"]],
  }),
  Y({
    ep: "스위치 라이트 30g 2잔", id: "yong-switch-30g-light", name: "스위치 2잔 30g 라이트", brewer: "하리오 스위치 + 카펙 TH-3",
    dose: 30, temp: 95,
    grind: { grinder: "여러 그라인더", setting: "EK43 11.5~12 · 오드2 6.5~7 · K-Ultra 6~6.5 · K6 70~75", desc: "950~1100μm" },
    intent: "흘려 내린 뒤 1:25에 닫고 담그고, 상온수 60g을 넣어 2:20에 5바퀴 젓고 열어요.",
    st: [["0:00", 80, "", "0:10에 열기"], ["0:35", 120, "서클푸어"], ["1:25", 100, "", "스위치 닫고", "2차 푸어(담그기)"], ["1:40", 60, "", "상온수 60g, 2:20에 5바퀴 젓고 열기", "상온수"]], total: "3:30~4:00",
  }),
  Y({
    ep: "스위치 다크 30g", id: "yong-switch-30g-dark", name: "스위치 2잔 30g 다크", brewer: "하리오 스위치",
    dose: 30, temp: 89, grind: { grinder: "여러 그라인더", setting: "EK43 12.5~13 · 엔코 22~24 · 오드 5", desc: "1200~1300μm" },
    intent: "100g으로 예열하고, 닫은 채 150g 담갔다 1:00에 열고, 1:30에 다시 닫고 150g, 2:30에 열어요. 핫은 70g을 더해요.",
    st: [["0:00", 150, "", "닫고 붓기, 1:00에 열기", "1차(담그기)"], ["1:30", 150, "", "닫고 붓기, 2:30에 열기", "2차(담그기)"], [null, 70, "", "핫만: 바이패스 70g", "희석"]], bloom: false,
  }),
  Y({
    ep: "리버스 스위치 HOT", id: "yong-reverse-hot", name: "리버스 스위치 15g HOT", brewer: "하리오 V60 스위치",
    dose: 15, temp: 92, grind: { grinder: "코만단테 / EK43", setting: "코만단테 26클릭 · EK43 12" },
    intent: "스위치를 닫고 물을 먼저 넣은 뒤 원두를 넣는 리버스 침지. 1:40부터 굵고 빠르게 230g까지.",
    st: [["0:00", 30, "", "닫고 물 먼저, 0:30에 원두 15g", "물 먼저"], ["1:00", 30, "", "1:30~1:40에 열기", "물 추가"], ["1:40", 170, "서클푸어", "굵고 빠르게 230g까지", "본 추출"], [null, 10, "", "바이패스 10g", "희석"]], bloom: false, total: "3:40",
  }),
  Y({
    ep: "리버스 스위치 ICE", id: "yong-reverse-ice", serve: "ICE", name: "리버스 스위치 15g ICE", brewer: "하리오 V60 스위치",
    dose: 15, temp: 92, grind: { grinder: "코만단테 / EK43", setting: "코만단테 24클릭 · EK43 11.5" },
    intent: "핫과 같은 리버스 침지 뒤 150g까지.",
    st: [["0:00", 30, "", "닫고 물 먼저, 0:30에 원두 15g", "물 먼저"], ["1:00", 30, "", "1:30~1:40에 열기", "물 추가"], ["1:40", 90, "서클푸어", "150g까지", "본 추출"]], bloom: false, total: "약 3:00",
  }),
  Y({
    ep: "네오리버스 HOT", id: "yong-neoreverse-hot", name: "네오리버스 15g HOT", brewer: "하리오 네오 + 스위치",
    dose: 15, temp: 92, intent: "리버스 침지 뒤 140g까지 붓고, 2:30에 다시 닫아 200g까지 채운 뒤 10~15초 후 열어요.",
    st: [["0:00", 30, "", "닫고 물 먼저, 0:30에 원두 15g", "물 먼저"], ["1:00", 30, "", "1:30~1:40에 열기", "물 추가"], ["1:40", 80, "서클푸어", "140g까지", "본 추출"], ["2:30", 60, "", "다시 닫고 200g까지, 10~15초 뒤 열기", "담그기"]], bloom: false, total: "3:15~3:50",
    note: "네오리버스의 분쇄도는 문서에 없어요.",
  }),
  Y({
    ep: "네오리버스 ICE", id: "yong-neoreverse-ice", serve: "ICE", name: "네오리버스 15g ICE", brewer: "하리오 네오 + 스위치",
    dose: 15, temp: 92, intent: "리버스 침지 뒤 90g까지, 2:15에 다시 닫아 120g까지.",
    st: [["0:00", 30, "", "닫고 물 먼저, 0:30에 원두 15g", "물 먼저"], ["1:00", 30, "", "1:30~1:40에 열기", "물 추가"], ["1:40", 30, "서클푸어", "90g까지", "본 추출"], ["2:15", 30, "", "다시 닫고 120g까지, 10~15초 뒤 열기", "담그기"]], bloom: false,
    note: "네오리버스의 분쇄도는 문서에 없어요.",
  }),
  Y({
    ep: "리버스 180도 HOT 25g", id: "yong-reverse180-hot", name: "리버스 온도 가변 25g HOT(100→80°C)", brewer: "하리오 V60 스위치",
    dose: 25, temp: 100, tempNote: "처음 100°C, 본 추출 80°C", grind: { grinder: "코만단테 / EK43", setting: "코만단테 26클릭 · EK43 12.5" },
    intent: "120g으로 예열 후 닫고 100°C 물로 적신 다음, 본 추출은 80°C로 낮춰 쓴맛을 줄여요.",
    st: [["0:00", 40, "", "100°C, 0:10에 원두 25g", "물 먼저"], ["0:40", 40, "", "100°C, 1:30~1:50에 열기", "물 추가"], ["1:50", 280, "서클푸어", "80°C 물로 360g까지", "본 추출"], [null, 25, "", "바이패스 25~50g", "희석"]], bloom: false, total: "3:30~4:30",
  }),
  Y({
    ep: "리버스 180도 ICE 30g", id: "yong-reverse180-ice", serve: "ICE", name: "리버스 온도 가변 30g ICE 2잔", brewer: "하리오 V60 스위치 02 + 카펙 T90/TH-3",
    dose: 30, temp: 100, tempNote: "처음 100°C, 본 추출 80°C", grind: { grinder: "코만단테 / EK43", setting: "코만단테 24클릭 · EK43 11.5" },
    intent: "핫과 같고 80°C 물로 300g까지 부은 뒤 얼음으로 식혀요.",
    st: [["0:00", 40, "", "100°C, 0:10에 원두 30g", "물 먼저"], ["0:40", 40, "", "100°C, 1:30~1:50에 열기", "물 추가"], ["1:50", 220, "서클푸어", "80°C 물로 300g까지", "본 추출"]], bloom: false,
  }),
  Y({
    ep: "V60 HOT 5g", id: "yong-v60-5g-hot", name: "V60 5g HOT(더블 퍼콜레이션)", brewer: "하리오 V60",
    dose: 5, temp: 92, tempNote: "92~93°C", grind: { grinder: COM, setting: "MK4 23~25클릭" },
    intent: "내린 커피를 예열한 컵에 옮겨 드리퍼에 한 번 더 부어(더블 퍼콜레이션) 농도를 올려요.",
    st: [["0:00", 15, "", "35초"], ["0:35", 85, "센터푸어", "100g까지, 다 내리면 추출액을 한 번 더 통과"]],
  }),
  Y({
    ep: "V60 ICE 5g", id: "yong-v60-5g-ice", serve: "ICE", name: "V60 5g ICE(더블 퍼콜레이션)", brewer: "하리오 V60",
    dose: 5, temp: 93, tempNote: "93~94°C", grind: { grinder: COM, setting: "MK4 23~25클릭(핫보다 곱게)" },
    intent: "1:11로 내려 한 번 더 통과시켜요.",
    st: [["0:00", 15, "", "40초"], ["0:40", 40, "센터푸어", "55g까지, 다 내리면 추출액을 한 번 더 통과"]],
  }),
  Y({
    ep: "2잔 HOT 25g", id: "yong-2cup-hot", name: "2잔 25g HOT", brewer: "하리오 V60 02",
    dose: 25, temp: 96, tempNote: "95~97°C", grind: { grinder: "코만단테 / EK43", setting: "코만단테 28클릭 · EK43 11.5~12", desc: "1200μm" },
    intent: "400g을 다섯 번에 나눠요.",
    st: [["0:00", 80, ""], [null, 90, "서클푸어"], [null, 90, "서클푸어"], [null, 70, "서클푸어"], [null, 70, "서클푸어"]], total: "약 3:30", note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "2잔 ICE 30g", id: "yong-2cup-ice", serve: "ICE", name: "2잔 30g ICE", brewer: "하리오 V60 02",
    dose: 30, temp: 96, tempNote: "95~97°C", grind: { grinder: COM, setting: "26클릭", desc: "1050μm" },
    intent: "뜸 1분 뒤 네 번 더 나눠 330g.",
    st: [["0:00", 80, "", "1분"], [null, 70, "서클푸어"], [null, 70, "서클푸어"], [null, 55, "서클푸어"], [null, 55, "서클푸어"]], note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "3잔 40g", id: "yong-3cup", name: "3잔 40g HOT", brewer: "하리오 V60 02/03 + 카펙 TH-3",
    dose: 40, temp: 96, tempNote: "95~97°C", grind: { grinder: COM, setting: "30클릭", desc: "1250~1300μm" },
    intent: "440g을 내려 세 잔으로 나누고, 핫은 잔마다 물 40g을 더해요.",
    st: [["0:00", 100, ""], [null, 100, "서클푸어"], [null, 100, "서클푸어"], [null, 70, "서클푸어"], [null, 70, "서클푸어"], [null, 120, "", "세 잔에 나누고 잔마다 40g", "희석"]], note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "강배전 2잔 30g", id: "yong-2cup-dark", name: "강배전 2잔 30g", brewer: "하리오 V60",
    dose: 30, temp: 88, grind: { grinder: "코만단테 / EK43", setting: "MK4 29클릭 · EK43 13.5" },
    intent: "린싱 없이 280g을 내리고 70°C 물 90g을 더해요.",
    st: [["0:00", 50, ""], [null, 70, "서클푸어"], [null, 70, "서클푸어"], [null, 45, "서클푸어"], [null, 45, "서클푸어"], [null, 90, "", "70°C 물 90g", "희석"]], note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "센터푸어 30g", id: "yong-center-30g", name: "센터푸어 30g", brewer: "하리오 V60",
    dose: 30, temp: 94, grind: { grinder: COM, setting: "31클릭", desc: "1100~1200μm" },
    intent: "뜸 30초 뒤 260g을 가늘게 한 줄로 가운데에 부어요.",
    st: [["0:00", 40, "", "30초"], ["0:30", 260, "센터푸어", "가늘게 일자로"]], total: "약 2:30",
  }),
  Y({
    ep: "명절 HOT 45g", id: "yong-holiday-45g", name: "명절용 45g 대용량", brewer: "하리오 스위치 03",
    dose: 45, temp: 90, grind: { grinder: COM, setting: "MK4 27~28클릭" },
    intent: "150g 뜸(15초 닫기) 뒤 200·150·100g으로 600g을 내리고 70°C 물 130g을 더해요.",
    st: [["0:00", 150, "", "15초 닫았다 열기"], [null, 200, "서클푸어"], [null, 150, "서클푸어"], [null, 100, "서클푸어"], [null, 130, "", "70°C 물 130g", "희석"]], total: "4:30~5:00",
    note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "플랫 HOT 17g", id: "yong-flat-hot", name: "플랫 바텀 17g HOT", brewer: "플랫 바텀(오리가미+웨이브 필터, 칼리타·디셈버 호환)",
    dose: 17, temp: 95, tempNote: "95~96°C", grind: { grinder: "여러 그라인더", setting: "EK43 순정 11.5~12 · 코만단테 24클릭 · 엔코 18~20 · 오드 4~4.25", desc: "1100μm" },
    intent: "1차에 200g까지 크게, 마지막은 터뷸런스. 끝나고 스푼으로 저어요.",
    st: [["0:00", 45, "", "40초"], ["0:40", 155, "서클푸어"], ["1:20", 70, "서클푸어", "터뷸런스"]], total: "2:30±0:15",
  }),
  Y({
    ep: "플랫 ICE 19g", id: "yong-flat-ice", serve: "ICE", name: "플랫 바텀 19g ICE", brewer: "플랫 바텀(오리가미+웨이브 필터)",
    dose: 19, temp: 95, tempNote: "95~96°C", grind: { grinder: "여러 그라인더", setting: "EK43 11~11.5 · 코만단테 27클릭 · 엔코 17~18 · 오드 3.25~3.75", desc: "950~1000μm" },
    intent: "200g을 세 번에 내리고 얼음으로 식혀요.",
    st: [["0:00", 45, "", "45초"], ["0:45", 105, "서클푸어"], ["1:25", 50, "서클푸어"]], total: "약 2:30",
  }),
  Y({
    ep: "UFO HOT 12g", id: "yong-ufo-hot", name: "UFO 12g 체인푸어링 HOT", brewer: "UFO V3 트라이탄(A타입 필터)",
    dose: 12, temp: 91, tempNote: "91~92°C",
    grind: { grinder: "여러 그라인더", setting: "EK43 12~12.5 · 오드2·K-Ultra 7.5~8 · K6 80~85 · 키누 27~28 · MK4 28~29" },
    intent: "스파이럴 → 체인푸어링 → 가운데로 마무리.",
    st: [["0:00", 35, "", "35초"], ["0:35", 55, "스파이럴푸어"], ["1:10", 70, "연속푸어", "체인푸어링"], ["1:45", 30, "센터푸어"]], total: "약 3:00",
  }),
  Y({
    ep: "UFO ICE 15g", id: "yong-ufo-ice", serve: "ICE", name: "UFO 15g ICE", brewer: "UFO V3 트라이탄(A타입 필터)",
    dose: 15, temp: 91, tempNote: "91~92°C",
    grind: { grinder: "여러 그라인더", setting: "EK43 11.5~12.2 · 오드2·K-Ultra 7.0~7.5 · K6 75~80 · MK4 26~27" },
    intent: "160g을 네 번에 내리고 얼음으로 식혀요. 블룸 툴 활용을 권해요.",
    st: [["0:00", 30, ""], [null, 50, "스파이럴푸어"], [null, 60, "연속푸어"], [null, 20, "센터푸어"]], total: "2:30", note: "붓는 시각은 문서에 없어요.",
  }),
  Y({
    ep: "SOLO Switch 13g", id: "yong-solo-switch", name: "솔로 스위치 13g HOT", brewer: "솔로 스위치(트라이탄, 웨이브 필터+앵커)",
    dose: 13, temp: 92, grind: { grinder: "여러 그라인더", setting: "EK43 11.5~12 · 오드2·K-Ultra 7.5 · K6 80 · 키누 26 · MK4 24~26" },
    intent: "닫고 100g(초당 6g), 0:20에 열어 1:00까지 빼고, 1:00에 닫고 100g(140g부터 굵게 가운데), 2:00에 열어요.",
    st: [["0:00", 100, "", "닫고 초당 6g, 0:20에 열기", "1차(담그기)"], ["1:00", 100, "센터푸어", "닫고 붓기, 2:00에 열기", "2차(담그기)"]], bloom: false, total: "약 3:30",
  }),
  Y({
    ep: "클레버 20g", id: "yong-clever", name: "클레버 20g 겸용", brewer: "클레버 큰 사이즈 + 칼리타 클래식 필터",
    dose: 20, temp: 93, grind: { grinder: "여러 그라인더", setting: "EK43s 13 · 오드 7~7.5 · MK4 27 · K-Ultra 7.5~8 · K6 90 · 키누 25", desc: "1050~1100μm" },
    intent: "1분 뜸 뒤 굵게 200g까지, 2:00에 표면만 5번 젓고 2:10에 컵에 올려 빼요. 핫은 80g을 더하고 아이스는 얼음으로 식혀요.",
    st: [["0:00", 80, "", "1분"], ["1:00", 120, "", "굵은 물줄기, 2:00에 표면 5회 젓기, 2:10에 컵에 올리기"], [null, 80, "", "핫만: 바이패스 80g", "희석"]], total: "3:30~3:40",
  }),
  Y({
    ep: "파라곤 ICE 19g", id: "yong-paragon-ice", serve: "ICE", name: "파라곤 칠링락 19g ICE", brewer: "하리오 V60 + 파라곤 칠링락 2개",
    dose: 19, temp: 95, grind: { grinder: "여러 그라인더", setting: "MK4 28클릭 · EK43s 13 · 오드 3.75~4", desc: "950~1000μm" },
    intent: "칠링락을 추출구 아래와 서버 안에 두고, 1:40에 칠링볼을 빼요.",
    st: [["0:00", 45, "", "40초"], ["0:40", 65, "서클푸어", "110g까지"], ["1:10", 70, "서클푸어", "180g까지, 1:40에 칠링볼 빼기"], ["1:45", 40, "서클푸어", "220g까지"]], total: "2:30",
  }),

  // ───────── 유명 바리스타·로스터리(문서 제3부) ─────────
  R({
    id: "momos-10g-hot", name: "박준성 10g HOT", author: "모모스커피 박준성(아태 100대 8위)", group: "apac", brewer: "하리오 V60 + 하리오 필터",
    dose: 10, temp: 93, grind: { desc: "1,000~1,100μm(굵게)" }, bean: "파나마 게이샤(사셰)",
    intent: "가운데 중심으로 30g 뜸, 30초마다 40g·70g.",
    st: [["0:00", 30, "센터푸어", "30초"], ["0:30", 40, "서클푸어"], ["1:00", 70, "서클푸어"]], total: "2:00~2:10", note: "모모스커피 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "momos-10g-ice", serve: "ICE", name: "박준성 10g ICE", author: "모모스커피 박준성(아태 100대 8위)", group: "apac", brewer: "하리오 V60 + 하리오 필터",
    dose: 10, ice: 20, temp: 93, grind: { desc: "800~900μm(곱게)" }, bean: "파나마 게이샤(사셰)",
    intent: "서버에 얼음 20g을 넣고 30·30·40g으로 내려 얼음컵에 담아요.",
    st: [["0:00", 30, "", "서버에 얼음 20g"], ["0:30", 30, "서클푸어"], ["1:00", 40, "서클푸어"]], total: "2:00~2:10", note: "모모스커피 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "moon-heongwan-v60", name: "문헌관 V60 HOT", author: "먼스커피바 문헌관(2022 WCTC 챔피언)", group: "korea", brewer: "하리오 V60-02",
    dose: 20, temp: null, grind: { grinder: "EK43", setting: "12" }, intent: "60g 뜸 40초 뒤 30초마다 80g씩 세 번.",
    st: [["0:00", 60, "", "40초"], ["0:40", 80, "서클푸어"], ["1:10", 80, "서클푸어"], ["1:40", 80, "서클푸어"]], total: "2:30", note: "커디터 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "blackroad-natural", name: "오리가미 내추럴", author: "대구 블랙로드 커피", group: "korea", brewer: "오리가미 + 아바카 필터",
    dose: 16, temp: null, grind: { grinder: COM, desc: "평소보다 1~2클릭 곱게" }, bean: "에티오피아 내추럴(영상)",
    intent: "60g 뜸 뒤 80·55·55g. 마무리 스월로 평탄화. TDS 1.4~1.45%.",
    st: [["0:00", 60, "", "30초"], ["0:30", 80, "서클푸어"], ["1:05", 55, "서클푸어"], ["1:40", 55, "서클푸어"]], total: "2:20~2:30",
    note: "안스타 유튜브를 정리한 문서 값. 단계 합은 250g인데 문서는 총 240g으로 적었어요.",
  }),
  R({
    id: "blackroad-washed", name: "오리가미 워시드(100°C)", author: "대구 블랙로드 커피", group: "korea", brewer: "오리가미 + 아바카 필터",
    dose: 15, temp: 100, grind: { grinder: COM, desc: "내추럴보다 1클릭 굵게" }, bean: "게이샤 워시드(영상)",
    intent: "물이 다 빠질 때마다 붓고, 마지막 60g은 가운데로.",
    st: [["0:00", 40, "", "40초"], ["0:40", 60, "서클푸어"], [null, 60, "서클푸어", "다 빠진 뒤"], [null, 100, "서클푸어", "다 빠진 뒤, 마지막 60g은 가운데"]], total: "2:50~3:00",
    note: "안스타 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "connects-origami-hot", name: "오리가미 HOT", author: "커넥츠커피 박혜윤 팀장", group: "korea", brewer: "오리가미 + 콘 필터",
    dose: 16, temp: 94, grind: { grinder: "EK43", setting: "10.5" }, bean: "과테말라 게이샤 워시드(영상)",
    intent: "1차는 굵게, 물이 70% 빠지면 2차, 이어 40g씩 두 번.",
    st: [["0:00", 30, "", "30초"], ["0:30", 80, "서클푸어", "굵은 물줄기"], [null, 80, "서클푸어", "물이 70% 빠지면"], [null, 40, "서클푸어"], [null, 40, "서클푸어"]], total: "2:40~3:00",
    note: "언스페셜티 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "connects-origami-ice", serve: "ICE", name: "오리가미 ICE", author: "커넥츠커피 박혜윤 팀장", group: "korea", brewer: "오리가미 + 콘 필터",
    dose: 18, temp: 94, grind: { grinder: "EK43", setting: "10" }, intent: "1차는 느리게, 2차는 빠르게. 다 내리고 얼음으로 식혀요.",
    st: [["0:00", 30, "", "30초"], ["0:30", 80, "서클푸어", "느리게"], [null, 80, "서클푸어", "빠르게"]], total: "약 2:00",
    note: "언스페셜티 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "howw-origami", name: "오리가미 15g HOT", author: "HOWW 김민호(2020 국가대표 로스터)", group: "korea", brewer: "오리가미",
    dose: 15, temp: 92, tempNote: "92~93°C", intent: "40g 뜸 뒤 30초마다 100g씩 두 번.",
    st: [["0:00", 40, "", "30초"], ["0:30", 100, "서클푸어"], ["1:00", 100, "서클푸어"]], total: "2:00", note: "커디터 유튜브를 정리한 문서 값. 분쇄도는 없어요.",
  }),
  R({
    id: "glitch-origami", name: "오리가미 에티오피아 내추럴", author: "글리치 커피(GLITCH, 도쿄)", group: "roaster", country: "일본", brewer: "오리가미",
    dose: 15, temp: 88, bean: "에티오피아 내추럴(영상)", intent: "70g으로 시작해 140g을 크게 붓고 마지막 50g.",
    st: [["0:00", 70, ""], ["0:30", 140, "서클푸어"], ["1:20", 50, "서클푸어"]], total: "2:30", note: "글리치 레시피 시연 영상을 정리한 문서 값. 분쇄도는 없어요.",
  }),
  R({
    id: "han-jiho-o1", name: "오레아 베이비오 HOT", author: "한지호(2024 마스터 오브 브루잉 챔피언)", group: "kcomp", brewer: "오레아 O1(베이비오) + 플랫 필터",
    dose: 15, temp: 92, grind: { grinder: "디팅 랩스위트", setting: "6.8" }, bean: "에티오피아 내추럴(영상)",
    intent: "45초 긴 뜸으로 침투를 확보하고, 뒤의 두 번은 가운데에 집중해 부어요.",
    st: [["0:00", 45, "", "45초"], ["0:45", 45, "서클푸어"], ["1:15", 65, "센터푸어"], ["1:45", 65, "센터푸어"]], note: "커디터 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "heaps-babyo-7g", name: "베이비오 7g 저도징", author: "힙스커피(Heaps)", group: "korea", brewer: "오레아 베이비오",
    dose: 7, temp: 96, grind: { desc: "약 400μm(8 눈금)" }, bean: "파나마 게이샤 워시드(영상)",
    intent: "원두가 적어도 덜 우러나지 않게 6배(42g)로 뜸을 들여요.",
    st: [["0:00", 42, "", "40초"], ["0:40", 28, "서클푸어"], ["1:10", 28, "서클푸어"], ["1:40", 28, "서클푸어"]], note: "ZGO 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "clarimento-babyo-hot", name: "베이비오 HOT", author: "클라리멘토 로스터리", group: "korea", brewer: "오레아 베이비오 + 플랫 필터",
    dose: 15, temp: 92, tempNote: "발효도 높으면 89~90°C, 낮으면 92~93°C", grind: { grinder: COM, setting: "30클릭", desc: "1,063μm" },
    intent: "30초마다 50g씩 같은 속도로 다섯 번. 추출 전 블로워로 채프를 날려요.",
    st: every(5, 50, 30), total: "3:00 이내", note: "클라리멘토 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "clarimento-babyo-ice", serve: "ICE", name: "베이비오 ICE", author: "클라리멘토 로스터리", group: "korea", brewer: "오레아 베이비오 + 플랫 필터",
    dose: 17, ice: 90, temp: 92, grind: { grinder: COM, setting: "23클릭", desc: "823μm" },
    intent: "서버에 얼음 90g을 두고 30초마다 40g씩 네 번.",
    st: every(4, 40, 30), total: "2:30", note: "클라리멘토 유튜브를 정리한 문서 값이에요.",
  }),
  R({
    id: "recovery-babyo-ice", serve: "ICE", name: "베이비오 ICE", author: "리커버리커피바 박상화", group: "korea", brewer: "오레아 베이비오",
    dose: 14, temp: 90, tempNote: "평창수", grind: { grinder: COM, setting: "23클릭" }, bean: "에티오피아 워시드(영상)",
    intent: "서버에 얼음을 가득 담고 내린 뒤, 얼음을 녹이지 않고 새 얼음잔에 커피만 따라요.",
    st: [["0:00", 40, "", "서버에 얼음 가득. 50초"], ["0:50", 70, "서클푸어"], [null, 44, "서클푸어", "다 빠지기 전"]], note: "커디터 커피배틀 4편을 정리한 문서 값이에요.",
  }),
  R({
    id: "orea-o1-official", name: "OREA O1 공식 기본 가이드", author: "OREA(영국)", group: "brand", country: "영국", brewer: "오레아 O1 + 플랫 페이퍼 + 네고시에이터",
    dose: 12, temp: 92, grind: { grinder: COM, setting: "20~24클릭(Medium)" }, intent: "스파이럴로 시작해, 서클 반·센터 반으로 125g, 200g까지.",
    st: [["0:00", 50, "스파이럴푸어"], ["0:40", 75, "서클푸어,센터푸어", "125g까지"], ["1:45", 75, "서클푸어,센터푸어", "200g까지"]], total: "2:30~3:30",
    note: "OREA 공식 가이드를 정리한 문서 값(물은 ml 표기)이에요.",
  }),
  R({
    id: "iidaka-ufo", name: "UFO + 파라곤 + 멜로드립", author: "와타루 이이다카(2024 WBrC 준우승)", group: "champion", country: "일본", year: 2024, brewer: "UFO 드리퍼 + 시바리스트 UFO 필터 + 파라곤 칠링락 + 멜로드립",
    dose: 15, temp: 92, tempNote: "뜸·1차 92°C, 2차 82°C", grind: { grinder: "EK43s", setting: "8.5~9.5", desc: "770~921μm" },
    intent: "칠링락으로 향을 잡으며 뜸, 칠링락을 빼고 1차, 멜로드립으로 낮은 온도 2차. 린싱 없이 시작해요.",
    st: [["0:00", 60, "", "파라곤 칠링락 올린 채 1분"], ["1:00", 80, "서클푸어,센터푸어", "칠링락 빼고 92°C"], ["2:00", 100, "서클푸어,센터푸어", "멜로드립 올리고 82°C"]], total: "3:00",
    note: "양지원 쇼츠 요약·해설 영상을 정리한 문서 값이에요.",
  }),
  R({
    id: "ufo-official", name: "UFO 공식 기본 레시피", author: "UFO Coffee Tools", group: "brand", brewer: "UFO V1/V2",
    dose: 15, temp: 92, intent: "처음 세 번은 초당 7g 이하로 부드럽게 부어 미분이 바닥을 막지 않게, 마지막 100g은 넓게 → 높은 곳에서 가운데로.",
    st: [["0:00", 50, "스파이럴푸어", "8초 동안, 살짝 스월 후 1:00까지"], ["1:00", 50, "스파이럴푸어"], ["1:30", 50, "스파이럴푸어"], ["2:00", 100, "서클푸어,센터푸어", "50g은 넓게, 50g은 높은 곳에서 가운데"]], total: "3:15",
    note: "Gota 레시피 아카이브를 정리한 문서 값이에요.",
  }),
  R({
    id: "morning-ufo-15g", name: "게이샤 15g UFO", author: "모닝커피(유튜브)", group: "barista", brewer: "UFO 드리퍼 + 전용 필터",
    dose: 15, temp: null, intent: "30초마다 45g씩 다섯 번(스파이럴 3번 → 서클 → 센터).",
    st: [["0:00", 45, "스파이럴푸어"], ["0:30", 45, "스파이럴푸어"], ["1:00", 45, "스파이럴푸어"], ["1:30", 45, "서클푸어"], ["2:00", 45, "센터푸어"]], total: "2:30",
    note: "모닝커피 유튜브 설명란을 정리한 문서 값. 분쇄도·수온은 영상 안내를 따르라고만 되어 있어요.",
  }),
  R({
    id: "kim-hansaem-ufo-ice", serve: "ICE", name: "UFO V2 ICE(커피배틀)", author: "김한샘(커디터 커피배틀 2편)", group: "barista", brewer: "UFO V2 + A타입 필터",
    dose: 20, temp: 94, tempNote: "평창수", grind: { grinder: "펠로우 오드2", setting: "6", desc: "900μm" }, bean: "케냐 무산소 내추럴(영상)",
    intent: "1분 뜸 뒤 커피층이 꺼질 때마다 천천히 붓고, 얼음 가득한 잔에 부어요.",
    st: [["0:00", 40, "", "1분"], ["1:00", 70, "서클푸어", "층이 꺼진 뒤"], [null, 50, "서클푸어", "층이 꺼진 뒤"], [null, 50, "서클푸어", "층이 꺼진 뒤"]],
    note: "커디터 유튜브를 정리한 문서 값이에요.",
  }),
];
