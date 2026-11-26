// Meridia — the national statistics dataset.
//
// Every figure is invented for this site, but the series are built to agree
// with each other: population grows every year, GDP in current prices rises
// with the growth rate, exports and imports add to the trade balance, and the
// six regions add up to the national totals. Source line for every figure:
// Meridia National Statistics Office (MNSO), Annual Statistical Abstract.

export const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const LATEST_YEAR = 2025;

// National series, one value per year in YEARS order.
export const SERIES = {
  population: { label: 'Population', unit: 'million people', values: [7.81, 7.88, 7.95, 8.02, 8.06, 8.12, 8.19, 8.26, 8.34, 8.42] },
  gdp: { label: 'Gross domestic product', unit: 'billion crowns', values: [412, 428, 449, 468, 452, 479, 512, 541, 568, 596] },
  gdpGrowth: { label: 'GDP growth', unit: '% per year', values: [2.1, 3.9, 4.9, 4.2, -3.4, 6.0, 6.9, 5.7, 5.0, 4.9] },
  unemployment: { label: 'Unemployment rate', unit: '% of labour force', values: [6.8, 6.4, 5.9, 5.4, 7.1, 6.6, 5.8, 5.1, 4.7, 4.4] },
  inflation: { label: 'Consumer price inflation', unit: '% per year', values: [1.2, 1.8, 2.4, 1.9, 0.6, 2.8, 4.1, 3.3, 2.6, 2.2] },
  exports: { label: 'Exports of goods', unit: 'billion crowns', values: [148, 156, 169, 178, 162, 181, 204, 219, 231, 244] },
  imports: { label: 'Imports of goods', unit: 'billion crowns', values: [141, 149, 160, 171, 158, 174, 196, 208, 219, 230] },
  medianAge: { label: 'Median age', unit: 'years', values: [38.9, 39.1, 39.3, 39.6, 39.9, 40.0, 40.2, 40.4, 40.5, 40.6] },
  lifeExpectancy: { label: 'Life expectancy at birth', unit: 'years', values: [81.2, 81.4, 81.5, 81.7, 81.5, 81.9, 82.1, 82.2, 82.3, 82.4] },
};

export function valueAt(key, year) {
  const index = YEARS.indexOf(year);
  return index === -1 ? null : SERIES[key].values[index];
}

export function changeSince(key, year, back = 1) {
  const now = valueAt(key, year);
  const then = valueAt(key, year - back);
  return now === null || then === null ? null : now - then;
}

// Age structure for the latest year (thousands of people).
export const AGE_GROUPS = [
  { group: '0–14', thousands: 1331 },
  { group: '15–24', thousands: 1019 },
  { group: '25–44', thousands: 2484 },
  { group: '45–64', thousands: 2134 },
  { group: '65+', thousands: 1452 },
];

// Employment by sector for the latest year (thousands of jobs).
export const EMPLOYMENT_SECTORS = [
  { sector: 'Services', thousands: 2980 },
  { sector: 'Industry', thousands: 912 },
  { sector: 'Construction', thousands: 341 },
  { sector: 'Agriculture', thousands: 208 },
  { sector: 'Public administration', thousands: 377 },
];

// GDP by sector, share of GDP in the latest year (%).
export const GDP_SECTORS = [
  { sector: 'Services', share: 68.4 },
  { sector: 'Industry', share: 19.8 },
  { sector: 'Construction', share: 6.1 },
  { sector: 'Agriculture', share: 2.9 },
  { sector: 'Taxes less subsidies', share: 2.8 },
];

// Consumer price basket weights (%), latest year.
export const CPI_BASKET = [
  { item: 'Housing and utilities', weight: 24.6 },
  { item: 'Food and drink', weight: 18.3 },
  { item: 'Transport', weight: 13.9 },
  { item: 'Recreation and culture', weight: 9.4 },
  { item: 'Health', weight: 7.2 },
  { item: 'Clothing and footwear', weight: 5.8 },
  { item: 'Other goods and services', weight: 20.8 },
];

// Top trading partners, latest year (billion crowns of goods).
export const TRADE_PARTNERS = [
  { partner: 'Nordhavn', exports: 41.2, imports: 38.5 },
  { partner: 'Caldonia', exports: 33.8, imports: 31.1 },
  { partner: 'Vestra', exports: 27.4, imports: 29.6 },
  { partner: 'Ostmark', exports: 22.9, imports: 24.3 },
  { partner: 'Thalassa', exports: 18.6, imports: 16.8 },
  { partner: 'Other countries', exports: 100.1, imports: 89.7 },
];

// The six regions. Population in millions and GDP per head in crowns, latest year.
export const REGIONS = [
  { name: 'Alden', capital: 'Port Alden', population: 2.31, gdpPerHead: 84200, unemployment: 3.9, note: 'Capital region; port, finance and government.' },
  { name: 'Northgate', capital: 'Karnford', population: 1.58, gdpPerHead: 73100, unemployment: 4.1, note: 'Manufacturing belt along the northern river.' },
  { name: 'Eastvale', capital: 'Dunmere', population: 1.42, gdpPerHead: 68400, unemployment: 4.6, note: 'Farming plains and food processing.' },
  { name: 'Southmoor', capital: 'Halwick', population: 1.27, gdpPerHead: 61900, unemployment: 5.2, note: 'Coastal towns, fishing and tourism.' },
  { name: 'Westfield', capital: 'Bramley', population: 1.19, gdpPerHead: 59800, unemployment: 5.0, note: 'Hills, forestry and wind power.' },
  { name: 'Kestrel Isles', capital: 'Skerry', population: 0.65, gdpPerHead: 55700, unemployment: 5.8, note: 'Island communities, ferries and fisheries.' },
];

// Latest statistical releases shown on the home page.
export const RELEASES = [
  { date: '2026-11-20', title: 'GDP, third quarter 2026: economy grew 1.2% on the quarter', section: 'economy' },
  { date: '2026-11-14', title: 'Labour market, October 2026: unemployment steady at 4.4%', section: 'employment' },
  { date: '2026-11-07', title: 'Consumer prices, October 2026: inflation eased to 2.2%', section: 'prices' },
  { date: '2026-10-30', title: 'Population estimates, mid-2026: 8.46 million people', section: 'population' },
  { date: '2026-10-24', title: 'Trade in goods, September 2026: surplus of 14 billion crowns', section: 'trade' },
  { date: '2026-10-17', title: 'Regional GDP, 2025: Alden still the richest region', section: 'regions' },
];

export const SOURCE_LINE = 'Source: Meridia National Statistics Office (MNSO), Annual Statistical Abstract 2025.';
