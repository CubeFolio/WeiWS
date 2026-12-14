import React, { useEffect, useRef } from 'react';
import { athleteConfig } from './athlete-config.mjs';
import { featuredQuotes, quoteCategories, quoteHref } from './featured-quotes.mjs';
import './featured-quotes.css';

const total = featuredQuotes.length;
const format = i => String(i).padStart(2, '0');
const brandLabel = `${athleteConfig.name} · ${athleteConfig.slug}`;

function RouteHeading({ className, children, ...props }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  return <h1 ref={ref} className={className} tabIndex={-1} {...props}>{children}</h1>;
}

function QuoteFooter({ quote }) {
  const index = featuredQuotes.indexOf(quote);
  return <footer className="editorial-footer">
    <nav className="editorial-pager" aria-label="切换语录">
      <a href={quoteHref(featuredQuotes[(index - 1 + total) % total])}>上一句</a>
      <span aria-label={`第 ${index + 1} 条，共 ${total} 条`}>{format(index + 1)} / {format(total)}</span>
      <a href={quoteHref(featuredQuotes[(index + 1) % total])}>下一句</a>
    </nav>
    <a className="editorial-enter" href="#/records">进入</a>
  </footer>;
}

export function QuoteCover({ quote, inFeed = false, first = false, palette = "" }) {
  const Heading = inFeed ? (first ? "h1" : "h2") : RouteHeading;
  return <section className={`quote-screen editorial-screen editorial-cover ${palette}`} id={first ? "cover" : undefined}>
    {(!inFeed || first) && <header className="editorial-header">
      <a href={inFeed ? "#/records" : "#/"}>{brandLabel}</a>
      <a href="#/quotes">名人语录库 <span aria-hidden="true">↗</span></a>
    </header>}
    <div className="editorial-content">
      <Heading className="quote-zh editorial-quote">
        <a className="editorial-quote-link" href={quoteHref(quote, 'meaning')} aria-label={`${quote.lines.join('')} 查看出处与解读`} data-lines={quote.lines.length}>
          {quote.lines.map(line => <span className="editorial-quote-line" key={line} style={{ '--glyphs': Array.from(line).length }}>
            {line}
          </span>)}
        </a>
      </Heading>
      <p className="quote-en editorial-english" lang="en">{quote.english}</p>
      <p className="editorial-byline">
        <span aria-hidden="true">—</span> <a href={quoteHref(quote, 'person')} aria-label={`${quote.author}，${quote.category === 'extra' ? '机构介绍' : '人物介绍'}`}>{quote.author}<span aria-hidden="true"> ↗</span></a>
        <a className="editorial-read" href={quoteHref(quote, 'meaning')}>出处与解读<span aria-hidden="true"> ↗</span></a>
      </p>
    </div>
    {inFeed ? <footer className="editorial-footer">
      {first ? <span>下滑看下一句 ↓</span> : <a href="#/quotes">名人语录库 <span aria-hidden="true">↗</span></a>}
      <a href="#/records" className="editorial-enter">进入</a>
    </footer> : <QuoteFooter quote={quote} />}
  </section>;
}

function QuoteCatalogue() {
  return <section className="quote-screen editorial-screen palette-0 editorial-catalogue" id="quote-library" aria-labelledby="catalogue-title">
    <header className="editorial-header"><a href="#/">{brandLabel}</a><a href="#/">回封面<span aria-hidden="true"> ↗</span></a></header>
    <div className="editorial-content catalogue-content">
      <RouteHeading className="editorial-detail-title" id="catalogue-title">名人语录库</RouteHeading>
      <p className="catalogue-subtitle">21 条名言 · 1 条赛场精神附录</p>
      <div className="catalogue-grid">
        {Object.entries(quoteCategories).map(([category, label]) => <section key={category} className="catalogue-group" aria-label={label}>
          <h3>{label}</h3>
          <ul>{featuredQuotes.filter(q => q.category === category).map(q => <li key={q.id}>
            <a href={quoteHref(q)}><span className="catalogue-no" aria-hidden="true">{format(featuredQuotes.indexOf(q) + 1)}</span><span className="catalogue-line">{q.lines.join('')}</span><span className="catalogue-author">{q.author}</span></a>
          </li>)}</ul>
        </section>)}
      </div>
    </div>
    <footer className="editorial-footer"><a href="#/">← 返回首页</a><a className="editorial-enter" href="#/records">进入</a></footer>
  </section>;
}

function SourceLink({ quote }) {
  return <a className="editorial-source" href={quote.sourceUrl} target="_blank" rel="noopener noreferrer">
    {quote.sourceLabel}<span aria-hidden="true"> ↗</span><span className="sr-only">（新窗口）</span>
  </a>;
}

function QuoteDetail({ quote, page }) {
  const person = page === 'person';
  const label = person ? (quote.category === 'extra' ? '机构介绍' : '人物介绍') : '语句解读';
  return <section className={`quote-screen editorial-screen editorial-detail ${person ? 'palette-0 editorial-person' : 'palette-2 editorial-meaning'}`} aria-label={label}>
    <header className="editorial-header">
      <span>{quoteCategories[quote.category]} <span aria-hidden="true">/</span> {label}</span><a href="#/quotes">名人语录库 <span aria-hidden="true">↗</span></a>
    </header>
    <div className="editorial-content detail-content">
      {person ? <>
        <RouteHeading className="editorial-detail-title">{quote.author}</RouteHeading>
        {quote.originalName && <p className="editorial-original-name" lang="en">{quote.originalName}</p>}
        <p className="editorial-role">{quote.role}</p>
        <p className="editorial-bio">{quote.bio}</p>
      </> : <>
        <RouteHeading className="editorial-detail-title">语句解读</RouteHeading>
        <blockquote className="editorial-detail-quote">“{quote.lines.join('')}”</blockquote>
        <div className="editorial-notes">
          <section aria-label="这句话的出处"><h2>出处</h2><p>{quote.origin}</p><SourceLink quote={quote} /></section>
          <section aria-label="对魔方选手的意义"><h2>对魔方选手的意义</h2><p>{quote.meaning}</p></section>
        </div>
      </>}
    </div>
    <footer className="editorial-footer">
      <a href={quoteHref(quote)}><span aria-hidden="true">← </span>返回本句</a>
      <a href={quoteHref(quote, person ? 'meaning' : 'person')}>{person ? '出处与解读' : (quote.category === 'extra' ? '机构介绍' : '人物介绍')}<span aria-hidden="true"> ↗</span></a>
    </footer>
  </section>;
}

export default function FeaturedQuotePage({ match }) {
  const { page, quote } = match;
  return <main className="cover-page editorial-page">
    {page === 'library' ? <QuoteCatalogue /> : page === 'cover' ? <QuoteCover quote={quote} /> : quote ? <QuoteDetail quote={quote} page={page} /> :
      <section className="quote-screen editorial-screen editorial-detail">
        <div className="editorial-content detail-content"><RouteHeading className="editorial-detail-title">未找到语录</RouteHeading><p className="editorial-bio">这条语录的链接可能不完整。</p></div>
        <footer className="editorial-footer"><a href="#/quotes">← 返回语录库</a><a href="#/">回封面</a></footer>
      </section>}
  </main>;
}
