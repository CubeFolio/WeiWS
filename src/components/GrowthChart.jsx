import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  computeEventBests,
  formatAxisCentis,
  formatCentis,
  getEventTiers,
  normalizeSource,
  parseDateTs,
  sourceColor,
  sourceSlug,
  sourceSort,
  validCentis,
} from "../lib/records.mjs";

const TRACK_COLORS = ["#2935df", "#0284c7", "#138a5e", "#d97706", "#7c3aed", "#db2777", "#0d9488", "#ea580c", "#475569"];

function PlatformMarker({ source, x, y, active }) {
  const norm = normalizeSource(source);
  const color = sourceColor(norm);
  const r = active ? 5.2 : 3.6;

  if (norm === "CCS") {
    const d = active ? 5.8 : 4.2;
    return (
      <polygon
        points={`${x},${y - d} ${x + d},${y} ${x},${y + d} ${x - d},${y}`}
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.5"
      />
    );
  }
  if (norm === "CCA") {
    const s = active ? 8.6 : 6.6;
    return (
      <rect
        x={x - s / 2}
        y={y - s / 2}
        width={s}
        height={s}
        rx="1.5"
        fill={color}
        stroke="#ffffff"
        strokeWidth="1.4"
      />
    );
  }
  if (norm === "WCA") {
    return <circle cx={x} cy={y} r={r} fill={color} stroke="#ffffff" strokeWidth="1.5" />;
  }
  const d = active ? 5.8 : 4.4;
  return (
    <polygon
      points={`${x},${y - d} ${x + d},${y + d * 0.8} ${x - d},${y + d * 0.8}`}
      fill={color}
      stroke="#ffffff"
      strokeWidth="1.5"
    />
  );
}

export default function GrowthChart({ records, statsMap, selectedEvent, onSelectEvent, sourceFilter, onSourceFilterChange }) {
  const [mode, setMode] = useState("event"); // "event" | "timeline"
  const [range, setRange] = useState("all"); // "1y" | "3y" | "all"
  const [scale, setScale] = useState("linear"); // "linear" | "log"
  const [showTiers, setShowTiers] = useState(true);
  const [alignGlobal, setAlignGlobal] = useState(true);
  const [scrubIdx, setScrubIdx] = useState(null);
  const [multiScrubT, setMultiScrubT] = useState(null);

  const singleWrapRef = useRef(null);
  const eventStripRef = useRef(null);
  const multiWrapRef = useRef(null);
  const multiDownRef = useRef(null);
  const multiMovedRef = useRef(false);
  const singleDraggingRef = useRef(false);

  const availableSources = useMemo(
    () => [...new Set(records.map((r) => normalizeSource(r.source, r)))].sort(sourceSort),
    [records],
  );

  const scopedRecords = useMemo(
    () => (sourceFilter === "all" ? records : records.filter((r) => normalizeSource(r.source, r) === sourceFilter)),
    [records, sourceFilter],
  );

  const bests = useMemo(() => computeEventBests(scopedRecords), [scopedRecords]);

  const currentBest = useMemo(
    () => bests.find((b) => b.event === selectedEvent) || bests[0] || null,
    [bests, selectedEvent],
  );

  useEffect(() => {
    const activeBtn = eventStripRef.current?.querySelector("button.active");
    activeBtn?.scrollIntoView?.({ behavior: "smooth", inline: "nearest", block: "nearest" });
  }, [selectedEvent, mode, sourceFilter]);

  const globalBounds = useMemo(() => {
    let minTs = Number.POSITIVE_INFINITY;
    let maxTs = Number.NEGATIVE_INFINITY;
    for (const ev of bests) {
      for (const r of ev.records) {
        const ts = parseDateTs(r.date);
        if (ts !== null) {
          if (ts < minTs) minTs = ts;
          if (ts > maxTs) maxTs = ts;
        }
      }
    }
    if (!Number.isFinite(minTs) || !Number.isFinite(maxTs)) {
      const now = Date.now();
      return { minTs: now - 365 * 86400 * 1000, maxTs: now };
    }
    if (maxTs <= minTs) maxTs = minTs + 30 * 86400 * 1000;
    return { minTs, maxTs };
  }, [bests]);

  const series = useMemo(() => {
    if (!currentBest) return { points: [], metric: "average", skipped: 0, pbMap: new Map() };
    const allTimed = currentBest.records.filter((r) => !r.matchScore && (validCentis(r.average) || validCentis(r.best)));
    const dated = allTimed.filter((r) => parseDateTs(r.date) !== null);
    const skipped = allTimed.length - dated.length;

    const avgPts = dated.filter((r) => validCentis(r.average));
    const metric = avgPts.length > 0 ? "average" : "best";
    const fullPts = (metric === "average" ? avgPts : dated.filter((r) => validCentis(r.best))).map((r) => ({
      ...r,
      ts: parseDateTs(r.date),
      metricVal: Number(metric === "average" ? r.average : r.best),
      singleVal: validCentis(r.best) ? Number(r.best) : null,
    }));

    const pbMap = new Map();
    let runningBest = Number.POSITIVE_INFINITY;
    for (const p of fullPts) {
      if (p.metricVal < runningBest) runningBest = p.metricVal;
      pbMap.set(p.id, runningBest);
    }

    if (range === "all" || fullPts.length <= 2) {
      return { points: fullPts, metric, skipped, pbMap };
    }
    const years = range === "1y" ? 1 : 3;
    const latestTs = fullPts[fullPts.length - 1].ts;
    const cutoff = latestTs - years * 365.25 * 86400 * 1000;
    const clipped = fullPts.filter((p) => p.ts >= cutoff);
    return {
      points: clipped.length >= 2 ? clipped : fullPts.slice(-Math.min(4, fullPts.length)),
      metric,
      skipped,
      pbMap,
    };
  }, [currentBest, range]);

  const chartGeom = useMemo(() => {
    const W = 540;
    const H = 228;
    const pad = { l: 46, r: 52, t: 14, b: 28 };
    const plotW = W - pad.l - pad.r;
    const plotH = H - pad.t - pad.b;
    const pts = series.points;
    if (!pts.length) return null;

    const minTs = pts[0].ts;
    const maxTs = Math.max(pts[pts.length - 1].ts, minTs + 30 * 86400 * 1000);

    const allVals = [];
    for (const p of pts) {
      allVals.push(p.metricVal);
      if (p.singleVal && series.metric === "average") allVals.push(p.singleVal);
      const pbv = series.pbMap.get(p.id);
      if (pbv) allVals.push(pbv);
    }
    let minV = Math.min(...allVals);
    let maxV = Math.max(...allVals);
    const span = Math.max(maxV - minV, Math.max(minV * 0.25, 100));
    minV = Math.max(50, minV - span * 0.12);
    maxV = maxV + span * 0.1;

    const xOf = (ts) => {
      if (pts.length === 1) return pad.l + plotW / 2;
      return pad.l + ((ts - minTs) / (maxTs - minTs)) * plotW;
    };
    const transform = (v) => (scale === "log" ? Math.log(Math.max(v, 1)) : v);
    const tMin = transform(minV);
    const tMax = transform(maxV);
    // 纵坐标反向：快的在上方（小 y），慢的在下方（大 y）——进步时曲线向上攀升
    const yOf = (v) => pad.t + ((transform(v) - tMin) / Math.max(tMax - tMin, 1e-6)) * plotH;

    let stepPath = "";
    pts.forEach((p, idx) => {
      const x = xOf(p.ts);
      const y = yOf(series.pbMap.get(p.id));
      if (idx === 0) {
        stepPath = `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      } else {
        const prevY = yOf(series.pbMap.get(pts[idx - 1].id));
        stepPath += ` L ${x.toFixed(1)} ${prevY.toFixed(1)} L ${x.toFixed(1)} ${y.toFixed(1)}`;
      }
    });

    const avgPath = pts
      .map((p, idx) => `${idx === 0 ? "M" : "L"} ${xOf(p.ts).toFixed(1)} ${yOf(p.metricVal).toFixed(1)}`)
      .join(" ");
    const areaPath =
      pts.length > 1
        ? `${avgPath} L ${xOf(pts[pts.length - 1].ts).toFixed(1)} ${(pad.t + plotH).toFixed(1)} L ${xOf(pts[0].ts).toFixed(1)} ${(pad.t + plotH).toFixed(1)} Z`
        : "";

    const tiers = getEventTiers(currentBest?.event)
      .map((band) => {
        const lo = Math.max(minV, band.min);
        const hi = Math.min(maxV, band.max);
        if (hi <= lo) return null;
        const yTop = yOf(lo);
        const yBot = yOf(hi);
        return {
          ...band,
          yTop,
          height: Math.max(0, yBot - yTop),
        };
      })
      .filter(Boolean);

    const yTicks = [0, 0.33, 0.66, 1].map((r) => {
      const tv = tMin + r * (tMax - tMin);
      return scale === "log" ? Math.exp(tv) : tv;
    });

    const xTicks =
      pts.length === 1
        ? [pts[0].ts]
        : [0, 0.33, 0.66, 1].map((r) => minTs + r * (maxTs - minTs));

    return { W, H, pad, plotW, plotH, minTs, maxTs, minV, maxV, xOf, yOf, stepPath, avgPath, areaPath, tiers, yTicks, xTicks };
  }, [series, scale, currentBest]);

  const activePoint = scrubIdx !== null ? series.points[scrubIdx] || null : null;
  const evStats = currentBest ? statsMap.get(currentBest.event) : null;

  function scrubSingleFromClientX(clientX) {
    if (!chartGeom || !singleWrapRef.current || !series.points.length) return;
    const svg = singleWrapRef.current.querySelector("svg");
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * chartGeom.W;
    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    series.points.forEach((p, idx) => {
      const dist = Math.abs(chartGeom.xOf(p.ts) - svgX);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    setScrubIdx(bestIdx);
  }

  function handleSinglePointerDown(e) {
    singleDraggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    scrubSingleFromClientX(e.clientX);
  }

  function handleSinglePointerMove(e) {
    if (singleDraggingRef.current || e.pointerType === "mouse") {
      scrubSingleFromClientX(e.clientX);
    }
  }

  function handleSinglePointerUp() {
    singleDraggingRef.current = false;
  }

  function handleSinglePointerLeave(e) {
    if (e.pointerType === "mouse") setScrubIdx(null);
  }

  function scrubMultiFromClientX(clientX) {
    if (!alignGlobal || !multiWrapRef.current) return;
    const firstSvg = multiWrapRef.current.querySelector("svg");
    if (!firstSvg) return;
    const rect = firstSvg.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    setMultiScrubT(t);
  }

  function handleMultiPointerDown(e) {
    const row = e.target.closest("[data-event-id]");
    multiDownRef.current = { x: e.clientX, y: e.clientY, eventId: row?.dataset?.eventId || null };
    multiMovedRef.current = false;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function handleMultiPointerMove(e) {
    if (multiDownRef.current) {
      if (Math.abs(e.clientX - multiDownRef.current.x) > 6) multiMovedRef.current = true;
      if (multiMovedRef.current && alignGlobal) scrubMultiFromClientX(e.clientX);
    } else if (e.pointerType === "mouse" && alignGlobal) {
      scrubMultiFromClientX(e.clientX);
    }
  }

  function handleMultiPointerUp() {
    if (multiDownRef.current && !multiMovedRef.current && multiDownRef.current.eventId) {
      onSelectEvent(multiDownRef.current.eventId);
      setScrubIdx(null);
      setMode("event");
    }
    multiDownRef.current = null;
  }

  function handleMultiPointerLeave(e) {
    if (e.pointerType === "mouse") setMultiScrubT(null);
  }

  const scrubTs =
    multiScrubT !== null && alignGlobal
      ? globalBounds.minTs + multiScrubT * (globalBounds.maxTs - globalBounds.minTs)
      : null;

  const globalYearTicks = useMemo(() => {
    const { minTs, maxTs } = globalBounds;
    const rawTs = [0, 0.33, 0.66, 1].map((r) => minTs + r * (maxTs - minTs));
    const years = rawTs.map((ts) => String(new Date(ts).getFullYear()));
    const dup = new Set(years).size < years.length;
    return rawTs.map((ts) => {
      const dt = new Date(ts);
      return dup ? `${String(dt.getFullYear()).slice(2)}/${dt.getMonth() + 1}` : String(dt.getFullYear());
    });
  }, [globalBounds]);

  const presentSources = useMemo(() => {
    const s = new Set();
    for (const p of series.points) s.add(normalizeSource(p.source, p));
    return [...s].sort(sourceSort);
  }, [series.points]);

  return (
    <section className="card growth-card" aria-label="成绩成长曲线">
      <div className="card-heading">
        <div>
          <p className="eyebrow">PROGRESSION</p>
          <h2>成绩成长曲线</h2>
        </div>
        <div className="segmented" role="tablist" aria-label="图表视图切换">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "event"}
            className={mode === "event" ? "active" : ""}
            onClick={() => {
              setMode("event");
              setMultiScrubT(null);
            }}
          >
            单项目深度
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "timeline"}
            className={mode === "timeline" ? "active" : ""}
            onClick={() => {
              setMode("timeline");
              setScrubIdx(null);
            }}
          >
            全项目时间尺
          </button>
        </div>
      </div>

      {/* 当选手有多个赛事体系时，支持在曲线内快速切到单一体系 */}
      {availableSources.length > 1 && (
        <div className="source-filter-strip" role="group" aria-label="按赛事体系筛选曲线">
          <button
            type="button"
            className={sourceFilter === "all" ? "active" : ""}
            onClick={() => {
              onSourceFilterChange("all");
              setScrubIdx(null);
            }}
          >
            全部体系
          </button>
          {availableSources.map((src) => (
            <button
              type="button"
              key={src}
              className={sourceFilter === src ? "active" : ""}
              onClick={() => {
                onSourceFilterChange(src);
                setScrubIdx(null);
              }}
            >
              <i className={`legend-mark mark-${sourceSlug(src)}`} style={{ "--c": sourceColor(src) }} />
              {src}
            </button>
          ))}
        </div>
      )}

      {mode === "event" ? (
        <>
          <div ref={eventStripRef} className="event-strip" role="tablist" aria-label="选择魔方项目">
            {bests.map((item) => {
              const active = item.event === currentBest?.event;
              const headline = item.bestAverage ? formatCentis(item.bestAverage) : formatCentis(item.bestSingle);
              return (
                <button
                  type="button"
                  key={item.event}
                  role="tab"
                  aria-selected={active}
                  className={active ? "active" : ""}
                  onClick={() => {
                    onSelectEvent(item.event);
                    setScrubIdx(null);
                  }}
                >
                  <span>{item.label}</span>
                  <b>{headline}</b>
                </button>
              );
            })}
          </div>

          <div className="readout" aria-live="polite">
            <div className="readout-main">
              {activePoint ? (
                <>
                  <div className="readout-title">
                    <span className={`source-pill source-${sourceSlug(activePoint.source)}`}>{activePoint.source}</span>
                    <strong>{activePoint.competition}</strong>
                  </div>
                  <div className="readout-sub">
                    {activePoint.date?.slice(0, 7)} · {activePoint.round} · {activePoint.format}
                    {activePoint.isPbAverage && <span className="pb-inline">PB均</span>}
                    {activePoint.isPbSingle && <span className="pb-inline">PB单</span>}
                  </div>
                </>
              ) : (
                <>
                  <div className="readout-title">
                    <strong>
                      {currentBest?.label || "—"}
                      {sourceFilter !== "all" ? ` · ${sourceFilter}` : ""}
                    </strong>
                    {sourceFilter === "all" && evStats && evStats.improvementPct > 0 && (
                      <span className="improve-pill">
                        破 PB {evStats.pbCount} 次 · 提速 {evStats.improvementPct.toFixed(1)}%
                      </span>
                    )}
                    {series.metric === "best" && <span className="format-badge">仅单次记录</span>}
                  </div>
                  <div className="readout-sub">按住下方曲线左右滑动查看各场次详情</div>
                </>
              )}
            </div>
            <div className="readout-nums">
              <div>
                <small>{series.metric === "average" ? "平均" : "单次"}</small>
                <strong className="num-primary">
                  {activePoint
                    ? formatCentis(activePoint.metricVal)
                    : formatCentis(series.metric === "average" ? currentBest?.bestAverage : currentBest?.bestSingle)}
                </strong>
              </div>
              {series.metric === "average" && (
                <div>
                  <small>单次</small>
                  <strong>
                    {activePoint ? formatCentis(activePoint.singleVal) : formatCentis(currentBest?.bestSingle)}
                  </strong>
                </div>
              )}
            </div>
          </div>

          <div
            ref={singleWrapRef}
            className="chart-wrap scrub-area"
            onPointerDown={handleSinglePointerDown}
            onPointerMove={handleSinglePointerMove}
            onPointerUp={handleSinglePointerUp}
            onPointerCancel={handleSinglePointerUp}
            onPointerLeave={handleSinglePointerLeave}
          >
            {chartGeom ? (
              <svg viewBox={`0 0 ${chartGeom.W} ${chartGeom.H}`} role="img" aria-label={`${currentBest?.label}成绩成长曲线`}>
                <defs>
                  <linearGradient id="jyAvgArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2935df" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#2935df" stopOpacity="0.01" />
                  </linearGradient>
                  <clipPath id="jyPlotClip">
                    <rect
                      x={chartGeom.pad.l}
                      y={chartGeom.pad.t}
                      width={chartGeom.plotW}
                      height={chartGeom.plotH}
                      rx="6"
                    />
                  </clipPath>
                </defs>

                <rect
                  x={chartGeom.pad.l}
                  y={chartGeom.pad.t}
                  width={chartGeom.plotW}
                  height={chartGeom.plotH}
                  rx="8"
                  fill="#fafcff"
                  stroke="#e6ebf3"
                />

                {showTiers && (
                  <>
                    <g clipPath="url(#jyPlotClip)">
                      {chartGeom.tiers.map((band) => (
                        <rect
                          key={band.label}
                          x={chartGeom.pad.l}
                          y={band.yTop}
                          width={chartGeom.plotW}
                          height={band.height}
                          fill={band.fill}
                          opacity="0.42"
                        />
                      ))}
                    </g>
                    <g>
                      {chartGeom.tiers.map(
                        (band) =>
                          band.height >= 16 && (
                            <text
                              key={`${band.label}-lbl`}
                              x={chartGeom.pad.l + chartGeom.plotW + 6}
                              y={band.yTop + Math.min(band.height / 2 + 3.5, band.height - 3)}
                              textAnchor="start"
                              fontSize="10"
                              fontWeight="700"
                              fill={band.textColor}
                              opacity="0.88"
                              className="svg-mono"
                            >
                              {band.label}
                            </text>
                          ),
                      )}
                    </g>
                  </>
                )}

                {chartGeom.yTicks.map((val, i) => {
                  const y = chartGeom.yOf(val);
                  return (
                    <g key={i}>
                      <line
                        x1={chartGeom.pad.l}
                        y1={y}
                        x2={chartGeom.W - chartGeom.pad.r}
                        y2={y}
                        stroke="#dbe2ee"
                        strokeWidth="1"
                        opacity="0.7"
                      />
                      <text
                        x={chartGeom.pad.l - 7}
                        y={y + 4}
                        textAnchor="end"
                        fontSize="11"
                        fill="#738092"
                        className="svg-mono"
                      >
                        {formatAxisCentis(val)}
                      </text>
                    </g>
                  );
                })}

                {chartGeom.areaPath && <path d={chartGeom.areaPath} fill="url(#jyAvgArea)" clipPath="url(#jyPlotClip)" />}
                <path
                  d={chartGeom.stepPath}
                  fill="none"
                  stroke="#138a5e"
                  strokeWidth="1.7"
                  strokeDasharray="5 3"
                  opacity="0.9"
                />
                <path
                  d={chartGeom.avgPath}
                  fill="none"
                  stroke="#2935df"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />

                {series.points.map((p, idx) => {
                  const cx = chartGeom.xOf(p.ts);
                  const cy = chartGeom.yOf(p.metricVal);
                  const isActive = scrubIdx === idx;
                  return (
                    <g key={p.id}>
                      {series.metric === "average" && p.singleVal && (
                        <circle
                          cx={cx}
                          cy={chartGeom.yOf(p.singleVal)}
                          r={isActive ? 3.2 : 2.1}
                          fill="#ffffff"
                          stroke={sourceColor(p.source)}
                          strokeWidth="1.3"
                          opacity={isActive ? 1 : 0.65}
                        />
                      )}
                      <PlatformMarker source={p.source} x={cx} y={cy} active={isActive} />
                    </g>
                  );
                })}

                {activePoint && (
                  <line
                    x1={chartGeom.xOf(activePoint.ts)}
                    y1={chartGeom.pad.t}
                    x2={chartGeom.xOf(activePoint.ts)}
                    y2={chartGeom.pad.t + chartGeom.plotH}
                    stroke="#17202b"
                    strokeWidth="1.1"
                    strokeDasharray="3 2"
                    opacity="0.55"
                  />
                )}

                {(() => {
                  const yearsOnly = chartGeom.xTicks.map((ts) => String(new Date(ts).getFullYear()));
                  const useYearMonth = range === "1y" || new Set(yearsOnly).size < yearsOnly.length;
                  return chartGeom.xTicks.map((ts, idx) => {
                    const x = chartGeom.xOf(ts);
                    const dt = new Date(ts);
                    const label = useYearMonth
                      ? `${String(dt.getFullYear()).slice(2)}/${dt.getMonth() + 1}`
                      : String(dt.getFullYear());
                    const anchor =
                      chartGeom.xTicks.length === 1
                        ? "middle"
                        : idx === 0
                          ? "start"
                          : idx === chartGeom.xTicks.length - 1
                            ? "end"
                            : "middle";
                    return (
                      <text
                        key={idx}
                        x={x}
                        y={chartGeom.H - 6}
                        textAnchor={anchor}
                        fontSize="11"
                        fill="#738092"
                        className="svg-mono"
                      >
                        {label}
                      </text>
                    );
                  });
                })()}
              </svg>
            ) : (
              <div className="chart-empty">当前筛选条件下暂无可绘制的时间序列成绩。</div>
            )}
          </div>

          <div className="chart-controls">
            <div className="pill-row" role="group" aria-label="时间跨度">
              {[
                ["1y", "近1年"],
                ["3y", "近3年"],
                ["all", "全部"],
              ].map(([key, label]) => (
                <button
                  type="button"
                  key={key}
                  className={range === key ? "active" : ""}
                  onClick={() => {
                    setRange(key);
                    setScrubIdx(null);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="chart-right-controls">
              <div className="pill-row" role="group" aria-label="纵轴刻度">
                <button type="button" className={scale === "linear" ? "active" : ""} onClick={() => setScale("linear")}>
                  线性
                </button>
                <button type="button" className={scale === "log" ? "active" : ""} onClick={() => setScale("log")}>
                  对数
                </button>
              </div>
              <button
                type="button"
                className={`tier-toggle ${showTiers ? "active" : ""}`}
                onClick={() => setShowTiers((v) => !v)}
              >
                段位色带
              </button>
            </div>
          </div>

          <div className="chart-legend">
            <div className="legend-items">
              {presentSources.map((src) => (
                <span key={src} className="legend-chip">
                  <i className={`legend-mark mark-${sourceSlug(src)}`} style={{ "--c": sourceColor(src) }} />
                  {src}
                </span>
              ))}
              <span className="legend-chip">
                <i className="legend-dash" />
                PB 阶梯线
              </span>
              {series.metric === "average" && (
                <span className="legend-chip">
                  <i className="legend-hollow" />
                  单次
                </span>
              )}
            </div>
            {series.skipped > 0 && <span className="chart-note">另有 {series.skipped} 轮待补日期未计入时间轴</span>}
          </div>
        </>
      ) : (
        <div className="timeline-view">
          <div className="timeline-toolbar">
            <span className="timeline-status">
              {scrubTs !== null
                ? `联动时刻：${new Date(scrubTs).getFullYear()}年${new Date(scrubTs).getMonth() + 1}月（当时水平）`
                : alignGlobal
                  ? "统一横坐标时间轴 · 各项目独立纵坐标"
                  : "各项目独立铺满时间跨度（看单项目趋势）"}
            </span>
            <div className="pill-row">
              <button type="button" className={alignGlobal ? "active" : ""} onClick={() => setAlignGlobal(true)}>
                对齐全局
              </button>
              <button
                type="button"
                className={!alignGlobal ? "active" : ""}
                onClick={() => {
                  setAlignGlobal(false);
                  setMultiScrubT(null);
                }}
              >
                各自铺满
              </button>
            </div>
          </div>

          <div className="timeline-axis-row">
            <span className="timeline-col-label">项目 / 成绩</span>
            <div className="timeline-years">
              {alignGlobal ? (
                globalYearTicks.map((y, idx) => <span key={idx}>{y}</span>)
              ) : (
                <>
                  <span>首赛</span>
                  <span>各项目独立时间轴</span>
                  <span>最近</span>
                </>
              )}
            </div>
          </div>

          <div
            ref={multiWrapRef}
            className="small-multiples scrub-area"
            onPointerDown={handleMultiPointerDown}
            onPointerMove={handleMultiPointerMove}
            onPointerUp={handleMultiPointerUp}
            onPointerCancel={handleMultiPointerUp}
            onPointerLeave={handleMultiPointerLeave}
          >
            {bests.map((ev, eIdx) => {
              const dated = ev.records
                .filter((r) => !r.matchScore && parseDateTs(r.date) !== null)
                .map((r) => ({
                  ...r,
                  ts: parseDateTs(r.date),
                  val: validCentis(r.average) ? Number(r.average) : validCentis(r.best) ? Number(r.best) : null,
                }))
                .filter((r) => r.val !== null);

              const color = TRACK_COLORS[eIdx % TRACK_COLORS.length];
              const isSelected = ev.event === currentBest?.event;

              let displayVal = formatCentis(ev.bestAverage ?? ev.bestSingle);
              let displaySub = ev.bestAverage ? `单 ${formatCentis(ev.bestSingle)}` : "单次项目";
              let activeTrackPt = null;
              let notStarted = false;

              if (scrubTs !== null && dated.length) {
                if (scrubTs < dated[0].ts - 45 * 86400 * 1000) {
                  notStarted = true;
                  displayVal = "未开项";
                  displaySub = `${dated[0].date.slice(0, 4)}年起`;
                } else {
                  activeTrackPt = dated.reduce((best, p) => (p.ts <= scrubTs ? p : best), dated[0]);
                  displayVal = formatCentis(activeTrackPt.val);
                  displaySub = `${activeTrackPt.source} ${activeTrackPt.date.slice(2, 7)}`;
                }
              }

              const W = 1000;
              const H = 36;
              const px = 12;
              const py = 6;
              const minTs = alignGlobal ? globalBounds.minTs : dated[0]?.ts ?? globalBounds.minTs;
              const maxTs = alignGlobal
                ? globalBounds.maxTs
                : Math.max(dated[dated.length - 1]?.ts ?? globalBounds.maxTs, minTs + 30 * 86400 * 1000);

              const vals = dated.map((d) => d.val);
              const minV = vals.length ? Math.min(...vals) : 0;
              const maxV = vals.length ? Math.max(...vals) : 1;
              const span = Math.max(maxV - minV, Math.max(minV * 0.15, 50));

              const xOf = (ts) =>
                !alignGlobal && dated.length === 1
                  ? W / 2
                  : px + ((ts - minTs) / Math.max(maxTs - minTs, 1)) * (W - px * 2);
              const yOf = (v) => py + ((v - minV) / span) * (H - py * 2);
              const xPct = (ts) => `${(xOf(ts) / W) * 100}%`;
              const yPct = (v) => `${(yOf(v) / H) * 100}%`;

              const pathD = dated
                .map((p, idx) => `${idx === 0 ? "M" : "L"} ${xOf(p.ts).toFixed(1)} ${yOf(p.val).toFixed(1)}`)
                .join(" ");
              const pbPt = dated.reduce((best, p) => (!best || p.val < best.val ? p : best), null);

              return (
                <div
                  key={ev.event}
                  data-event-id={ev.event}
                  className={`multi-row ${isSelected ? "selected" : ""}`}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectEvent(ev.event);
                      setMode("event");
                    }
                  }}
                >
                  <div className="multi-meta">
                    <div className="multi-name-line">
                      <b>{ev.label}</b>
                      <strong style={{ color: notStarted ? "#8d99a8" : color }}>{displayVal}</strong>
                    </div>
                    <small>{displaySub}</small>
                  </div>
                  <div className="multi-track">
                    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
                      <line
                        x1={px}
                        y1={H - 2}
                        x2={W - px}
                        y2={H - 2}
                        stroke="#e7edf5"
                        strokeWidth="1"
                        vectorEffect="non-scaling-stroke"
                      />
                      {dated.length > 1 && (
                        <path
                          d={pathD}
                          fill="none"
                          stroke={color}
                          strokeWidth="2"
                          strokeLinejoin="round"
                          strokeLinecap="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      )}
                      {scrubTs !== null && (
                        <line
                          x1={xOf(scrubTs)}
                          y1="0"
                          x2={xOf(scrubTs)}
                          y2={H}
                          stroke="#17202b"
                          strokeWidth="1.2"
                          strokeDasharray="3 2"
                          opacity="0.65"
                          vectorEffect="non-scaling-stroke"
                        />
                      )}
                    </svg>
                    {pbPt && (
                      <span className="track-dot" style={{ left: xPct(pbPt.ts), top: yPct(pbPt.val), background: color }} />
                    )}
                    {scrubTs !== null && activeTrackPt && (
                      <span
                        className="track-dot track-dot-active"
                        style={{ left: xPct(activeTrackPt.ts), top: yPct(activeTrackPt.val) }}
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="timeline-hint">
            <span>左右按住拖动联动对比多项目同期水平</span>
            <span>点击任意行进入详图 →</span>
          </div>
        </div>
      )}
    </section>
  );
}
