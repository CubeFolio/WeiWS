import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  compareChronological,
  computeCityVisits,
  computeEventBests,
  eventLabel,
  formatCentis,
  parseDateTs,
  sourceColor,
  summarizeMedals,
  validCentis,
} from "../lib/records.mjs";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export default function YearReportModal({ records, profile, onClose }) {
  const availableYears = useMemo(
    () =>
      [...new Set(records.map((r) => String(r.date || "").slice(0, 4)).filter((y) => /^\d{4}$/.test(y)))].sort((a, b) =>
        b.localeCompare(a),
      ),
    [records],
  );

  const [year, setYear] = useState(() => availableYears[0] || "all");
  const [posterUrl, setPosterUrl] = useState("");
  const canvasRef = useRef(null);

  useEffect(() => {
    if (year !== "all" && availableYears.length && !availableYears.includes(year)) {
      setYear(availableYears[0]);
    }
  }, [availableYears, year]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const scoped = useMemo(
    () => (year === "all" ? records : records.filter((r) => String(r.date || "").startsWith(year))),
    [records, year],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const W = 1080;
    const H = 1560;
    const dpr = 2;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const fontSans = 'system-ui, "Microsoft YaHei", "PingFang SC", sans-serif';
    const fontMono = '"JetBrains Mono", Consolas, Menlo, monospace';

    // 背景
    ctx.fillStyle = "#f5f7fb";
    ctx.fillRect(0, 0, W, H);

    // 顶部瑞士海报风深钴蓝头图
    ctx.fillStyle = "#2935df";
    ctx.fillRect(0, 0, W, 390);

    // 装饰斜向网格线条
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(720 + i * 70, 0);
      ctx.lineTo(560 + i * 70, 390);
      ctx.stroke();
    }

    // 头部文字
    ctx.fillStyle = "#e9ff5e";
    ctx.font = `700 26px ${fontMono}`;
    ctx.fillText(year === "all" ? "CAREER ARCHIVE REPORT" : `${year} SPEED-CUBING REPORT`, 72, 92);

    ctx.fillStyle = "#ffffff";
    ctx.font = `800 68px ${fontSans}`;
    ctx.fillText(year === "all" ? "全生涯魔方战报" : `${year} 年度魔方报告`, 72, 184);

    ctx.fillStyle = "#eef2ff";
    ctx.font = `700 36px ${fontSans}`;
    ctx.fillText(`${profile.name} · ${profile.englishName || profile.slug}`, 72, 256);

    const idLine = (profile.identities || [])
      .map((id) => `${id.source === "中匈赛" ? "One魔方" : id.source} ${id.value}`)
      .join("  ·  ");
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.font = `600 21px ${fontMono}`;
    ctx.fillText(idLine, 72, 312, 936);

    // 4 张 KPI 卡片
    const compCount = new Set(scoped.map((r) => `${r.source}|${r.competition}|${r.date}`)).size;
    const cities = computeCityVisits(scoped);
    const pbRounds = scoped.filter((r) => r.isPbAverage || r.isPbSingle);
    const medalStats = summarizeMedals(scoped);

    const kpis = [
      { label: "参赛场次", value: `${compCount}`, sub: `${scoped.length} 个轮次` },
      { label: "打卡城市", value: `${cities.length}`, sub: cities.slice(0, 3).map((c) => c[0]).join(" · ") || "—" },
      { label: "破 PB 轮次", value: `${pbRounds.length}`, sub: "刷新生涯单次/平均" },
      {
        label: medalStats.total > 0 ? "官方奖牌" : "参赛项目",
        value: `${medalStats.total > 0 ? medalStats.total : new Set(scoped.map((r) => r.event)).size}`,
        sub:
          medalStats.total > 0
            ? `公开组 ${medalStats.openCount} · 组别 ${medalStats.groupCount}`
            : "覆盖魔方项目数",
      },
    ];

    kpis.forEach((item, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 72 + col * 480;
      const y = 434 + row * 176;
      roundRect(ctx, x, y, 456, 152, 24);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#e2e8f0";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#6b788a";
      ctx.font = `600 24px ${fontSans}`;
      ctx.fillText(item.label, x + 32, y + 48);

      ctx.fillStyle = idx === 2 ? "#138a5e" : "#17202b";
      ctx.font = `800 54px ${fontMono}`;
      ctx.fillText(item.value, x + 32, y + 110);

      ctx.fillStyle = "#8a96a6";
      ctx.font = `500 20px ${fontSans}`;
      ctx.fillText(item.sub.slice(0, 22), x + 150, y + 106);
    });

    // 主项目迷你走势图卡片（默认三阶，否则选最多轮次项目）
    const bests = computeEventBests(scoped);
    const primary = bests.find((b) => b.event === "333") || bests[0];
    const chartY = 812;
    roundRect(ctx, 72, chartY, 936, 268, 24);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.stroke();

    ctx.fillStyle = "#17202b";
    ctx.font = `700 28px ${fontSans}`;
    ctx.fillText(
      primary ? `${primary.label} 成绩趋势` : "成绩趋势",
      106,
      chartY + 52,
    );
    if (primary) {
      ctx.fillStyle = "#2935df";
      ctx.font = `700 24px ${fontMono}`;
      const bestSummary = `单次 ${formatCentis(primary.bestSingle)}   平均 ${formatCentis(primary.bestAverage)}`;
      ctx.textAlign = "right";
      ctx.fillText(bestSummary, 974, chartY + 52);
      ctx.textAlign = "left";
    }

    const pts = (primary?.records || [])
      .filter((r) => parseDateTs(r.date) !== null && validCentis(r.average) && !r.matchScore)
      .sort(compareChronological);

    if (pts.length >= 2) {
      const lx = 114;
      const rx = 964;
      const ty = chartY + 86;
      const by = chartY + 232;
      const minTs = parseDateTs(pts[0].date);
      const maxTs = Math.max(parseDateTs(pts[pts.length - 1].date), minTs + 86400000);
      const vals = pts.map((p) => Number(p.average));
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals);
      const span = Math.max(maxV - minV, 80);

      const xOf = (ts) => lx + ((ts - minTs) / (maxTs - minTs)) * (rx - lx);
      const yOf = (v) => ty + ((v - minV) / span) * (by - ty);

      // 网格参考线
      ctx.strokeStyle = "#edf1f7";
      ctx.lineWidth = 2;
      for (let g = 0; g < 3; g++) {
        const gy = ty + (g / 2) * (by - ty);
        ctx.beginPath();
        ctx.moveTo(lx, gy);
        ctx.lineTo(rx, gy);
        ctx.stroke();
      }

      // PB 阶梯线
      ctx.beginPath();
      let runBest = Number.POSITIVE_INFINITY;
      pts.forEach((p, idx) => {
        const v = Number(p.average);
        if (v < runBest) runBest = v;
        const x = xOf(parseDateTs(p.date));
        const y = yOf(runBest);
        if (idx === 0) ctx.moveTo(x, y);
        else {
          const prevY = yOf(
            pts.slice(0, idx).reduce((m, cur) => Math.min(m, Number(cur.average)), Number.POSITIVE_INFINITY),
          );
          ctx.lineTo(x, prevY);
          ctx.lineTo(x, y);
        }
      });
      ctx.strokeStyle = "#138a5e";
      ctx.setLineDash([10, 6]);
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.setLineDash([]);

      // 平均折线
      ctx.beginPath();
      pts.forEach((p, idx) => {
        const x = xOf(parseDateTs(p.date));
        const y = yOf(Number(p.average));
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = "#2935df";
      ctx.lineWidth = 4.5;
      ctx.lineJoin = "round";
      ctx.stroke();

      pts.forEach((p) => {
        const x = xOf(parseDateTs(p.date));
        const y = yOf(Number(p.average));
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = sourceColor(p.source);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
      });
    } else {
      ctx.fillStyle = "#8a96a6";
      ctx.font = `500 22px ${fontSans}`;
      ctx.fillText("该时段平均场次不足 2 场，切换“全部生涯”可查看完整曲线。", 106, chartY + 158);
    }

    // 破壁高光时刻卡片
    const hlY = 1106;
    roundRect(ctx, 72, hlY, 936, 286, 24);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#e2e8f0";
    ctx.stroke();

    ctx.fillStyle = "#17202b";
    ctx.font = `700 28px ${fontSans}`;
    ctx.fillText(year === "all" ? "生涯核心最佳" : "年度破壁高光时刻", 106, hlY + 52);

    const highlights = [...pbRounds]
      .sort((a, b) => `${b.date}-${b.id}`.localeCompare(`${a.date}-${a.id}`))
      .slice(0, 4);

    if (highlights.length) {
      highlights.forEach((r, idx) => {
        const ry = hlY + 104 + idx * 46;
        ctx.fillStyle = "#2935df";
        ctx.font = `700 22px ${fontMono}`;
        ctx.fillText(String(r.date || "").slice(0, 10), 106, ry);

        ctx.fillStyle = "#17202b";
        ctx.font = `700 23px ${fontSans}`;
        const badge = r.isPbAverage && r.isPbSingle ? "单/均双破" : r.isPbAverage ? "破平均 PB" : "破单次 PB";
        const val = r.isPbAverage ? formatCentis(r.average) : formatCentis(r.best);
        const prev = r.isPbAverage ? r.prevPbAverage : r.prevPbSingle;
        const delta = prev ? `${formatCentis(prev)} → ${val}` : val;
        ctx.fillText(`${eventLabel(r.event, r.eventName)} · ${badge}`, 262, ry);

        ctx.fillStyle = "#138a5e";
        ctx.font = `700 23px ${fontMono}`;
        ctx.textAlign = "right";
        ctx.fillText(delta, 974, ry);
        ctx.textAlign = "left";
      });
    } else {
      bests.slice(0, 4).forEach((ev, idx) => {
        const ry = hlY + 104 + idx * 46;
        ctx.fillStyle = "#17202b";
        ctx.font = `700 24px ${fontSans}`;
        ctx.fillText(ev.label, 106, ry);
        ctx.fillStyle = "#2935df";
        ctx.font = `700 24px ${fontMono}`;
        ctx.textAlign = "right";
        ctx.fillText(`单 ${formatCentis(ev.bestSingle)}  /  均 ${formatCentis(ev.bestAverage)}`, 974, ry);
        ctx.textAlign = "left";
      });
    }

    // 底部足迹与水印（按完整城市词元截断，不拦腰截断数字）
    ctx.fillStyle = "#64748b";
    ctx.font = `600 22px ${fontSans}`;
    let cityLine = "足迹：";
    let included = 0;
    for (const [c, n] of cities) {
      const token = `${included > 0 ? "  ·  " : ""}${c}×${n}`;
      const suffix = included + 1 < cities.length ? `  等 ${cities.length} 城` : "";
      if (ctx.measureText(cityLine + token + suffix).width > 930) break;
      cityLine += token;
      included += 1;
    }
    if (included < cities.length) cityLine += `  等 ${cities.length} 城`;
    ctx.fillText(cityLine, 72, 1446);

    ctx.fillStyle = "#94a3b8";
    ctx.font = `600 20px ${fontMono}`;
    ctx.fillText(profile.siteUrl || `cubefolio.github.io/${profile.slug || ""}`, 72, 1496);

    ctx.textAlign = "right";
    ctx.fillText("CUBEFOLIO · PERSONAL ARCHIVE", 1008, 1496);
    ctx.textAlign = "left";

    setPosterUrl(canvas.toDataURL("image/png"));
  }, [scoped, year, profile]);

  function handleDownload() {
    if (!posterUrl) return;
    const link = document.createElement("a");
    link.href = posterUrl;
    link.download = `${(profile.slug || "jiangy").toLowerCase()}-report-${year}.png`;
    link.click();
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="年度魔方报告" onClick={onClose}>
      <div className="report-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <p className="eyebrow">YEAR IN REVIEW</p>
            <h2>年度魔方报告</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="关闭弹窗">
            ✕
          </button>
        </div>

        <div className="modal-year-row">
          <div className="pill-row year-pills">
            {availableYears.map((y) => (
              <button type="button" key={y} className={year === y ? "active" : ""} onClick={() => setYear(y)}>
                {y}
              </button>
            ))}
            <button type="button" className={year === "all" ? "active" : ""} onClick={() => setYear("all")}>
              全生涯
            </button>
          </div>
        </div>

        <div className="poster-frame">
          {posterUrl ? (
            <img className="poster-preview" src={posterUrl} alt={`${profile.name} ${year} 魔方报告长图`} />
          ) : (
            <div className="poster-loading">正在生成高清战报...</div>
          )}
        </div>
        <canvas ref={canvasRef} className="report-canvas" aria-hidden="true" />

        <div className="modal-actions">
          <button type="button" className="primary-button" onClick={handleDownload} disabled={!posterUrl}>
            下载高清长图 PNG
          </button>
          <p className="modal-tip">手机端也可以直接长按上方战报图片保存分享</p>
        </div>
      </div>
    </div>
  );
}
