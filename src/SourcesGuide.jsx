import React from "react";
import { athleteConfig } from "./athlete-config.mjs";
import { SOURCE_META, SOURCE_PRIORITY, TOOL_PLATFORMS, sourceSlug } from "./lib/records.mjs";

export default function SourcesGuide() {
  const systems = SOURCE_PRIORITY.filter((code) => SOURCE_META[code]).map((code) => SOURCE_META[code]);

  return (
    <main className="jiangy-page">
      <header className="jiangy-nav">
        <a className="jiangy-back" href="#/records">
          ← 成绩档案
        </a>
        <span className="jiangy-nav-mark">{athleteConfig.slug}</span>
        <nav className="nav-links" aria-label="页面导航">
          <a href="#/">封面</a>
          <a href="#/records">成绩档案</a>
          <a href="#/sources" className="active" aria-current="page">
            赛事说明
          </a>
        </nav>
      </header>

      <section className="jiangy-hero guide-hero">
        <div className="hero-title-block">
          <p className="eyebrow">COMPETITION TAXONOMY &amp; DATA SOURCES</p>
          <h1>
            赛事体系说明 <em>Sources</em>
          </h1>
          <p className="jiangy-subtitle">
            国内魔方比赛分布于多个官方主管机构、独立交流赛及第三方工具平台。本页作为「{athleteConfig.name} · {athleteConfig.slug}」个人档案的资料库，说明各体系归属上级、缩写与成绩统计口径。
          </p>
        </div>
      </section>

      <section className="guide-section" aria-label="主要魔方赛事体系">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GOVERNING SYSTEMS</p>
            <h2>主要魔方赛事主办体系</h2>
          </div>
          <span>共 {systems.length} 类 · 最佳成绩分体系独立核算</span>
        </div>

        <div className="guide-grid">
          {systems.map((sys) => {
            const isAuto = sys.syncMode.includes("自动");
            return (
              <article className="card guide-card" key={sys.code}>
                <div className="guide-card-head">
                  <div className="guide-badges">
                    <span className={`source-pill source-${sourceSlug(sys.code)}`}>{sys.code}</span>
                    <span className={`sync-tag ${isAuto ? "sync-auto" : "sync-manual"}`}>{sys.syncMode}</span>
                  </div>
                  <h3>{sys.name}</h3>
                  <p className="guide-en">{sys.english}</p>
                </div>

                <p className="guide-summary">{sys.summary}</p>

                <dl className="guide-dl">
                  <div>
                    <dt>归属上级 / 主办</dt>
                    <dd>{sys.parent}</dd>
                  </div>
                  <div>
                    <dt>官方平台 / 入口</dt>
                    <dd>
                      {sys.portalUrl ? (
                        <a href={sys.portalUrl} target="_blank" rel="noreferrer">
                          {sys.portal} ↗
                        </a>
                      ) : (
                        sys.portal
                      )}
                    </dd>
                  </div>
                </dl>
              </article>
            );
          })}
        </div>
      </section>

      <section className="guide-section" aria-label="第三方报名与记分工具平台">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SOFTWARE &amp; SCORING TOOLS</p>
            <h2>常见第三方报名与记分平台</h2>
          </div>
          <span>工具平台 ≠ 赛事主办上级</span>
        </div>

        <div className="tool-grid">
          {TOOL_PLATFORMS.map((tool) => (
            <article className="card tool-card" key={tool.name}>
              <span className="format-badge">{tool.role}</span>
              <h3>{tool.name}</h3>
              <p>{tool.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="guide-section" aria-label="本站数据统计口径">
        <div className="card policy-card">
          <p className="eyebrow">ARCHIVE METHODOLOGY</p>
          <h3>本站成绩汇总与核算原则</h3>
          <ul>
            <li>
              <strong>最佳成绩绝不跨体系混拼</strong>：不同体系在观察时间、拍表规则、赛制（Ao5 / Mo3 / PK 对抗）上存在差异，因此「个人最佳」严格按单一体系（WCA / CCS / CCA / 中匈赛等）分别独立核算单次与平均。
            </li>
            <li>
              <strong>区分支配体系与工具平台</strong>：如中匈赛、SSL 城市赛常使用 One魔方 或 CubeStation 进行报名与现场计分，本站按实际主办体系归类，同时在赛事卡片旁注明原始记录平台。
            </li>
            <li>
              <strong>奖牌统计口径（公开组 vs 年龄/组别）</strong>：严格遵循各赛事《竞赛办法》与《奖励办法》——<strong>公开组奖牌</strong>仅按决赛（含单轮决赛或 PK 决赛）总排名前三统计，初赛与复赛总排名不作为公开组奖牌依据；<strong>年龄组 / 女子组奖牌</strong>（如 U10、U12、女子组）按对应项目初赛的组内排名前三统计。
            </li>
            <li>
              <strong>四大公开数据源全自动同步与增量缓存</strong>：本站全面打通 WCA、CCS（棋牌中心）、CCA（社体中心 · 中国魔方官网）与 One魔方赛事网（涵盖中匈赛、SSL、全国智能魔方大赛及地方/线上赛）四大公开接口；其中 CCA 与 One魔方均启用增量缓存——已完赛定稿的老赛事永久复用本地缓存，CCA 每月首日更新近期赛程日历并仅在赛事当日按名单触发抓取，全站静态构建、轻量秒开。
            </li>
          </ul>
          <div className="policy-actions">
            <a className="primary-button" href="#/records">
              ← 返回 {athleteConfig.name} 成绩档案
            </a>
            <a className="secondary-button" href="#/">
              返回每日一句封面
            </a>
          </div>
        </div>
      </section>

      <footer className="jiangy-footer">
        <span>{athleteConfig.name} · {athleteConfig.slug}</span>
        <span>赛事体系资料库 · 轻量离线静态档案</span>
      </footer>
    </main>
  );
}
