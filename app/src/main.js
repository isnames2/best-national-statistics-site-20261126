// Router and wiring for the Meridia statistics site. Hash routes pick a
// section; the year selector, chart-type buttons, region filter and the
// indicator filter all update the page in place, with no network request.

import { YEARS, SERIES, AGE_GROUPS, EMPLOYMENT_SECTORS, GDP_SECTORS, CPI_BASKET, REGIONS } from './data.js';
import { drawLineChart, drawBarChart, drawShareBars } from './charts.js';
import { VIEWS } from './views.js';

const state = { year: 2025, chartType: 'line', region: 'all' };

function labels() {
  return YEARS.map(String);
}

function seriesValues(key) {
  return SERIES[key].values;
}

function drawCharts(route) {
  const byId = (id) => document.getElementById(id);
  if (route === 'home') {
    const canvas = byId('chart-home-gdp');
    if (canvas) drawLineChart(canvas, labels(), seriesValues('gdpGrowth'), '% per year');
  }
  if (route === 'population') {
    const pop = byId('chart-population');
    if (pop) drawLineChart(pop, labels(), seriesValues('population'), 'million people');
    const age = byId('chart-age');
    if (age) drawShareBars(age, AGE_GROUPS.map((g) => ({ label: g.group, value: g.thousands })), 'value', 'thousand');
  }
  if (route === 'economy') {
    const gdp = byId('chart-gdp');
    if (gdp) {
      if (state.chartType === 'bar') drawBarChart(gdp, labels(), seriesValues('gdp'), 'billion crowns');
      else drawLineChart(gdp, labels(), seriesValues('gdp'), 'billion crowns');
    }
    const sectors = byId('chart-gdp-sectors');
    if (sectors) drawShareBars(sectors, GDP_SECTORS.map((s) => ({ label: s.sector, value: s.share })), 'value', '%');
  }
  if (route === 'employment') {
    const unemp = byId('chart-unemployment');
    if (unemp) drawLineChart(unemp, labels(), seriesValues('unemployment'), '% of labour force');
    const jobs = byId('chart-jobs');
    if (jobs) drawShareBars(jobs, EMPLOYMENT_SECTORS.map((s) => ({ label: s.sector, value: s.thousands })), 'value', 'thousand');
  }
  if (route === 'prices') {
    const cpi = byId('chart-inflation');
    if (cpi) {
      if (state.chartType === 'bar') drawBarChart(cpi, labels(), seriesValues('inflation'), '% per year');
      else drawLineChart(cpi, labels(), seriesValues('inflation'), '% per year');
    }
    const basket = byId('chart-basket');
    if (basket) drawShareBars(basket, CPI_BASKET.map((b) => ({ label: b.item, value: b.weight })), 'value', '%');
  }
  if (route === 'trade') {
    const balance = byId('chart-balance');
    if (balance) {
      const values = YEARS.map((y, i) => SERIES.exports.values[i] - SERIES.imports.values[i]);
      drawBarChart(balance, labels(), values, 'billion crowns');
    }
  }
  if (route === 'regions') {
    const regions = byId('chart-regions');
    if (regions) drawShareBars(regions, REGIONS.map((r) => ({ label: r.name, value: r.population })), 'value', 'million');
  }
}

function wireControls(route) {
  const yearSelect = document.getElementById('year-select');
  if (yearSelect) {
    yearSelect.addEventListener('change', () => {
      state.year = Number(yearSelect.value);
      render();
    });
  }
  const filter = document.getElementById('indicator-filter');
  if (filter) {
    filter.addEventListener('input', () => {
      const needle = filter.value.trim().toLowerCase();
      document.querySelectorAll('#indicator-list .indicator').forEach((item) => {
        item.style.display = !needle || item.dataset.name.includes(needle) ? '' : 'none';
      });
    });
  }
  document.querySelectorAll('.chart-toggle button').forEach((button) => {
    button.addEventListener('click', () => {
      state.chartType = button.dataset.chart;
      render();
    });
  });
  const regionFilter = document.getElementById('region-filter');
  if (regionFilter) {
    regionFilter.addEventListener('change', () => {
      state.region = regionFilter.value;
      render();
    });
  }
}

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return VIEWS[hash] ? hash : 'home';
}

function render() {
  const route = currentRoute();
  const view = document.getElementById('view');
  view.innerHTML = VIEWS[route](state);
  document.querySelectorAll('nav a').forEach((link) => {
    link.setAttribute('aria-current', link.dataset.route === route ? 'page' : 'false');
  });
  drawCharts(route);
  wireControls(route);
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => drawCharts(currentRoute()));
render();
