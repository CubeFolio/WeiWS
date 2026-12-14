const EVENT_PRIORITY = [
  "333",
  "222",
  "444",
  "555",
  "333oh",
  "pyram",
  "skewb",
  "clock",
  "minx",
  "sq1",
  "666",
  "777",
  "333bf",
  "smart333",
  "smart222",
  "smart333oh",
  "gear",
  "duet",
  "maple",
  "mirror",
  "fto",
  "allround",
  "fun1",
  "fun2",
];

export const SOURCE_PRIORITY = ["WCA", "CCS", "CCA", "中匈赛", "SSL", "地方赛", "线上赛", "其他"];

export const SOURCE_META = {
  WCA: {
    code: "WCA",
    name: "世界魔方协会",
    english: "World Cube Association",
    parent: "世界魔方协会（国际官方组织）",
    portal: "worldcubeassociation.org · 粗饼 cubing.com",
    portalUrl: "https://www.worldcubeassociation.org/",
    syncMode: "公开 API 每日自动同步",
    summary: "全球唯一公认的国际官方魔方速拧体系，执行全球统一打乱、裁判与代表（Delegate）监督，产生官方世界纪录、洲际纪录与国家纪录。",
    color: "#2935df",
    bg: "#e8f1ff",
    text: "#2447a6",
  },
  CCS: {
    code: "CCS",
    name: "中国魔方运动（棋牌中心）",
    english: "China Cube Sports",
    parent: "国家体育总局棋牌运动管理中心 · 中国魔方运动工作委员会",
    portal: "中国魔方运动数字平台 cubesports.cc · 报名网 wcucubesports.com",
    portalUrl: "https://www.cubesports.cc/",
    syncMode: "公开 API 每日自动同步",
    summary: "国家体育总局棋牌中心主导的官方智力体育魔方体系，主办中国魔方运动巡回赛、公开赛、校际争霸赛及全国智能魔方大赛，配套官方段级位与证书验真。",
    color: "#0284c7",
    bg: "#e0f2fe",
    text: "#0369a1",
  },
  CCA: {
    code: "CCA",
    name: "全国魔方运动（社体中心）",
    english: "China Cubing Official (Social Sports)",
    parent: "国家体育总局社会体育指导中心 · 全国魔方运动推广委员会",
    portal: "「中国魔方官网」微信小程序 · cubingsport.com",
    portalUrl: "https://www.cubingsport.com/",
    syncMode: "每月首日拉赛程 · 赛事当日按名单自动抓取",
    summary: "国家体育总局社会体育指导中心主管的群众与竞技魔方体系，主办全国魔方锦标赛、全国魔方公开赛及各省市 CCA 认证赛，特色含 CR/PR/MPR/MCR 纪录标、初赛年龄组奖牌及 PK 淘汰对抗赛。",
    color: "#138a5e",
    bg: "#e6f7ef",
    text: "#14724a",
  },
  中匈赛: {
    code: "中匈赛",
    name: "中匈青少年国际魔方公开赛",
    english: "China-Hungary Youth Open",
    parent: "李斯特中心—匈牙利文化中心（北京）主办 · 匈牙利驻华使馆指导 · 重庆市魔方协会等承办",
    portal: "分站与总决赛报名及成绩多托管于 One魔方",
    portalUrl: "https://ss.sxmfxh.com/",
    syncMode: "One魔方公开 API 自动同步",
    summary: "纪念中匈文化交流与魔方发明的独立国际青少年赛事，设城市分站赛、大区赛与总决赛，除传统正阶外常设枫叶、齿轮、二重奏等青少年特色项目。",
    color: "#d97706",
    bg: "#fef3c7",
    text: "#b45309",
  },
  SSL: {
    code: "SSL",
    name: "SSL 智能魔方超级联赛",
    english: "Smartcubing Super League",
    parent: "中体教培（海南）主办 · GAN（淦源智能）承办",
    portal: "CubeStation（魔方星球 App）· 城市赛托管于 One魔方",
    portalUrl: "https://ss.sxmfxh.com/",
    syncMode: "One魔方公开 API 自动同步",
    summary: "面向智能魔方与竞速魔方的全国性品牌联赛，线上依托 CubeStation 选拔，线下举办城市分站赛与总决赛。",
    color: "#7c3aed",
    bg: "#f3e8ff",
    text: "#6d28d9",
  },
  地方赛: {
    code: "地方赛",
    name: "地方 / 协会青少年公开赛",
    english: "Regional & Local Open",
    parent: "各地魔方协会、俱乐部或学校主办",
    portal: "常用第三方系统：One魔方 / 魔方赛赛",
    portalUrl: "https://ss.sxmfxh.com/",
    syncMode: "One魔方公开 API 自动同步",
    summary: "由省市魔方协会或俱乐部组织的区域线下赛事（如南昌市/赣州市青少年公开赛、新年赛等），适合低龄与进阶选手高频实战锻炼。",
    color: "#db2777",
    bg: "#fce7f3",
    text: "#be185d",
  },
  线上赛: {
    code: "线上赛",
    name: "智能魔方线上月赛 / 联赛",
    english: "Online Smart-Cube League",
    parent: "智能魔方平台或赛事社区主办",
    portal: "CubeStation · WCUCUBE · 魔方赛赛 · One魔方",
    portalUrl: "https://ss.sxmfxh.com/",
    syncMode: "One魔方公开 API 自动同步",
    summary: "依托蓝牙智能魔方在线实时打乱与计时的线上积分月赛（如 One 星座月赛），方便日常保持赛场节奏。",
    color: "#0d9488",
    bg: "#ccfbf1",
    text: "#0f766e",
  },
};

export const TOOL_PLATFORMS = [
  {
    name: "粗饼 · 中国魔方赛事网（cubing.com）",
    role: "WCA 中国区报名与成绩镜像平台",
    desc: "为 WCA 中国赛区提供中文报名、实时成绩查询、全国排名与纪录统计，数据与 WCA 官方同步。",
  },
  {
    name: "One魔方（One魔方赛事网 / 小程序）",
    role: "第三方赛事数字化工具平台",
    desc: "并非赛事主办上级，而是为中匈赛、SSL 城市赛、各地协会赛及线上月赛提供报名、打乱与现场成绩公示的系统工具。",
  },
  {
    name: "魔方赛赛（小程序 / topcubers.com）",
    role: "第三方赛事报名与线上智能赛平台",
    desc: "同样属于第三方技术工具，广泛应用于民间线下赛与智能魔方线上认证赛的打乱生成、成绩统计与榜单公示。",
  },
  {
    name: "CubeStation / WCUCUBE",
    role: "智能魔方 App 对战与线上赛终端",
    desc: "蓝牙智能魔方配套 App，用于 SSL 与各类线上智能魔方月赛的实时感应计时与云端记录。",
  },
];

export const eventLabels = {
  "333": "三阶",
  "222": "二阶",
  "444": "四阶",
  "555": "五阶",
  "666": "六阶",
  "777": "七阶",
  "333oh": "三阶单手",
  "333bf": "三阶盲拧",
  pyram: "金字塔",
  skewb: "斜转",
  clock: "魔表",
  minx: "五魔方",
  sq1: "SQ1",
  smart333: "智能三阶",
  smart222: "智能二阶",
  smart333oh: "智能三单",
  gear: "齿轮",
  duet: "二重奏",
  maple: "枫叶",
  mirror: "三阶镜面",
  fto: "FTO",
  allround: "个人全能",
  fun1: "趣味1",
  fun2: "趣味2",
};

const ROUND_ORDER = new Map([
  ["初赛", 0],
  ["d", 0],
  ["第一轮", 1],
  ["1", 1],
  ["复赛", 2],
  ["第二轮", 2],
  ["2", 2],
  ["四分之一决赛", 2.5],
  ["半决赛", 3],
  ["第三轮", 3],
  ["3", 3],
  ["决赛", 4],
  ["f", 4],
  ["c", 4],
]);

const CITY_PATTERNS = [
  [/线上月赛|CubeStation|WCUCUBE|线上赛/i, "线上赛"],
  [/World Championship 2023|Incheon|인천/i, "韩国·仁川"],
  [/Singapore/i, "新加坡"],
  [/Nanchang|南昌/i, "南昌"],
  [/Wuhan|武汉/i, "武汉"],
  [/Beijing|北京/i, "北京"],
  [/Hefei|合肥/i, "合肥"],
  [/Xi['’]?an|西安/i, "西安"],
  [/Changsha|长沙/i, "长沙"],
  [/Hangzhou|杭州/i, "杭州"],
  [/Guangzhou|广州/i, "广州"],
  [/Shenzhen|深圳/i, "深圳"],
  [/Huizhou|惠州/i, "惠州"],
  [/Guangdong|广东/i, "广东"],
  [/Jingdezhen|景德镇/i, "景德镇"],
  [/Ganzhou|赣州/i, "赣州"],
  [/Jinan|济南/i, "济南"],
  [/Shanghai|上海/i, "上海"],
  [/Chengdu|成都/i, "成都"],
  [/Chongqing|重庆/i, "重庆"],
  [/Jiangyin|江阴/i, "江阴"],
  [/Nanjing|南京/i, "南京"],
];

export function validCentis(value) {
  const n = Number(value);
  return Number.isFinite(n) && n > 0;
}

export function formatCentis(value, { unit = true } = {}) {
  if (value === -1 || value === "-1") return "DNF";
  if (value === -2 || value === "-2") return "DNS";
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return "—";
  const centis = Math.round(n);
  if (centis >= 6000) {
    const minutes = Math.floor(centis / 6000);
    const seconds = ((centis % 6000) / 100).toFixed(2).padStart(5, "0");
    return `${minutes}:${seconds}`;
  }
  return `${(centis / 100).toFixed(2)}${unit ? "s" : ""}`;
}

export function formatAxisCentis(centis) {
  if (!Number.isFinite(centis) || centis <= 0) return "0s";
  if (centis >= 6000) {
    const totalSec = Math.round(centis / 100);
    const minutes = Math.floor(totalSec / 60);
    const seconds = String(totalSec % 60).padStart(2, "0");
    return `${minutes}:${seconds}`;
  }
  const sec = centis / 100;
  return sec < 10 ? `${sec.toFixed(1)}s` : `${Math.round(sec)}s`;
}

export function eventLabel(code, fallback) {
  return eventLabels[code] || fallback || code;
}

export function eventSort(a, b) {
  const ai = EVENT_PRIORITY.indexOf(a);
  const bi = EVENT_PRIORITY.indexOf(b);
  if (ai >= 0 || bi >= 0) {
    return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
  }
  return String(a).localeCompare(String(b));
}

export function sourceSort(a, b) {
  const ai = SOURCE_PRIORITY.indexOf(a);
  const bi = SOURCE_PRIORITY.indexOf(b);
  if (ai >= 0 || bi >= 0) {
    return (ai < 0 ? 999 : ai) - (bi < 0 ? 999 : bi);
  }
  return String(a).localeCompare(String(b), "zh-CN");
}

export function normalizeSource(source, record = null) {
  const raw = String(source || "").trim();
  const comp = String(record?.competition || "");
  const official = String(record?.official || "");

  // 显式纠偏：cubesports.cc / 中国魔方运动巡回赛 / 全国智能魔方大赛 属于棋牌中心 CCS
  if (/cubesports\.cc|wcucubesports\.com/i.test(official) || /中国魔方运动巡回赛|全国智能魔方大赛/.test(comp)) {
    return "CCS";
  }
  if (/^ccs$|棋牌中心/i.test(raw)) return "CCS";
  if (/^wca$/i.test(raw)) return "WCA";
  if (/^cca$|中国魔方官网|社体中心/i.test(raw)) return "CCA";
  if (/中匈/.test(raw) || /中匈/.test(comp)) return "中匈赛";
  if (/^ssl$/i.test(raw) || /SSL智能魔方超级联赛/i.test(comp)) return "SSL";
  if (/线上赛/.test(raw) || /线上月赛|CubeStation|WCUCUBE/i.test(comp)) return "线上赛";
  if (/地方赛/.test(raw)) return "地方赛";
  if (/one|赛赛/i.test(raw)) return "地方赛";
  return raw || "其他";
}

export function sourceSlug(source) {
  const norm = normalizeSource(source);
  if (norm === "WCA") return "wca";
  if (norm === "CCS") return "ccs";
  if (norm === "CCA") return "cca";
  if (norm === "中匈赛") return "zhongxiong";
  if (norm === "SSL") return "ssl";
  if (norm === "地方赛") return "local";
  if (norm === "线上赛") return "online";
  return "other";
}

export function sourceColor(source) {
  return SOURCE_META[normalizeSource(source)]?.color || "#64748b";
}

export function parseDateTs(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}/.test(String(value))) return null;
  const ts = Date.parse(`${String(value).slice(0, 10)}T00:00:00+08:00`);
  return Number.isFinite(ts) ? ts : null;
}

export function compareChronological(a, b) {
  const ad = parseDateTs(a.date) ?? Number.MAX_SAFE_INTEGER;
  const bd = parseDateTs(b.date) ?? Number.MAX_SAFE_INTEGER;
  if (ad !== bd) return ad - bd;
  const ar = ROUND_ORDER.get(String(a.round || "")) ?? 50;
  const br = ROUND_ORDER.get(String(b.round || "")) ?? 50;
  if (ar !== br) return ar - br;
  return String(a.id || "").localeCompare(String(b.id || ""));
}

export function analyzeAttempts(record = {}) {
  const rawAttempts = Array.isArray(record.attempts) ? record.attempts : [];
  const attempts = rawAttempts.filter((v) => v !== 0 && v !== "0" && v !== null && v !== undefined && v !== "");
  let format = record.format;
  if (!format) {
    if (record.matchScore) format = "对抗";
    else if (attempts.length === 5) format = "Ao5";
    else if (attempts.length === 3) format = validCentis(record.average) ? "Mo3" : "Bo3";
    else format = "单次";
  }

  let fastestIndex = -1;
  let slowestIndex = -1;
  if (format === "Ao5" && attempts.length === 5) {
    const ranked = attempts.map((v, index) => ({
      index,
      value: validCentis(v) ? Number(v) : Number.POSITIVE_INFINITY,
    }));
    let minItem = ranked[0];
    let maxItem = ranked[0];
    for (const item of ranked) {
      if (item.value < minItem.value) minItem = item;
      if (item.value >= maxItem.value) maxItem = item;
    }
    if (minItem.index !== maxItem.index) {
      fastestIndex = minItem.index;
      slowestIndex = maxItem.index;
    }
  }

  return { format, attempts, fastestIndex, slowestIndex };
}

export function extractCity(record = {}) {
  if (record.city && !/待补|未知/.test(record.city)) {
    const clean = String(record.city).split(",")[0].trim();
    for (const [pattern, name] of CITY_PATTERNS) {
      if (pattern.test(clean)) return name;
    }
    return clean;
  }
  const text = `${record.competition || ""} ${record.country || ""}`;
  for (const [pattern, name] of CITY_PATTERNS) {
    if (pattern.test(text)) return name;
  }
  const station = String(record.competition || "").match(/[（(]([^）)]+?)站[）)]/);
  if (station?.[1] && station[1].length <= 6) return station[1];
  if (/总决赛/.test(text)) return "全国总决赛";
  return "其他城市";
}

export function annotateBreakthroughs(records = []) {
  const cloned = records.map((r) => ({
    ...r,
    source: normalizeSource(r.source, r),
    city: extractCity(r),
    format: analyzeAttempts(r).format,
    isPbSingle: false,
    isPbAverage: false,
    prevPbSingle: null,
    prevPbAverage: null,
  }));

  const byEvent = new Map();
  for (const r of cloned) {
    if (!r.event) continue;
    if (!byEvent.has(r.event)) byEvent.set(r.event, []);
    byEvent.get(r.event).push(r);
  }

  const stats = new Map();
  for (const [event, rows] of byEvent) {
    const chronological = [...rows].sort(compareChronological);
    let bestSingle = Number.POSITIVE_INFINITY;
    let bestAvg = Number.POSITIVE_INFINITY;
    let firstSingle = null;
    let firstAvg = null;
    let pbSingleCount = 0;
    let pbAvgCount = 0;
    let pbRounds = 0;

    for (const r of chronological) {
      let broke = false;
      if (validCentis(r.best)) {
        const b = Number(r.best);
        if (firstSingle === null) firstSingle = b;
        if (b < bestSingle) {
          r.prevPbSingle = Number.isFinite(bestSingle) ? bestSingle : null;
          r.isPbSingle = true;
          bestSingle = b;
          pbSingleCount += 1;
          broke = true;
        }
      }
      if (validCentis(r.average) && !r.matchScore) {
        const a = Number(r.average);
        if (firstAvg === null) firstAvg = a;
        if (a < bestAvg) {
          r.prevPbAverage = Number.isFinite(bestAvg) ? bestAvg : null;
          r.isPbAverage = true;
          bestAvg = a;
          pbAvgCount += 1;
          broke = true;
        }
      }
      if (broke) pbRounds += 1;
    }

    const improvementPct =
      firstAvg && Number.isFinite(bestAvg) && firstAvg > bestAvg
        ? ((firstAvg - bestAvg) / firstAvg) * 100
        : firstSingle && Number.isFinite(bestSingle) && firstSingle > bestSingle
          ? ((firstSingle - bestSingle) / firstSingle) * 100
          : 0;

    stats.set(event, {
      pbCount: pbRounds,
      pbSingleCount,
      pbAvgCount,
      firstSingle,
      bestSingle: Number.isFinite(bestSingle) ? bestSingle : null,
      firstAvg,
      bestAvg: Number.isFinite(bestAvg) ? bestAvg : null,
      improvementPct,
    });
  }

  return { records: cloned, stats };
}

export function computeEventBests(records = []) {
  const groups = new Map();
  for (const record of records) {
    if (!record?.event) continue;
    if (!groups.has(record.event)) groups.set(record.event, []);
    groups.get(record.event).push(record);
  }

  return [...groups.entries()]
    .sort((a, b) => eventSort(a[0], b[0]))
    .map(([event, rows]) => {
      const chronological = [...rows].sort(compareChronological);
      const validSingles = chronological.filter((r) => validCentis(r.best));
      const validAvgs = chronological.filter((r) => validCentis(r.average) && !r.matchScore);

      const singleRecord = validSingles.reduce(
        (best, cur) => (!best || Number(cur.best) < Number(best.best) ? cur : best),
        null,
      );
      const averageRecord = validAvgs.reduce(
        (best, cur) => (!best || Number(cur.average) < Number(best.average) ? cur : best),
        null,
      );

      return {
        event,
        label: eventLabel(event, rows[0]?.eventName),
        bestSingle: singleRecord ? Number(singleRecord.best) : null,
        bestAverage: averageRecord ? Number(averageRecord.average) : null,
        singleRecord,
        averageRecord,
        platforms: [...new Set(rows.map((r) => normalizeSource(r.source, r)))].sort(sourceSort),
        records: chronological,
      };
    });
}

// 严格按单一赛事体系独立核算个人最佳（绝不跨体系混拼单次与平均）
export function computeBestsBySource(records = []) {
  const bySource = new Map();
  for (const record of records) {
    const src = normalizeSource(record.source, record);
    if (!bySource.has(src)) bySource.set(src, []);
    bySource.get(src).push(record);
  }

  return [...bySource.entries()]
    .sort((a, b) => sourceSort(a[0], b[0]))
    .map(([source, rows]) => ({
      source,
      meta: SOURCE_META[source] || { code: source, name: source, parent: "", color: "#64748b" },
      recordCount: rows.length,
      compCount: new Set(rows.map((r) => `${r.competition}|${r.date || ""}`)).size,
      bests: computeEventBests(rows),
    }));
}

export function computeCityVisits(records = []) {
  const compMap = new Map();
  for (const r of records) {
    const key = `${normalizeSource(r.source, r)}|${r.competition}|${r.date || ""}`;
    if (!compMap.has(key)) {
      compMap.set(key, extractCity(r));
    }
  }
  const counts = new Map();
  for (const city of compMap.values()) {
    counts.set(city, (counts.get(city) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"));
}

const TIER_PRESETS = {
  "333": [
    [700, "Sub-7", "#ffe4e6", "#be123c"],
    [1000, "Sub-10", "#ffedd5", "#c2410c"],
    [1200, "Sub-12", "#f3e8ff", "#7e22ce"],
    [1500, "Sub-15", "#dbeafe", "#1d4ed8"],
    [2000, "Sub-20", "#cffafe", "#0e7490"],
    [3000, "Sub-30", "#dcfce7", "#15803d"],
    [Infinity, "30s+", "#f1f5f9", "#64748b"],
  ],
  "222": [
    [300, "Sub-3", "#ffe4e6", "#be123c"],
    [400, "Sub-4", "#ffedd5", "#c2410c"],
    [550, "Sub-5.5", "#f3e8ff", "#7e22ce"],
    [700, "Sub-7", "#dbeafe", "#1d4ed8"],
    [1000, "Sub-10", "#dcfce7", "#15803d"],
    [Infinity, "10s+", "#f1f5f9", "#64748b"],
  ],
  pyram: [
    [300, "Sub-3", "#ffe4e6", "#be123c"],
    [450, "Sub-4.5", "#ffedd5", "#c2410c"],
    [600, "Sub-6", "#f3e8ff", "#7e22ce"],
    [800, "Sub-8", "#dbeafe", "#1d4ed8"],
    [1200, "Sub-12", "#dcfce7", "#15803d"],
    [Infinity, "12s+", "#f1f5f9", "#64748b"],
  ],
  skewb: [
    [400, "Sub-4", "#ffe4e6", "#be123c"],
    [600, "Sub-6", "#ffedd5", "#c2410c"],
    [800, "Sub-8", "#f3e8ff", "#7e22ce"],
    [1200, "Sub-12", "#dbeafe", "#1d4ed8"],
    [1800, "Sub-18", "#dcfce7", "#15803d"],
    [Infinity, "18s+", "#f1f5f9", "#64748b"],
  ],
  "444": [
    [3000, "Sub-30", "#ffe4e6", "#be123c"],
    [4000, "Sub-40", "#ffedd5", "#c2410c"],
    [5000, "Sub-50", "#f3e8ff", "#7e22ce"],
    [6000, "Sub-1:00", "#dbeafe", "#1d4ed8"],
    [9000, "Sub-1:30", "#dcfce7", "#15803d"],
    [Infinity, "1:30+", "#f1f5f9", "#64748b"],
  ],
  "555": [
    [6000, "Sub-1:00", "#ffe4e6", "#be123c"],
    [7500, "Sub-1:15", "#ffedd5", "#c2410c"],
    [9000, "Sub-1:30", "#f3e8ff", "#7e22ce"],
    [12000, "Sub-2:00", "#dbeafe", "#1d4ed8"],
    [15000, "Sub-2:30", "#dcfce7", "#15803d"],
    [Infinity, "2:30+", "#f1f5f9", "#64748b"],
  ],
  "333oh": [
    [1200, "Sub-12", "#ffe4e6", "#be123c"],
    [1500, "Sub-15", "#ffedd5", "#c2410c"],
    [2000, "Sub-20", "#f3e8ff", "#7e22ce"],
    [2500, "Sub-25", "#dbeafe", "#1d4ed8"],
    [3500, "Sub-35", "#dcfce7", "#15803d"],
    [Infinity, "35s+", "#f1f5f9", "#64748b"],
  ],
  clock: [
    [700, "Sub-7", "#ffe4e6", "#be123c"],
    [1000, "Sub-10", "#ffedd5", "#c2410c"],
    [1300, "Sub-13", "#f3e8ff", "#7e22ce"],
    [1800, "Sub-18", "#dbeafe", "#1d4ed8"],
    [Infinity, "18s+", "#f1f5f9", "#64748b"],
  ],
  minx: [
    [6000, "Sub-1:00", "#ffe4e6", "#be123c"],
    [9000, "Sub-1:30", "#ffedd5", "#c2410c"],
    [12000, "Sub-2:00", "#f3e8ff", "#7e22ce"],
    [18000, "Sub-3:00", "#dbeafe", "#1d4ed8"],
    [Infinity, "3:00+", "#f1f5f9", "#64748b"],
  ],
  sq1: [
    [1000, "Sub-10", "#ffe4e6", "#be123c"],
    [1500, "Sub-15", "#ffedd5", "#c2410c"],
    [2200, "Sub-22", "#f3e8ff", "#7e22ce"],
    [3500, "Sub-35", "#dbeafe", "#1d4ed8"],
    [Infinity, "35s+", "#f1f5f9", "#64748b"],
  ],
  smart333: [
    [700, "Sub-7", "#ffe4e6", "#be123c"],
    [1000, "Sub-10", "#ffedd5", "#c2410c"],
    [1200, "Sub-12", "#f3e8ff", "#7e22ce"],
    [1500, "Sub-15", "#dbeafe", "#1d4ed8"],
    [2000, "Sub-20", "#cffafe", "#0e7490"],
    [3000, "Sub-30", "#dcfce7", "#15803d"],
    [Infinity, "30s+", "#f1f5f9", "#64748b"],
  ],
  smart222: [
    [300, "Sub-3", "#ffe4e6", "#be123c"],
    [400, "Sub-4", "#ffedd5", "#c2410c"],
    [550, "Sub-5.5", "#f3e8ff", "#7e22ce"],
    [700, "Sub-7", "#dbeafe", "#1d4ed8"],
    [1000, "Sub-10", "#dcfce7", "#15803d"],
    [Infinity, "10s+", "#f1f5f9", "#64748b"],
  ],
  smart333oh: [
    [1200, "Sub-12", "#ffe4e6", "#be123c"],
    [1500, "Sub-15", "#ffedd5", "#c2410c"],
    [2000, "Sub-20", "#f3e8ff", "#7e22ce"],
    [2500, "Sub-25", "#dbeafe", "#1d4ed8"],
    [3500, "Sub-35", "#dcfce7", "#15803d"],
    [Infinity, "35s+", "#f1f5f9", "#64748b"],
  ],
  duet: [
    [200, "Sub-2", "#ffe4e6", "#be123c"],
    [300, "Sub-3", "#ffedd5", "#c2410c"],
    [450, "Sub-4.5", "#f3e8ff", "#7e22ce"],
    [700, "Sub-7", "#dbeafe", "#1d4ed8"],
    [Infinity, "7s+", "#f1f5f9", "#64748b"],
  ],
  maple: [
    [350, "Sub-3.5", "#ffe4e6", "#be123c"],
    [500, "Sub-5", "#ffedd5", "#c2410c"],
    [700, "Sub-7", "#f3e8ff", "#7e22ce"],
    [1000, "Sub-10", "#dbeafe", "#1d4ed8"],
    [1500, "Sub-15", "#dcfce7", "#15803d"],
    [Infinity, "15s+", "#f1f5f9", "#64748b"],
  ],
  gear: [
    [500, "Sub-5", "#ffe4e6", "#be123c"],
    [700, "Sub-7", "#ffedd5", "#c2410c"],
    [1000, "Sub-10", "#f3e8ff", "#7e22ce"],
    [1500, "Sub-15", "#dbeafe", "#1d4ed8"],
    [Infinity, "15s+", "#f1f5f9", "#64748b"],
  ],
  mirror: [
    [2000, "Sub-20", "#ffe4e6", "#be123c"],
    [3000, "Sub-30", "#ffedd5", "#c2410c"],
    [4000, "Sub-40", "#f3e8ff", "#7e22ce"],
    [6000, "Sub-1:00", "#dbeafe", "#1d4ed8"],
    [Infinity, "1:00+", "#f1f5f9", "#64748b"],
  ],
};

export function isFinalRound(round) {
  const text = String(round || "").trim().toLowerCase();
  return text === "决赛" || text === "冠军赛" || text === "f" || text === "c" || text === "final";
}

export function extractRecordMedals(record = {}) {
  if (Array.isArray(record.medals)) {
    return record.medals
      .filter((m) => m && Number(m.rank) >= 1 && Number(m.rank) <= 3)
      .map((m) => ({
        scope: m.scope === "group" ? "group" : "open",
        group: m.group || (m.scope === "group" ? "年龄组" : "公开组"),
        rank: Number(m.rank),
        basis: m.basis || (m.scope === "group" ? "初赛" : "决赛"),
      }));
  }
  const pos = Number(record.position);
  if (isFinalRound(record.round) && Number.isFinite(pos) && pos >= 1 && pos <= 3 && validCentis(record.best)) {
    return [{ scope: "open", group: "公开组", rank: pos, basis: "决赛" }];
  }
  return [];
}

export function summarizeMedals(records = []) {
  const items = [];
  let openCount = 0;
  let groupCount = 0;
  let gold = 0;
  let silver = 0;
  let bronze = 0;

  for (const record of records) {
    const medals = extractRecordMedals(record);
    for (const medal of medals) {
      if (medal.scope === "open") openCount += 1;
      else groupCount += 1;
      if (medal.rank === 1) gold += 1;
      else if (medal.rank === 2) silver += 1;
      else if (medal.rank === 3) bronze += 1;
      items.push({
        ...medal,
        record,
        eventLabel: eventLabel(record.event, record.eventName),
      });
    }
  }

  items.sort((a, b) => {
    const dc = String(b.record.date || "").localeCompare(String(a.record.date || ""));
    if (dc !== 0) return dc;
    if (a.scope !== b.scope) return a.scope === "open" ? -1 : 1;
    if (a.rank !== b.rank) return a.rank - b.rank;
    return eventSort(a.record.event, b.record.event);
  });

  return {
    total: items.length,
    openCount,
    groupCount,
    gold,
    silver,
    bronze,
    items,
  };
}

export function getEventTiers(eventCode) {
  const raw = TIER_PRESETS[eventCode] || TIER_PRESETS["333"];
  let prev = 0;
  return raw.map(([max, label, fill, textColor]) => {
    const band = { min: prev, max, label, fill, textColor };
    prev = max;
    return band;
  });
}
