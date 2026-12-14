import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_CONFIG = {
  slug: "JiangY",
  name: "姜一辰",
  englishName: "Yichen Jiang",
  wcaId: "2019JIAN57",
  ccsId: "8700000000000004229",
  ccaId: "17101",
  oneId: "8078",
  knownCcsCompetitionIds: ["8710100000000000306", "8710100000000000216"],
  curatedFile: null,
  output: "../public/jiangy-results.json",
};

const FORCE_CCA = process.argv.includes("--force-cca");
const FORCE_ONE = process.argv.includes("--force-one");
const REFRESH_CALENDAR = process.argv.includes("--refresh-calendar");

const configFlag = process.argv.indexOf("--config");
let cliConfig = {};
let configDir = path.dirname(fileURLToPath(import.meta.url));
if (configFlag >= 0 && process.argv[configFlag + 1]) {
  const resolved = path.resolve(process.cwd(), process.argv[configFlag + 1]);
  configDir = path.dirname(resolved);
  cliConfig = JSON.parse(await readFile(resolved, "utf8"));
}

const config = { ...DEFAULT_CONFIG, ...cliConfig };
const WCA_ID = config.wcaId || null;
const CCS_ID = config.ccsId || null;
const CCA_ID = config.ccaId ? Number(config.ccaId) : null;
const ONE_ID = config.oneId ? Number(config.oneId) : null;
const knownCcsCompetitionIds = config.knownCcsCompetitionIds ?? [];
const wcaBase = "https://www.worldcubeassociation.org/api/v0";
const ccsBase = "https://www.cubesports.cc/api";
const ccaBase = "https://www.cubingsport.com";
const oneBase = "https://ss.sxmfxh.com";
const output = path.resolve(configDir, config.output);
const now = new Date();

function beijingDateStr(date = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return fmt.format(date); // YYYY-MM-DD
}

function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const todayBJ = beijingDateStr(now);
const currentMonthBJ = todayBJ.slice(0, 7);
const dayOfMonthBJ = Number(todayBJ.slice(8, 10));

const eventNames = {
  "222": "二阶",
  "333": "三阶",
  "333oh": "三阶单手",
  "333bf": "三阶盲拧",
  "444": "四阶",
  "555": "五阶",
  "666": "六阶",
  "777": "七阶",
  clock: "魔表",
  minx: "五魔方",
  pyram: "金字塔",
  skewb: "斜转",
  sq1: "SQ1",
  smart333: "智能三阶",
  smart222: "智能二阶",
  smart333oh: "智能三单",
  gear: "齿轮",
  duet: "二重奏",
  maple: "枫叶",
  mirror: "三阶镜面",
  allround: "个人全能",
  fun1: "趣味1",
  fun2: "趣味2",
  minx2: "二阶五魔方",
  fto: "FTO",
  fto2: "二阶FTO",
  cto: "CTO",
  redi: "REDI",
  klotski4: "四阶华容道",
  stacking: "叠杯Cycle",
};

const CCA_EVENT_CODE = {
  1: "333oh",
  2: "222",
  3: "333",
  4: "444",
  5: "555",
  6: "666",
  7: "777",
  8: "pyram",
  9: "skewb",
  10: "minx",
  13: "maple",
  14: "sq1",
  15: "minx",
  17: "cto",
  18: "fto",
  19: "redi",
  22: "duet",
  25: "minx2",
  28: "fto2",
  33: "333bf",
  43: "mirror",
  54: "clock",
  74: "klotski4",
  77: "gear",
  1000: "fun1",
  1001: "fun2",
  1010: "stacking",
  1012: "allround",
};

const CCA_ROUND_NAME = {
  0: "初赛",
  1: "复赛",
  2: "十六分之一决赛",
  3: "八分之一决赛",
  4: "四分之一决赛",
  5: "半决赛",
  6: "决赛",
  7: "冠军赛",
};

const CCA_RECORD_TAG = {
  1: "WR",
  2: "ASR",
  3: "NR",
  4: "PR",
  5: "CR",
};

const ONE_EVENT_CODE = {
  1: "333",
  2: "222",
  3: "444",
  4: "555",
  5: "666",
  6: "777",
  7: "333oh",
  8: "pyram",
  9: "skewb",
  10: "minx",
  11: "333bf",
  15: "sq1",
  17: "clock",
  18: "maple",
  19: "fto",
  20: "mirror",
  21: "gear",
  22: "duet",
  41: "smart333",
  42: "smart333oh",
  43: "smart222",
  44: "maple",
  45: "mirror",
  46: "pyram",
  47: "skewb",
};

const ONE_FORMAT_NAME = {
  1: "Ao5",
  2: "Mo3",
  3: "Bo3",
  4: "Bo2",
  5: "单次",
};

const ONE_GROUP_NAME = {
  42: "女子组",
  43: "男子组",
  106: "U6组",
  107: "U7组",
  108: "U8组",
  109: "U9组",
  110: "U10组",
  111: "U11组",
  112: "U12组",
  114: "U14组",
  115: "U15组",
  116: "U16组",
  118: "U18组",
  120: "U20组",
  124: "U24组",
  212: "O12组",
  215: "O15组",
  218: "O18组",
};

const roundNames = {
  d: "初赛",
  "1": "第一轮",
  "2": "第二轮",
  "3": "半决赛",
  f: "决赛",
  c: "决赛",
};

const formatNames = {
  a: "Ao5",
  m: "Mo3",
  "3": "Bo3",
  "2": "Bo2",
  "1": "Bo1",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function json(url, retries = 1) {
  const response = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": `${config.slug || "CubeFolio"} result archive sync` },
    signal: AbortSignal.timeout(25000),
  });
  if (response.status === 429 && retries > 0) {
    await sleep(3000);
    return json(url, retries - 1);
  }
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

function normalizeWca(row, competitions) {
  const competition = competitions.get(row.competition_id);
  if (!competition || !eventNames[row.event_id]) return null;
  const round = roundNames[row.round_type_id] ?? `第 ${row.round_type_id} 轮`;
  const isFinal = row.round_type_id === "f" || row.round_type_id === "c";
  const attempts = Array.isArray(row.attempts) ? row.attempts.filter((v) => v !== 0) : [];
  const format =
    formatNames[row.format_id] ??
    (attempts.length === 5 ? "Ao5" : attempts.length === 3 ? (row.average > 0 ? "Mo3" : "Bo3") : "单次");
  const medals =
    isFinal && row.pos >= 1 && row.pos <= 3 && row.best > 0
      ? [{ scope: "open", group: "公开组", rank: row.pos, basis: "决赛" }]
      : [];

  return {
    id: `wca-${row.id}`,
    source: "WCA",
    platform: "WCA",
    competition: competition.name,
    city: competition.city || "",
    country: competition.country_iso2 || "",
    date: competition.start_date,
    event: row.event_id,
    eventName: eventNames[row.event_id],
    round,
    format,
    attempts: row.attempts,
    best: row.best,
    average: row.average,
    position: row.pos,
    medals,
    official: `https://www.worldcubeassociation.org/competitions/${row.competition_id}/results/all`,
  };
}

function ccsTime(value) {
  if (value === null || value === undefined || value === "" || value === "-1" || value === "DNF") return -1;
  if (value === "-2" || value === "DNS") return -2;
  const text = String(value).trim();
  const numeric = Number(text);
  if (!Number.isFinite(numeric) || numeric <= 0) return -1;
  return Math.round(text.includes(".") ? numeric * 100 : numeric / 10);
}

function normalizeCcs(row, competition) {
  if (!CCS_ID || String(row.userId) !== String(CCS_ID)) return null;
  const attempts = (row.attempts ?? []).map(ccsTime).filter((v) => v !== -2);
  const average = row.average ? ccsTime(row.average) : null;
  const format =
    attempts.length > 5
      ? "PK"
      : attempts.length === 5
        ? "Ao5"
        : attempts.length === 3
          ? average > 0
            ? "Mo3"
            : "Bo3"
          : "单次";
  const round = roundNames[String(row.roundNumber)] ?? `第 ${row.roundNumber} 轮`;
  const pos = Number(row.position) > 0 ? Number(row.position) : null;
  const best = ccsTime(row.best);
  const medals =
    round === "决赛" && pos >= 1 && pos <= 3 && best > 0
      ? [{ scope: "open", group: "公开组", rank: pos, basis: "决赛" }]
      : [];

  return {
    id: `ccs-${row.resultId}`,
    source: "CCS",
    platform: "中国魔方运动数字平台",
    competition: row.competitionName || competition.name,
    city: competition.city || competition.location || "",
    country: "CN",
    date: competition.startDate,
    event: row.eventCode,
    eventName: eventNames[row.eventCode] || row.eventName || row.eventCode,
    round,
    format,
    attempts,
    best,
    average,
    position: pos,
    medals,
    singleMark: row.isPr ? "PR" : row.isCr ? "CR" : undefined,
    official: `${ccsBase.replace("/api", "")}/events/${competition.id}/results`,
  };
}

function ccaCentis(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n === 0) return 0;
  if (n >= 999999) return -1;
  if (n < 0) return -1;
  return Math.round(n);
}

function decodeCcaRecords(row) {
  const lvl = String(row.recordLevel || 0).padStart(2, "0").split("").map(Number);
  const gen = String(row.recordGender || 0).padStart(2, "0").split("").map(Number);
  const prefix = row.gradeGender === 1 ? "M" : row.gradeGender === 0 ? "F" : "";
  const marks = [undefined, undefined];
  for (let i = 0; i < 2; i++) {
    if (gen[i] && (gen[i] < lvl[i] || lvl[i] === 0)) {
      const tag = CCA_RECORD_TAG[gen[i]];
      if (tag) marks[i] = `${prefix}${tag}`;
    } else if (lvl[i]) {
      const tag = CCA_RECORD_TAG[lvl[i]];
      if (tag) marks[i] = tag;
    }
  }
  return { singleMark: marks[0], averageMark: marks[1] };
}

function rankCcaList(list, useAvg) {
  let prevKey = null;
  let rank = 0;
  return list.map((row, idx) => {
    const key = useAvg ? `${row.avg}|${row.sgl}` : `${row.sgl}`;
    if (key !== prevKey) {
      rank = idx + 1;
      prevKey = key;
    }
    return { ...row, computedRank: rank };
  });
}

function ccaCityFromRegion(region) {
  const parts = String(region || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return parts[1].replace(/市$/, "");
  return (parts[0] || "").replace(/[省市]$/, "");
}

function ccaEndDate(startDate, rangeDays) {
  if (!startDate) return "";
  const span = Math.max(1, Number(rangeDays) || 1);
  return addDays(startDate, span - 1);
}

async function fetchCcaCompForAthlete(compId, sign, ccaId) {
  const compRes = await json(`${ccaBase}/v1/comp/${compId}`);
  const comp = compRes.data;
  if (!comp) return { records: [], meta: null };

  const compDate = String(comp.compDate || "").slice(0, 10);
  const endDate = ccaEndDate(compDate, comp.compRange);
  const compCity = ccaCityFromRegion(comp.region);
  const plainRule = String(comp.content || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  // 依据官方《奖励办法》：如肥东站「额外颁发名次证书」或全锦赛「颁发分组证书」不计作组别奖牌
  const isCertOnlyGroups = /不分组别.*额外颁发名次证书/.test(plainRule) || /颁发分组证书/.test(plainRule);

  const evIds = String(sign.eventIds || "").split(",").map(Number).filter(Boolean);
  const grpParts = String(sign.groupIds || "").split("-");
  const userGroupsByEvent = new Map();
  evIds.forEach((eid, idx) => {
    const gids = String(grpParts[idx] || "").split(",").map(Number).filter(Boolean);
    userGroupsByEvent.set(eid, gids);
  });

  const records = [];

  for (const ev of comp.events || []) {
    const eid = ev.id?.eventId;
    if (!userGroupsByEvent.has(eid)) continue;
    const eventCode = CCA_EVENT_CODE[eid] || `cca_${eid}`;
    const eventName = eventNames[eventCode] || ev.event?.eventName || eventCode;
    const evGroups = ev.groups || [];
    const myGroupIds = userGroupsByEvent.get(eid) || [];

    for (const rd of ev.rounds || []) {
      const rNum = rd.id?.eventRound;
      const rName = CCA_ROUND_NAME[rd.roundName] ?? `第 ${rNum} 轮`;
      const isFinal = rd.roundName === 6 || rd.roundName === 7;
      const isPrelim = rNum === 1;
      const useAvg = rd.format > 1;
      const attemptCount = rd.attempts || 5;

      // 1v1 PK 淘汰赛轮次优先走 amidithion 对抗接口
      let handledAsPk = false;
      if (
        (rd.roundName >= 2 && rd.roundName <= 5) ||
        (isFinal && (rd.pkPromote || attemptCount > 5 || ev.rounds.length >= 4))
      ) {
        try {
          const pkRes = await json(
            `${ccaBase}/v1/amidithion/grade?compId=${compId}&eventId=${eid}&eventRound=${rNum}&size=100`,
          );
          const pkList = pkRes.list || [];
          if (pkList.length > 0) {
            handledAsPk = true;
            const matches = pkList.filter(
              (m) => Number(m.user1?.id) === ccaId || Number(m.user2?.id) === ccaId,
            );
            for (const m of matches) {
              const isU1 = Number(m.user1?.id) === ccaId;
              const myGrade = isU1 ? m.user1Grade : m.user2Grade;
              const oppName = isU1 ? m.user2?.userName : m.user1?.userName;
              const myWins = isU1 ? m.wins : m.loses;
              const oppWins = isU1 ? m.loses : m.wins;
              if (!myGrade) continue;
              const maxSlots = m.attempts || 9;
              const rawAtts = [];
              for (let k = 1; k <= maxSlots; k++) {
                const v = myGrade[`t${k}`];
                if (v !== undefined && v !== null && v !== 0) rawAtts.push(v);
              }
              const attempts = rawAtts.map(ccaCentis).filter((v) => v !== 0);
              const best = ccaCentis(myGrade.sgl);
              const pkTarget = Math.ceil((m.attempts || 5) / 2);
              const format = `PK${pkTarget}`;
              const pos = isFinal ? (myGrade.outcome === 1 ? 1 : 2) : null;
              const medals =
                isFinal && pos ? [{ scope: "open", group: "公开组", rank: pos, basis: `${rName} ${format}` }] : [];
              const { singleMark, averageMark } = decodeCcaRecords(myGrade);

              records.push({
                id: `cca-v1-${compId}-${eid}-r${rNum}-pk${m.id}`,
                source: "CCA",
                platform: "中国魔方官网",
                competition: comp.compName,
                city: compCity,
                country: "CN",
                date: compDate,
                event: eventCode,
                eventName,
                round: rName,
                format,
                attempts,
                best,
                average: null,
                position: pos,
                matchScore: `${myWins}:${oppWins}`,
                opponent: oppName || undefined,
                medals,
                singleMark,
                averageMark,
                official: `${ccaBase}/comps/grades?id=${compId}`,
              });
            }
          }
        } catch {}
      }
      if (handledAsPk) continue;

      const gRes = await json(
        `${ccaBase}/v1/grade?compId=${compId}&eventId=${eid}&eventRound=${rNum}&avg=${useAvg ? 1 : 0}&sgl=${useAvg ? 0 : 1}&page=1&size=10000`,
      );
      const ranked = rankCcaList(gRes.list || [], useAvg);
      const hit = ranked.find((row) => Number(row.user?.id) === ccaId);
      if (!hit) continue;

      const rawAttempts = [hit.t1, hit.t2, hit.t3, hit.t4, hit.t5].slice(0, attemptCount);
      const attempts = rawAttempts.map(ccaCentis).filter((v) => v !== 0);
      const best = ccaCentis(hit.sgl);
      const average = useAvg ? ccaCentis(hit.avg) : null;
      const format =
        rd.format === 3
          ? "Ao5"
          : rd.format === 2
            ? "Mo3"
            : attemptCount === 3
              ? "Bo3"
              : attemptCount === 1
                ? "单次"
                : `Bo${attemptCount}`;
      const validResult = useAvg ? average > 0 : best > 0;
      const medals = [];

      // 规则 1：公开组奖牌严格看决赛（roundName === 6/7）总排名前三；初赛/复赛绝不计公开组奖牌
      if (isFinal && validResult && hit.computedRank >= 1 && hit.computedRank <= 3) {
        medals.push({ scope: "open", group: "公开组", rank: hit.computedRank, basis: rName });
      }

      // 规则 2：年龄/女子组奖牌严格看初赛（eventRound === 1）组内前三（且排除仅发分组证书场次）
      const groupRanks = [];
      if (isPrelim && evGroups.length > 0 && myGroupIds.length > 0) {
        for (const gid of myGroupIds) {
          const grpObj = evGroups.find((g) => g.id === gid);
          if (!grpObj) continue;
          const grRes = await json(
            `${ccaBase}/v1/grade?compId=${compId}&eventId=${eid}&eventRound=${rNum}&groupId=${gid}&avg=${useAvg ? 1 : 0}&sgl=${useAvg ? 0 : 1}&page=1&size=10000`,
          );
          const grRanked = rankCcaList(grRes.list || [], useAvg);
          const grHit = grRanked.find((row) => Number(row.user?.id) === ccaId);
          if (grHit) {
            groupRanks.push({
              group: grpObj.groupName,
              rank: grHit.computedRank,
              total: grRanked.length,
            });
            if (!isCertOnlyGroups && validResult && grHit.computedRank >= 1 && grHit.computedRank <= 3) {
              medals.push({
                scope: "group",
                group: grpObj.groupName,
                rank: grHit.computedRank,
                basis: rName,
              });
            }
          }
        }
      }

      const { singleMark, averageMark } = decodeCcaRecords(hit);
      records.push({
        id: `cca-v1-${compId}-${eid}-r${rNum}`,
        source: "CCA",
        platform: "中国魔方官网",
        competition: comp.compName,
        city: compCity,
        country: "CN",
        date: compDate,
        event: eventCode,
        eventName,
        round: rName,
        format,
        attempts,
        best,
        average,
        position: hit.computedRank,
        totalCompetitors: ranked.length,
        groupRanks: groupRanks.length ? groupRanks : undefined,
        medals,
        singleMark,
        averageMark,
        official: `${ccaBase}/comps/grades?id=${compId}`,
      });
    }
  }

  return {
    records,
    meta: {
      id: String(compId),
      name: comp.compName,
      date: compDate,
      endDate,
      compStatus: comp.compStatus,
      finalized: comp.compStatus === 4 && records.length > 0,
    },
  };
}

async function refreshCcaCalendar() {
  const upcoming = [];
  const windowStart = addDays(todayBJ, -2);
  const windowEnd = addDays(todayBJ, 60);
  const res = await json(`${ccaBase}/v1/comp/list?page=1&size=100`);
  for (const c of res.list || []) {
    const start = String(c.compDate || "").slice(0, 10);
    if (!start) continue;
    const end = ccaEndDate(start, c.compRange);
    if (end >= windowStart && start <= windowEnd) {
      upcoming.push({
        id: String(c.id),
        name: c.compName,
        date: start,
        endDate: end,
        compStatus: c.compStatus,
      });
    }
  }
  upcoming.sort((a, b) => a.date.localeCompare(b.date));
  return {
    refreshedMonth: currentMonthBJ,
    refreshedAt: now.toISOString(),
    upcoming,
  };
}

async function syncCca(ccaId, prevCcaRecords, prevCcaMeta) {
  if (!ccaId) {
    return {
      records: [],
      competitions: [],
      calendar: prevCcaMeta?.calendar || null,
      lastCheckMode: "not-configured",
      status: "not-configured",
      message: "",
    };
  }

  const prevComps = Array.isArray(prevCcaMeta?.competitions) ? prevCcaMeta.competitions : [];
  const prevCompMap = new Map(prevComps.map((c) => [String(c.id), c]));
  const prevRecordsByComp = new Map();
  for (const r of prevCcaRecords) {
    const m = String(r.id).match(/^cca-v1-(\d+)-/);
    if (!m) continue;
    const cid = m[1];
    if (!prevRecordsByComp.has(cid)) prevRecordsByComp.set(cid, []);
    prevRecordsByComp.get(cid).push(r);
  }

  try {
    // 1. 每月首日（或首次建立日历 / 跨月 / 手动触发）拉取一次近期 CCA 赛程日期表
    let calendar = prevCcaMeta?.calendar || null;
    const needCalendarRefresh =
      REFRESH_CALENDAR ||
      FORCE_CCA ||
      !calendar ||
      !calendar.refreshedMonth ||
      calendar.refreshedMonth !== currentMonthBJ ||
      dayOfMonthBJ === 1;
    if (needCalendarRefresh) {
      calendar = await refreshCcaCalendar();
    }

    const needsBootstrap = FORCE_CCA || prevCcaRecords.length === 0 || prevComps.length === 0;
    const finalRecordsByComp = new Map(prevRecordsByComp);
    const finalCompMap = new Map(prevCompMap);
    let lastCheckMode = "idle-skip";
    let checkedRosterCount = 0;
    let fetchedCompCount = 0;

    if (needsBootstrap) {
      // 首次初始化或强制刷新：通过 compSign?userId 补全全部历史 CCA 场次，并对已定稿(status=4)场次标记缓存锁
      const signRes = await json(`${ccaBase}/v1/compSign?userId=${ccaId}&size=50`);
      const signs = signRes.list || [];
      for (const sign of signs) {
        const cid = String(sign.comp?.id || "");
        if (!cid) continue;
        const cachedMeta = prevCompMap.get(cid);
        if (!FORCE_CCA && cachedMeta?.finalized && (prevRecordsByComp.get(cid)?.length || 0) > 0) {
          continue;
        }
        const { records, meta } = await fetchCcaCompForAthlete(Number(cid), sign, ccaId);
        if (meta && records.length) {
          finalRecordsByComp.set(cid, records);
          finalCompMap.set(cid, meta);
          fetchedCompCount += 1;
        }
      }
      lastCheckMode = "bootstrap-full";
    } else {
      // 增量模式：
      // (a) 先从赛程日历找出「今天（或昨天跨夜收尾）」开赛的 CCA 赛事，检查参赛名单，有本人姓名/ID才拉成绩
      const activeCalendarComps = (calendar?.upcoming || []).filter((c) => {
        const start = c.date;
        const endGrace = addDays(c.endDate || c.date, 1);
        return start <= todayBJ && todayBJ <= endGrace;
      });

      const compIdsToRefresh = new Map(); // cid -> sign object (or null to fetch via userId)

      for (const cal of activeCalendarComps) {
        const cid = String(cal.id);
        if (finalCompMap.get(cid)?.finalized) continue;
        checkedRosterCount += 1;
        const rosterRes = await json(`${ccaBase}/v1/compSign?compId=${cid}&size=0`);
        const hitSign = (rosterRes.list || []).find(
          (s) => Number(s.user?.id) === ccaId || s.user?.userName === config.name,
        );
        if (hitSign) {
          compIdsToRefresh.set(cid, hitSign);
        }
      }

      // (b) 同时检查历史上尚未定稿（compStatus !== 4）的本人参赛场次，若已定稿则更新并锁入缓存
      const unfinalizedIds = [...finalCompMap.values()]
        .filter((c) => !c.finalized && !compIdsToRefresh.has(String(c.id)))
        .map((c) => String(c.id));

      if (unfinalizedIds.length > 0) {
        const signRes = await json(`${ccaBase}/v1/compSign?userId=${ccaId}&size=50`);
        for (const s of signRes.list || []) {
          const cid = String(s.comp?.id || "");
          if (unfinalizedIds.includes(cid)) {
            compIdsToRefresh.set(cid, s);
          }
        }
      }

      for (const [cid, sign] of compIdsToRefresh) {
        const { records, meta } = await fetchCcaCompForAthlete(Number(cid), sign, ccaId);
        if (meta && records.length) {
          finalRecordsByComp.set(cid, records);
          finalCompMap.set(cid, meta);
          fetchedCompCount += 1;
        }
      }

      if (fetchedCompCount > 0) lastCheckMode = "event-day-roster-hit";
      else if (checkedRosterCount > 0) lastCheckMode = "event-day-roster-skip";
      else if (needCalendarRefresh) lastCheckMode = "monthly-calendar";
      else lastCheckMode = "idle-skip";
    }

    const allRecords = [...finalRecordsByComp.values()].flat();
    const allComps = [...finalCompMap.values()].sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    const finalizedCount = allComps.filter((c) => c.finalized).length;

    return {
      records: allRecords,
      competitions: allComps,
      calendar,
      lastCheckMode,
      status: allRecords.length ? "published" : "not-found",
      message: allRecords.length
        ? `已归档 ${allComps.length} 场共 ${allRecords.length} 条 CCA 记录（${finalizedCount} 场已定稿走缓存；每月首日拉赛程，赛事当日按名单抓取）。`
        : "CCA（中国魔方官网）已建立赛程监控，赛事当日发现参赛名单后自动抓取。",
    };
  } catch (err) {
    return {
      records: prevCcaRecords,
      competitions: prevComps,
      calendar: prevCcaMeta?.calendar || null,
      lastCheckMode: "cached-fallback",
      status: prevCcaRecords.length ? "cached" : "error",
      message: `CCA 同步暂不可用，保留上次缓存：${err.message}`,
      error: err.message,
    };
  }
}

function oneTimeToCentis(raw) {
  if (raw === null || raw === undefined) return 0;
  const s = String(raw).trim();
  if (!s || s === "/" || s === "0") return 0;
  if (/^d/i.test(s) || s === "999999" || Number.isNaN(Number(s))) return -1;
  const n = parseInt(s, 10);
  if (!Number.isFinite(n) || n <= 0) return 0;
  if (n >= 999999) return -1;
  const padded = String(n).padStart(6, "0");
  const mm = parseInt(padded.slice(0, -4), 10) || 0;
  const ss = parseInt(padded.slice(-4, -2), 10) || 0;
  const cc = parseInt(padded.slice(-2), 10) || 0;
  return mm * 6000 + ss * 100 + cc;
}

function oneDateStr(raw) {
  const m = String(raw || "").match(/(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (!m) return "";
  return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
}

function classifyOneComp(comp, nameFallback = "") {
  const name = comp?.c_name || nameFallback || "";
  const info = String(comp?.info_text || "").replace(/<[^>]+>/g, " ");
  if (/全国智能魔方大赛/.test(name) || /棋牌运动管理中心/.test(info)) {
    return { source: "CCS", platform: "One魔方" };
  }
  if (/中匈/.test(name)) {
    return { source: "中匈赛", platform: "One魔方" };
  }
  if (/SSL智能魔方超级联赛/i.test(name)) {
    return { source: "SSL", platform: "One魔方" };
  }
  if (comp?.c_type === 1 || /线上月赛|CubeStation|WCUCUBE/i.test(name)) {
    const plat = /WCUCUBE/i.test(name) ? "WCUCUBE" : /CubeStation/i.test(name) ? "CubeStation" : "One魔方";
    return { source: "线上赛", platform: plat };
  }
  return { source: "地方赛", platform: "One魔方" };
}

function parseOnePairMap(spec) {
  const map = new Map();
  for (const token of String(spec || "").split(",")) {
    const [k, v] = token.split("-").map(Number);
    if (k && v) map.set(k, v);
  }
  return map;
}

function oneRoundLabel(eRound, totalRounds) {
  const r = Number(eRound) || 1;
  const tot = Number(totalRounds) || 1;
  if (tot <= 1) return "决赛";
  if (r === tot) return "决赛";
  if (r === 1) return "初赛";
  if (r === 2 && tot === 3) return "复赛";
  return `第 ${r} 轮`;
}

function oneCityFromComp(comp, source) {
  if (source === "线上赛" || comp?.c_type === 1) return "线上赛";
  const city = String(comp?.city || "").replace(/市$/, "");
  if (city && city !== "市辖区" && city !== "线上") return city;
  const prov = String(comp?.province || "").replace(/[省市]$/, "");
  if (prov && prov !== "线上") return prov;
  return "";
}

async function syncOneCube(oneId, prevOneRecords, prevOneMeta) {
  if (!oneId) {
    return { records: [], competitions: [], status: "not-configured", message: "" };
  }
  try {
    const gradeRes = await json(`${oneBase}/api/grade/user?u_id=${oneId}`);
    const rows = Array.isArray(gradeRes?.data) ? gradeRes.data : [];
    const compIds = [...new Set(rows.map((r) => Number(r.c_id)).filter(Boolean))];

    const prevMetaMap = new Map((prevOneMeta?.competitions || []).map((c) => [String(c.id), c]));
    const compCache = new Map();
    const podiumCache = new Map();
    const cutoffDate = addDays(todayBJ, -7);

    for (const cid of compIds) {
      const key = String(cid);
      const cached = prevMetaMap.get(key);
      if (!FORCE_ONE && cached?.finalized && cached.compMeta) {
        compCache.set(key, cached.compMeta);
        podiumCache.set(key, cached.podiumHits || []);
        continue;
      }
      const [compRes, podRes] = await Promise.all([
        json(`${oneBase}/api/comp/${cid}`).catch(() => ({ data: null })),
        json(`${oneBase}/api/podium/${cid}`).catch(() => ({ data: [] })),
      ]);
      const c = compRes?.data || {};
      const compMeta = {
        c_id: cid,
        c_name: c.c_name || "",
        c_date: oneDateStr(c.c_date),
        c_type: c.c_type ?? 0,
        province: c.province || "",
        city: c.city || "",
        event_round: c.event_round || "",
        event_formart: c.event_formart || "",
        info_text: String(c.info_text || "").slice(0, 600),
      };
      const podiumHits = (Array.isArray(podRes?.data) ? podRes.data : [])
        .filter((p) => Number(p.u_id) === oneId && Number(p.ranking) >= 1 && Number(p.ranking) <= 3)
        .map((p) => ({
          e_id: Number(p.e_id),
          e_round: Number(p.e_round),
          g_id: Number(p.g_id) || 0,
          ranking: Number(p.ranking),
        }));
      compCache.set(key, compMeta);
      podiumCache.set(key, podiumHits);
    }

    const records = [];
    const compsOut = [];
    const seenComps = new Set();

    for (const row of rows) {
      const cid = String(row.c_id);
      const comp = compCache.get(cid) || {};
      const { source, platform } = classifyOneComp(comp, row.c_name);
      const eid = Number(row.e_id);
      const eventCode = ONE_EVENT_CODE[eid] || `one_${eid}`;
      const eventName = eventNames[eventCode] || eventCode;
      const roundMap = parseOnePairMap(comp.event_round);
      const fmtMap = parseOnePairMap(comp.event_formart);
      const totalRounds = roundMap.get(eid) || Number(row.e_round) || 1;
      const round = oneRoundLabel(row.e_round, totalRounds);
      const format = ONE_FORMAT_NAME[fmtMap.get(eid)] || "Ao5";

      let rawAttempts = [];
      try {
        rawAttempts = JSON.parse(row.attempts_json || "[]");
      } catch {
        rawAttempts = [row.t1, row.t2, row.t3, row.t4, row.t5];
      }
      const attempts = rawAttempts.map(oneTimeToCentis).filter((v) => v !== 0);
      const best = oneTimeToCentis(row.t_single);
      const averageRaw = oneTimeToCentis(row.t_avg);
      const average = format === "Ao5" || format === "Mo3" ? (averageRaw === 0 ? null : averageRaw) : null;
      const date = oneDateStr(row.g_date) || comp.c_date || "";

      // 官方领奖台奖牌：仅线下赛（c_type === 0）且排名前三
      const podHits = (podiumCache.get(cid) || []).filter(
        (p) => p.e_id === eid && p.e_round === Number(row.e_round),
      );
      const medals = [];
      let openPos = null;
      if (comp.c_type === 0) {
        for (const p of podHits) {
          if (p.g_id === 0) {
            openPos = p.ranking;
            medals.push({ scope: "open", group: "公开组", rank: p.ranking, basis: round });
          } else {
            medals.push({
              scope: "group",
              group: ONE_GROUP_NAME[p.g_id] || "年龄组",
              rank: p.ranking,
              basis: round,
            });
          }
        }
      }

      records.push({
        id: `one-${cid}-${eid}-r${row.e_round}`,
        source,
        platform,
        competition: comp.c_name || row.c_name,
        city: oneCityFromComp(comp, source),
        country: "CN",
        date,
        event: eventCode,
        eventName,
        round,
        format,
        attempts,
        best,
        average,
        position: openPos,
        medals,
        official: `${oneBase}/#/comp?id=${cid}`,
      });

      if (!seenComps.has(cid)) {
        seenComps.add(cid);
        const cDate = comp.c_date || date;
        compsOut.push({
          id: cid,
          name: comp.c_name || row.c_name,
          date: cDate,
          source,
          finalized: Boolean(cDate && cDate < cutoffDate),
          compMeta: comp,
          podiumHits: podiumCache.get(cid) || [],
        });
      }
    }

    compsOut.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
    return {
      records,
      competitions: compsOut,
      status: records.length ? "published" : "not-found",
      message: records.length
        ? `已自动同步 ${compsOut.length} 场共 ${records.length} 条 One魔方记录（中匈赛/SSL/地方与线上赛等）。`
        : "One魔方公开接口暂未返回匹配记录。",
    };
  } catch (err) {
    return {
      records: prevOneRecords,
      competitions: prevOneMeta?.competitions || [],
      status: prevOneRecords.length ? "cached" : "error",
      message: `One魔方同步暂不可用，保留上次缓存：${err.message}`,
      error: err.message,
    };
  }
}

let previous = null;
try {
  previous = JSON.parse(await readFile(output, "utf8"));
} catch {
  previous = null;
}

let wcaProfileUrl = WCA_ID ? `https://www.worldcubeassociation.org/persons/${WCA_ID}` : "";
let wcaRecords = [];
const notices = [];

if (WCA_ID) {
  try {
    const [profile, wcaCompetitions, wcaResults] = await Promise.all([
      json(`${wcaBase}/persons/${WCA_ID}`),
      json(`${wcaBase}/persons/${WCA_ID}/competitions`),
      json(`${wcaBase}/persons/${WCA_ID}/results`),
    ]);
    wcaProfileUrl = profile.person?.url || wcaProfileUrl;
    const competitions = new Map(wcaCompetitions.map((item) => [item.id, item]));
    wcaRecords = wcaResults
      .filter((row) => row.wca_id === WCA_ID)
      .map((row) => normalizeWca(row, competitions))
      .filter(Boolean);
  } catch (err) {
    notices.push({ type: "warn", message: `WCA 同步暂不可用，保留上次记录：${err.message}` });
    wcaRecords = (previous?.records ?? []).filter((r) => r.source === "WCA");
  }
}

const prevCcsRecords = (previous?.records ?? [])
  .filter((r) => /^(?:ccs|cca)-\d+/.test(String(r.id)))
  .map((r) => ({
    ...r,
    id: String(r.id).replace(/^cca-/, "ccs-"),
    source: "CCS",
    platform: "中国魔方运动数字平台",
  }));
const prevCcsEvents = previous?.ccs?.competitions ?? [];
const ccsEvents = [...prevCcsEvents];
const ccsRecords = [...prevCcsRecords];

if (CCS_ID) {
  try {
    const ranking = await json(
      `${ccsBase}/rankings/players?keyword=${encodeURIComponent(config.name)}&pageNum=1&pageSize=20`,
    );
    const player = (ranking.items ?? []).find((item) => String(item.playerId) === String(CCS_ID));
    const ccsEventCatalog = (await json(`${ccsBase}/events?pageSize=200`)).items ?? [];

    const regionalHits = ccsEventCatalog
      .filter((ev) => /景德镇|江西|南昌/.test(`${ev.name || ""} ${ev.location || ""}`) && ev.status !== "registration")
      .map((ev) => ev.id);

    const ccsCompetitionIds = [
      ...new Set([
        ...knownCcsCompetitionIds,
        ...(player?.projectResults ?? []).map((project) => project.competitionId).filter(Boolean),
        ...regionalHits,
      ]),
    ];

    for (const competitionId of ccsCompetitionIds) {
      let competition = ccsEventCatalog.find((item) => String(item.id) === String(competitionId));
      if (!competition) {
        try {
          competition = await json(`${ccsBase}/events/${competitionId}`);
        } catch {
          continue;
        }
      }
      await sleep(350);
      try {
        const event = await json(`${ccsBase}/events/${competitionId}/results`);
        const rows = Array.isArray(event) ? event : event.items ?? [];
        const matched = rows.map((row) => normalizeCcs(row, competition)).filter(Boolean);
        if (matched.length) {
          ccsEvents.push(competition);
          ccsRecords.push(...matched);
        }
      } catch (err) {
        notices.push({ type: "warn", message: `CCS 赛事 ${competitionId} 暂未拉取（已保留历史缓存）：${err.message}` });
      }
    }
  } catch (err) {
    notices.push({ type: "warn", message: `CCS 同步暂不可用，保留上次记录：${err.message}` });
  }
}

const prevCcaRecords = (previous?.records ?? []).filter((r) => String(r.id).startsWith("cca-v1-"));
const ccaResult = await syncCca(CCA_ID, prevCcaRecords, previous?.cca);
if (ccaResult.error) {
  notices.push({ type: "warn", message: ccaResult.message });
}

const prevOneRecords = (previous?.records ?? []).filter((r) => String(r.id).startsWith("one-"));
const oneResult = await syncOneCube(ONE_ID, prevOneRecords, previous?.onecube);
if (oneResult.error) {
  notices.push({ type: "warn", message: oneResult.message });
}

let curatedRecords = [];
if (config.curatedFile) {
  try {
    const curatedPath = path.resolve(configDir, config.curatedFile);
    const parsed = JSON.parse(await readFile(curatedPath, "utf8"));
    curatedRecords = (Array.isArray(parsed) ? parsed : parsed.records ?? []).filter(
      (r) => !(CCA_ID && r.source === "CCA") && !(ONE_ID && /One魔方|CubeStation|WCUCUBE/i.test(String(r.platform || ""))),
    );
  } catch (err) {
    notices.push({ type: "warn", message: `补充成绩读取失败：${err.message}` });
  }
}

const unique = [
  ...new Map(
    [...curatedRecords, ...wcaRecords, ...ccsRecords, ...ccaResult.records, ...oneResult.records].map((record) => [
      record.id,
      record,
    ]),
  ).values(),
].sort((a, b) => `${b.date || ""}-${b.id}`.localeCompare(`${a.date || ""}-${a.id}`));

const uniqueCcsRecords = unique.filter((r) => r.source === "CCS");
const uniqueCcaRecords = unique.filter((r) => r.source === "CCA");
const data = {
  version: 3,
  checkedAt: now.toISOString(),
  profile: {
    name: config.name,
    englishName: config.englishName,
    wcaId: WCA_ID,
    ccsId: CCS_ID,
    ccaId: CCA_ID ? String(CCA_ID) : null,
    oneId: ONE_ID ? String(ONE_ID) : null,
    wcaProfile: wcaProfileUrl,
  },
  records: unique,
  ccs: {
    status: uniqueCcsRecords.length ? "published" : "not-found",
    competitions: [
      ...new Map(
        ccsEvents.map((item) => [
          String(item.id),
          { id: String(item.id), name: item.name, startDate: item.startDate, endDate: item.endDate },
        ]),
      ).values(),
    ],
    message: uniqueCcsRecords.length
      ? `已自动同步 ${uniqueCcsRecords.length} 条 CCS（棋牌中心）公开记录。`
      : "CCS（棋牌中心）公开接口暂未返回匹配记录（新赛公示后自动同步）。",
  },
  cca: CCA_ID
    ? {
        status: ccaResult.status,
        lastCheckMode: ccaResult.lastCheckMode,
        competitions: ccaResult.competitions,
        calendar: ccaResult.calendar,
        message: ccaResult.message,
      }
    : undefined,
  onecube: ONE_ID
    ? {
        status: oneResult.status,
        competitions: oneResult.competitions,
        message: oneResult.message,
      }
    : undefined,
  notices,
};

await writeFile(output, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(
  `[${config.slug}] WCA ${wcaRecords.length} 条，CCS ${uniqueCcsRecords.length} 条，CCA ${uniqueCcaRecords.length} 条 (${ccaResult.lastCheckMode})，One魔方 ${oneResult.records.length} 条，补充 ${curatedRecords.length} 条，合计 ${unique.length} 条。`,
);
