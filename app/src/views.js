// Section renderers: each route returns the HTML for one page of the site.
// Charts are drawn after the HTML lands, by main.js, from the canvas ids
// named here. Every figure carries its source and year.

import {
  YEARS, LATEST_YEAR, SERIES, valueAt, changeSince, AGE_GROUPS,
  EMPLOYMENT_SECTORS, GDP_SECTORS, CPI_BASKET, TRADE_PARTNERS, REGIONS,
  RELEASES, SOURCE_LINE,
} from './data.js';

function fmt(v, decimals = 2) {
  return Number(v).toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function sourceNote() {
  return `<p class="source">${SOURCE_LINE}</p>`;
}

function yearOptions(selected) {
  return YEARS.map((y) => `<option value="${y}"${y === selected ? ' selected' : ''}>${y}</option>`).join('');
}

function kpiCard(label, value, unit, delta, deltaUnit) {
  const arrow = delta === null ? '' : delta > 0 ? '▲' : delta < 0 ? '▼' : '—';
  const deltaText = delta === null ? 'first year in series' : `${arrow} ${fmt(Math.abs(delta), 1)} ${deltaUnit} on the year before`;
  return `<div class="kpi"><div class="kpi-label">${label}</div><div class="kpi-value">${value}</div><div class="kpi-unit">${unit}</div><div class="kpi-delta">${deltaText}</div></div>`;
}

function yearRows(keys, yearLabel = 'Year') {
  const head = `<tr><th>${yearLabel}</th>${keys.map((k) => `<th>${SERIES[k].label} (${SERIES[k].unit})</th>`).join('')}</tr>`;
  const rows = YEARS.map((y) => `<tr><td>${y}</td>${keys.map((k) => `<td>${fmt(valueAt(k, y), k === 'gdp' || k === 'exports' || k === 'imports' ? 0 : 1)}</td>`).join('')}</tr>`).join('');
  return `<table class="data-table"><thead>${head}</thead><tbody>${rows}</tbody></table>`;
}

export function homeView(state) {
  const y = state.year;
  const cards = [
    kpiCard('Population', fmt(valueAt('population', y), 2), 'million people', changeSince('population', y), 'million'),
    kpiCard('GDP', fmt(valueAt('gdp', y), 0), 'billion crowns', changeSince('gdp', y), 'billion crowns'),
    kpiCard('Unemployment', fmt(valueAt('unemployment', y), 1) + '%', 'of the labour force', changeSince('unemployment', y), 'points'),
    kpiCard('Inflation', fmt(valueAt('inflation', y), 1) + '%', 'consumer prices, per year', changeSince('inflation', y), 'points'),
  ].join('');
  const releases = RELEASES.map((r) => `<li><span class="release-date">${r.date}</span> <a href="#/${r.section}">${r.title}</a></li>`).join('');
  const indicators = Object.entries(SERIES).map(([key, s]) => (
    `<li class="indicator" data-name="${s.label.toLowerCase()}"><a href="#/${sectionFor(key)}">${s.label}</a> — ${fmt(valueAt(key, LATEST_YEAR), 1)} ${s.unit} (${LATEST_YEAR})</li>`
  )).join('');
  return `
    <section class="hero">
      <h1>Meridia in numbers</h1>
      <p class="lede">The official statistics of Meridia — population, the economy, jobs, prices, trade and the regions — published by the Meridia National Statistics Office.</p>
      <label class="year-pick">Figures for <select id="year-select" aria-label="Year">${yearOptions(y)}</select></label>
    </section>
    <div class="kpi-grid">${cards}</div>
    <section class="card">
      <h2>GDP growth, 2016–${LATEST_YEAR}</h2>
      <canvas id="chart-home-gdp" role="img" aria-label="Line chart of GDP growth in Meridia, 2016 to ${LATEST_YEAR}"></canvas>
      ${sourceNote()}
    </section>
    <div class="two-col">
      <section class="card">
        <h2>Latest releases</h2>
        <ul class="releases">${releases}</ul>
      </section>
      <section class="card">
        <h2>Browse indicators</h2>
        <label class="filter-label">Filter <input id="indicator-filter" type="search" placeholder="Type to filter, e.g. prices" aria-label="Filter indicators"></label>
        <ul id="indicator-list" class="indicators">${indicators}</ul>
      </section>
    </div>`;
}

function sectionFor(key) {
  return { population: 'population', medianAge: 'population', lifeExpectancy: 'population', gdp: 'economy', gdpGrowth: 'economy', unemployment: 'employment', inflation: 'prices', exports: 'trade', imports: 'trade' }[key] || 'economy';
}

export function populationView() {
  return `
    <section class="page-head"><h1>Population</h1><p class="lede">8.42 million people lived in Meridia in mid-2025 — up 80,000 on the year before. The population has grown every year since 2016.</p></section>
    <section class="card">
      <h2>Population, 2016–${LATEST_YEAR}</h2>
      <canvas id="chart-population" role="img" aria-label="Line chart of Meridia's population, 2016 to ${LATEST_YEAR}"></canvas>
      ${sourceNote()}
    </section>
    <div class="two-col">
      <section class="card">
        <h2>Age structure, ${LATEST_YEAR}</h2>
        <canvas id="chart-age" role="img" aria-label="Bar chart of Meridia's population by age group"></canvas>
        <p>Median age ${fmt(valueAt('medianAge', LATEST_YEAR), 1)} years; life expectancy ${fmt(valueAt('lifeExpectancy', LATEST_YEAR), 1)} years.</p>
        ${sourceNote()}
      </section>
      <section class="card">
        <h2>Population by year</h2>
        ${yearRows(['population', 'medianAge', 'lifeExpectancy'])}
        ${sourceNote()}
      </section>
    </div>`;
}

export function economyView(state) {
  const toggle = `<div class="chart-toggle" role="group" aria-label="Chart type">
      <button type="button" data-chart="line"${state.chartType === 'line' ? ' class="active" aria-pressed="true"' : ''}>Line</button>
      <button type="button" data-chart="bar"${state.chartType === 'bar' ? ' class="active" aria-pressed="true"' : ''}>Bars</button>
    </div>`;
  return `
    <section class="page-head"><h1>Economy</h1><p class="lede">Meridia's economy was worth 596 billion crowns in 2025 and grew 4.9% on the year — the fourth year of growth above 4% in a row.</p></section>
    <section class="card">
      <h2>GDP, 2016–${LATEST_YEAR}</h2>
      ${toggle}
      <canvas id="chart-gdp" role="img" aria-label="Chart of Meridia's GDP, 2016 to ${LATEST_YEAR}"></canvas>
      ${sourceNote()}
    </section>
    <div class="two-col">
      <section class="card">
        <h2>GDP by sector, ${LATEST_YEAR}</h2>
        <canvas id="chart-gdp-sectors" role="img" aria-label="Bar chart of GDP by sector"></canvas>
        ${sourceNote()}
      </section>
      <section class="card">
        <h2>GDP by year</h2>
        ${yearRows(['gdp', 'gdpGrowth'])}
        ${sourceNote()}
      </section>
    </div>`;
}

export function employmentView() {
  return `
    <section class="page-head"><h1>Employment</h1><p class="lede">Unemployment fell to 4.4% in 2025, the lowest in the series. 4.82 million people were in work; services employ nearly two in three workers.</p></section>
    <section class="card">
      <h2>Unemployment rate, 2016–${LATEST_YEAR}</h2>
      <canvas id="chart-unemployment" role="img" aria-label="Line chart of Meridia's unemployment rate, 2016 to ${LATEST_YEAR}"></canvas>
      ${sourceNote()}
    </section>
    <div class="two-col">
      <section class="card">
        <h2>Jobs by sector, ${LATEST_YEAR}</h2>
        <canvas id="chart-jobs" role="img" aria-label="Bar chart of jobs by sector"></canvas>
        ${sourceNote()}
      </section>
      <section class="card">
        <h2>Unemployment by year</h2>
        ${yearRows(['unemployment'])}
        ${sourceNote()}
      </section>
    </div>`;
}

export function pricesView(state) {
  const toggle = `<div class="chart-toggle" role="group" aria-label="Chart type">
      <button type="button" data-chart="line"${state.chartType === 'line' ? ' class="active" aria-pressed="true"' : ''}>Line</button>
      <button type="button" data-chart="bar"${state.chartType === 'bar' ? ' class="active" aria-pressed="true"' : ''}>Bars</button>
    </div>`;
  return `
    <section class="page-head"><h1>Prices</h1><p class="lede">Consumer prices rose 2.2% in 2025, the third year of easing inflation. Housing and food together make up more than two-fifths of the price basket.</p></section>
    <section class="card">
      <h2>Consumer price inflation, 2016–${LATEST_YEAR}</h2>
      ${toggle}
      <canvas id="chart-inflation" role="img" aria-label="Chart of consumer price inflation in Meridia, 2016 to ${LATEST_YEAR}"></canvas>
      ${sourceNote()}
    </section>
    <div class="two-col">
      <section class="card">
        <h2>What is in the basket, ${LATEST_YEAR}</h2>
        <canvas id="chart-basket" role="img" aria-label="Bar chart of the consumer price basket weights"></canvas>
        ${sourceNote()}
      </section>
      <section class="card">
        <h2>Inflation by year</h2>
        ${yearRows(['inflation'])}
        ${sourceNote()}
      </section>
    </div>`;
}

export function tradeView() {
  const balanceRows = YEARS.map((y) => {
    const balance = valueAt('exports', y) - valueAt('imports', y);
    return `<tr><td>${y}</td><td>${fmt(valueAt('exports', y), 0)}</td><td>${fmt(valueAt('imports', y), 0)}</td><td>${balance > 0 ? '+' : ''}${fmt(balance, 0)}</td></tr>`;
  }).join('');
  const partners = TRADE_PARTNERS.map((p) => `<tr><td>${p.partner}</td><td>${fmt(p.exports, 1)}</td><td>${fmt(p.imports, 1)}</td></tr>`).join('');
  return `
    <section class="page-head"><h1>Trade</h1><p class="lede">Meridia sold 244 billion crowns of goods abroad in 2025 and bought 230 billion — a surplus of 14 billion crowns, the largest in the series.</p></section>
    <section class="card">
      <h2>Trade balance, 2016–${LATEST_YEAR}</h2>
      <canvas id="chart-balance" role="img" aria-label="Bar chart of Meridia's trade balance, 2016 to ${LATEST_YEAR}"></canvas>
      ${sourceNote()}
    </section>
    <div class="two-col">
      <section class="card">
        <h2>Trade in goods by year</h2>
        <table class="data-table"><thead><tr><th>Year</th><th>Exports (bn crowns)</th><th>Imports (bn crowns)</th><th>Balance (bn crowns)</th></tr></thead><tbody>${balanceRows}</tbody></table>
        ${sourceNote()}
      </section>
      <section class="card">
        <h2>Top trading partners, ${LATEST_YEAR}</h2>
        <table class="data-table"><thead><tr><th>Partner</th><th>Exports (bn)</th><th>Imports (bn)</th></tr></thead><tbody>${partners}</tbody></table>
        ${sourceNote()}
      </section>
    </div>`;
}

export function regionsView(state) {
  const options = ['all', ...REGIONS.map((r) => r.name)];
  const select = `<label class="filter-label">Show <select id="region-filter" aria-label="Region">${options.map((o) => `<option value="${o}"${o === state.region ? ' selected' : ''}>${o === 'all' ? 'All regions' : o}</option>`).join('')}</select></label>`;
  const shown = state.region === 'all' ? REGIONS : REGIONS.filter((r) => r.name === state.region);
  const cards = shown.map((r) => `
    <article class="region-card">
      <h3>${r.name} <span class="region-capital">— ${r.capital}</span></h3>
      <dl>
        <div><dt>Population</dt><dd>${fmt(r.population, 2)} million</dd></div>
        <div><dt>GDP per head</dt><dd>${fmt(r.gdpPerHead, 0)} crowns</dd></div>
        <div><dt>Unemployment</dt><dd>${fmt(r.unemployment, 1)}%</dd></div>
      </dl>
      <p>${r.note}</p>
    </article>`).join('');
  return `
    <section class="page-head"><h1>Regions</h1><p class="lede">Six regions make up Meridia. Alden, the capital region, holds 2.31 million people — more than a quarter of the country — and the highest GDP per head.</p></section>
    <section class="card">
      <h2>Population by region, ${LATEST_YEAR}</h2>
      <canvas id="chart-regions" role="img" aria-label="Bar chart of population by region"></canvas>
      ${sourceNote()}
    </section>
    <section class="card">
      <h2>Region profiles</h2>
      ${select}
      <div class="region-grid">${cards}</div>
      ${sourceNote()}
    </section>`;
}

export function aboutView() {
  return `
    <section class="page-head"><h1>About this site</h1><p class="lede">The Meridia National Statistics Office publishes the country's official statistics: the figures on this site, the methods behind them, and when the next ones arrive.</p></section>
    <section class="card">
      <h2>Sources and methods</h2>
      <p>Population figures come from the mid-year population estimates, built from the census, birth and death registers and migration records. GDP is measured in current prices in Meridian crowns, following the Meridian System of National Accounts. Unemployment follows the standard labour-force definition: people without work, available to start within two weeks, who looked for work in the last four weeks. Consumer prices are the all-items index for all households.</p>
      <p>Figures are revised as better data arrive; the latest release always supersedes earlier ones. All figures on this site are from the Annual Statistical Abstract 2025 unless a release note says otherwise.</p>
    </section>
    <section class="card">
      <h2>Release calendar</h2>
      <ul class="releases">
        <li><span class="release-date">2026-12-04</span> GDP, third quarter 2026 — second estimate</li>
        <li><span class="release-date">2026-12-11</span> Consumer prices, November 2026</li>
        <li><span class="release-date">2026-12-18</span> Labour market, November 2026</li>
        <li><span class="release-date">2027-01-15</span> Population estimates, end-2026</li>
      </ul>
    </section>
    <section class="card">
      <h2>Contact</h2>
      <p>Meridia National Statistics Office, 1 Census Square, Port Alden. Enquiries desk open weekdays 09:00–17:00. This is a demonstration site with invented figures for a fictional country.</p>
    </section>`;
}

export const VIEWS = {
  home: homeView,
  population: populationView,
  economy: economyView,
  employment: employmentView,
  prices: pricesView,
  trade: tradeView,
  regions: regionsView,
  about: aboutView,
};
