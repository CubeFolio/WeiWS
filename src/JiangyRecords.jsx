import React, { useEffect, useMemo, useState } from "react";
import GrowthChart from "./components/GrowthChart.jsx";
import YearReportModal from "./components/YearReportModal.jsx";
import { athleteConfig } from "./athlete-config.mjs";
import {
  analyzeAttempts,
  annotateBreakthroughs,
  computeBestsBySource,
  computeCityVisits,
  computeEventBests,
  eventLabel,
  extractCity,
  extractRecordMedals,
  formatCentis,
  SOURCE_META,
  sourceColor,
  sourceSlug,
  sourceSort,
  summarizeMedals,
  validCentis,
} from "./lib/records.mjs";

function medalIcon(rank) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return "🏅";
}

function displayDate(value) {
  if (!value) return "日期待补";
  if (!/^\d{4}-\d{2}-\d{2}/.test(String(value))) return String(value);
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${String(value).slice(0, 10)}T00:00:00+08:00`));
}

function AttemptChips({ record }) {
  const { attempts, fastestIndex, slowestIndex } = analyzeAttempts(record);
  if (!attempts.length) return null;

  return (
    <ol className="attempt-chips" aria-label="各次成绩">
      {attempts.map((attempt, index) => {
        const dropped = index === fastestIndex || index === slowestIndex;
        const isDnf = attempt === -1 || attempt === "-1";
        const isDns = attempt === -2 || attempt === "-2";
        const text = formatCentis(attempt, { unit: false });
        return (
          <li
            key={`${record.id}-${index}`}
            className={`${dropped ? "dropped" : ""} ${isDnf ? "bad" : ""} ${isDns ? "dns" : ""}`.trim()}
          >
            {dropped ? `(${text})` : text}
          </li>
        );
      })}
    </ol>
  );
}

function RoundCard({ record }) {
  const { format } = analyzeAttempts(record);
  const pos = Number(record.position);
  const medals = extractRecordMedals(record);
  const openMedal = medals.find((m) => m.scope === "open");
  const podiumClass = openMedal
    ? openMedal.rank === 1
      ? "medal-gold"
      : openMedal.rank === 2
        ? "medal-silver"
        : "medal-bronze"
    : "";
  const awardedGroupNames = new Set(medals.filter((m) => m.scope === "group").map((m) => m.group));
  const extraGroupRanks = (record.groupRanks || []).filter((gr) => !awardedGroupNames.has(gr.group));

  return (
    <article className="round-card">
      <div className="round-top">
        <div className="round-title-group">
          <b>{eventLabel(record.event, record.eventName)}</b>
          <span className="round-name">{record.round || "—"}</span>
        </div>
        <div className="round-tags">
          {record.isPbSingle && <span className="pb-badge">PB单</span>}
          {record.isPbAverage && <span className="pb-badge">PB均</span>}
          <span className="format-badge">{format}</span>
        </div>
      </div>

      <div className="round-stats">
        <div>
          <small>
            单次最佳
            {record.singleMark && <em className="record-mark">{record.singleMark}</em>}
          </small>
          <strong>{formatCentis(record.best)}</strong>
        </div>
        {record.matchScore ? (
          <div>
            <small>对抗比分</small>
            <strong>{record.matchScore}</strong>
          </div>
        ) : (
          <div>
            <small>
              平均
              {record.averageMark && <em className="record-mark">{record.averageMark}</em>}
            </small>
            <strong className={validCentis(record.average) ? "" : "muted-val"}>{formatCentis(record.average)}</strong>
          </div>
        )}
        {pos > 0 && (
          <div>
            <small>{record.totalCompetitors ? `总排 / ${record.totalCompetitors}` : "名次"}</small>
            <strong className={podiumClass}>#{pos}</strong>
          </div>
        )}
      </div>

      {(medals.length > 0 || extraGroupRanks.length > 0 || record.opponent) && (
        <div className="round-medals">
          {medals.map((m, idx) => (
            <span
              key={`${record.id}-m-${idx}`}
              className={`medal-chip medal-chip-${m.scope} medal-rank-${m.rank}`}
            >
              {medalIcon(m.rank)} {m.group}第{m.rank}名（{m.basis}）
            </span>
          ))}
          {extraGroupRanks.map((gr) => (
            <span key={`${record.id}-gr-${gr.group}`} className="group-rank-chip">
              {gr.group} #{gr.rank}/{gr.total}
            </span>
          ))}
          {record.opponent && <span className="group-rank-chip">对阵 {record.opponent}</span>}
        </div>
      )}

      <AttemptChips record={record} />

      <footer className="round-footer">
        <span>{displayDate(record.date)}</span>
        {record.official && (
          <a href={record.official} target="_blank" rel="noreferrer">
            查看来源 ↗
          </a>
        )}
      </footer>
    </article>
  );
}

export default function JiangyRecords() {
  const [data, setData] = useState(null);
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [event, setEvent] = useState("all");
  const [city, setCity] = useState("all");
  const [pbOnly, setPbOnly] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState("333");
  const [chartSource, setChartSource] = useState("all");
  const [pbSource, setPbSource] = useState("WCA");
  const [showAllComps, setShowAllComps] = useState(false);
  const [showAllMedals, setShowAllMedals] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${import.meta.env.BASE_URL}${athleteConfig.dataFile}`, {
      cache: "no-cache",
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("读取失败"))))
      .then(setData)
      .catch(() =>
        setData({
          records: [],
          profile: {},
          notices: [{ type: "error", message: "离线数据暂时无法读取。" }],
        }),
      );
    return () => controller.abort();
  }, []);

  const rawRecords = data?.records ?? [];
  const { records, stats: statsMap } = useMemo(() => annotateBreakthroughs(rawRecords), [rawRecords]);
  const allEventBests = useMemo(() => computeEventBests(records), [records]);
  const bestsBySource = useMemo(() => computeBestsBySource(records), [records]);
  const cities = useMemo(() => computeCityVisits(records), [records]);

  const activePbGroup = useMemo(
    () => bestsBySource.find((g) => g.source === pbSource) || bestsBySource[0] || null,
    [bestsBySource, pbSource],
  );

  useEffect(() => {
    if (bestsBySource.length && !bestsBySource.some((g) => g.source === pbSource)) {
      setPbSource(bestsBySource[0].source);
    }
  }, [bestsBySource, pbSource]);

  const profile = useMemo(
    () => ({
      ...athleteConfig,
      ...(data?.profile || {}),
      slug: athleteConfig.slug,
      name: athleteConfig.name,
      englishName: athleteConfig.englishName,
      subtitle: athleteConfig.subtitle,
      siteUrl: athleteConfig.siteUrl,
      identities: athleteConfig.identities,
      equipment: athleteConfig.equipment,
    }),
    [data],
  );

  const availableSources = useMemo(
    () => [...new Set(records.map((r) => r.source).filter(Boolean))].sort(sourceSort),
    [records],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records
      .filter((r) => source === "all" || r.source === source)
      .filter((r) => event === "all" || r.event === event)
      .filter((r) => city === "all" || extractCity(r) === city)
      .filter((r) => !pbOnly || r.isPbSingle || r.isPbAverage)
      .filter(
        (r) =>
          !q ||
          `${r.competition} ${r.event} ${eventLabel(r.event, r.eventName)} ${r.round} ${r.source} ${r.platform || ""} ${extractCity(r)}`
            .toLowerCase()
            .includes(q),
      )
      .sort((a, b) => `${b.date || ""}-${b.id}`.localeCompare(`${a.date || ""}-${a.id}`));
  }, [records, source, event, city, pbOnly, query]);

  const competitions = useMemo(() => {
    const groups = new Map();
    for (const r of filtered) {
      const key = `${r.source}|${r.competition}|${r.date || ""}`;
      if (!groups.has(key)) {
        groups.set(key, {
          source: r.source,
          platform: r.platform || "",
          competition: r.competition,
          date: r.date,
          city: extractCity(r),
          records: [],
        });
      }
      groups.get(key).records.push(r);
    }
    return [...groups.values()];
  }, [filtered]);

  const hasFilters = Boolean(query || source !== "all" || event !== "all" || city !== "all" || pbOnly);
  const visibleCompetitions = showAllComps || hasFilters ? competitions : competitions.slice(0, 8);

  const totalCompetitions = useMemo(
    () => new Set(records.map((r) => `${r.source}|${r.competition}|${r.date || ""}`)).size,
    [records],
  );
  const medalSummary = useMemo(() => summarizeMedals(records), [records]);
  const pbRoundCount = useMemo(() => records.filter((r) => r.isPbSingle || r.isPbAverage).length, [records]);
  const checkedAt = data?.checkedAt
    ? new Intl.DateTimeFormat("zh-CN", {
        timeZone: "Asia/Shanghai",
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(data.checkedAt))
    : "等待同步";

  const ccsNote = data?.ccs?.message;
  const ccaNote = data?.cca?.message;

  function handleSelectFromPb(evCode, srcCode) {
    setSelectedEvent(evCode);
    if (srcCode) setChartSource(srcCode);
    document.querySelector(".growth-card")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  return (
    <main className="jiangy-page">
      <header className="jiangy-nav">
        <a className="jiangy-back" href="#/">
          ← 封面
        </a>
        <span className="jiangy-nav-mark">{profile.slug}</span>
        <nav className="nav-links" aria-label="页面导航">
          <a href="#/records" className="active" aria-current="page">
            成绩档案
          </a>
          <a href="#/sources">赛事说明</a>
        </nav>
        <span className="jiangy-nav-status">同步于 {checkedAt}</span>
        <button type="button" className="nav-report-btn" onClick={() => setReportOpen(true)}>
          年度报告
        </button>
      </header>

      <section className="jiangy-hero">
        <div className="hero-title-block">
          <p className="eyebrow">PERSONAL RECORD ARCHIVE</p>
          <h1>
            {profile.name} <em>{profile.slug}</em>
          </h1>
          <p className="jiangy-subtitle">{profile.subtitle}</p>
        </div>

        <div className="hero-actions">
          <div className="identity-list">
            {profile.identities.map((id) => (
              <a key={id.label} href={id.url} target="_blank" rel="noreferrer" className="identity-pill">
                <span>{id.label}</span>
                <b>{id.value}</b>
              </a>
            ))}
          </div>
          <button type="button" className="primary-button hero-report-btn" onClick={() => setReportOpen(true)}>
            生成年度魔方报告
          </button>
        </div>
      </section>

      <section className="bento-grid" aria-label="成长概览与曲线">
        <GrowthChart
          records={records}
          statsMap={statsMap}
          selectedEvent={selectedEvent}
          onSelectEvent={setSelectedEvent}
          sourceFilter={chartSource}
          onSourceFilterChange={setChartSource}
        />

        <aside className="side-stack">
          <div className="card side-card">
            <p className="eyebrow">CAREER OVERVIEW</p>
            <h3>生涯概览</h3>
            <div className="kpi-grid">
              <div>
                <b>{totalCompetitions}</b>
                <span>参赛场次</span>
              </div>
              <div>
                <b>{records.length}</b>
                <span>记录轮次</span>
              </div>
              <div>
                <b className="kpi-green">{pbRoundCount}</b>
                <span>破 PB 轮次</span>
              </div>
              <div>
                <b className="kpi-gold">{medalSummary.total}</b>
                <span>
                  {medalSummary.total > 0
                    ? `官方奖牌（公开${medalSummary.openCount}·组别${medalSummary.groupCount}）`
                    : "官方奖牌"}
                </span>
              </div>
            </div>
            {ccaNote && (
              <p className="sync-inline-note sync-inline-cca">
                <i className="sync-dot sync-dot-cca" />
                CCA（社体中心）：{ccaNote}
              </p>
            )}
            {ccsNote && (
              <p className="sync-inline-note">
                <i className="sync-dot" />
                CCS（棋牌中心）：{ccsNote}
              </p>
            )}
          </div>

          {medalSummary.total > 0 && (
            <div className="card side-card medal-cabinet">
              <div className="side-card-head">
                <div>
                  <p className="eyebrow">MEDALS · FINALS &amp; GROUPS</p>
                  <h3>荣誉奖牌</h3>
                </div>
                <span className="count-pill medal-tally">
                  🥇{medalSummary.gold} 🥈{medalSummary.silver} 🥉{medalSummary.bronze}
                </span>
              </div>
              <p className="medal-rule-hint">公开组按决赛前三统计 · 年龄/女子组按初赛前三统计</p>
              <ul className="medal-list">
                {(showAllMedals ? medalSummary.items : medalSummary.items.slice(0, 6)).map((item, idx) => (
                  <li key={`${item.record.id}-${item.scope}-${item.group}-${idx}`}>
                    <button
                      type="button"
                      className="medal-row-btn"
                      onClick={() => {
                        setQuery(item.record.competition);
                        setSource("all");
                        setEvent("all");
                        setCity("all");
                        setPbOnly(false);
                        document.querySelector(".jiangy-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                    >
                      <span className="medal-row-icon">{medalIcon(item.rank)}</span>
                      <span className="medal-row-main">
                        <b>
                          {item.eventLabel} · {item.group}第{item.rank}名
                        </b>
                        <small>
                          {item.record.competition} · {item.basis}
                        </small>
                      </span>
                      <span className={`medal-scope-tag scope-${item.scope}`}>
                        {item.scope === "open" ? "公开组" : "组别"}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              {medalSummary.items.length > 6 && (
                <button
                  type="button"
                  className="medal-more-btn"
                  onClick={() => setShowAllMedals((v) => !v)}
                >
                  {showAllMedals ? "收起奖牌列表" : `展开全部 ${medalSummary.total} 枚奖牌`}
                </button>
              )}
            </div>
          )}

          <div className="card side-card">
            <div className="side-card-head">
              <div>
                <p className="eyebrow">FOOTPRINT</p>
                <h3>参赛城市足迹</h3>
              </div>
              <span className="count-pill">{cities.length} 城</span>
            </div>
            <div className="city-pills">
              {cities.map(([c, count]) => (
                <button
                  type="button"
                  key={c}
                  className={city === c ? "active" : ""}
                  onClick={() => {
                    setCity((prev) => (prev === c ? "all" : c));
                    document.querySelector(".jiangy-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  {c} <span>×{count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="card side-card">
            <p className="eyebrow">MAIN HARDWARE</p>
            <h3>主力装备</h3>
            <div className="gear-list">
              {(profile.equipment || []).map((item) => (
                <div className="key-row" key={item.label}>
                  <span>{item.label}</span>
                  <b>{item.value}</b>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      {/* 个人最佳：严格按赛事体系拆分，单方框绝不混装两个来源 */}
      <section className="jiangy-bests" aria-label="个人最佳">
        <div className="section-heading bests-heading">
          <div>
            <p className="eyebrow">PERSONAL BESTS BY SYSTEM</p>
            <h2>个人最佳</h2>
          </div>
          <div className="pb-source-tabs" role="tablist" aria-label="按赛事体系查看个人最佳">
            {bestsBySource.map((group) => {
              const active = group.source === activePbGroup?.source;
              return (
                <button
                  type="button"
                  key={group.source}
                  role="tab"
                  aria-selected={active}
                  className={active ? "active" : ""}
                  onClick={() => setPbSource(group.source)}
                >
                  <i className={`legend-mark mark-${sourceSlug(group.source)}`} style={{ "--c": sourceColor(group.source) }} />
                  <span>{group.source}</span>
                  <em>{group.bests.length}</em>
                </button>
              );
            })}
          </div>
        </div>

        {activePbGroup && (
          <>
            <p className="pb-scope-note">
              <span className={`source-pill source-${sourceSlug(activePbGroup.source)}`}>{activePbGroup.source}</span>
              <span>
                {SOURCE_META[activePbGroup.source]?.name || activePbGroup.source} · {activePbGroup.compCount} 场{" "}
                {activePbGroup.recordCount} 轮（单次与平均严格按本体系独立核算，点击卡片联动上方曲线）
              </span>
              <a href="#/sources">体系说明 →</a>
            </p>

            <div className="pb-grid">
              {activePbGroup.bests.map((item) => {
                const selected = item.event === selectedEvent && (chartSource === "all" || chartSource === activePbGroup.source);
                const avgFmt = item.averageRecord?.format;
                return (
                  <button
                    type="button"
                    key={`${activePbGroup.source}-${item.event}`}
                    className={`pb-card ${selected ? "selected" : ""}`}
                    onClick={() => handleSelectFromPb(item.event, activePbGroup.source)}
                  >
                    <div className="pb-card-head">
                      <h3>{item.label}</h3>
                      <span className="pb-rounds-count">{item.records.length} 轮</span>
                    </div>

                    <div className="pb-pair">
                      <div>
                        <small>
                          单次
                          <em className={`mini-src src-${sourceSlug(activePbGroup.source)}`}>{activePbGroup.source}</em>
                        </small>
                        <strong>{formatCentis(item.bestSingle)}</strong>
                      </div>
                      <div>
                        <small>
                          平均
                          {item.averageRecord && (
                            <em className={`mini-src src-${sourceSlug(activePbGroup.source)}`}>
                              {activePbGroup.source}
                              {avgFmt && avgFmt !== "Ao5" ? ` ${avgFmt}` : ""}
                            </em>
                          )}
                        </small>
                        <strong className={item.bestAverage ? "pb-avg-val" : "muted-val"}>
                          {formatCentis(item.bestAverage)}
                        </strong>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </section>

      <section className="jiangy-results" aria-label="比赛成绩">
        <div className="section-heading">
          <div>
            <p className="eyebrow">RESULTS</p>
            <h2>比赛成绩</h2>
          </div>
          <span>
            {filtered.length} 条记录 · {competitions.length} 场赛事
          </span>
        </div>

        <div className="filters">
          <label className="search-box" htmlFor="search-records">
            <span aria-hidden="true">⌕</span>
            <input
              id="search-records"
              name="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索赛事、城市、体系或项目"
            />
          </label>
          <select id="filter-source" name="source" value={source} onChange={(e) => setSource(e.target.value)} aria-label="赛事体系">
            <option value="all">全部体系</option>
            {availableSources.map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
          <select id="filter-event" name="event" value={event} onChange={(e) => setEvent(e.target.value)} aria-label="魔方项目">
            <option value="all">全部项目</option>
            {allEventBests.map((item) => (
              <option key={item.event} value={item.event}>
                {item.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className={`filter-pill-btn ${pbOnly ? "active" : ""}`}
            onClick={() => setPbOnly((v) => !v)}
          >
            仅看破 PB
          </button>
          {hasFilters && (
            <button
              type="button"
              className="filter-reset-btn"
              onClick={() => {
                setQuery("");
                setSource("all");
                setEvent("all");
                setCity("all");
                setPbOnly(false);
              }}
            >
              重置{city !== "all" ? ` (${city})` : ""}
            </button>
          )}
        </div>

        {visibleCompetitions.length ? (
          visibleCompetitions.map((group) => {
            const showPlatform =
              group.platform &&
              group.platform !== group.source &&
              !/^WCA$/i.test(group.platform) &&
              !(group.source === "CCA" && group.platform === "中国魔方官网") &&
              !(group.source === "CCS" && group.platform === "中国魔方运动数字平台");
            return (
              <section
                className="jiangy-competition"
                key={`${group.source}-${group.competition}-${group.date || "nodate"}`}
              >
                <header className="competition-heading">
                  <div className="competition-title-wrap">
                    <div className="competition-badges">
                      <span className={`source-pill source-${sourceSlug(group.source)}`}>{group.source}</span>
                      {showPlatform && <span className="platform-tag">记录平台：{group.platform}</span>}
                      <span className="city-tag">{group.city}</span>
                    </div>
                    <h3>{group.competition}</h3>
                  </div>
                  <time>{displayDate(group.date)}</time>
                </header>
                <div className={`round-grid ${group.records.length === 1 ? "single" : ""}`}>
                  {group.records.map((r) => (
                    <RoundCard record={r} key={r.id} />
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="jiangy-empty">没有符合筛选条件的成绩记录。</div>
        )}

        {!hasFilters && competitions.length > 8 && (
          <button type="button" className="jiangy-more" onClick={() => setShowAllComps((v) => !v)}>
            {showAllComps ? "收起较早赛事" : `查看全部 ${competitions.length} 场赛事`}
          </button>
        )}
      </section>

      {/* 尾页入口卡片：赛事体系与成绩来源资料库 */}
      <section className="next-page-wrap" aria-label="赛事体系说明入口">
        <a className="card next-page-card" href="#/sources">
          <div>
            <p className="eyebrow">NEXT PAGE · SOURCES REFERENCE</p>
            <h3>赛事体系与成绩来源资料库</h3>
            <p>了解 WCA、CCS（棋牌中心）、CCA（社体中心）、中匈赛、SSL 及 One魔方 / 魔方赛赛 等归属上级与统计口径</p>
          </div>
          <span className="next-page-arrow">查看说明 →</span>
        </a>
      </section>

      <footer className="jiangy-footer">
        <span>收录体系 {availableSources.join(" · ") || "WCA · CCS"}</span>
        <span>
          <a href="#/quotes" className="footer-quote-link">名人语录库 ↗</a> · 轻量离线档案 · 定时自动同步构建
        </span>
      </footer>

      {reportOpen && <YearReportModal records={records} profile={profile} onClose={() => setReportOpen(false)} />}
    </main>
  );
}
