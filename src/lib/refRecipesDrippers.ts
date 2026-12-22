// 드리퍼별 보강 레시피: 하리오 V60 네오 · UFO(V3 중심) · 오레아 Z1(MK2 포함). 2026-12-22 조사.
// 출처 수준은 note 에 적었다: 공식 가이드 원문 / 본인 영상 설명란·자막 / 레시피 정리 사이트 Gota 에서 옮긴 값.
// 원문에 없는 값은 null. 물(water)은 단계 합계(희석 포함)로 자동 계산한다.
import type { RefRecipe } from "./refRecipes";
import { every, steps, type Sp } from "./refRecipesDoc";

type In = Omit<RefRecipe, "steps" | "water" | "serve" | "grind"> & {
  serve?: "HOT" | "ICE";
  grind?: RefRecipe["grind"];
  st: Sp[];
  bloom?: boolean;
};

function R({ st, bloom, serve = "HOT", grind = {}, ...o }: In): RefRecipe {
  const s = steps(st, bloom ?? true);
  return { ...o, serve, grind, steps: s, water: s.reduce((a, x) => a + (x.amount ?? 0), 0), ice: serve === "ICE" ? o.ice ?? null : undefined };
}

const yt = (label: string, id: string) => ({ label, url: `https://www.youtube.com/watch?v=${id}` });
const gota = (path: string) => ({ label: "Gota — 레시피 정리", url: `https://gota.cafe/en/recipes/${path}` });
const GOTA = "숫자는 레시피 정리 사이트 Gota에서 옮겼고, 원문과는 대조하지 않았어요.";
const COM = "코만단테";

// ───────── 하리오 V60 네오 ─────────
const NEO: RefRecipe[] = [
  R({
    id: "neo-jung-15g", name: "네오 15g(50g × 5)", author: "정인성(룰커피)", group: "korea", year: 2026, country: "한국",
    brewer: "하리오 V60 네오(원뿔형 드리퍼 공용)", dose: 15, temp: 90, tempNote: "90°C 이상",
    grind: { grinder: "EK43", setting: "13~13.5", desc: "약 1000μm" }, bean: "에티오피아 예가체프 워시드(영상)",
    intent: "50g씩 다섯 번이면 돼요. 뜸에서 한 번 스월하고, 1차는 가장 가늘게, 뒤로 갈수록 물줄기를 조금씩 굵게 해요. 연하면 마지막 물을 줄이고 진하면 물을 타요.",
    st: [["0:00", 50, "", "붓고 스월, 45초"], ["0:45", 50, "서클푸어", "가장 가는 물줄기"], [null, 50, "서클푸어", "20~25초 뒤, 커피층이 드러나기 전에"], [null, 50, "서클푸어", "20~25초 뒤, 조금 더 굵게"], [null, 50, "서클푸어", "20~25초 뒤, 굵고 힘차게"]],
    total: "2:30~3:00", note: "본인 영상(2026-06) 자막에서 옮겼어요. 네오로 시연했고 원뿔형이면 다 쓸 수 있다고 해요.",
    sources: [yt("정인성의 커피생활 — 하리오 네오·알파·란·V60 추출레시피(2026-06)", "HO_OHVh0Cc8")],
  }),
  R({
    id: "neo-squirrel-20g", name: "네오 20g(50-90-80-80)", author: "람쥐의 홈카페", group: "barista", year: 2026, country: "한국",
    brewer: "하리오 V60 네오", dose: 20, temp: null, grind: { grinder: "EK43", desc: "V60보다 곱게(숫자는 설명란에 없음)" }, bean: "미디엄 라이트·미디엄 다크",
    intent: "네오의 빠른 흐름을 살려 곱게 갈고 빨리 빼서, 묵직함은 살리고 텁텁함은 덜어내요.",
    st: [["0:00", 50, ""], ["0:30", 90, "서클푸어"], ["1:00", 80, "서클푸어"], ["1:30", 80, "서클푸어"]],
    note: "영상 설명란(2026-08) 값이에요. 수온·총 시간은 설명란에 없어요.",
    sources: [yt("람쥐의 홈카페 — 네오 드리퍼, 솔직히 살 필요 있을까?(2026-08)", "YWYLh7nsXv8")],
  }),
  R({
    id: "neo-lightup-14g", name: "네오 14g(섞듯이 붓기)", author: "가와노 유마(LIGHT UP COFFEE)", group: "roaster", year: 2025, country: "일본",
    brewer: "하리오 V60 네오 01", dose: 14, temp: null, grind: { grinder: COM, setting: "24~25클릭", desc: "보통~아주 조금 곱게" }, bean: "페루(영상)",
    intent: "빨리 빠지는 점을 이용해 조금 곱게 갈고, 2번째 물은 가루를 섞듯이 부어 질감과 단맛을 올려요.",
    st: [["0:00", 40, "", "35~40g, 30초"], ["0:30", 80, "서클푸어", "섞듯이 120g까지"], ["1:05", 60, "서클푸어", "180~185g까지"], ["1:35", 55, "서클푸어", "235g까지(1:35~1:40)"]],
    note: "본인 영상 설명란(2025-10) 값이에요. 수온은 설명란에 없어요.",
    sources: [yt("川野優馬 — V60 NEO의 빠른 흐름을 살리는 레시피(2025-10)", "ZdQVhSoW2y4")],
  }),
  R({
    id: "neo-word-two-pour", name: "네오 두 번 붓기(1:15)", author: "더 워드 커피 로스터스(도쿄)", group: "roaster", year: 2025, country: "일본",
    brewer: "하리오 V60 네오 02", dose: 15, temp: 92, tempNote: "라이트 90~95°C, 미디엄 90°C, 미디엄 다크 87°C", grind: { desc: "곱게~중간보다 조금 곱게" }, bean: "라이트 로스팅",
    intent: "변수를 줄이려고 뜸 20%와 나머지 한 번으로 끝내요. 붓고 나서 드리퍼째 살짝 돌려(스핀) 가루를 고르게 적셔요.",
    st: [["0:00", 45, "", "전체 물의 20%, 살짝 스핀, 45초"], ["0:45", 180, "서클푸어", "원을 그리며 한 번에, 끝나고 살짝 스핀"]],
    total: "2:00~2:30", note: "로스터리 본인 영상 설명란(2025-09)의 비율을 15g으로 옮겼어요. 로스팅이 진해서 너무 빨리 빠지면 세 번에 나누라고 해요.",
    sources: [yt("THE WORD COFFEE ROASTERS — V60 NEO 2투식 레시피(2025-09)", "drEmtvAEoRw"), { label: "The Word Coffee — V60 NEO 가이드", url: "https://thewordcoffee.com/en/pages/how-to-brew-v60-neo-dripper" }],
  }),
  R({
    id: "neo-quality-two-stage", name: "네오 2단계(세게 → 잔잔하게)", author: "퀄리티 라이프 커피", group: "roaster",
    brewer: "하리오 V60 네오 02", dose: 15, temp: 92, tempNote: "라이트 93°C, 다크 90°C", grind: { desc: "고운 소금 정도, 보통 V60보다 조금 곱게" },
    intent: "앞은 힘 있게 부어 향과 산미를 내고, 뒤는 가운데로 잔잔하게 부어 단맛을 끌어내요. 끝맛이 마르면 뒤 물줄기를 더 부드럽게.",
    st: [["0:00", 40, "스파이럴푸어", "35초"], ["0:35", 104, "스파이럴푸어", "힘 있게 144g까지"], ["1:10", 96, "센터푸어", "수위를 일정하게, 잔잔하게"]],
    total: "2:30", note: GOTA,
    sources: [{ label: "Quality Life Coffee — Hario NEO V60 Recipe", url: "https://www.qualitylife.coffee/en/pages/hario-neo-v60-recipe" }, gota("v60-neo-02/quality-life-two-stage")],
  }),
  R({
    id: "neo-kurasu-12g", name: "네오 12g 퍼콜레이션", author: "쿠라스(교토)", group: "roaster", country: "일본",
    brewer: "하리오 V60 네오 02", dose: 12, temp: 91, grind: { desc: "중간보다 조금 굵게" },
    intent: "적은 원두로 가볍고 투명하게. 물이 커피층 가까이 내려오면 다음 물을 붓되 층이 마르지는 않게 해요. 연하면 세게 붓지 말고 곱게 갈아요.",
    st: [["0:00", 40, "스파이럴푸어"], ["0:40", 60, "스파이럴푸어"], ["1:10", 50, "스파이럴푸어"], ["1:40", 50, "스파이럴푸어"]],
    total: "2:10", note: GOTA,
    sources: [{ label: "Kurasu — HARIO V60 Dripper NEO", url: "https://kurasu.kyoto/products/hario-v60-dripper-neo" }, gota("v60-neo-02/kurasu-percolation")],
  }),
  R({
    id: "neo-samurai-15", name: "네오 15 메소드(1:45)", author: "커피 사무라이", group: "barista", country: "일본",
    brewer: "하리오 V60 네오 02", dose: 15, temp: 90, grind: { desc: "중간보다 조금 곱게" }, bean: "라이트~미디엄",
    intent: "뜸 15% 뒤 나머지를 한 번에 1:15까지. 1:45에 끝내는 것이 목표라, 길어지면 한 단계 굵게 갈아요.",
    st: [["0:00", 34, "", "살짝 스월, 45초"], ["0:45", 191, "스파이럴푸어", "30초쯤 걸려 225g까지"]],
    total: "1:45", note: GOTA,
    sources: [yt("COFFEE SAMURAI — 15 메소드", "qWqDElojElc"), gota("v60-neo-02/coffee-samurai-15-method")],
  }),
  R({
    id: "neo-samurai-dark", name: "네오 다크 로스트(1:11)", author: "커피 사무라이", group: "barista", country: "일본",
    brewer: "하리오 V60 네오 02", dose: 15, temp: 85, grind: { desc: "중간보다 조금 굵게" }, bean: "다크 로스팅",
    intent: "낮은 온도와 적은 교반으로 쓴맛은 누르고 바디와 단맛을 남겨요. 가늘고 낮은 물줄기로 커피층을 고르게 적시기만 해요.",
    st: [["0:00", 25, "센터푸어", "살짝 스월, 40초"], ["0:40", 140, "스파이럴푸어", "낮게, 물이 얕게 고이도록"]],
    total: "2:00", note: GOTA,
    sources: [yt("COFFEE SAMURAI — NEO 다크 로스트", "Z24PHBbR3gk"), gota("v60-neo-02/coffee-samurai-dark")],
  }),
  R({
    id: "neo-kasuya-10pour", name: "멀티 푸어(30g × 10)", author: "카스야 테쓰(粕谷哲)", group: "champion", year: 2026, country: "일본",
    brewer: "하리오 V60 네오 또는 V60", dose: 20, temp: 96, grind: { grinder: COM, setting: "40클릭(45는 극단)", desc: "아주 굵게" }, bean: "라이트 로스팅",
    intent: "아주 굵게 갈아 쓴맛을 피하고, 열 번 나눠 부어 시럽 같은 질감과 단맛을 쌓아요. 거의 다 빠졌을 때마다 부어 물이 고이지 않게 해요. 연하면 조금 곱게.",
    st: [["0:00", 30, "스파이럴푸어", "30초"], ...["0:30", "0:45", "1:00", "1:15", "1:30", "1:45", "2:00", "2:15", "2:30"].map((t) => [t, 30, "센터푸어"] as Sp)],
    total: "3:00~3:30", note: `${GOTA} 다른 정리 영상(Chemicoffea)은 95°C·코만단테 45클릭으로 적었어요.`,
    sources: [yt("Tetsu Kasuya — 멀티 푸어", "k0nsShguOsU"), gota("v60-neo-02/kasuya-multi-pour"), yt("Chemicoffea — 10-Pulse Method(2026-06)", "x-T5eWd1NSs")],
  }),
  R({
    id: "neo-doha-139", name: "1·3·9(진하게 내려 희석)", author: "도하커피", group: "barista", country: "한국",
    brewer: "하리오 V60 네오 02", dose: 20, temp: 92, grind: { grinder: "코만단테 / EK43S", setting: "코만단테 18~20클릭 · EK43S 10~11", desc: "약 966μm" }, bean: "미디엄~다크 로스팅",
    intent: "가운데로만 조금씩 부어 진한 원액 100g을 뽑고 물 180g으로 희석해요. 깔끔하고 시럽처럼 달아요. 1:30 이후 물줄기를 키워요.",
    st: [["0:00", 20, "센터푸어"], ["0:30", 35, "센터푸어"], ["1:30", 20, "센터푸어"], ["2:40", 25, "센터푸어", "원하는 양이 되면 드리퍼 빼기"], ["3:00", 180, "", "물 180g, 취향껏 줄이기", "희석"]],
    total: "약 3:05", note: GOTA,
    sources: [{ label: "도하커피 인스타그램", url: "https://www.instagram.com/p/DamaDVeS6f5/" }, gota("v60-neo-02/doha-1-3-9")],
  }),
  R({
    id: "neo-doha-155", name: "1·5·5(라이트 로스팅용)", author: "도하커피", group: "barista", country: "한국",
    brewer: "하리오 V60 네오 02", dose: 20, temp: 92, grind: { grinder: "코만단테 / EK43S", setting: "코만단테 18~20클릭 · EK43S 10~11", desc: "약 966μm" }, bean: "라이트 로스팅",
    intent: "1·3·9의 라이트 버전. 뜸을 조금 넓게 충분히 적시고, 컵에 100g이 차면 바로 드리퍼를 빼고 물 100g을 더해요.",
    st: [["0:00", 20, "센터푸어"], ["0:30", 40, "센터푸어"], ["1:30", 40, "센터푸어"], ["2:50", 40, "센터푸어", "컵에 100g이 차면 바로 빼기"], ["3:12", 100, "", "물 100g", "희석"]],
    total: "약 3:22", note: GOTA,
    sources: [yt("도하커피 — 1·5·5", "OuyH0SSzqsg"), gota("v60-neo-02/doha-1-5-5")],
  }),
  R({
    id: "neo-miknayr-switch", name: "네오 + 스위치 14g", author: "miknayr", group: "barista", year: 2026,
    brewer: "하리오 V60 네오 + 스위치 받침", dose: 14, temp: 92, grind: { grinder: "1Zpresso ZP6", setting: "4" },
    intent: "스위치를 닫고 110g까지 담갔다가 1:15에 열고, 나머지를 천천히 부어요. 만든 사람이 네오를 석 달 쓰며 정착한 기본 레시피예요.",
    st: [["0:00", 45, "", "스위치 닫고"], ["0:45", 65, "서클푸어", "닫은 채 110g까지, 1:15에 열기"], ["1:30", 100, "서클푸어", "열린 채 천천히 210g까지"]],
    total: "2:45", note: "본인 영상 설명란(2026-01) 값이에요. 일주일 뒤 영상에서는 2번째 물을 0:30에 부어요.",
    sources: [yt("miknayr — One recipe for the V60 Neo + ZP6(2026-01)", "m0f3L9uMBo4"), yt("miknayr — V60 Neo Review, Again!(2026-01)", "MAbAOMAfnvE")],
  }),
  R({
    id: "neo-kurasu-switch", name: "네오 + 스위치 하이브리드 16g", author: "쿠라스(교토)", group: "roaster", country: "일본",
    brewer: "하리오 V60 네오 02 + 스위치 받침", dose: 16, temp: 91, grind: { grinder: "펠로우 오드 2", setting: "8", desc: "굵게" }, bean: "라이트 로스팅",
    intent: "닫은 채 뜸과 스월 5번으로 단맛을 잡고, 열어서 세 번 나눠 부어요. 산미가 날카로우면 담그는 시간보다 분쇄를 먼저 조금 곱게.",
    st: [["0:00", 50, "", "스위치 닫고 스월 5번, 0:40에 열기"], ["0:50", 70, "스파이럴푸어"], ["1:30", 80, "스파이럴푸어"], ["2:00", 40, "센터푸어", "2:30에 스위치 닫아 끝"]],
    total: "약 2:33", note: GOTA,
    sources: [{ label: "Kurasu — HARIO V60 Dripper NEO", url: "https://kurasu.kyoto/products/hario-v60-dripper-neo" }, gota("v60-neo-02/kurasu-switch-hybrid")],
  }),
  R({
    id: "neo-hatakeyama-stir", name: "젓기만 하는 레시피(네오 + 스위치)", author: "하타케야마 다이키", group: "barista", year: 2025, country: "일본",
    brewer: "하리오 V60 네오 02 + 스위치 받침 + 카펙 아바카 T-92", dose: 13, temp: 100, grind: { desc: "중간" },
    intent: "붓는 기술이 필요 없어요. 물을 먼저 붓고 원두를 넣어 5번씩 두 번 저은 뒤 바로 열어요.",
    st: [["0:00", 150, "", "닫고 물 먼저 → 0:12 원두 넣고 5번 젓기 → 0:30 5번 더 젓기 → 0:36 열기", "붓기(침지)"]], bloom: false,
    total: "1:15", note: GOTA,
    sources: [yt("Hatakeyama Daiki — NEO + Switch Stir-only(2025-10)", "5Jdh1B4ElDc"), gota("v60-neo-02/hatakeyama-stir-only")],
  }),
  R({
    id: "neo-jukucy-ice", serve: "ICE", name: "네오 40초 아이스", author: "쓰지이 도모야(JUKUCY)", group: "barista", year: 2026, country: "일본",
    brewer: "하리오 V60 네오 02", dose: 18, ice: 80, temp: 94, grind: { grinder: COM, setting: "19클릭", desc: "중간" }, bean: "라이트 로스팅",
    intent: "얼음 위로 짧고 진하게. 40초 안에 다 붓고 1:30쯤 끝내 밝은 향과 과즙 같은 산미를 살려요. 바디가 더 필요하면 1클릭 곱게.",
    st: [["0:00", 40, "스파이럴푸어", "서버에 얼음 80g(많게는 100g). 10번 젓기"], ["0:30", 110, "스파이럴푸어", "10초 만에 150g까지"]],
    total: "1:30", note: GOTA,
    sources: [yt("トモヤの珈琲塾 — V60 NEO 40초 아이스(2026-05)", "pt0oYqBD70Q"), gota("v60-neo-02/jukucy-flash-iced")],
  }),
  R({
    id: "neo-andser-ice", serve: "ICE", name: "네오 아이스(얼음 덩어리 건져내기)", author: "Andrew & Serena", group: "barista",
    brewer: "하리오 V60 네오 02", dose: 16, ice: 100, temp: 91.5, grind: { desc: "중간" },
    intent: "100g짜리 큰 얼음 하나를 서버에 넣고 70%쯤 녹으면 건져내 농도를 일정하게 맞춰요. 얼음 무게를 꼭 재요.",
    st: [["0:00", 40, "스파이럴푸어", "서버에 100g 얼음 한 덩어리"], ["0:40", 60, "스파이럴푸어"], ["1:10", 50, "스파이럴푸어", "2:30에 남은 얼음 건져내기"]],
    total: "2:35", note: GOTA,
    sources: [{ label: "Andrew & Serena 인스타그램", url: "https://www.instagram.com/p/DbIuYr7MZrd/" }, gota("v60-neo-02/andser-japanese-iced")],
  }),
  R({
    id: "neo-miknayr-everyday", name: "네오 매일 레시피 14g", author: "miknayr", group: "barista",
    brewer: "하리오 V60 네오 02", dose: 14, temp: 92, grind: { desc: "중간보다 조금 곱게" },
    intent: "스위치 없이 세 번만 부어요. 주전자를 낮게, 가운데 가까이 부드럽게. 단맛이 얇으면 교반보다 분쇄를 먼저 곱게.",
    st: [["0:00", 30, "스파이럴푸어", "45초"], ["0:45", 80, "스파이럴푸어"], ["1:30", 100, "스파이럴푸어", "수위가 조금 내려오면"]],
    total: "2:50", note: GOTA,
    sources: [yt("miknayr — Hario V60 NEO Review!", "UvWg41yTWT8"), gota("v60-neo-02/miknayr-everyday")],
  }),
];

// ───────── UFO 드리퍼 ─────────
const V2 = "V3가 나오기 전 V2 시기의 레시피예요. V3에 쓸 때는 총 시간을 보고 분쇄를 맞추세요.";
const ARCH = (p: string) => ({ label: "UFO Dripper 공식 페이지(보관본)", url: `https://web.archive.org/web/2025/https://ufodripper.com/pages/${p}` });
const UFO: RefRecipe[] = [
  R({
    id: "ufo-terroir-v3", name: "테루아 레시피(UFO V3)", author: "유에프오커피 김성식 팀장", group: "korea", year: 2026, country: "한국",
    brewer: "UFO V3 + A타입 필터", dose: 15, temp: 92, grind: { grinder: "EK43 / 코만단테", setting: "EK43 13~14 · 코만단테 28~30클릭", desc: "1100~1200μm" }, bean: "라이트 로스팅(영상: 에티오피아 74158 허니)",
    intent: "천천히 빠지는 성질로 접촉 시간을 벌어, 단단한 라이트 원두의 산지 개성을 투명하게 내요. 굵게 갈아서 천천히 부어도 바닥까지 잘 적셔져요.",
    st: [["0:00", 40, "서클푸어", "천천히 골고루"], [null, 100, "서클푸어"], [null, 60, "서클푸어"], [null, 50, "센터푸어", "가운데로 강하게"]],
    total: "약 3:00", note: "UFO를 만든 회사 쪽 영상(언스페셜티, 2026-09) 자막에서 옮겼어요. 붓는 시각은 말하지 않아 비워 뒀어요.",
    sources: [yt("언스페셜티 — 유에프오커피 레시피 통합본(2026-09)", "FX-JfT47EPs")],
  }),
  R({
    id: "ufo-v3-typef", name: "UFO V3 + F타입 15g", author: "lazyyburd", group: "barista", year: 2026, country: "한국",
    brewer: "UFO V3 + F타입 필터", dose: 15, temp: 92, bean: "케냐 워시드(영상)",
    intent: "공식 기본 레시피와 같은 50·50·50·100g을 V3와 F타입 필터로 내린 기록이에요. 마지막은 서클에서 센터로.",
    st: [["0:00", 50, "서클푸어", "1분"], ["1:00", 50, "서클푸어"], ["1:30", 50, "서클푸어"], ["2:00", 100, "서클푸어,센터푸어"]],
    note: "영상 설명란(2026-02) 값이에요. 분쇄도와 총 시간은 없어요.",
    sources: [yt("lazyyburd — UFO dripper V3 모닝커피(2026-02)", "w8ucQK6i3G8")],
  }),
  R({
    id: "ufo-v3-cuplift", name: "UFO V3 01 시작 레시피", author: "Cuplift", group: "brand", year: 2026,
    brewer: "UFO V3 01 + F타입 필터", dose: 15, temp: 92, grind: { desc: "600μm(중간)" },
    intent: "분쇄를 클릭이 아니라 마이크론으로 안내하는 시작점이에요. 1:20까지 다 붓고 2:30쯤 끝내요. 02 크기는 20g·330g·630μm·3:00을 권해요.",
    st: [["0:00", 40, "", "살짝 스월, 45초"], ["0:45", 110, "서클푸어", "1:00까지 150g"], [null, 100, "서클푸어", "1:20까지 250g, 살짝 스월"]],
    total: "약 2:30", note: "Cuplift의 V3 안내 페이지(2026-11 갱신)에서 옮겼어요. 물은 ml 표기예요.",
    sources: [{ label: "Cuplift — UFO V3 recipe and dial-in guide", url: "https://cuplift.app/brewers/ufo-v3" }],
  }),
  R({
    id: "ufo-v3-fugol-switch", name: "UFO V3 + 스위치 대회 레시피", author: "존 크리스토퍼(Fugol Coffee Roasters)", group: "roaster", year: 2026, country: "인도네시아",
    brewer: "UFO V3 + 하리오 스위치 받침 + HIFLUX 필터", dose: 15, temp: 91, tempNote: "90~92°C", grind: { grinder: "라곰 01", setting: "7", desc: "약 700μm" }, bean: "내추럴(영상)",
    intent: "앞 100g은 열고 1분 흘려 단맛을, 뒤 100g은 닫고 1분쯤 담가 둥근 질감을 얻어요. 진하기는 분쇄만으로 조절해요. 물은 40~50ppm.",
    st: [["0:00", 100, "", "스위치 연 채로, 0:50에 닫기", "1차(흘려 내리기)"], ["1:00", 100, "", "닫은 채 약 1분 담갔다가 열기", "2차(담그기)"]], bloom: false,
    note: "본인 영상(2026-08, 인도네시아어) 자막에서 옮겼어요. 2026 세계 대회 우승자 나스 자파르의 레시피와 구조가 같아요. 여는 정확한 시각은 확인하지 못했어요.",
    sources: [yt("Fugol Coffee Roasters — UFO Switch 레시피(2026-08)", "CtNlnDSPS20")],
  }),
  R({
    id: "ufo-miknayr-typef", name: "UFO 세라믹 + F타입 14g", author: "miknayr", group: "barista", year: 2026,
    brewer: "UFO 세라믹 + F타입 필터", dose: 14, temp: 90, grind: { grinder: "1Zpresso ZP6", setting: "5.5" }, bean: "에티오피아 내추럴(영상)",
    intent: "단맛이 빠질 때 쓰는 레시피. 뜸 뒤 두 번을 모두 천천히 부어요.",
    st: [["0:00", 45, ""], ["0:30", 85, "서클푸어", "천천히 130g까지"], ["1:15", 80, "서클푸어", "천천히 210g까지"]],
    total: "2:15~2:30", note: "본인 영상 설명란(2026-01) 값이에요.",
    sources: [yt("miknayr — Losing Sweetness? ceramic UFO + Type F(2026-01)", "UgyC0LetsiI")],
  }),
  R({
    id: "ufo-coffeehwa-hot", name: "UFO HOT(60g × 4)", author: "커피화 최건우", group: "korea", year: 2026, country: "한국",
    brewer: "UFO 드리퍼 + A타입 필터", dose: 15, temp: 92, tempNote: "92~93°C", grind: { grinder: "코만단테 / EK43", setting: "코만단테 28~29클릭 · EK43 14~14.5 · 콤팍 PK100 650" }, bean: "에티오피아 워시드 + 콜롬비아 코퍼먼트 블렌드(영상)",
    intent: "40초마다 60g씩 네 번. 굵게 갈아 차처럼 은은하게 내려요. 물이 차올라도 간격대로 부으면 되고, 3~4분 걸려도 괜찮아요.",
    st: every(4, 60, 40), total: "약 3:00", note: "본인 영상(2026-02) 자막에서 옮겼어요. UFO 버전은 말하지 않았어요. 물은 평창수를 권해요.",
    sources: [yt("커피화 — UFO 드리퍼 핫·아이스 레시피(2026-02)", "8uYPUB4JMtQ")],
  }),
  R({
    id: "ufo-coffeehwa-ice", serve: "ICE", name: "UFO ICE(40g × 4)", author: "커피화 최건우", group: "korea", year: 2026, country: "한국",
    brewer: "UFO 드리퍼 + A타입 필터", dose: 16, temp: 94, tempNote: "핫보다 1°C 이상 높게, 94~95°C도 좋음", grind: { grinder: "코만단테 / EK43", setting: "코만단테 28~29클릭 · EK43 14~14.5(핫과 같게)" },
    intent: "40초마다 40g씩 네 번(1:10). 핫보다 가는 물줄기로 천천히, 바깥까지 고르게 적셔요. 안 빠지면 마지막은 가운데로.",
    st: every(4, 40, 40), total: "약 2:30", note: "본인 영상(2026-02) 자막에서 옮겼어요. 다 내린 뒤 얼음 가득한 서버나 컵에 부어 식혀요.",
    sources: [yt("커피화 — UFO 드리퍼 핫·아이스 레시피(2026-02)", "8uYPUB4JMtQ")],
  }),
  R({
    id: "ufo-pack-three", name: "세 번 붓기(미국 대회 3위)", author: "팩 카티소마스쿨(Pack Katisomaskul)", group: "barista", country: "미국",
    brewer: "UFO 드리퍼 + 시바리스트 FAST 필터", dose: 15, temp: 92, grind: { grinder: "코만단테 C40", setting: "20클릭", desc: "중간보다 조금 곱게" },
    intent: "앞의 두 번은 얌전하게, 마지막은 아주 높은 곳에서 힘 있게 부어 바이패스를 만들고 선명하게 마무리해요. 막히면 굵게 갈아요.",
    st: [["0:00", 60, "스파이럴푸어"], ["0:40", 90, "스파이럴푸어"], ["1:20", 90, "스파이럴푸어", "아주 높은 곳에서 힘 있게"]],
    total: "2:40", note: `${V2} ${GOTA}`, sources: [ARCH("pack-katisomaskul"), gota("ufo/ufo-pack-three-pours")],
  }),
  R({
    id: "ufo-pack-fermented", name: "발효 원두용(92 → 82°C)", author: "팩 카티소마스쿨(Pack Katisomaskul)", group: "barista", country: "미국",
    brewer: "UFO 드리퍼 + 시바리스트 FAST 필터", dose: 15, temp: 92, tempNote: "1·2차 92°C, 마지막 82°C(주전자 두 개)", grind: { grinder: "코만단테 C40", setting: "약 21클릭(기본보다 1클릭 굵게)" }, bean: "내추럴·무산소 등 향이 강한 원두",
    intent: "마지막 물을 식혀 발효 느낌은 누르고 단맛과 향은 남겨요.",
    st: [["0:00", 60, "스파이럴푸어"], ["0:40", 90, "스파이럴푸어"], ["1:20", 90, "스파이럴푸어", "82°C 물로, 높은 곳에서 힘 있게"]],
    total: "2:40", note: `${V2} ${GOTA}`, sources: [ARCH("pack-katisomaskul"), gota("ufo/ufo-pack-fermented")],
  }),
  R({
    id: "ufo-dixon-usbrc", name: "2024 미국 대회 본선 레시피", author: "존 딕슨(John Dixon)", group: "barista", year: 2024, country: "미국",
    brewer: "UFO 드리퍼 + 시바리스트 FAST 필터", dose: 16, temp: 93, grind: { grinder: "코만단테 C40 MK4", setting: "21클릭", desc: "약 600μm" }, bean: "두 원두를 10g + 6g으로 층지게(핑크 버번 / 시드라)",
    intent: "같은 원 그리기 50g 세 번 뒤 가운데 100g으로 마무리. 시계 방향으로 일정하게 부어요.",
    st: [["0:00", 50, "스파이럴푸어", "45초"], ["0:45", 50, "스파이럴푸어"], ["1:15", 50, "스파이럴푸어"], ["1:45", 100, "센터푸어"]],
    total: "2:30", note: `${V2} ${GOTA}`, sources: [ARCH("competitors-john-dixon"), gota("ufo/ufo-dixon-usbrc")],
  }),
  R({
    id: "ufo-chay-qualifier", name: "2024-25 미국 예선 레시피(멜로드립)", author: "켄지 채이(Kenzie Chay, UFO 공동 설계)", group: "barista", year: 2024, country: "미국",
    brewer: "UFO 드리퍼 + 멜로드립", dose: 16, temp: null, grind: { grinder: "1Zpresso K-Max", setting: "6.8", desc: "약 750μm" }, bean: "파나마 카투라 워시드",
    intent: "네 번 모두 같은 속도로, 뒤의 두 번은 멜로드립을 거쳐 잔잔하게 부어 꽃향을 깨끗하게 살려요.",
    st: [["0:00", 50, "스파이럴푸어"], ["0:40", 50, "스파이럴푸어"], ["1:20", 75, "스파이럴푸어", "멜로드립으로"], ["2:00", 75, "스파이럴푸어", "멜로드립으로"]],
    total: "2:50", note: `${V2} 수온은 원문에 없어요(Gota는 92°C로 채움). ${GOTA}`, sources: [ARCH("kenzie-chay-usbrc-24-25-qualifiers"), gota("ufo/ufo-chay-qualifiers")],
  }),
  R({
    id: "ufo-official-a", name: "공식 A타입 기본(50g × 4)", author: "UFO Coffee Tools", group: "brand", country: "한국",
    brewer: "UFO 드리퍼 + A타입 필터", dose: 13.5, temp: 92, grind: { desc: "중간 중에서도 굵은 쪽" },
    intent: "A타입은 천천히 빠져서 굵게 갈고, 네 번 모두 낮게 원을 그리며 얌전히 부어요. 첫 물이 40초쯤에 빠지면 잘 맞은 거예요.",
    st: [["0:00", 50, "스파이럴푸어"], ["0:40", 50, "스파이럴푸어"], ["1:10", 50, "스파이럴푸어"], ["1:40", 50, "스파이럴푸어"]],
    total: "3:00", note: `${V2} 공식 사이트는 지금 준비 중 화면이라 원문을 확인하지 못했어요. ${GOTA}`, sources: [gota("ufo/ufo-official-type-a")],
  }),
  R({
    id: "ufo-daily-12g", name: "매일 한 잔 12g", author: "Gota Team(KaffeBox 안내 바탕)", group: "brand",
    brewer: "UFO 드리퍼 + A타입 필터", dose: 12, temp: 92, grind: { desc: "850~1000μm(중간의 굵은 쪽)" },
    intent: "A타입 기본의 가벼운 버전. 낮은 높이로 끝까지 일정하게 원을 그려요. 멜로드립과도 잘 맞아요.",
    st: [["0:00", 50, "스파이럴푸어"], ["0:40", 50, "스파이럴푸어"], ["1:10", 50, "스파이럴푸어"], ["1:40", 50, "스파이럴푸어"]],
    total: "3:00", note: GOTA, sources: [{ label: "KaffeBox — UFO Filter Type A", url: "https://www.kaffebox.no/product/ufo-filter-type-a/" }, gota("ufo/ufo-daily-mug")],
  }),
  R({
    id: "ufo-switch-high", name: "UFO + 스위치(진하게)", author: "UFO Coffee Tools", group: "brand", country: "한국",
    brewer: "UFO V2 + 하리오 스위치 받침 + 시바리스트 FAST", dose: 12, temp: 92, grind: { desc: "850~950μm" },
    intent: "100g을 닫고 숟가락으로 힘껏 저어 2분 넘게 담근 뒤 열고, 두 번 더 부어 추출을 끌어올려요.",
    st: [["0:00", 100, "", "닫고 붓기, 힘껏 젓고 스월, 2:15에 열기", "담그기"], ["2:20", 50, "스파이럴푸어", "낮고 부드럽게"], ["2:50", 50, "센터푸어", "아주 높은 곳에서 힘 있게"]], bloom: false,
    total: "3:20", note: `${V2} ${GOTA}`, sources: [ARCH("hybrid-immersion-base-recipes-ufo-v2"), gota("ufo/ufo-switch-high")],
  }),
  R({
    id: "ufo-switch-mild", name: "UFO + 스위치(부드럽게)", author: "UFO Coffee Tools", group: "brand", country: "한국",
    brewer: "UFO V2 + 하리오 스위치 받침 + 시바리스트 FAST", dose: 12, temp: 92, grind: { desc: "900~950μm" }, bean: "미디엄~다크 로스팅",
    intent: "진한 버전에서 뒤의 두 번을 한 번으로 합쳐 더 부드러워요. 앞 50g은 원, 뒤 50g은 가운데.",
    st: [["0:00", 100, "", "닫고 붓기, 힘껏 젓고 스월, 2:15에 열기", "담그기"], ["2:20", 100, "서클푸어,센터푸어", "이어서 한 번에"]], bloom: false,
    total: "3:05", note: `${V2} ${GOTA}`, sources: [ARCH("hybrid-immersion-base-recipes-ufo-v2"), gota("ufo/ufo-switch-mild")],
  }),
  R({
    id: "ufo-goldchild", name: "UFO 세 번 붓기 15g", author: "골드차일드 커피(샌디에이고)", group: "roaster", year: 2025, country: "미국",
    brewer: "UFO 드리퍼", dose: 15, temp: null, grind: { desc: "중간보다 조금 굵게" },
    intent: "커피층이 마르지 않게 이어 부어요. 시고 빠르면 곱게, 쓰고 느리면 굵게.",
    st: [["0:00", 50, "", "45초"], ["0:45", 100, "센터푸어", "가운데 위주로 150g까지"], ["1:20", 100, "센터푸어", "250g까지"]],
    total: "2:10~2:40", note: "로스터리 가이드(2025-08) 원문에서 옮겼어요. 수온과 UFO 버전은 원문에 없어요.",
    sources: [{ label: "Goldchild Coffee — UFO Dripper", url: "https://www.goldchildcoffee.com/blogs/brew-guides/ufo-dripper" }],
  }),
];

// ───────── 오레아 Z1(MK2 포함) ─────────
const Z = "오레아 Z1·Z1 MK2 + 전용 필터";
const ZS = "오레아 Z1 + 스위치 어댑터";
const ZN = "OREA 공식 Z1 가이드 원문에서 옮겼어요(물은 ml 표기). 시각은 참고용이고, 물이 커피층에 거의 닿을 때 다음 물을 부으라고 해요. MK2(2026-12 출시)는 드립 어시스트가 붙어 있고 기존 FAST 필터를 그대로 써요. 필터 린싱은 하지 않아요.";
const ZSN = `${ZN} Z1용 스위치 어댑터가 필요해요. MK2에 맞는지는 확인하지 못했어요.`;
const zsrc = [{ label: "OREA — Z1 Guides(공식)", url: "https://www.orea.uk/guides-z1" }];
const O = (o: Omit<In, "group" | "sources" | "note" | "brewer"> & { brewer?: string; note?: string }) =>
  R({ brewer: Z, group: "brand", country: "영국", note: ZN, sources: zsrc, ...o });

const Z1: RefRecipe[] = [
  O({
    id: "z1-easy", name: "Easy Does It(공식 기본)", author: "OREA", dose: 16, temp: 96, grind: { grinder: COM, setting: "22~26클릭", desc: "중간~굵게" },
    intent: "그라인더를 맞출 때 먼저 써 보라는 기본 레시피. 단단한 워시드는 마지막 두 번을 100g 한 번으로 합치고, 발효 원두는 2클릭 굵게 하고 원두를 18g으로 늘려요.",
    st: [["0:00", 60, "스파이럴푸어"], ["0:40", 50, "스파이럴푸어"], ["1:15", 50, "스파이럴푸어"], ["1:45", 50, "스파이럴푸어"], ["2:15", 50, "스파이럴푸어"]], total: "2:30~3:00",
  }),
  O({
    id: "z1-lazy", name: "Lazy Sunday(세 번 붓기)", author: "OREA", dose: 15, temp: 96, grind: { grinder: COM, setting: "20~24클릭", desc: "중간" },
    intent: "외우기 쉬운 주말용. 더 게으르게는 뜸 없이 125g씩 두 번, 이때는 조금 곱게 갈고 천천히 부어요.",
    st: [["0:00", 50, "스파이럴푸어"], ["0:40", 100, "스파이럴푸어"], ["1:45", 100, "스파이럴푸어"]], total: "2:30~3:00",
  }),
  O({
    id: "z1-dara", name: "The Dara 12g", author: "다라(마드리드)", dose: 12, temp: 94, grind: { grinder: COM, setting: "20~24클릭", desc: "중간" },
    intent: "균형 잡힌 맛. 18g이면 60·135·225·300g으로 늘려요. 조금 굵게 갈고 천천히 부으면 전혀 다른 맛이 나요.",
    st: [["0:00", 40, "스파이럴푸어"], ["0:40", 50, "스파이럴푸어"], ["1:20", 60, "스파이럴푸어"], ["2:00", 50, "스파이럴푸어"]], total: "2:30~3:00",
  }),
  O({
    id: "z1-dara-a", name: "The Dara (A) 15g", author: "다라(마드리드)", dose: 15, temp: 92, grind: { grinder: COM, setting: "20~24클릭", desc: "중간" },
    intent: "과즙처럼 산뜻하고 깨끗하면서 균형 있게.",
    st: [["0:00", 50, "스파이럴푸어"], ["0:40", 100, "스파이럴푸어"], ["1:30", 50, "스파이럴푸어"], ["2:00", 50, "스파이럴푸어"]], total: "2:30~3:00",
  }),
  O({
    id: "z1-ray", name: "The Ray(멜로드립 개발자)", author: "레이 무라카와(Melodrip)", dose: 15, temp: 92, grind: { grinder: COM, setting: "18~22클릭", desc: "450~500μm(조금 곱게)" },
    intent: "농도가 높고 과즙 같으면서 매끈해요. 물이 커피층 위 1cm쯤 남았을 때 다음 물을 부어요. 미디엄은 2:30, 단단한 라이트는 3:30까지 걸려요.",
    st: [["0:00", 40, "스파이럴푸어"], ["0:40", 60, "스파이럴푸어"], ["1:15", 60, "스파이럴푸어"], ["2:00", 95, "스파이럴푸어"]], total: "3:00~3:30",
  }),
  O({
    id: "z1-aussie", name: "The Aussie(많이·굵게)", author: "OREA(호주 대회 방식)", dose: 17, temp: 97, grind: { grinder: COM, setting: "26~30클릭", desc: "굵게" }, bean: "발효가 강한 원두",
    intent: "원두를 17~18g으로 늘리고 굵게 갈아, 발효 향을 다듬고 차처럼 섬세하게. 커피층이 '마른' 모습이 보이면 다음 물을 빠르게 부어요.",
    st: [["0:00", 50, "스파이럴푸어"], ["0:40", 50, "스파이럴푸어"], ["1:10", 50, "스파이럴푸어"], ["1:40", 50, "스파이럴푸어"], ["2:10", 50, "스파이럴푸어"]], total: "2:30~3:00",
  }),
  O({
    id: "z1-scandi", name: "The Scandi(뜸 없이 두 번)", author: "OREA", dose: 12, temp: 93, grind: { grinder: COM, setting: "20~24클릭", desc: "중간" }, bloom: false,
    intent: "뜸 없이 100g씩 두 번, 각각 20초 안에. 더 진하고 깨끗하게는 원두 2g을 늘리고 굵게, 과즙처럼은 곱게.",
    st: [["0:00", 100, "서클푸어", "20초 안에"], ["1:15", 100, "서클푸어", "20초 안에"]], total: "2:30~3:00",
  }),
  O({
    id: "z1-foursix", name: "The Four Six(4:6의 Z1 버전)", author: "OREA(카스야 테쓰 4:6 응용)", dose: 14, temp: 94, grind: { grinder: COM, setting: "23~26클릭", desc: "중간~굵게" },
    intent: "단맛 쪽으로 맞춘 버전. 산뜻하게는 첫 두 번의 순서를 바꿔 55g을 먼저, 균형 있게는 45g씩.",
    st: [["0:00", 35, "서클푸어"], ["0:40", 55, "서클푸어"], ["1:20", 45, "서클푸어"], ["1:45", 45, "서클푸어"], ["2:05", 45, "서클푸어"]], total: "2:40~3:15",
  }),
  O({
    id: "z1-champ", name: "The Champ(2024 우승 레시피 응용)", author: "OREA(마르틴 뵐플 레시피 응용)", dose: 17, temp: 93, grind: { grinder: COM, setting: "21~24클릭", desc: "중간" },
    intent: "2024 세계 대회 우승 V4 레시피를 Z1에 맞췄어요. 뒤로 갈수록 양과 속도를 키워 과즙 같은 맛을 내요.",
    st: [["0:00", 60, "서클푸어"], ["0:40", 60, "서클푸어"], ["1:25", 50, "서클푸어"], ["2:15", 100, "서클푸어"]], total: "3:00~3:30",
  }),
  O({
    id: "z1-amulet", name: "AMULET 바쁜 시간 레시피", author: "맷 카위(AMULET, 글래스고)", dose: 15.3, temp: 93, tempNote: "91.5~93.5°C", bean: "라이트 로스팅",
    intent: "바쁜 매장에서도 재현하기 쉽게. 앞의 두 번은 아주 빠르게, 뒤의 두 번은 천천히 원을 그려요.",
    st: [["0:00", 60, "", "아주 빠르게"], ["0:40", 80, "", "더 빠르게"], ["1:15", 50, "서클푸어", "천천히"], ["1:45", 50, "서클푸어", "천천히"]], total: "2:15~2:45",
    note: `${ZN} 분쇄도는 원문에 없어요.`,
  }),
  O({
    id: "z1-picolot", name: "Picolot(빠르게 → 아주 천천히)", author: "브라이언 콴(Brian Quan)", dose: 15, temp: 95, tempNote: "95°C에서 시작해 주전자를 내려놓고 식어 가게", grind: { grinder: "1Zpresso ZP6", setting: "5", desc: "중간" }, bean: "아주 좋은 라이트 원두",
    intent: "앞의 두 번은 멜로드립 최대 속도로, 마지막은 초당 2~3ml로 얕은 물기둥을 유지해요. 물이 점점 맑아지는 것을 보며 원하는 비율에서 멈춰요.",
    st: [["0:00", 60, "", "10초 안에 빠르게"], ["1:00", 100, "", "빠르게"], [null, 90, "", "거의 다 빠지면, 초당 2~3ml로 천천히"]], total: "약 3:00",
  }),
  O({
    id: "z1-hybrid", name: "The Hybrid(닫고 · 열고 · 닫고)", author: "OREA(마테오 도타비오 레시피 바탕)", brewer: ZS, dose: 16, temp: 94, grind: { grinder: COM, setting: "24~28클릭", desc: "중간~굵게" },
    intent: "마지막 물을 담그는 시간으로 바디를 조절해요. 3:30까지 담그면 묵직하게, 2:45~3:00이면 가볍게.",
    st: [["0:00", 60, "스파이럴푸어", "밸브 닫고"], ["0:40", 100, "스파이럴푸어", "밸브 열고 160g까지"], ["1:40", 100, "", "밸브 닫고 260g까지, 3:00~3:30에 열기", "2차 푸어(담그기)"]], total: "3:20~3:40", note: ZSN,
  }),
  O({
    id: "z1-micro", name: "The Micro 10g", author: "OREA", brewer: ZS, dose: 10, temp: 95, grind: { grinder: COM, setting: "20~24클릭", desc: "중간" },
    intent: "20g만 흘려 적신 뒤 닫고 나머지를 한 번에 담가요. 어떤 원두든 깨끗하고 균형 있게. 손댈 곳이 적어 분쇄도 영향이 커요.",
    st: [["0:00", 20, "스파이럴푸어", "밸브 연 채로"], ["0:40", 150, "스파이럴푸어", "밸브 닫고 초당 3g으로, 2:00에 열기"]], total: "2:30~3:00", note: ZSN,
  }),
  O({
    id: "z1-cleverer", name: "The Clever(er) 12g(물 먼저)", author: "OREA(호프만 클레버 레시피 응용)", brewer: ZS, dose: 12, temp: 94, grind: { grinder: COM, setting: "20~24클릭", desc: "중간" }, bean: "내추럴 등 가공 원두", bloom: false,
    intent: "닫고 물을 먼저 붓고 원두를 얹어 살살 저은 뒤 2분. 멜로드립은 쓰지 않아요. 워시드는 10g·166g·92°C·코만단테 16~20클릭인 기본형(The Clever)을 권해요.",
    st: [["0:00", 150, "", "닫고 물 먼저, 원두 넣고 살살 젓기, 2:00에 열기", "붓기(침지)"]], total: "2:30~3:00", note: ZSN,
  }),
  R({
    id: "z1-quan-clarity", name: "High Clarity 10g", author: "브라이언 콴(Brian Quan)", group: "barista", country: "미국",
    brewer: Z, dose: 10, temp: 93, grind: { desc: "곱게(양이 많을 때보다 확실히 곱게)" }, bean: "라이트 로스팅",
    intent: "적은 양을 곱게 갈아 빠른 뜸으로 산미를 열고, 길고 느린 한 번으로 맑게 뽑아요. 얕은 물기둥을 일정하게 유지해요.",
    st: [["0:00", 50, "스파이럴푸어", "빠르게"], ["0:30", 110, "센터푸어", "45초에 걸쳐 천천히"]], total: "2:00", note: GOTA,
    sources: [yt("Brian Quan — 10g Z1 High Clarity", "yYUp611bXaA"), gota("orea-z1/orea-z1-high-clarity")],
  }),
  R({
    id: "z1-quan-sweet", name: "식어 가는 물로 달게(94 → 88°C)", author: "브라이언 콴(Brian Quan)", group: "barista", country: "미국",
    brewer: Z, dose: 15, temp: 94, tempNote: "94°C에서 시작, 마지막은 88°C", grind: { grinder: "타임모어 078", setting: "6.5", desc: "중간보다 조금 굵게" }, bean: "미디엄 로스팅",
    intent: "주전자를 다시 끓이지 않고 식게 두어 둥근 단맛과 부드러운 산미를 내요.",
    st: [["0:00", 60, "스파이럴푸어", "1분"], ["1:00", 110, "스파이럴푸어"], ["2:30", 85, "스파이럴푸어", "88°C, 거의 다 빠지면"]], total: "3:30", note: GOTA,
    sources: [{ label: "Beanbook — Orea Z1 Sweet Cup", url: "https://beanbook.app/recipes/brian-quan--orea-z1-sweet-cup-recipe__0833e188-9b97-4958-b9b7-f9aa89e3c3b2" }, gota("orea-z1/orea-z1-cooling-pour")],
  }),
  R({
    id: "z1-freda", name: "Freda 15g(50·100·100)", author: "프레다 커피(Freda)", group: "roaster", year: 2025, country: "영국",
    brewer: Z, dose: 15, temp: 96, grind: { desc: "V60과 비슷하거나 아주 조금 굵게" },
    intent: "뜸에서 살짝 스월하고, 물이 커피층 가까이 내려오면 마지막 물을 부어요.",
    st: [["0:00", 50, "", "살짝 스월, 45초"], ["0:45", 100, "서클푸어", "천천히 150g까지"], ["1:45", 100, "서클푸어", "250g까지"]], total: "2:45~3:15",
    note: "로스터리 가이드 원문에서 옮겼어요. 같은 곳 블로그(2025-10)는 V60보다 조금 곱게, 끓는 물, 매번 스월하라고 해 서로 달라요. 마지막 시각(1:45)은 블로그 값이에요.",
    sources: [{ label: "Freda — Orea Z1 Brew Guide", url: "https://freda.coffee/pages/orea-z1" }, { label: "Freda — Orea Z1 Review(2025-10)", url: "https://freda.coffee/blogs/news/brewing-with-the-orea-z1" }],
  }),
  R({
    id: "z1-foamcue", name: "거품 보고 붓기 17g", author: "The Coffee Soldier", group: "barista",
    brewer: Z, dose: 17, temp: 95, grind: { grinder: COM, setting: "21~25클릭", desc: "중간보다 조금 굵게" }, bean: "미디엄 로스팅",
    intent: "시간 대신 거품을 봐요. 거품이 OREA 로고까지 차면 멈추고 가라앉으면 다시 부어요.",
    st: [["0:00", 60, "스파이럴푸어", "세게 스월"], ["0:45", 55, "", "멜로드립으로 천천히"], ["1:35", 55, "", "거품이 가라앉으면"], ["2:25", 55, "", "거품이 가라앉으면"], ["3:10", 55, "", "거품이 가라앉으면"]], total: "3:44", note: GOTA,
    sources: [{ label: "The Coffee Soldier — Orea Z1 Recipe", url: "https://coffeesoldierorg.wordpress.com/orea-z1-recipe/" }, gota("orea-z1/orea-z1-foam-cue")],
  }),
  R({
    id: "z1-dark", name: "Z1 다크 로스트", author: "OREA(OFRFRST 가이드)", group: "brand", country: "영국",
    brewer: Z, dose: 16, temp: 88, grind: { desc: "중간보다 조금 굵게" }, bean: "다크 로스팅",
    intent: "낮은 온도로 거친 맛을 누르고 로스팅 단맛을 살려요. 쓰거나 마르면 물을 더 식히거나 굵게.",
    st: [["0:00", 31, "센터푸어"], ["0:35", 98, "스파이럴푸어"], ["1:05", 111, "스파이럴푸어"]], total: "3:00", note: `${GOTA} OREA 공식 가이드는 다크 로스팅은 아직 많이 시험하지 않았다고 적었어요.`,
    sources: [{ label: "OFRFRST — Orea Z1 Guide", url: "https://ofrfrst.com/orea-z1-guide" }, gota("orea-z1/orea-z1-dark")],
  }),
  R({
    id: "z1-iced", serve: "ICE", name: "Z1 아이스(1:10)", author: "OREA(OFRFRST 가이드)", group: "brand", country: "영국",
    brewer: Z, dose: 18, ice: 99, temp: 96, grind: { desc: "중간보다 조금 곱게" }, bean: "라이트~미디엄",
    intent: "얼음 위로 진하게 바로 내려 향을 붙잡아요. 다 내리면 농도가 고르게 되도록 스월하고, 시거나 얇으면 곱게 갈아요.",
    st: [["0:00", 34, "스파이럴푸어", "서버에 얼음 99g. 살짝 스월"], ["0:35", 65, "스파이럴푸어"], ["0:55", 81, "스파이럴푸어"]], total: "2:30", note: GOTA,
    sources: [{ label: "OFRFRST — Orea Z1 Guide", url: "https://ofrfrst.com/orea-z1-guide" }, gota("orea-z1/orea-z1-iced")],
  }),
  R({
    id: "z1mk2-kerback", name: "Z1 MK2 Easy 모드(굵게 조정)", author: "커백 TV", group: "barista", year: 2026, country: "한국",
    brewer: "오레아 Z1 MK2 + 시바리스트 FAST 또는 X 필터", dose: 16, temp: 94, tempNote: "OREA 카드의 원래 값은 96°C", grind: { grinder: COM, setting: "31클릭(24클릭은 6분 넘게 걸려 조정)" },
    intent: "MK2 상자에 든 Easy 레시피를 집 그라인더에 맞게 굵게 바꿨어요. 드리퍼보다 필터가 맛을 더 크게 바꿨다고 해요.",
    st: [["0:00", 60, "", "40초"], ["0:40", 50, "", "커피층 위 수위가 내려오면 다음 물"], [null, 50, ""], [null, 50, ""], [null, 50, ""]],
    note: "본인 영상 설명란(2026-12-21) 값이에요. 3번째부터의 시각과 총 시간은 설명란에 없어요. 서버 지름이 77mm는 돼야 맞는다고 해요.",
    sources: [yt("커백 TV — 오레아 Z1 MK2 리뷰(2026-12)", "g2JoD3tc9Q4")],
  }),
  R({
    id: "z1mk2-miknayr", name: "Z1 MK2 + X 필터 12g(두 번 붓기)", author: "miknayr", group: "barista", year: 2026,
    brewer: "오레아 Z1 MK2 + X 필터", dose: 12, temp: 94, tempNote: "94°C, 여행 중엔 끓는 물도 괜찮음", grind: { grinder: "1Zpresso ZP6", desc: "꽤 굵게(숫자는 말하지 않음)" }, bean: "에티오피아 74158 내추럴(영상)",
    intent: "저울만 있으면 틀리기 어려운 1:16 두 번 붓기. X 필터와 함께 차 같은 질감과 맑은 맛을 노려요. 같은 레시피에서 MK2가 이전 Z1보다 산미가 조금 더 났다고 해요.",
    st: [["0:00", 40, "", "30초"], ["0:30", 152, "", "192g까지"]], total: "2:00~2:30",
    note: "본인 영상(2026-12-07) 자막에서 옮긴 평소 레시피예요. 영상 비교 시연에서는 30초마다 50g씩 네 번으로 나눠 3분까지 뒀어요.",
    sources: [yt("miknayr — Orea Z1 Mk II 비교(2026-12)", "4y94wMu3OTU")],
  }),
  R({
    id: "z1-kukwon-x1", name: "Z1 + X 필터(100g × 2)", author: "정국원(쿡커피로스터즈)", group: "korea", year: 2026, country: "한국",
    brewer: "오레아 Z1 + X 필터", dose: 15.2, temp: 96, grind: { grinder: "EK43", setting: "15" }, bloom: false,
    intent: "45초 간격으로 100g씩 두 번만. 같은 조건에서 X 필터는 실키하고 밀키했고 TDS는 1.2(FAST 1.23)였어요.",
    st: [["0:00", 100, ""], ["0:45", 100, ""]],
    note: "본인 영상 설명란(2026-12-17) 값이에요. 총 시간과 Z1 버전은 설명란에 없어요.",
    sources: [yt("정국원의 커피 — 오레아 Z1 X1 필터 리뷰(2026-12)", "SYDtRvwgkA0")],
  }),
  R({
    id: "z1-matteo-80", name: "세 번 붓기(80·90·90)", author: "마테오 도타비오(Matteo D'Ottavio)", group: "barista", year: 2026, country: "영국",
    brewer: Z, dose: 15, temp: null, grind: { grinder: "타임모어 Mil M01", setting: "7.5" }, bean: "잘 숙성된 내추럴 게이샤(영상)",
    intent: "교반을 줄이려고 드리퍼에 물이 조금 남았을 때 다음 물을 부어요. 첫 방울이 8~9초 전에 떨어지지 않는 굵기로 맞춰요. 갓 볶은 라이트는 앞을 40·40g으로 나눠요.",
    st: [["0:00", 80, "", "40초"], ["0:40", 90, ""], [null, 90, "", "물이 조금 남았을 때"]], total: "3:00 이내",
    note: "본인 영상(2026-10) 자막에서 옮겼어요. 수온은 자막에서 찾지 못했어요. 영국 브루어스컵 우승자예요(OREA 가이드 소개).",
    sources: [yt("Matteo D'Ottavio — I Finally Figured Out the OREA Z1(2026-10)", "icCOxtfcNJg")],
  }),
];

// ───────── 커디터 채널 보강(드리퍼 도감·브루잉 레시피 따라하기·바리스타의 레시피·브루잉 토크) ─────────
const KIM = "커디터 김승백(2022 KBrC 챔피언)";
const CD = (o: Omit<In, "group">) => R({ country: "한국", group: "coditor", ...o });
const CODITOR2: RefRecipe[] = [
  CD({
    id: "cod-graycano-hot", name: "그레이카노 HOT(5·8·7·5)", author: KIM, year: 2026,
    brewer: "그레이카노(알루미늄 원뿔형) + 언필터", dose: 12.5, temp: 94, grind: { grinder: "코만단테 C40", setting: "22클릭" }, bean: "라이트 로스팅(영상: 콜롬비아 내추럴)",
    intent: "적은 양을 곱게 갈아 1:20으로, 단맛이 중심인 밸런스를 노려요. 내추럴과 워시드에 따라 분쇄도를 조절해요.",
    st: [["0:00", 50, ""], ["0:30", 80, ""], ["1:00", 70, ""], ["1:30", 50, ""]],
    note: "드리퍼 도감 그레이카노 편(2026-12-11) 설명란 값이에요. 총 시간은 설명란에 없어요.", sources: [yt("커디터 [드리퍼 도감] — 그레이카노(2026-12)", "S_WKB7cjWT8")],
  }),
  CD({
    id: "cod-graycano-ice", serve: "ICE", name: "그레이카노 ICE(5·8·5)", author: KIM, year: 2026,
    brewer: "그레이카노(알루미늄 원뿔형) + 언필터", dose: 13.5, temp: 94, grind: { grinder: "코만단테 C40", setting: "20클릭" }, bean: "라이트 로스팅",
    intent: "핫보다 원두를 1g 늘리고 2클릭 곱게. 시원한 과일차처럼 깔끔해요. 다 내린 뒤 얼음을 넣어 식혀요.",
    st: [["0:00", 50, ""], ["0:30", 80, ""], ["1:00", 50, ""]],
    note: "드리퍼 도감 그레이카노 편(2026-12-11) 설명란 값이에요. 얼음 양은 없어요.", sources: [yt("커디터 [드리퍼 도감] — 그레이카노(2026-12)", "S_WKB7cjWT8")],
  }),
  CD({
    id: "cod-december-ice", serve: "ICE", name: "디셈버 ICE(4·8·8)", author: KIM, year: 2022,
    brewer: "디셈버 드리퍼", dose: 19, temp: 94, tempNote: "92~96°C", grind: { grinder: "디팅 807", desc: "레귤러(중간)" }, bean: "라이트 로스팅",
    intent: "1차 80g은 빠르게 부어요. 다 내린 커피를 얼음 컵에 부어요.",
    st: [["0:00", 40, "서클푸어", "40초"], ["0:40", 80, "", "빠르게"], ["1:10", 80, ""]], total: "2:10",
    note: "[브루잉 레시피 따라하기] 영상(2022-06) 설명란 값이에요.", sources: [yt("커디터 — 디셈버 아이스 레시피 따라하기(2022-06)", "W4e7LjSRD4A")],
  }),
  CD({
    id: "cod-v60-ice-medium", serve: "ICE", name: "V60 ICE 미디엄용(88°C)", author: KIM, year: 2022,
    brewer: "하리오 V60", dose: 19, temp: 88, grind: { grinder: "디팅 807", desc: "레귤러(설탕 굵기)" }, bean: "미디엄 로스팅",
    intent: "드리퍼 도감의 라이트용(93°C)과 달리 미디엄에 맞춰 88°C로 내려요.",
    st: [["0:00", 40, "", "40초"], ["0:40", 80, ""], ["1:20", 80, ""]], total: "2:15~2:20",
    note: "[브루잉 레시피] 영상(2022-08) 설명란 값이에요.", sources: [yt("커디터 — 하리오 V60 아이스 레시피(2022-08)", "jdsbRKK3_2Q")],
  }),
  CD({
    id: "cod-tornado-hot", name: "브뤼스타 토네이도 HOT(대회 우승 레시피)", author: "최수빈(2023 마스터 오브 브루잉 챔피언)", year: 2024,
    brewer: "브뤼스타 토네이도(유리 원뿔형)", dose: 20, temp: null, bean: "콜롬비아 게이샤 내추럴(영상)",
    intent: "1:11로 진하게 같은 양을 같은 간격으로 부은 뒤, 물 50g을 더해 클린컵을 좋게 해요. 리브 18개가 끝까지 길게 이어져 밸런스가 좋아요.",
    st: [["0:00", 40, "", "원두의 2배, 30초"], ["0:30", 60, ""], [null, 60, ""], [null, 60, ""], [null, 50, "", "바이패스 50g", "희석"]],
    note: "[바리스타의 레시피] 영상(2024-02) 자막에서 옮겼어요. 수온·분쇄도와 2차부터의 시각은 자막에 없어요.", sources: [yt("커디터 — 브뤼스타 토네이도(2024-02)", "urkxZqm1w0o")],
  }),
  CD({
    id: "cod-tornado-ice", serve: "ICE", name: "브뤼스타 토네이도 ICE(원푸어)", author: "최수빈(2023 마스터 오브 브루잉 챔피언)", year: 2024,
    brewer: "브뤼스타 토네이도(유리 원뿔형)", dose: 22, temp: null, bean: "콜롬비아 게이샤 내추럴(영상)", bloom: false,
    intent: "1:10을 원푸어로 내려 진한 과일 주스 느낌을 내요. 서버에 얼음 5~6개를 먼저 넣어요.",
    st: [["0:00", 220, "", "서버에 얼음 5~6개. 원푸어", "원푸어"]],
    note: "[바리스타의 레시피] 영상(2024-02) 자막에서 옮겼어요. 뜸을 따로 들이는지, 수온·분쇄도는 자막에 없어요.", sources: [yt("커디터 — 브뤼스타 토네이도(2024-02)", "urkxZqm1w0o")],
  }),
  CD({
    id: "cod-phoenix70-ice", serve: "ICE", name: "피닉스70 ICE(1:11)", author: "박재석(제이츠커피브루어스, 2022 KBrC 2위)", year: 2023,
    brewer: "피닉스70(70도 원뿔형)", dose: 20, ice: 150, temp: 90, grind: { grinder: "EK43S", setting: "9.5(핫은 10)" }, bean: "온두라스 게이샤(영상, 라이트)",
    intent: "경사가 가파르지만 커피층이 깊어 천천히 안정적으로 빠져요. 느린 만큼 과다 추출을 막으려고 90°C로 낮춰요.",
    st: [["0:00", 40, "", "서버에 얼음 약 150g. 35초"], ["0:35", 60, ""], [null, 60, ""], [null, 60, "", "다 빠지기 전에 끝내고 저어 식히기"]],
    note: "[브루잉 토크] 영상(2023-06) 자막에서 옮겼어요. 2·3차 시각은 자막에 없어요.", sources: [yt("커디터 — 피닉스70 아이스 레시피(2023-06)", "TskCOfeY7kg")],
  }),
  CD({
    id: "cod-aeropress-inv", name: "에어로프레스 역방향 HOT", author: KIM, year: 2025,
    brewer: "에어로프레스 역방향 + 종이 필터", dose: 20, temp: 93, grind: { grinder: "코만단테 C40", setting: "17클릭", desc: "약 510μm" }, bean: "팬시 블렌드(영상)", bloom: false,
    intent: "담그는 쪽에 가까운 방식. 한 번에 붓고 바닥까지 닿게 20번 저은 뒤 1분 두었다가 뒤집어 20~30초 눌러요.",
    st: [["0:00", 120, "", "20회 젓기, 1분 뒤 뒤집어 20~30초 누르기", "붓기(침지)"], [null, 100, "", "바이패스 100g", "희석"]], total: "약 1:30",
    note: "드리퍼 도감 에어로프레스 편(2025-03)을 정리한 「용챔·커디터 레시피 총정리」 문서 값이에요. 영상 원문과는 대조하지 않았어요.", sources: [yt("커디터 [드리퍼 도감] — 에어로프레스(2025-03)", "ievcI8OifV4")],
  }),
  CD({
    id: "cod-aeropress-std", name: "에어로프레스 정방향 HOT", author: KIM, year: 2025,
    brewer: "에어로프레스 정방향 + 종이 필터", dose: 20, temp: 93, grind: { grinder: "코만단테 C40", setting: "15클릭" }, bean: "팬시 블렌드(영상)", bloom: false,
    intent: "흘려 내리는 쪽에 가까운 방식. 붓자마자 20번 젓고 0:30부터 눌러 1:00~1:05에 끝내요.",
    st: [["0:00", 120, "", "바로 20회 젓기, 0:30부터 누르기", "붓기(침지)"], [null, 100, "", "바이패스 100g", "희석"]], total: "1:00~1:05",
    note: "드리퍼 도감 에어로프레스 편(2025-03)을 정리한 「용챔·커디터 레시피 총정리」 문서 값이에요. 영상 원문과는 대조하지 않았어요.", sources: [yt("커디터 [드리퍼 도감] — 에어로프레스(2025-03)", "ievcI8OifV4")],
  }),
  CD({
    id: "cod-aeropress-room-hot", name: "상온수로 마무리하는 에어로프레스 HOT", author: "이승국(2019 한국 에어로프레스 챔피언)", year: 2023,
    brewer: "에어로프레스 역방향 + 종이 필터 2장", dose: 18, temp: 85, grind: { grinder: COM, setting: "25클릭", desc: "중간" },
    intent: "마지막에 상온수를 넣어 과다 추출을 멈추고 바이패스 효과도 얻어요. 55~60°C로 바로 마시기 좋아 산미와 단맛이 잘 느껴져요.",
    st: [["0:00", 30, "", "10번 젓기, 30초"], ["0:30", 110, "", "10번 젓기"], ["1:00", 55, "", "상온수 55g, 1:30에 뒤집어 15초 누르기", "상온수"]], total: "약 1:45",
    note: "[브루잉 토크] 영상(2023-09) 자막에서 옮겼어요. 완성량 약 160g.", sources: [yt("커디터 — 추출 중 상온수를 추가하는 레시피(2023-09)", "oICY9CgMHnI")],
  }),
  CD({
    id: "cod-aeropress-room-ice", serve: "ICE", name: "상온수로 마무리하는 에어로프레스 ICE", author: "이승국(2019 한국 에어로프레스 챔피언)", year: 2023,
    brewer: "에어로프레스 역방향 + 종이 필터 2장", dose: 18, temp: 85, grind: { grinder: COM, setting: "25클릭", desc: "중간" },
    intent: "분쇄와 원두량은 핫과 같고 물만 줄여 진하게 내린 뒤 얼음으로 식혀요. 얼음이 바이패스 역할을 해요.",
    st: [["0:00", 30, "", "10번 젓기, 30초"], ["0:30", 50, "", "10번 젓기"], ["1:00", 30, "", "상온수 30g, 10번 젓고 1:25쯤 누르기", "상온수"]],
    note: "[브루잉 토크] 영상(2023-09) 자막에서 옮겼어요. 얼음 양은 없어요.", sources: [yt("커디터 — 추출 중 상온수를 추가하는 레시피(2023-09)", "oICY9CgMHnI")],
  }),
];

export const DRIPPER_RECIPES: RefRecipe[] = [...NEO, ...UFO, ...Z1, ...CODITOR2];
